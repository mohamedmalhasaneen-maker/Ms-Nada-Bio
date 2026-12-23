// =========================================================================
// 3D Human Anatomy Atlas — Decoupled Bilingual Database Manager (AR / EN)
// Fetches & validates /data/human-anatomy-db.json with strict schema checks
// =========================================================================
(function () {
  'use strict';

  const DB_URL = '/data/human-anatomy-db.json';

  let cachedDb = null;
  let loadPromise = null;
  const systemsById = new Map();
  const organsById = new Map();
  const relationsByOrganId = new Map();
  const meshToOrgans = new Map();
  const allOrgans = [];

  const BROAD_ORGAN_IDS = new Set([
    'skeletal_001', 'skeletal_007', 'skeletal_013', 'skeletal_019', 'skeletal_024', 'skeletal_025',
    'muscular_001',
    'nervous_001', 'nervous_002', 'nervous_013', 'nervous_015',
    'digestive_001', 'digestive_008', 'digestive_011',
    'cardiovascular_001', 'cardiovascular_009',
    'integumentary_001', 'integumentary_002'
  ]);
  const referencePartsById = new Map();
  let exactMeshToOrgans = new Map();

  function normalizeArabic(str) {
    return String(str || '')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي');
  }

  function normalizeSearchText(str) {
    return normalizeArabic(String(str || '').toLowerCase().trim());
  }

  function normalizeMeshName(rawName) {
    if (!rawName) return '';
    let s = String(rawName).trim();
    // Iteratively strip Z-Anatomy / Blender L/R & duplicate suffixes
    for (let i = 0; i < 3; i++) {
      s = s
        .replace(/(\.(l|r|el|ol|j|or|er))$/i, '')
        .replace(/(_(l|r|left|right))$/i, '')
        .replace(/(\.\d{3})$/i, '')
        .replace(/(_\d+)$/i, '');
    }
    return s.replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function validateOrgan(organ, opts) {
    const options = opts || {};
    if (!organ || typeof organ !== 'object') {
      throw new Error('Organ entry must be an object.');
    }
    const id = String(organ.id || '').trim();
    const systemId = String(organ.system_id || '').trim();
    if (!id) throw new Error('Organ entry is missing required "id".');
    if (!systemId) throw new Error('Organ "' + id + '" is missing required "system_id".');
    if (options.requireKnownSystem && !systemsById.has(systemId)) {
      throw new Error('Unknown system_id "' + systemId + '" for organ "' + id + '".');
    }
    if (options.rejectDuplicate && organsById.has(id)) {
      throw new Error('Duplicate organ ID detected: ' + id);
    }

    const requiredTextFields = [
      'name_ar', 'name_en',
      'description_ar', 'description_en',
      'location_ar', 'location_en',
      'function_ar', 'function_en',
      'structure_ar', 'structure_en'
    ];
    for (const field of requiredTextFields) {
      if (!organ[field] || !String(organ[field]).trim()) {
        throw new Error('Organ "' + id + '" is missing required bilingual field "' + field + '".');
      }
    }

    if (organ.model_3d && organ.model_3d.available) {
      if (!organ.model_3d.layer || !organ.model_3d.glb) {
        throw new Error('Organ "' + id + '" has model_3d.available=true but lacks layer or glb path.');
      }
    }

    if (!Array.isArray(organ.sources) || organ.sources.length === 0) {
      throw new Error('Organ "' + id + '" must specify at least one scientific source.');
    }
    return true;
  }

  function validateAndIndex(db) {
    if (!db || typeof db !== 'object' || !Array.isArray(db.systems)) {
      throw new Error('Invalid anatomy database schema: missing systems array.');
    }

    systemsById.clear();
    organsById.clear();
    relationsByOrganId.clear();
    meshToOrgans.clear();
    exactMeshToOrgans.clear();
    referencePartsById.clear();
    allOrgans.length = 0;

    for (const sys of db.systems) {
      if (!sys || !sys.id || !Array.isArray(sys.organs)) {
        throw new Error('Invalid system entry in anatomy database.');
      }
      if (systemsById.has(sys.id)) {
        throw new Error('Duplicate system ID detected: ' + sys.id);
      }
      systemsById.set(sys.id, sys);

      for (const organ of sys.organs) {
        if (!organ || !organ.id) {
          throw new Error('Invalid organ entry in system: ' + sys.id);
        }
        organ.system_id = organ.system_id || sys.id;
        validateOrgan(organ, { rejectDuplicate: true });
        organsById.set(organ.id, organ);
        allOrgans.push(organ);

        if (organ.model_3d && organ.model_3d.available && Array.isArray(organ.model_3d.mesh_names)) {
          for (const meshName of organ.model_3d.mesh_names) {
            const rawKey = String(meshName || '').trim().toLowerCase();
            if (rawKey) {
              if (!exactMeshToOrgans.has(rawKey)) exactMeshToOrgans.set(rawKey, []);
              exactMeshToOrgans.get(rawKey).push(organ);
            }
            const norm = normalizeMeshName(meshName);
            if (!norm) continue;
            if (!meshToOrgans.has(norm)) {
              meshToOrgans.set(norm, []);
            }
            meshToOrgans.get(norm).push(organ);
          }
        }
      }
    }

    if (Array.isArray(db.reference_parts)) {
      for (const rp of db.reference_parts) {
        if (rp && rp.id) referencePartsById.set(rp.id, rp);
      }
    }

    if (Array.isArray(db.relationships)) {
      for (const rel of db.relationships) {
        if (!rel || !rel.from || !rel.to) continue;
        if (!relationsByOrganId.has(rel.from)) relationsByOrganId.set(rel.from, []);
        if (!relationsByOrganId.has(rel.to)) relationsByOrganId.set(rel.to, []);
        relationsByOrganId.get(rel.from).push({
          ...rel,
          direction: 'outgoing',
          peerId: rel.to
        });
        relationsByOrganId.get(rel.to).push({
          ...rel,
          direction: 'incoming',
          peerId: rel.from
        });
      }
    }

    return db;
  }

  function emitDatabaseUpdated(detail) {
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('humanAnatomyDbUpdated', { detail: detail || {} }));
    }
  }

  async function ensureLoaded(forceReload, customUrl) {
    const targetUrl = customUrl || DB_URL;
    if (cachedDb && !forceReload && !customUrl) {
      return cachedDb;
    }
    if (loadPromise && !forceReload && !customUrl) {
      return loadPromise;
    }
    loadPromise = fetch(targetUrl, { cache: forceReload ? 'reload' : 'default' })
      .then((res) => {
        if (!res.ok) {
          throw new Error('HTTP ' + res.status + ' while loading anatomy database');
        }
        return res.json();
      })
      .then((json) => {
        cachedDb = validateAndIndex(json);
        emitDatabaseUpdated({ action: 'loaded', url: targetUrl });
        return cachedDb;
      })
      .catch((err) => {
        loadPromise = null;
        throw err;
      });
    return loadPromise;
  }

  function loadCustomDataset(url) {
    if (!url || typeof url !== 'string') {
      return Promise.reject(new Error('Invalid dataset URL.'));
    }
    return ensureLoaded(true, url);
  }

  function upsertOrgan(organInput, opts) {
    if (!cachedDb) {
      throw new Error('Database not loaded yet. Call ensureLoaded() before updating organs.');
    }
    const options = opts || {};
    const cloned = JSON.parse(JSON.stringify(organInput));
    validateOrgan(cloned, {
      requireKnownSystem: true,
      rejectDuplicate: Boolean(options.rejectDuplicate)
    });

    const targetSys = systemsById.get(cloned.system_id);
    const existingIdx = targetSys.organs.findIndex((o) => o.id === cloned.id);
    if (existingIdx >= 0) {
      targetSys.organs[existingIdx] = cloned;
    } else {
      // Remove from another system if moved
      for (const sys of cachedDb.systems) {
        const oldIdx = sys.organs.findIndex((o) => o.id === cloned.id);
        if (oldIdx >= 0) sys.organs.splice(oldIdx, 1);
      }
      targetSys.organs.push(cloned);
    }

    validateAndIndex(cachedDb);
    emitDatabaseUpdated({ action: existingIdx >= 0 ? 'updated' : 'added', organId: cloned.id });
    return organsById.get(cloned.id);
  }

  function addOrgan(organInput) {
    return upsertOrgan(organInput, { rejectDuplicate: true });
  }

  function findOrganByMeshName(rawMeshName, preferredLayerId, activeSex) {
    if (!cachedDb || !rawMeshName) return null;
    const rawKey = String(rawMeshName).trim().toLowerCase();
    const norm = normalizeMeshName(rawMeshName);
    let candidates = exactMeshToOrgans.get(rawKey) || meshToOrgans.get(norm);

    if (!candidates || !candidates.length) {
      // Safe partial substring fallback only for long keys (>= 8 chars) to avoid false matches
      let bestKeyLen = 0;
      for (const [key, list] of meshToOrgans.entries()) {
        if (key.length < 8) continue;
        if ((norm.includes(key) || key.includes(norm)) && key.length > bestKeyLen) {
          candidates = list;
          bestKeyLen = key.length;
        }
      }
    }

    if (!candidates || !candidates.length) return null;
    if (candidates.length === 1) return candidates[0];

    const ranked = [...candidates].sort((a, b) => {
      if (activeSex) {
        const aSexOk = !a.sex || a.sex === 'both' || a.sex === activeSex ? 1 : 0;
        const bSexOk = !b.sex || b.sex === 'both' || b.sex === activeSex ? 1 : 0;
        if (aSexOk !== bSexOk) return bSexOk - aSexOk;
      }

      const aLayerMatch = preferredLayerId && a.model_3d && a.model_3d.layer === preferredLayerId ? 1 : 0;
      const bLayerMatch = preferredLayerId && b.model_3d && b.model_3d.layer === preferredLayerId ? 1 : 0;
      if (aLayerMatch !== bLayerMatch) return bLayerMatch - aLayerMatch;

      // Prefer specific child records over broad parent containers
      const aChildBoost = a.parent_id ? 1 : 0;
      const bChildBoost = b.parent_id ? 1 : 0;
      const aBroad = BROAD_ORGAN_IDS.has(a.id) ? 1 : 0;
      const bBroad = BROAD_ORGAN_IDS.has(b.id) ? 1 : 0;
      if (aBroad !== bBroad) return aBroad - bBroad;

      const aMeshCount = (a.model_3d && a.model_3d.mesh_names ? a.model_3d.mesh_names.length : 999);
      const bMeshCount = (b.model_3d && b.model_3d.mesh_names ? b.model_3d.mesh_names.length : 999);
      if (aMeshCount !== bMeshCount) return aMeshCount - bMeshCount;
      return bChildBoost - aChildBoost;
    });

    return ranked[0];
  }

  function searchOrgans(opts) {
    if (!cachedDb) return [];
    const options = opts || {};
    const q = normalizeSearchText(options.query || '');
    const sysFilter = options.systemId && options.systemId !== 'all' ? options.systemId : null;
    const only3D = Boolean(options.onlyWith3D);
    const sexFilter = options.sex === 'male' || options.sex === 'female' ? options.sex : null;

    const results = [];
    for (const organ of allOrgans) {
      if (sysFilter && organ.system_id !== sysFilter) continue;
      if (only3D && !(organ.model_3d && organ.model_3d.available)) continue;
      if (sexFilter && organ.sex && organ.sex !== 'both' && organ.sex !== sexFilter) continue;

      if (!q) {
        results.push(organ);
        continue;
      }

      const subText = Array.isArray(organ.substructures)
        ? organ.substructures.map((s) => (s.ar || '') + ' ' + (s.en || '')).join(' ')
        : '';
      const meshText = organ.model_3d && Array.isArray(organ.model_3d.mesh_names)
        ? organ.model_3d.mesh_names.join(' ')
        : '';

      const haystack = normalizeSearchText([
        organ.id,
        organ.name_ar,
        organ.name_en,
        organ.latin_name,
        organ.description_ar,
        organ.description_en,
        organ.location_ar,
        organ.location_en,
        organ.function_ar,
        organ.function_en,
        organ.structure_ar,
        organ.structure_en,
        organ.anatomical_details_ar,
        organ.anatomical_details_en,
        organ.source_reference ? (organ.source_reference.part_title_ar + ' ' + organ.source_reference.part_title_en) : '',
        subText,
        meshText
      ].join(' '));

      if (haystack.includes(q)) {
        results.push(organ);
      }
    }
    // Sort exact/prefix name matches (AR/EN/Latin) first
    if (q) {
      results.sort((a, b) => {
        const score = (o) => {
          const ar = normalizeSearchText(o.name_ar);
          const en = normalizeSearchText(o.name_en);
          const lat = normalizeSearchText(o.latin_name);
          if (ar === q || en === q || lat === q) return 0;
          if (ar.startsWith(q) || en.startsWith(q) || lat.startsWith(q)) return 1;
          if (ar.includes(q) || en.includes(q) || lat.includes(q)) return 2;
          return 3;
        };
        return score(a) - score(b);
      });
    }
    return results;
  }

  function getParent(organId) {
    const o = organsById.get(organId);
    if (!o || !o.parent_id) return null;
    return organsById.get(o.parent_id) || null;
  }

  function getChildren(organId) {
    const o = organsById.get(organId);
    if (!o || !Array.isArray(o.children_ids)) return [];
    return o.children_ids.map((cid) => organsById.get(cid)).filter(Boolean);
  }

  function getParentChain(organId) {
    const chain = [];
    const seen = new Set();
    let cur = getParent(organId);
    while (cur && !seen.has(cur.id)) {
      seen.add(cur.id);
      chain.unshift(cur);
      cur = getParent(cur.id);
    }
    return chain;
  }

  function isAvailableForSex(organ, sex) {
    if (!organ || !sex || !organ.sex || organ.sex === 'both') return true;
    return organ.sex === sex;
  }

  function getStats() {
    if (!cachedDb) {
      return { systemsCount: 0, organsCount: 0, mapped3DCount: 0, relationsCount: 0 };
    }
    let mapped3DCount = 0;
    for (const o of allOrgans) {
      if (o.model_3d && o.model_3d.available) mapped3DCount++;
    }
    return {
      systemsCount: cachedDb.systems.length,
      organsCount: allOrgans.length,
      mapped3DCount,
      relationsCount: Array.isArray(cachedDb.relationships) ? cachedDb.relationships.length : 0
    };
  }

  const ANATOMY_TERM_DICT_AR = [
    ['superior segmental bronchus', 'القصبة القطعية العلوية'],
    ['inferior lingular segmental bronchus', 'القصبة القطعية اللسينية السفلية'],
    ['superior lingular segmental bronchus', 'القصبة القطعية اللسينية العلوية'],
    ['apicoposterior segmental bronchus', 'القصبة القطعية القمية الخلفية'],
    ['anterior basal segmental bronchus', 'القصبة القطعية القاعدية الأمامية'],
    ['posterior basal segmental bronchus', 'القصبة القطعية القاعدية الخلفية'],
    ['medial basal segmental bronchus', 'القصبة القطعية القاعدية الإنسية'],
    ['lateral basal segmental bronchus', 'القصبة القطعية القاعدية الوحشية'],
    ['anteromedial basal segmental bronchus', 'القصبة القطعية القاعدية الأمامية الإنسية'],
    ['apical segmental bronchus', 'القصبة القطعية القمية'],
    ['posterior segmental bronchus', 'القصبة القطعية الخلفية'],
    ['anterior segmental bronchus', 'القصبة القطعية الأمامية'],
    ['medial segmental bronchus', 'القصبة القطعية الإنسية'],
    ['lateral segmental bronchus', 'القصبة القطعية الوحشية'],
    ['intermediate bronchus', 'القصبة الهوائية المتوسطة'],
    ['nasal septal cartilage', 'غضروف الحاجز الأنفي'],
    ['major alar cartilage', 'الغضروف الجناحي الكبير'],
    ['greater omentum', 'الثرب الكبير'],
    ['lesser omentum', 'الثرب الصغير'],
    ['mesocolon', 'مسراق القولون'],
    ['accessory parotid gland', 'الغدة النكفية الإضافية'],
    ['ejaculatory duct', 'القناة الدافقة'],
    ['inferior alveolar nerve', 'العصب السنخي السفلي'],
    ['superior alveolar nerve', 'العصب السنخي العلوي'],
    ['mental nerve', 'العصب الذقني'],
    ['buccal nerve', 'العصب الشدقي'],
    ['lingual nerve', 'العصب اللساني'],
    ['mandibular nerve', 'العصب الفكي السفلي'],
    ['maxillary nerve', 'العصب الفكي العلوي'],
    ['ophthalmic nerve', 'العصب العيني'],
    ['phrenic nerve', 'العصب الحجابي'],
    ['vagus nerve', 'العصب المبهم'],
    ['pyramidalis', 'العضلة الهرمية'],
    ['quadratus lumborum', 'العضلة المربعة القطنية'],
    ['omohyoid', 'العضلة الكتفية اللامية'],
    ['sternohyoid', 'العضلة القصية اللامية'],
    ['thyrohyoid', 'العضلة الدرقية اللامية'],
    ['mylohyoid', 'العضلة الضرسية اللامية'],
    ['flexor digitorum', 'العضلة القابضة للأصابع'],
    ['extensor digitorum', 'العضلة الباسطة للأصابع'],
    ['flexor carpi', 'العضلة القابضة للرسغ'],
    ['extensor carpi', 'العضلة الباسطة للرسغ'],
    ['flexor hallucis', 'العضلة القابضة لإصبع القدم الكبير'],
    ['extensor hallucis', 'العضلة الباسطة لإصبع القدم الكبير'],
    ['intercostal', 'بين الأضلاع'],
    ['ligament', 'رباط'],
    ['tendon', 'وتر'],
    ['aponeurosis', 'سفاق ليفي'],
    ['retinaculum', 'قيد وتري'],
    ['capsule', 'محفظة مفصلية'],
    ['membrane', 'غشاء'],
    ['muscle', 'عضلة'],
    ['nerve', 'عصب'],
    ['ganglion', 'عقدة عصبية'],
    ['plexus', 'ضفيرة عصبية'],
    ['artery', 'شريان'],
    ['vein', 'وريد'],
    ['bronchus', 'قصبة هوائية'],
    ['cartilage', 'غضروف'],
    ['lymph node', 'عقدة ليمفاوية'],
    ['gland', 'غدة'],
    ['right lung', 'للرئة اليمنى'],
    ['left lung', 'للرئة اليسرى']
  ];

  function resolveLayerFallbackSystem(layerId, rawName) {
    const n = String(rawName || '').toLowerCase();
    if (/bronchus|lung|trachea|nasal|alar|larynx|pharynx/.test(n)) return 'respiratory';
    if (/omentum|mesocolon|parotid|salivary|stomach|intestin|colon|liver|pancreas/.test(n)) return 'digestive';
    if (/ejaculatory|testis|prostate|ovary|uterus|vagina|mammary|vulva/.test(n)) return 'reproductive';
    if (layerId === 'skeletal') return 'skeletal';
    if (layerId === 'muscular' || layerId === 'ligaments') return 'muscular';
    if (layerId === 'nervous') return 'nervous';
    if (layerId === 'cardiovascular') return 'cardiovascular';
    if (layerId === 'vessels') return 'lymphatic';
    if (layerId === 'endocrine') return 'endocrine';
    if (layerId === 'reproductive') return 'reproductive';
    if (layerId === 'skin') return 'integumentary';
    return 'digestive';
  }

  function translateAnatomyLabelAr(rawName) {
    const clean = String(rawName || '').replace(/^\(|\)$/g, '').trim();
    const isLeft = /(\.l|_l|_left)$/i.test(clean);
    const isRight = /(\.r|_r|_right)$/i.test(clean);
    const base = normalizeMeshName(clean).replace(/^(vh_f_|vh_m_)/i, '').replace(/_/g, ' ').replace(/^\(|\)$/g, '');
    let arLabel = '';
    for (const [en, ar] of ANATOMY_TERM_DICT_AR) {
      if (base.includes(en)) {
        arLabel = ar;
        break;
      }
    }
    if (!arLabel) {
      if (/ligament|tendon|retinaculum|aponeurosis|capsule|membrane/i.test(base)) arLabel = 'رباط / تركيب ليفي تشريحي';
      else if (/muscle/i.test(base)) arLabel = 'عضلة هيكلية';
      else if (/nerve|branch|ramus|root/i.test(base)) arLabel = 'عصب / فرع عصبي';
      else if (/artery/i.test(base)) arLabel = 'شريان';
      else if (/vein/i.test(base)) arLabel = 'وريد';
      else if (/cartilage/i.test(base)) arLabel = 'غضروف';
      else arLabel = 'تركيب تشريحي محدد';
    }
    const sideAr = isLeft ? ' (الأيسر)' : (isRight ? ' (الأيمن)' : '');
    return arLabel + sideAr;
  }

  function resolveMeshScientificCard(rawMeshName, layerId, activeSex) {
    const direct = findOrganByMeshName(rawMeshName, layerId, activeSex);
    if (direct) return direct;
    if (!rawMeshName) return null;

    const cleanEn = String(rawMeshName)
      .replace(/^VH_F_/i, '')
      .replace(/(\.(l|r|el|ol|j|or|er))$/i, '')
      .replace(/(_(l|r|left|right))$/i, '')
      .replace(/_/g, ' ')
      .replace(/^\(|\)$/g, '')
      .trim();
    const isLeft = /(\.l|_l|_left)$/i.test(rawMeshName);
    const isRight = /(\.r|_r|_right)$/i.test(rawMeshName);
    const sideEn = isLeft ? ' (Left)' : (isRight ? ' (Right)' : '');
    const sysId = resolveLayerFallbackSystem(layerId, rawMeshName);
    const nameAr = translateAnatomyLabelAr(rawMeshName);

    let locAr = 'ضمن النطاق التشريحي للطبقة المعروضة في جسم الإنسان.';
    let locEn = 'Located within its anatomical compartment inside the human body.';
    let fnAr = 'يساهم في أداء الوظيفة الحيوية والميكانيكية للتراكيب المجاورة.';
    let fnEn = 'Supports the physiological and biomechanical function of adjacent structures.';
    let strAr = 'نسيج تشريحي متخصص مرتبط مباشرةً بالتراكيب المجاورة في نفس الحيز.';
    let strEn = 'Specialized anatomical tissue continuous with neighboring regional structures.';

    if (/bronchus/i.test(rawMeshName)) {
      const sideLung = /right lung|\.r/i.test(rawMeshName) ? 'اليمنى' : 'اليسرى';
      const sideLungEn = /right lung|\.r/i.test(rawMeshName) ? 'right' : 'left';
      locAr = `داخل الشجرة القصبية في الرئة ${sideLung}.`;
      locEn = `Inside the bronchial tree of the ${sideLungEn} lung.`;
      fnAr = 'نقل الهواء الداخل والخارج من فصوص وقطع الرئة لتحقيق التبادل الغازي في الحويصلات.';
      fnEn = 'Conducts inspired and expired air to specific bronchopulmonary segments for alveolar gas exchange.';
      strAr = 'جدار مدعوم بغضاريف هيالينية متقطعة وعضلات ملساء ومبطّن بظهارة تنفسية مهدبة.';
      strEn = 'Supported by hyaline cartilage plates and smooth muscle, lined by ciliated respiratory epithelium.';
    } else if (/nasal|alar/i.test(rawMeshName)) {
      locAr = 'الجزء الأمامي من تجويف الأنف وهيكل الأنف الخارجي.';
      locEn = 'Anterior framework of the external nose and nasal cavity.';
      fnAr = 'دعم شكل الأنف والحفاظ على مجرى الهواء الأنفي مفتوحاً أثناء الشهيق والزفير.';
      fnEn = 'Maintains nasal patency and gives structural support to the external nasal pyramid.';
      strAr = 'غضروف هياليني مرن مغطى بسمحاق غضروفي وغشاء مخاطي تنفسي.';
      strEn = 'Elastic hyaline cartilage covered by perichondrium and nasal mucosa.';
    } else if (/omentum|mesocolon/i.test(rawMeshName)) {
      locAr = 'داخل التجويف البريتوني بالبطن مرتبطاً بالأحشاء الهضمية.';
      locEn = 'Within the peritoneal cavity of the abdomen attached to digestive viscera.';
      fnAr = 'تثبيت الأحشاء وتوفير مسار للأوعية والأعصاب وحماية الأعضاء الداخلية ضد الالتهاب.';
      fnEn = 'Suspends digestive viscera, carries neurovascular bundles, and helps contain peritoneal inflammation.';
      strAr = 'طية مزدوجة من الصفاق (البريتون) غنية بالأنسجة الدهنية والأوعية الدموية والليمفاوية.';
      strEn = 'Double-layered peritoneal fold containing adipose tissue, blood vessels, and lymphatics.';
    } else if (/parotid/i.test(rawMeshName)) {
      locAr = 'الجهة الجانبية للوجه أمام الأذن وعلى امتداد القناة النكفية.';
      locEn = 'Lateral face anterior to the ear along the parotid duct.';
      fnAr = 'إفراز اللعاب المصلي الغني بإنزيم الأميليز لبدء هضم الكربوهيدرات وترطيب الفم.';
      fnEn = 'Secretes serous saliva rich in amylase to initiate carbohydrate digestion and lubricate the oral cavity.';
      strAr = 'فصوص غدية خارجية الإفراز محاطة بمحفظة ليفية مرتبطة بغدة النكفية الرئيسية.';
      strEn = 'Exocrine serous acinar lobules encapsulated adjacent to the main parotid gland.';
    } else if (layerId === 'muscular') {
      locAr = 'ضمن الجهاز العضلي الهيكلي، متصلة بالعظام والأربطة المحيطة.';
      locEn = 'Within the musculoskeletal compartment anchored to neighboring bone and fascia.';
      fnAr = 'توليد قوى الانقباض لتحريك المفاصل القريبة وتثبيت وضعية الجسم أثناء الحركة.';
      fnEn = 'Generates contractile tension to articulate adjacent joints and stabilize posture.';
      strAr = 'حزم من الألياف العضلية المخططة الإرادية محاطة بأغلفة ليفية وغنية بالتروية الدموية.';
      strEn = 'Bundles of striated voluntary myofibers wrapped in epimysium/perimysium with dense capillary supply.';
    } else if (layerId === 'ligaments') {
      locAr = 'يمتد بين العظام أو يحيط بالمفاصل والأوتار القريبة.';
      locEn = 'Spans between neighboring bones or stabilizes adjacent joints and tendons.';
      fnAr = 'تثبيت المفاصل ومنع الحركة الزائدة وتوزيع القوى الميكانيكية أثناء النشاط.';
      fnEn = 'Stabilizes joints, prevents excessive range of motion, and transmits mechanical load.';
      strAr = 'نسيج ضام ليفي كثيف منظم غني بألياف الكولاجين من النوع الأول.';
      strEn = 'Dense regular connective tissue rich in tightly aligned Type I collagen fibers.';
    } else if (layerId === 'nervous') {
      locAr = 'يتفرع ضمن مسار الجهاز العصبي نحو العضلات أو الجلد أو الأعضاء المستهدفة.';
      locEn = 'Courses along the peripheral or cranial neural pathway toward its target territory.';
      fnAr = 'نقل الإشارات الحسية أو الحركية بسرعة عالية للتنسيق بين الدماغ وأنسجة الجسم.';
      fnEn = 'Transmits sensory and/or motor action potentials for rapid neural coordination.';
      strAr = 'حزم محاور عصبية مغلفة بغمد الميالين وغلاف النسيج الضام العصبي (Epineurium).';
      strEn = 'Fascicles of myelinated and unmyelinated axons bound by connective tissue sheaths (epineurium).';
    }

    const parentOrgan = allOrgans.find((o) => o.system_id === sysId && o.model_3d && o.model_3d.available) || null;
    return {
      id: 'node_' + normalizeMeshName(rawMeshName).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''),
      system_id: sysId,
      isSynthesizedNode: true,
      rawNodeName: rawMeshName,
      name_ar: nameAr,
      name_en: cleanEn + sideEn,
      description_ar: `تركيب تشريحي مستقل ضمن أطلس Z-Anatomy الثلاثي الأبعاد (${cleanEn}${sideEn})؛ يمثل جزءاً فعلياً قابلاً للاستكشاف والعزل بدقة.`,
      description_en: `Independent 3D anatomical structure from the Z-Anatomy atlas (${cleanEn}${sideEn}); selectable and inspectable in situ.`,
      location_ar: locAr,
      location_en: locEn,
      function_ar: fnAr,
      function_en: fnEn,
      structure_ar: strAr,
      structure_en: strEn,
      substructures: [],
      related_system_ids: parentOrgan ? [parentOrgan.system_id] : [],
      model_3d: { available: true, layer: layerId, mesh_names: [rawMeshName] },
      sources: [
        { title: 'Z-Anatomy Open 3D Atlas / Terminologia Anatomica (TA2)', url: 'https://www.z-anatomy.com/' },
        { title: "Gray's Anatomy (42nd Edition)", url: 'https://www.elsevier.com/' }
      ]
    };
  }

  window.HumanAnatomyDB = {
    ensureLoaded,
    loadCustomDataset,
    validateOrgan,
    upsertOrgan,
    addOrgan,
    getDatabase: () => cachedDb,
    getSystems: () => (cachedDb ? cachedDb.systems : []),
    getSystemById: (id) => systemsById.get(id) || null,
    getAllOrgans: () => allOrgans,
    getOrganById: (id) => organsById.get(id) || null,
    getParent,
    getChildren,
    getParentChain,
    isAvailableForSex,
    getReferenceMetadata: () => (cachedDb ? cachedDb.reference_metadata || null : null),
    getReferenceParts: () => (cachedDb && Array.isArray(cachedDb.reference_parts) ? cachedDb.reference_parts : []),
    getReferencePartById: (id) => referencePartsById.get(id) || null,
    getRelationshipsForOrgan: (id) => relationsByOrganId.get(id) || [],
    findOrganByMeshName,
    resolveMeshScientificCard,
    normalizeMeshName,
    searchOrgans,
    getStats
  };
})();
