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
    'skeletal_001', 'skeletal_007', 'skeletal_013', 'skeletal_025',
    'muscular_001',
    'nervous_001', 'nervous_002', 'nervous_013', 'nervous_015',
    'digestive_001', 'digestive_008', 'digestive_011',
    'cardiovascular_001',
    'integumentary_002'
  ]);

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

  function findOrganByMeshName(rawMeshName, preferredLayerId) {
    if (!cachedDb || !rawMeshName) return null;
    const norm = normalizeMeshName(rawMeshName);
    let candidates = meshToOrgans.get(norm);

    if (!candidates || !candidates.length) {
      // Partial substring fallback for nodes with variant prefixes/suffixes
      for (const [key, list] of meshToOrgans.entries()) {
        if (norm.includes(key) || key.includes(norm)) {
          candidates = list;
          break;
        }
      }
    }

    if (!candidates || !candidates.length) return null;
    if (candidates.length === 1) return candidates[0];

    const ranked = [...candidates].sort((a, b) => {
      const aLayerMatch = preferredLayerId && a.model_3d && a.model_3d.layer === preferredLayerId ? 1 : 0;
      const bLayerMatch = preferredLayerId && b.model_3d && b.model_3d.layer === preferredLayerId ? 1 : 0;
      if (aLayerMatch !== bLayerMatch) return bLayerMatch - aLayerMatch;

      const aBroad = BROAD_ORGAN_IDS.has(a.id) ? 1 : 0;
      const bBroad = BROAD_ORGAN_IDS.has(b.id) ? 1 : 0;
      if (aBroad !== bBroad) return aBroad - bBroad;

      const aMeshCount = (a.model_3d && a.model_3d.mesh_names ? a.model_3d.mesh_names.length : 999);
      const bMeshCount = (b.model_3d && b.model_3d.mesh_names ? b.model_3d.mesh_names.length : 999);
      return aMeshCount - bMeshCount;
    });

    return ranked[0];
  }

  function searchOrgans(opts) {
    if (!cachedDb) return [];
    const options = opts || {};
    const q = normalizeSearchText(options.query || '');
    const sysFilter = options.systemId && options.systemId !== 'all' ? options.systemId : null;
    const only3D = Boolean(options.onlyWith3D);

    const results = [];
    for (const organ of allOrgans) {
      if (sysFilter && organ.system_id !== sysFilter) continue;
      if (only3D && !(organ.model_3d && organ.model_3d.available)) continue;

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
        organ.description_ar,
        organ.description_en,
        organ.location_ar,
        organ.location_en,
        organ.function_ar,
        organ.function_en,
        organ.structure_ar,
        organ.structure_en,
        subText,
        meshText
      ].join(' '));

      if (haystack.includes(q)) {
        results.push(organ);
      }
    }
    return results;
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
    getRelationshipsForOrgan: (id) => relationsByOrganId.get(id) || [],
    findOrganByMeshName,
    normalizeMeshName,
    searchOrgans,
    getStats
  };
})();
