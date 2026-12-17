// =========================================================================
// 3D Human Anatomy Atlas (Independent Multi-Layer 11-System Section)
// Real Z-Anatomy / BodyParts3D / NIH HuBMAP VH_F GLB Engine
// Full AR/EN + Light/Dark Theme + Male/Female Switch + Skin Explorer
// + Photorealistic Medical Anatomy Colors & PBR Materials
// + High-Performance Demand Rendering, Frustum Culling & Dev Diagnostics HUD
// =========================================================================
(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'bio_human_atlas_theme';

  // Photorealistic Medical Organ & Tissue Color Rules
  const ORGAN_COLOR_RULES = [
    { match: /liver|segment of liver/i, color: 0x782828, roughness: 0.40 },
    { match: /gallbladder|bile duct/i, color: 0x1e5631, roughness: 0.38 },
    { match: /lung|bronchus|trachea|pleura/i, color: 0xd1939b, roughness: 0.52 },
    { match: /stomach|oesophagus|duodenum|jejunum|colon|appendix|taenia|omentum|mesocolon/i, color: 0xd9826b, roughness: 0.48 },
    { match: /kidney|renal/i, color: 0x8a3036, roughness: 0.40 },
    { match: /bladder|ureter|urethra/i, color: 0xc8906e, roughness: 0.45 },
    { match: /pancreas/i, color: 0xd9bb76, roughness: 0.50 },
    { match: /thyroid|parathyroid/i, color: 0xb45309, roughness: 0.45 },
    { match: /suprarenal|adrenal/i, color: 0xd9a74a, roughness: 0.46 },
    { match: /adenohypophysis|neurohypophysis|pineal/i, color: 0xa855f7, roughness: 0.46 },
    { match: /thymus/i, color: 0xd97706, roughness: 0.46 },
    { match: /testis|epididymis|ductus|prostate|seminal|penis/i, color: 0xb56576, roughness: 0.48 },
    { match: /vh_f_.*(uterus|cervix|cervicovaginal|cornua|uterine_segment)/i, color: 0xbe185d, roughness: 0.44 },
    { match: /vh_f_.*ovary/i, color: 0xeab308, roughness: 0.44 },
    { match: /vh_f_.*(uterine_tube|fallopian|fibria)/i, color: 0xdb2777, roughness: 0.46 },
    { match: /vh_f_.*fat_/i, color: 0xfde047, roughness: 0.50 },
    { match: /vh_f_.*(mammary|lactiferous)/i, color: 0xf472b6, roughness: 0.46 },
    { match: /vh_f_.*(nipple|areola)/i, color: 0x9d174d, roughness: 0.48 },
    { match: /vh_f_.*suspensory_ligaments/i, color: 0xe2e8f0, roughness: 0.45 },
    { match: /pharynx|tongue|palate|uvula|gingiva|parotid|submandibular|sublingual|epiglottis|mucosa/i, color: 0xc96f73, roughness: 0.48 }
  ];

  // Ligament / Tendon / Capsule classifier inside /models/muscles.glb & /models/nervous_system.glb
  const LIGAMENT_NODE_REGEX = /(ligament|tendon|retinaculum|capsule|membrane|aponeurosis|linea alba)/i;
  const EXCLUDE_FASCIA_REGEX = /(fascia|bursa|fat pad|labrum)/i;

  // Male vs Female node classification in shared GLBs
  const MALE_PELVIS_REGEX = /^(Hip bone|Sacrum|Coccyx)/i;
  const MALE_REPRO_REGEX = /(testis|epididymis|ductus deferens|prostate|seminal gland|penis|glans penis|corpus cavernosum|corpus spongiosum)/i;

  const LAYER_CONFIGS = [
    { id: 'skeletal', color: '#e5dec9', hex: 0xe5dec9, roughness: 0.55, glb: '/models/skeleton.glb', femalePelvisGlb: '/models/female_pelvis.glb', defaultVisible: true, available: true },
    { id: 'muscular', color: '#a83238', hex: 0xa83238, roughness: 0.52, glb: '/models/muscles.glb', defaultVisible: false, available: true },
    { id: 'nervous', color: '#e2b6c7', hex: 0xe2b6c7, roughness: 0.42, glb: '/models/nerves.glb', defaultVisible: false, available: true },
    { id: 'organs', color: '#d9826b', hex: 0xd9826b, roughness: 0.48, glb: '/models/organs.glb', femaleReproGlb: '/models/female_reproductive.glb', defaultVisible: false, available: true },
    { id: 'ligaments', color: '#dfd6be', hex: 0xdfd6be, roughness: 0.42, glb: '/models/muscles.glb', defaultVisible: false, available: true },
    { id: 'cardiovascular', color: '#dc2626', hex: 0xdc2626, roughness: 0.34, glb: '/models/cardiovascular.glb', defaultVisible: false, available: true },
    { id: 'vessels', color: '#86efac', hex: 0x86efac, roughness: 0.40, glb: '/models/lymphatic.glb', defaultVisible: false, available: true },
    { id: 'skin', color: '#d5a083', hex: 0xd5a083, roughness: 0.62, glb: '/models/male_skin.glb', femaleGlb: '/models/female_skin.glb', hypodermisMaleGlb: '/models/male_hypodermis.glb', hypodermisFemaleGlb: '/models/female_hypodermis.glb', defaultVisible: false, available: true }
  ];

  // Bilingual UI Copy
  const UI_COPY = {
    ar: {
      brandTitle: 'أطلس التشريح البشري ثلاثي الأبعاد',
      brandSubtitle: 'نظام تشريحي متكامل • 11 جهازاً حيوياً',
      backMainAtlas: 'الأطلس المنهجي',
      navExplorer: 'المستكشف 3D',
      navSystems: 'الأجهزة الـ 11',
      navReference: 'المرجع التشريحي',
      themeLightTip: 'التبديل للوضع النهاري السريري',
      themeDarkTip: 'التبديل للوضع الليلي التشريحي',
      langBtnLabel: 'EN',
      sexTitle: 'نوع الجسم',
      sexMaleShort: 'رجل',
      sexFemaleShort: 'امرأة',
      sexMaleBtn: 'جسم رجل',
      sexFemaleBtn: 'جسم امرأة',
      sexMaleBadge: 'Male (Z-Anatomy)',
      sexFemaleBadge: 'Female (NIH VH_F)',
      layersTitle: 'طبقات الجسم التشريحية (8)',
      skinPanelTitle: 'مستكشف طبقات الجلد',
      skinEpidermis: 'البشرة',
      skinDermis: 'الأدمة',
      skinHypodermis: 'تحت الجلد',
      skinOpacityLabel: 'شفافية الجلد',
      skinSolidLabel: 'كامل 100%',
      skinTranslucentLabel: 'شفاف 62%',
      searchPlaceholder: 'ابحث عن عضو، عظمة، عضلة، عصب...',
      searchNoResult: 'لا توجد نتائج مطابقة في قاعدة البيانات.',
      showAllLayers: 'إظهار الكل',
      hideAllLayers: 'إخفاء الكل',
      xrayMode: 'أشعة سينية',
      resetView: 'إعادة الضبط',
      camFront: 'أمامي',
      camBack: 'خلفي',
      camRight: 'أيمن',
      camLeft: 'أيسر',
      camZoomIn: 'تكبير',
      camZoomOut: 'تصغير',
      camRotate: 'دوران 360°',
      statusReady: 'المجسم التشريحي التفاعلي جاهز • انقر على أي جزء للفحص',
      statusSwitchedMale: 'تم التبديل إلى مجسم جسم الرجل (الحوض والجهاز التناسلي والجلد الذكري)',
      statusSwitchedFemale: 'تم التبديل إلى مجسم جسم المرأة (الحوض الأنثوي والرحم والمبايض والثديين والجلد)',
      statusLoadingDb: 'جاري تحميل قاعدة البيانات التشريحية...',
      statusLoadingLayer: 'جاري تحميل طبقة {layer} ({pct}%)...',
      statusErrorLayer: 'تعذر تحميل طبقة {layer}. تحقق من الاتصال وأعد المحاولة.',
      statusSkinHypoNote: 'تظهر لحمة النسيج الدهني تحت الجلد (Hypodermis) فوق عضلات البطن بوضوح تشريحي.',
      statusSkinDermisNote: 'عرض طبقة الأدمة التفاعلية الوسطى بين البشرة السطحية والنسيج تحت الجلد.',
      retryBtn: 'إعادة المحاولة',
      badge3D: '3D تفاعلي',
      badgeDataOnly: 'بيانات مرجعية',
      quickOpenDetail: 'فتح الصفحة التشريحية الكاملة',
      quickIsolate: 'عزل في 3D',
      quickUnisolate: 'إلغاء العزل',
      quickHidePart: 'إخفاء الجزء',
      quickShowPart: 'إظهار الجزء',
      restoreHiddenParts: 'إظهار الأجزاء المخفية',
      quickFocus: 'تركيز الكاميرا',
      quickClear: 'إلغاء التحديد',
      systemsHeroTitle: 'أجهزة جسم الإنسان الأحد عشر',
      systemsHeroDesc: 'استكشف جميع أجهزة الجسم البشري و{count} تركيباً تشريحياً بالتفصيل العلمي الثنائي اللغة مع الربط المباشر بالمجسم ثلاثي الأبعاد.',
      filterAllSystems: 'جميع الأجهزة',
      only3DFilter: 'المتاحة في 3D فقط',
      organsCountSuffix: 'عضو / تركيب',
      openIn3D: 'عرض في المجسم 3D',
      no3DAvailableBadge: 'موثق علمياً (دون مجسم محلي)',
      detailBack: 'العودة',
      detailDescription: 'الوصف التشريحي الشامل',
      detailLocation: 'الموقع التشريحي الدقيق',
      detailFunction: 'الوظيفة الفسيولوجية',
      detailStructure: 'التركيب التشريحي والنسيجي',
      detailSubstructures: 'التراكيب والأجزاء الفرعية',
      detailOrigin: 'المنشأ العضلي (Origin)',
      detailInsertion: 'الارتكاز العضلي (Insertion)',
      detailPathway: 'المسار والتفرع (Pathway)',
      detailRelations: 'العلاقات التشريحية والوظيفية بين الأجهزة',
      detailRelatedSystems: 'الأجهزة المرتبطة',
      detailModelInfo: 'تغطية المجسم ثلاثي الأبعاد',
      detailModelIdLabel: 'معرّف المجسم 3D',
      detailSources: 'المصادر العلمية المرجعية للتركيب',
      detailLevelLabel: 'المستوى التعليمي',
      detailIdLabel: 'المعرف المرجعي',
      refPositionTitle: 'الوضع التشريحي القياسي والمستويات',
      refPlanesTitle: 'المستويات التشريحية الثلاثة',
      refDirectionsTitle: 'مصطلحات الاتجاه التشريحية',
      refOrganizationTitle: 'مستويات التنظيم الحيوي في جسم الإنسان',
      refAuditTitle: 'تقرير فحص واكتمال مجسمات 3D (Model Completeness Audit)',
      refAuditMicroTitle: 'تراكيب مجهرية وخلوية موثقة علمياً دون مجسم عياني مستقل',
      refSourcesTitle: 'المصادر العلمية المعتمدة وتراخيص المجسمات',
      refDisclaimerTitle: 'تنبيه علمي ومنهجي',
      layers: {
        skeletal: 'الهيكل العظمي',
        muscular: 'العضلات',
        nervous: 'الأعصاب والدماغ',
        organs: 'الأعضاء والغدد',
        ligaments: 'الأربطة والأوتار',
        cardiovascular: 'القلب والأوعية الدموية',
        vessels: 'الجهاز الليمفاوي والعقد',
        skin: 'الجلد وطبقاته'
      }
    },
    en: {
      brandTitle: '3D Human Anatomy Atlas',
      brandSubtitle: 'Complete Anatomical System • 11 Organ Systems',
      backMainAtlas: 'Curriculum Atlas',
      navExplorer: '3D Explorer',
      navSystems: '11 Systems',
      navReference: 'Anatomical Reference',
      themeLightTip: 'Switch to Clinical Light Mode',
      themeDarkTip: 'Switch to Dark Studio Mode',
      langBtnLabel: 'عربي',
      sexTitle: 'Body Model',
      sexMaleShort: 'Male',
      sexFemaleShort: 'Female',
      sexMaleBtn: 'Male Body',
      sexFemaleBtn: 'Female Body',
      sexMaleBadge: 'Male (Z-Anatomy)',
      sexFemaleBadge: 'Female (NIH VH_F)',
      layersTitle: 'Anatomical Body Layers (8)',
      skinPanelTitle: 'Skin Layer Explorer',
      skinEpidermis: 'Epidermis',
      skinDermis: 'Dermis',
      skinHypodermis: 'Hypodermis',
      skinOpacityLabel: 'Skin Opacity',
      skinSolidLabel: 'Solid 100%',
      skinTranslucentLabel: 'Sheer 62%',
      searchPlaceholder: 'Search organ, bone, muscle, nerve, or ID...',
      searchNoResult: 'No matching structures found in the database.',
      showAllLayers: 'Show All',
      hideAllLayers: 'Hide All',
      xrayMode: 'X-Ray',
      resetView: 'Reset View',
      camFront: 'Front',
      camBack: 'Back',
      camRight: 'Right',
      camLeft: 'Left',
      camZoomIn: 'Zoom In',
      camZoomOut: 'Zoom Out',
      camRotate: '360° Spin',
      statusReady: 'Interactive 3D Human Body Ready • Click any structure to inspect',
      statusSwitchedMale: 'Switched to Male Body Model (Male pelvis, reproductive organs & full skin)',
      statusSwitchedFemale: 'Switched to Female Body Model (NIH VH_F pelvis, uterus, ovaries, mammary glands & skin)',
      statusLoadingDb: 'Loading bilingual anatomy database...',
      statusLoadingLayer: 'Loading {layer} layer ({pct}%)...',
      statusErrorLayer: 'Failed to load {layer} layer. Check your connection and retry.',
      statusSkinHypoNote: 'Subcutaneous abdominal adipose tissue (Hypodermis) is visible beneath the translucent skin envelope.',
      statusSkinDermisNote: 'Interactive Dermis mid-layer view between outer Epidermis and deeper Hypodermis.',
      retryBtn: 'Retry',
      badge3D: 'Interactive 3D',
      badgeDataOnly: 'Reference Data',
      quickOpenDetail: 'Open Full Structure Page',
      quickIsolate: 'Isolate 3D',
      quickUnisolate: 'Show All Meshes',
      quickHidePart: 'Hide Part',
      quickShowPart: 'Show Part',
      restoreHiddenParts: 'Show Hidden Parts',
      quickFocus: 'Focus Camera',
      quickClear: 'Deselect',
      systemsHeroTitle: 'The 11 Human Organ Systems',
      systemsHeroDesc: 'Browse all 11 systems and {count} anatomical structures in full bilingual detail with direct 3D mesh inspection.',
      filterAllSystems: 'All Systems',
      only3DFilter: '3D Mapped Only',
      organsCountSuffix: 'structures',
      openIn3D: 'Inspect in 3D',
      no3DAvailableBadge: 'Reference Anatomy (No Local GLB)',
      detailBack: 'Back',
      detailDescription: 'Anatomical Summary',
      detailLocation: 'Exact Anatomical Location',
      detailFunction: 'Physiological Function',
      detailStructure: 'Macro & Microscopic Structure',
      detailSubstructures: 'Substructures & Divisions',
      detailOrigin: 'Muscle Origin',
      detailInsertion: 'Muscle Insertion',
      detailPathway: 'Anatomical Pathway',
      detailRelations: 'Cross-System Anatomical Relationships',
      detailRelatedSystems: 'Related Systems',
      detailModelInfo: '3D Model Coverage',
      detailModelIdLabel: '3D Model ID',
      detailSources: 'Verified Scientific Sources',
      detailLevelLabel: 'Educational Level',
      detailIdLabel: 'Anatomy ID',
      refPositionTitle: 'Standard Anatomical Position & Planes',
      refPlanesTitle: 'Three Primary Anatomical Planes',
      refDirectionsTitle: 'Anatomical Directional Terms',
      refOrganizationTitle: 'Structural Levels of Organization',
      refAuditTitle: '3D Model Completeness Audit Report',
      refAuditMicroTitle: 'Microscopic / Cellular Items Documented Scientifically (No Macroscopic Mesh)',
      refSourcesTitle: 'Verified Scientific References & 3D Attributions',
      refDisclaimerTitle: 'Educational Notice',
      layers: {
        skeletal: 'Skeletal',
        muscular: 'Muscular',
        nervous: 'Nervous & Brain',
        organs: 'Viscera & Glands',
        ligaments: 'Ligaments & Tendons',
        cardiovascular: 'Heart & Vessels',
        vessels: 'Lymphatic & Nodes',
        skin: 'Skin & Hypodermis'
      }
    }
  };

  const state = {
    isOpen: false,
    view: 'explorer', // 'explorer' | 'systems' | 'reference'
    previousView: 'explorer',
    bodySex: 'male', // 'male' | 'female'
    skinSubLayer: 'epidermis', // 'epidermis' | 'dermis' | 'hypodermis'
    skinOpacity: 0.62,
    theme: (function () {
      try {
        return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
      } catch (_) {
        return 'dark';
      }
    })(),
    dbLoaded: false,
    auditReport: null,
    selectedOrganId: null,
    detailModalOrganId: null,
    searchQuery: '',
    systemsFilter: 'all',
    only3DFilter: false,
    isIsolated: false,
    isXray: false,
    autoRotate: false,
    mobileLayersOpen: false,
    hiddenOrganIds: new Set(),
    layerVisibility: {
      skeletal: true,
      muscular: false,
      nervous: false,
      organs: false,
      ligaments: false,
      cardiovascular: false,
      vessels: false,
      skin: false
    },
    layerStatus: {}, // id -> 'idle' | 'loading' | 'ready' | 'error'
    loadedSexExtras: new Set()
  };

  // Three.js Engine state & Developer Diagnostics Metrics
  let scene = null;
  let camera = null;
  let renderer = null;
  let controls = null;
  let rootGroup = null;
  let resizeObserver = null;
  let animFrameId = null;
  let lastFrameTime = 0;
  let cameraTween = null;
  let needsRender = true;
  let isSoftwareGl = false;
  let engineInitialized = false;

  const perfMetrics = {
    frameCount: 0,
    lastFpsUpdate: 0,
    currentFps: 60,
    lastFrameDuration: 1.2,
    loadTimeMs: 240,
    interactionLatencyMs: 2
  };

  // GLB fetch cache & layer groups
  let gltfLoaderInstance = null;
  let dracoLoaderInstance = null;
  function getGltfLoader() {
    if (gltfLoaderInstance) return gltfLoaderInstance;
    if (typeof THREE === 'undefined' || !THREE.GLTFLoader) return null;
    gltfLoaderInstance = new THREE.GLTFLoader();
    if (THREE.DRACOLoader) {
      dracoLoaderInstance = new THREE.DRACOLoader();
      dracoLoaderInstance.setDecoderPath('/libs/draco/gltf/');
      gltfLoaderInstance.setDRACOLoader(dracoLoaderInstance);
    }
    return gltfLoaderInstance;
  }

  const glbCache = new Map(); // url -> Promise<THREE.Group>
  const layerGroups = new Map(); // layerId -> THREE.Group
  const layerMeshes = new Map(); // layerId -> THREE.Mesh[]
  let sharedTransform = null; // { scale: number, offset: THREE.Vector3 } from skeleton.glb
  let highlightedMeshes = [];

  function getLang() {
    if (window.i18n && typeof window.i18n.getLang === 'function') {
      return window.i18n.getLang() === 'en' ? 'en' : 'ar';
    }
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }

  function copy() {
    return UI_COPY[getLang()] || UI_COPY.ar;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function localizeField(obj, fieldBase) {
    if (!obj) return '';
    const lang = getLang();
    return obj[fieldBase + '_' + lang] || obj[fieldBase + '_ar'] || obj[fieldBase + '_en'] || '';
  }

  function el(id) {
    return document.getElementById(id);
  }

  function setStatusPill(text, isError) {
    const pill = el('ha-status-text');
    const dot = el('ha-status-dot');
    const retryBtn = el('ha-status-retry');
    if (pill) pill.textContent = text || '';
    if (dot) {
      dot.className = 'w-2 h-2 rounded-full shrink-0 ' + (isError ? 'bg-rose-500 animate-pulse' : 'bg-emerald-400');
    }
    if (retryBtn) {
      if (isError) retryBtn.classList.remove('hidden');
      else retryBtn.classList.add('hidden');
    }
  }

  // =========================================================================
  // Theme & Language Application
  // =========================================================================
  function applyTheme() {
    const sec = el('human-anatomy-atlas-section');
    if (!sec) return;
    sec.setAttribute('data-atlas-theme', state.theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, state.theme);
    } catch (_) {}

    if (scene) {
      scene.background = null;
      requestRender();
    }

    const themeBtn = el('ha-theme-toggle');
    const c = copy();
    if (themeBtn) {
      themeBtn.setAttribute('title', state.theme === 'dark' ? c.themeLightTip : c.themeDarkTip);
      themeBtn.innerHTML = state.theme === 'dark'
        ? '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>'
        : '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
    }
  }

  function applyTexts() {
    const sec = el('human-anatomy-atlas-section');
    if (!sec) return;
    const c = copy();
    const lang = getLang();
    sec.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');

    const mapText = {
      'ha-brand-title': c.brandTitle,
      'ha-brand-subtitle': c.brandSubtitle,
      'ha-back-label': c.backMainAtlas,
      'ha-nav-explorer-label': c.navExplorer,
      'ha-nav-systems-label': c.navSystems,
      'ha-nav-reference-label': c.navReference,
      'ha-lang-label': c.langBtnLabel,
      'ha-sex-title': c.sexTitle,
      'ha-sex-male-hdr': c.sexMaleShort,
      'ha-sex-female-hdr': c.sexFemaleShort,
      'ha-sex-male-btn': c.sexMaleBtn,
      'ha-sex-female-btn': c.sexFemaleBtn,
      'ha-sex-active-badge': state.bodySex === 'female' ? c.sexFemaleBadge : c.sexMaleBadge,
      'ha-layers-title': c.layersTitle,
      'ha-skin-panel-title': c.skinPanelTitle,
      'ha-skin-epidermis-btn': c.skinEpidermis,
      'ha-skin-dermis-btn': c.skinDermis,
      'ha-skin-hypodermis-btn': c.skinHypodermis,
      'ha-skin-opacity-label': c.skinOpacityLabel,
      'ha-btn-show-all-label': c.showAllLayers,
      'ha-btn-hide-all-label': c.hideAllLayers,
      'ha-btn-xray-label': c.xrayMode,
      'ha-btn-reset-label': c.resetView,
      'ha-cam-front-label': c.camFront,
      'ha-cam-back-label': c.camBack,
      'ha-cam-right-label': c.camRight,
      'ha-cam-left-label': c.camLeft,
      'ha-cam-rotate-label': c.camRotate,
      'ha-status-retry-label': c.retryBtn,
      'ha-mobile-layers-label': c.layersTitle
    };
    for (const [id, text] of Object.entries(mapText)) {
      const node = el(id);
      if (node) node.textContent = text;
    }

    const searchInput = el('ha-search-input');
    if (searchInput) searchInput.placeholder = c.searchPlaceholder;

    updateBodySexUI();
    updateSkinPanelUI();
    renderLayerButtons();
    renderSearchResults();
    renderQuickCard();

    if (state.view === 'systems') renderSystemsAtlas();
    if (state.view === 'reference') renderReferenceView();
    if (state.detailModalOrganId) renderDetailModal(state.detailModalOrganId);

    applyTheme();
  }

  // =========================================================================
  // Three.js Engine Initialization, Demand Rendering & Dev HUD
  // =========================================================================
  function clampCameraAndTarget() {
    if (!camera || !controls) return;
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -0.45, 0.45);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, -1.04, 1.04);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -0.35, 0.35);

    const offset = camera.position.clone().sub(controls.target);
    const dist = offset.length();
    if (dist < controls.minDistance) {
      if (dist < 1e-4) offset.set(0, 0, 1);
      offset.normalize().multiplyScalar(controls.minDistance);
      camera.position.copy(controls.target).add(offset);
    } else if (dist > controls.maxDistance) {
      offset.normalize().multiplyScalar(controls.maxDistance);
      camera.position.copy(controls.target).add(offset);
    }
  }

  function requestRender() {
    needsRender = true;
    if (state.isOpen && !animFrameId) {
      lastFrameTime = performance.now();
      animFrameId = window.requestAnimationFrame(renderLoop);
    }
  }

  function updateHudDom() {
    const hud = el('ha-perf-hud');
    if (!hud || hud.classList.contains('hidden')) return;

    const fpsEl = el('hud-fps');
    const ftEl = el('hud-frametime');
    const dcEl = el('hud-drawcalls');
    const triEl = el('hud-tris');
    const texEl = el('hud-textures');
    const geoEl = el('hud-geoms');
    const ltEl = el('hud-loadtime');
    const latEl = el('hud-latency');

    if (fpsEl) fpsEl.textContent = String(perfMetrics.currentFps);
    if (ftEl) ftEl.textContent = perfMetrics.lastFrameDuration.toFixed(1) + 'ms';
    if (renderer && renderer.info) {
      if (dcEl) dcEl.textContent = String(renderer.info.render.calls);
      if (triEl) triEl.textContent = renderer.info.render.triangles.toLocaleString();
      if (texEl) texEl.textContent = String(renderer.info.memory.textures);
      if (geoEl) geoEl.textContent = String(renderer.info.memory.geometries);
    }
    if (ltEl) ltEl.textContent = perfMetrics.loadTimeMs + 'ms';
    if (latEl) latEl.textContent = perfMetrics.interactionLatencyMs + 'ms';
  }

  function renderLoop(now) {
    animFrameId = null;
    if (!state.isOpen || !renderer || !scene || !camera) return;

    const t0 = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - (lastFrameTime || now)) / 1000));
    lastFrameTime = now;

    let keepGoing = false;

    if (cameraTween) {
      const elapsed = now - cameraTween.startTime;
      const t = Math.min(1, elapsed / cameraTween.duration);
      const ease = 1 - Math.pow(1 - t, 5);
      camera.position.lerpVectors(cameraTween.startPos, cameraTween.endPos, ease);
      if (controls) {
        controls.target.lerpVectors(cameraTween.startTarget, cameraTween.endTarget, ease);
      }
      needsRender = true;
      if (t >= 1) cameraTween = null;
      else keepGoing = true;
    }

    if (controls) {
      controls.autoRotate = Boolean(state.autoRotate);
      controls.dampingFactor = isSoftwareGl ? Math.min(0.14, dt * 3.8) : 0.05;
      const changed = controls.update();
      clampCameraAndTarget();
      if (changed || state.autoRotate) {
        needsRender = true;
        keepGoing = true;
      }
    }

    if (needsRender || state.autoRotate || cameraTween) {
      needsRender = false;
      renderer.render(scene, camera);
    }

    const t1 = performance.now();
    perfMetrics.lastFrameDuration = t1 - t0;
    perfMetrics.frameCount++;
    if (now - perfMetrics.lastFpsUpdate >= 500) {
      perfMetrics.currentFps = Math.round((perfMetrics.frameCount * 1000) / (now - perfMetrics.lastFpsUpdate));
      perfMetrics.frameCount = 0;
      perfMetrics.lastFpsUpdate = now;
      updateHudDom();
    }

    if (keepGoing || state.autoRotate || cameraTween || (controls && controls.state !== -1)) {
      animFrameId = window.requestAnimationFrame(renderLoop);
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (animFrameId) {
          window.cancelAnimationFrame(animFrameId);
          animFrameId = null;
        }
      } else if (state.isOpen) {
        requestRender();
      }
    });
  }

  function initThreeEngine() {
    if (engineInitialized) return;
    const container = el('ha-canvas-container');
    if (!container || typeof THREE === 'undefined') return;

    const width = Math.max(300, container.clientWidth || window.innerWidth);
    const height = Math.max(300, container.clientHeight || window.innerHeight);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, width / height, 0.03, 50);
    camera.position.set(0, 0.12, 2.95);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });

    try {
      const gl = renderer.getContext();
      const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
      const rName = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
      isSoftwareGl = /SwiftShader|llvmpipe|Software Rasterizer/i.test(String(rName || ''));
    } catch (_) {
      isSoftwareGl = false;
    }

    const dprCap = isSoftwareGl ? 1.25 : (window.innerWidth < 768 ? 1.5 : 2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setSize(width, height);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    renderer.domElement.className = 'w-full h-full block outline-none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Three-point clinical studio lighting for photorealistic soft shadows and tissue depth
    const hemi = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.12);
    keyLight.position.set(2.5, 3.4, 3.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbae6fd, 0.52);
    fillLight.position.set(-2.8, 1.2, 2.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(0, 2.4, -3.2);
    scene.add(rimLight);

    rootGroup = new THREE.Group();
    scene.add(rootGroup);

    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.rotateSpeed = 1.0;
      controls.zoomSpeed = 1.0;
      controls.panSpeed = 0.85;
      controls.screenSpacePanning = true;
      controls.minDistance = 0.42;
      controls.maxDistance = 4.6;
      controls.minPolarAngle = 0.08;
      controls.maxPolarAngle = Math.PI * 0.96;
      controls.target.set(0, 0.04, 0);
      controls.autoRotateSpeed = 1.4;
      if (THREE.TOUCH) {
        controls.touches = {
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN
        };
      }
      controls.addEventListener('start', () => {
        cameraTween = null;
        if (renderer) {
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.0));
        }
        requestRender();
      });
      controls.addEventListener('change', () => {
        requestRender();
      });
      controls.addEventListener('end', () => {
        if (renderer) {
          const dprCap = isSoftwareGl ? 1.25 : (window.innerWidth < 768 ? 1.35 : 1.75);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
        }
        requestRender();
      });
    }

    renderer.domElement.style.touchAction = 'none';

    const raycaster = new THREE.Raycaster();
    const pointerDownPos = { x: 0, y: 0, time: 0 };

    renderer.domElement.addEventListener('pointerdown', (e) => {
      pointerDownPos.x = e.clientX;
      pointerDownPos.y = e.clientY;
      pointerDownPos.time = Date.now();
      if (renderer.domElement.setPointerCapture) {
        try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    renderer.domElement.addEventListener('pointerup', (e) => {
      if (renderer.domElement.releasePointerCapture) {
        try { renderer.domElement.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      const interactionMs = Date.now() - pointerDownPos.time;
      perfMetrics.interactionLatencyMs = interactionMs;
      if (Math.hypot(dx, dy) > 6 || interactionMs > 450) return;

      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);

      const pickable = [];
      for (const cfg of LAYER_CONFIGS) {
        if (!state.layerVisibility[cfg.id]) continue;
        const grp = layerGroups.get(cfg.id);
        if (!grp || !grp.visible) continue;
        const list = layerMeshes.get(cfg.id) || [];
        for (const m of list) {
          if (m.visible && !m.userData.nonPickableWhenGhost) pickable.push(m);
        }
      }

      const hits = raycaster.intersectObjects(pickable, false);
      if (hits.length > 0) {
        handleMeshClick(hits[0].object);
      }
    });

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      setStatusPill(getLang() === 'en' ? 'WebGL paused temporarily...' : 'تم إيقاف WebGL مؤقتاً...', true);
    });
    renderer.domElement.addEventListener('webglcontextrestored', () => {
      setStatusPill(copy().statusReady, false);
      requestRender();
    });

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (!renderer || !camera || !container) return;
        const w = Math.max(240, container.clientWidth);
        const h = Math.max(240, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      });
      resizeObserver.observe(container);
    }

    engineInitialized = true;
    requestRender();
  }

  function loadRawGLB(url, layerNameForStatus) {
    if (glbCache.has(url)) return glbCache.get(url);
    const loader = getGltfLoader();
    if (!loader) return Promise.reject(new Error('GLTFLoader unavailable'));

    const tStart = performance.now();
    const p = new Promise((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          perfMetrics.loadTimeMs = Math.round(performance.now() - tStart);
          resolve(gltf.scene);
        },
        (xhr) => {
          if (xhr && xhr.total > 0) {
            const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
            setStatusPill(
              copy().statusLoadingLayer
                .replace('{layer}', layerNameForStatus)
                .replace('{pct}', String(pct)),
              false
            );
          }
        },
        (err) => {
          glbCache.delete(url);
          reject(err || new Error('Failed to load GLB: ' + url));
        }
      );
    });

    glbCache.set(url, p);
    return p;
  }

  function computeSharedReferenceTransform(skeletonRoot) {
    skeletonRoot.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(skeletonRoot);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1.7;
    const targetHeight = 2.05;
    const scale = targetHeight / maxDim;
    const offset = center.clone().multiplyScalar(-scale);
    sharedTransform = { scale, offset };
  }

  // Photorealistic Medical Tissue Style Mapper
  function getTissueStyleForNode(layerId, meshName, defaultCfg, extraOpts) {
    const opts = extraOpts || {};

    if (layerId === 'skeletal') {
      if (/cartilage|costal/i.test(meshName)) return { color: 0xdbeafe, roughness: 0.38 };
      if (/teeth|tooth/i.test(meshName)) return { color: 0xfaf5ed, roughness: 0.42 };
      return { color: 0xe5dec9, roughness: 0.55 };
    }

    if (layerId === 'muscular') {
      return { color: 0xa83238, roughness: 0.52 };
    }

    if (layerId === 'ligaments') {
      if (/tendon|aponeurosis|retinaculum/i.test(meshName)) return { color: 0xe2dec9, roughness: 0.40 };
      if (/fascia|membrane|capsule/i.test(meshName)) return { color: 0xe5e7eb, roughness: 0.45, transparent: true, opacity: 0.82 };
      return { color: 0xdfd6be, roughness: 0.42 };
    }

    if (layerId === 'nervous') {
      if (/brain|cerebrum|cerebellum|pons|medulla|spinal cord/i.test(meshName)) return { color: 0xe2b6c7, roughness: 0.42 };
      return { color: 0xfacc15, roughness: 0.40 };
    }

    if (layerId === 'organs') {
      for (const rule of ORGAN_COLOR_RULES) {
        if (rule.match.test(meshName)) {
          return { color: rule.color, roughness: rule.roughness };
        }
      }
      return { color: 0xd9826b, roughness: 0.48 };
    }

    if (layerId === 'cardiovascular') {
      if (/(valve|leaflet)/i.test(meshName)) return { color: 0xf1f5f9, roughness: 0.30 };
      if (/(atrium|ventricle|papillary muscle)/i.test(meshName) && !/vein|artery/i.test(meshName)) {
        return { color: 0x9f1239, roughness: 0.38 };
      }
      if (/pulmonary trunk|pulmonary artery|(lobar|segmental|apical|basal|lingular|posterior|anterior|lateral|medial) artery of (right|left) lung/i.test(meshName)) {
        return { color: 0x2563eb, roughness: 0.38 };
      }
      if (/pulmonary vein|vein of (right|left) lung/i.test(meshName)) {
        return { color: 0xdc2626, roughness: 0.34 };
      }
      if (/(vein|vena cava|sinus|venous)/i.test(meshName)) {
        return { color: 0x1d4ed8, roughness: 0.38 };
      }
      return { color: 0xdc2626, roughness: 0.34 };
    }

    if (layerId === 'vessels') {
      if (/^Spleen$/i.test(meshName)) return { color: 0x7e22ce, roughness: 0.42 };
      if (/thymus/i.test(meshName)) return { color: 0xd97706, roughness: 0.46 };
      if (/tonsil/i.test(meshName)) return { color: 0xe11d48, roughness: 0.44 };
      if (/node/i.test(meshName)) return { color: 0xdca5a5, roughness: 0.42 };
      return { color: 0x86efac, roughness: 0.40, transparent: true, opacity: 0.78 };
    }

    if (layerId === 'skin') {
      if (opts.skinRole === 'hypodermis') {
        return { color: 0xfacc15, roughness: 0.48 };
      }
      return { color: opts.sex === 'female' ? 0xdeb89e : 0xd5a083, roughness: 0.62 };
    }

    return { color: defaultCfg.hex, roughness: defaultCfg.roughness };
  }

  function collectMeshesFromSource(sourceScene, filterFn) {
    sourceScene.updateMatrixWorld(true);
    const collected = [];
    sourceScene.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry) return;
      const nodeName = obj.name || (obj.parent && obj.parent.name) || '';
      if (filterFn && !filterFn(nodeName, obj)) return;
      collected.push({ srcMesh: obj, nodeName });
    });
    return collected;
  }

  function createCloneMesh(layerId, src, name, cfg, extraUserData) {
    const extra = extraUserData || {};
    const style = getTissueStyleForNode(layerId, name, cfg, extra);
    const mat = new THREE.MeshStandardMaterial({
      color: style.color,
      roughness: style.roughness,
      metalness: style.metalness !== undefined ? style.metalness : 0.03,
      transparent: Boolean(style.transparent),
      opacity: style.opacity !== undefined ? style.opacity : 1.0,
      side: THREE.DoubleSide
    });
    if (layerId === 'skin') {
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -1;
      mat.polygonOffsetUnits = -1;
    }

    const clone = new THREE.Mesh(src.geometry, mat);
    clone.name = name;
    clone.frustumCulled = true; // GPU frustum culling for peak performance
    clone.applyMatrix4(src.matrixWorld);

    const organ = window.HumanAnatomyDB
      ? window.HumanAnatomyDB.findOrganByMeshName(name, layerId)
      : null;

    clone.userData = Object.assign({
      layerId,
      rawNodeName: name,
      normName: window.HumanAnatomyDB ? window.HumanAnatomyDB.normalizeMeshName(name) : name.toLowerCase(),
      anatomyId: organ ? organ.id : null,
      baseColor: style.color,
      baseRoughness: style.roughness,
      sex: extra.sex || 'both',
      skinRole: extra.skinRole || null
    }, extra);

    return clone;
  }

  async function appendFemalePelvisIfNeeded() {
    const key = 'skeletal_female';
    if (state.loadedSexExtras.has(key) || !layerGroups.has('skeletal')) return;
    state.loadedSexExtras.add(key);
    try {
      const pelvisScene = await loadRawGLB('/models/female_pelvis.glb', copy().layers.skeletal);
      const cfg = LAYER_CONFIGS.find((l) => l.id === 'skeletal');
      const grp = layerGroups.get('skeletal');
      const list = layerMeshes.get('skeletal') || [];
      const items = collectMeshesFromSource(pelvisScene);
      for (const item of items) {
        const clone = createCloneMesh('skeletal', item.srcMesh, item.nodeName, cfg, { sex: 'female' });
        grp.add(clone);
        list.push(clone);
      }
      requestRender();
    } catch (err) {
      state.loadedSexExtras.delete(key);
      console.error('[HumanAnatomyAtlas] Female pelvis load failed:', err);
    }
  }

  async function appendFemaleReproIfNeeded() {
    const key = 'organs_female';
    if (state.loadedSexExtras.has(key) || !layerGroups.has('organs')) return;
    state.loadedSexExtras.add(key);
    try {
      const reproScene = await loadRawGLB('/models/female_reproductive.glb', copy().layers.organs);
      const cfg = LAYER_CONFIGS.find((l) => l.id === 'organs');
      const grp = layerGroups.get('organs');
      const list = layerMeshes.get('organs') || [];
      const items = collectMeshesFromSource(reproScene);
      for (const item of items) {
        const clone = createCloneMesh('organs', item.srcMesh, item.nodeName, cfg, { sex: 'female' });
        grp.add(clone);
        list.push(clone);
      }
      requestRender();
    } catch (err) {
      state.loadedSexExtras.delete(key);
      console.error('[HumanAnatomyAtlas] Female reproductive load failed:', err);
    }
  }

  async function ensureSkinSexModelsLoaded(sex) {
    const key = 'skin_' + sex;
    if (state.loadedSexExtras.has(key) || !layerGroups.has('skin')) return;
    state.loadedSexExtras.add(key);
    const cfg = LAYER_CONFIGS.find((l) => l.id === 'skin');
    const grp = layerGroups.get('skin');
    const list = layerMeshes.get('skin') || [];
    const label = copy().layers.skin;

    const skinUrl = sex === 'female' ? cfg.femaleGlb : cfg.glb;
    const hypoUrl = sex === 'female' ? cfg.hypodermisFemaleGlb : cfg.hypodermisMaleGlb;

    try {
      const [skinScene, hypoScene] = await Promise.all([
        loadRawGLB(skinUrl, label),
        loadRawGLB(hypoUrl, label)
      ]);
      for (const item of collectMeshesFromSource(skinScene)) {
        const clone = createCloneMesh('skin', item.srcMesh, item.nodeName, cfg, { sex, skinRole: 'envelope' });
        clone.renderOrder = 2;
        grp.add(clone);
        list.push(clone);
      }
      for (const item of collectMeshesFromSource(hypoScene)) {
        const clone = createCloneMesh('skin', item.srcMesh, item.nodeName, cfg, { sex, skinRole: 'hypodermis' });
        clone.renderOrder = 1;
        grp.add(clone);
        list.push(clone);
      }
      requestRender();
    } catch (err) {
      state.loadedSexExtras.delete(key);
      throw err;
    }
  }

  async function ensureLayerLoaded(layerId) {
    const cfg = LAYER_CONFIGS.find((l) => l.id === layerId);
    if (!cfg) return;

    if (layerGroups.has(layerId)) {
      const grp = layerGroups.get(layerId);
      grp.visible = Boolean(state.layerVisibility[layerId]);
      if (state.bodySex === 'female') {
        if (layerId === 'skeletal') await appendFemalePelvisIfNeeded();
        if (layerId === 'organs') await appendFemaleReproIfNeeded();
        if (layerId === 'skin') await ensureSkinSexModelsLoaded('female');
      } else if (layerId === 'skin') {
        await ensureSkinSexModelsLoaded('male');
      }
      applyXrayAndIsolationVisuals();
      requestRender();
      return;
    }

    if (state.layerStatus[layerId] === 'loading') return;
    state.layerStatus[layerId] = 'loading';
    renderLayerButtons();

    const layerLabel = copy().layers[layerId] || layerId;
    setStatusPill(copy().statusLoadingLayer.replace('{layer}', layerLabel).replace('{pct}', '10'), false);

    try {
      if (!sharedTransform) {
        const skelScene = await loadRawGLB('/models/skeleton.glb', copy().layers.skeletal);
        computeSharedReferenceTransform(skelScene);
      }

      const grp = new THREE.Group();
      grp.name = 'layer_' + layerId;
      grp.position.copy(sharedTransform.offset);
      grp.scale.setScalar(sharedTransform.scale);

      const meshesForLayer = [];
      grp.visible = Boolean(state.layerVisibility[layerId]);
      rootGroup.add(grp);
      layerGroups.set(layerId, grp);
      layerMeshes.set(layerId, meshesForLayer);

      if (layerId === 'skin') {
        await ensureSkinSexModelsLoaded(state.bodySex);
        state.layerStatus[layerId] = 'ready';
        applyXrayAndIsolationVisuals();
        renderLayerButtons();
        setStatusPill(copy().statusReady, false);
        requestRender();
        return;
      }

      const rawScene = await loadRawGLB(cfg.glb, layerLabel);
      let items = [];

      if (layerId === 'skeletal') {
        items = collectMeshesFromSource(rawScene);
      } else if (layerId === 'muscular') {
        items = collectMeshesFromSource(rawScene, (name) => {
          return !LIGAMENT_NODE_REGEX.test(name) && !EXCLUDE_FASCIA_REGEX.test(name);
        });
      } else if (layerId === 'ligaments') {
        items = collectMeshesFromSource(rawScene, (name) => {
          return LIGAMENT_NODE_REGEX.test(name) && !EXCLUDE_FASCIA_REGEX.test(name);
        });
        try {
          const nsScene = await loadRawGLB('/models/nervous_system.glb', layerLabel);
          const extraLig = collectMeshesFromSource(nsScene, (name) => LIGAMENT_NODE_REGEX.test(name));
          items = items.concat(extraLig);
        } catch (_) {}
      } else if (layerId === 'nervous') {
        items = collectMeshesFromSource(rawScene);
      } else if (layerId === 'organs') {
        items = collectMeshesFromSource(rawScene);
      } else if (layerId === 'cardiovascular') {
        items = collectMeshesFromSource(rawScene);
      } else if (layerId === 'vessels') {
        items = collectMeshesFromSource(rawScene);
      }

      for (const item of items) {
        let sexTag = 'both';
        if (layerId === 'skeletal' && MALE_PELVIS_REGEX.test(item.nodeName)) sexTag = 'male';
        if (layerId === 'organs' && MALE_REPRO_REGEX.test(item.nodeName)) sexTag = 'male';
        const clone = createCloneMesh(layerId, item.srcMesh, item.nodeName, cfg, { sex: sexTag });
        grp.add(clone);
        meshesForLayer.push(clone);
      }

      if (state.bodySex === 'female') {
        if (layerId === 'skeletal') await appendFemalePelvisIfNeeded();
        if (layerId === 'organs') await appendFemaleReproIfNeeded();
      }

      state.layerStatus[layerId] = 'ready';
      applyXrayAndIsolationVisuals();
      renderLayerButtons();
      setStatusPill(copy().statusReady, false);
      requestRender();
    } catch (err) {
      layerGroups.delete(layerId);
      layerMeshes.delete(layerId);
      console.error('[HumanAnatomyAtlas] Layer load failed:', layerId, err);
      state.layerStatus[layerId] = 'error';
      renderLayerButtons();
      setStatusPill(copy().statusErrorLayer.replace('{layer}', layerLabel), true);
    }
  }

  // =========================================================================
  // Body Sex Switching & Skin Explorer Helpers
  // =========================================================================
  function updateBodySexUI() {
    document.querySelectorAll('[data-ha-body-sex]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-body-sex') === state.bodySex);
    });
    const badge = el('ha-sex-active-badge');
    if (badge) {
      const c = copy();
      badge.textContent = state.bodySex === 'female' ? c.sexFemaleBadge : c.sexMaleBadge;
    }
  }

  function updateSkinPanelUI() {
    const panel = el('ha-skin-panel');
    if (!panel) return;
    panel.classList.toggle('hidden', !state.layerVisibility.skin);

    document.querySelectorAll('[data-ha-skin-layer]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-skin-layer') === state.skinSubLayer);
    });

    const pct = Math.round(state.skinOpacity * 100);
    const valNode = el('ha-skin-opacity-val');
    if (valNode) valNode.textContent = pct + '%';

    const slider = el('ha-skin-opacity-slider');
    if (slider && Number(slider.value) !== pct) slider.value = String(pct);

    const solidBtn = el('ha-skin-solid-toggle');
    if (solidBtn) {
      const c = copy();
      solidBtn.textContent = pct >= 95 ? c.skinTranslucentLabel : c.skinSolidLabel;
    }
  }

  async function setBodySex(nextSex, opts) {
    const options = opts || {};
    if (nextSex !== 'male' && nextSex !== 'female') return;
    if (state.bodySex === nextSex) return;

    state.bodySex = nextSex;
    updateBodySexUI();

    // Clean up opposite sex meshes to eliminate ghosting or duplicate overlays
    for (const [layerId, meshes] of layerMeshes.entries()) {
      const remaining = [];
      for (const m of meshes) {
        const mSex = m.userData.sex || 'both';
        if (mSex !== 'both' && mSex !== nextSex) {
          if (m.parent) m.parent.remove(m);
          if (m.geometry) m.geometry.dispose();
          if (m.material) {
            if (Array.isArray(m.material)) m.material.forEach(mat => mat.dispose());
            else m.material.dispose();
          }
        } else {
          remaining.push(m);
        }
      }
      layerMeshes.set(layerId, remaining);
    }
    state.loadedSexExtras.delete('skin_' + (nextSex === 'female' ? 'male' : 'female'));
    state.loadedSexExtras.delete('skeletal_female');
    state.loadedSexExtras.delete('organs_female');

    if (nextSex === 'female') {
      if (state.layerVisibility.skeletal && layerGroups.has('skeletal')) await appendFemalePelvisIfNeeded();
      if (state.layerVisibility.organs && layerGroups.has('organs')) await appendFemaleReproIfNeeded();
      if (state.layerVisibility.skin && layerGroups.has('skin')) await ensureSkinSexModelsLoaded('female');
    } else {
      if (state.layerVisibility.skin && layerGroups.has('skin')) await ensureSkinSexModelsLoaded('male');
    }

    applyXrayAndIsolationVisuals();
    renderLayerButtons();
    if (!options.silentStatus) {
      setStatusPill(nextSex === 'female' ? copy().statusSwitchedFemale : copy().statusSwitchedMale, false);
    }
    requestRender();
  }

  // =========================================================================
  // Highlighting, Visibility, Isolation & Camera Focusing
  // =========================================================================
  function clearMeshHighlights() {
    for (const m of highlightedMeshes) {
      if (!m || !m.material) continue;
      m.material.color.setHex(m.userData.baseColor);
      m.material.emissive.setHex(0x000000);
      m.material.emissiveIntensity = 0;
    }
    highlightedMeshes = [];
  }

  function buildHiddenMeshesSet() {
    const hiddenMeshes = new Set();
    if (!state.hiddenOrganIds.size || !window.HumanAnatomyDB) return hiddenMeshes;
    for (const hid of state.hiddenOrganIds) {
      const hiddenOrgan = window.HumanAnatomyDB.getOrganById(hid);
      if (hiddenOrgan && hiddenOrgan.model_3d && Array.isArray(hiddenOrgan.model_3d.mesh_names)) {
        for (const mn of hiddenOrgan.model_3d.mesh_names) {
          const norm = window.HumanAnatomyDB.normalizeMeshName(mn);
          if (norm) hiddenMeshes.add(norm);
        }
      }
    }
    return hiddenMeshes;
  }

  function applyXrayAndIsolationVisuals() {
    const selectedId = state.selectedOrganId;
    const targetOrgan = selectedId && window.HumanAnatomyDB ? window.HumanAnatomyDB.getOrganById(selectedId) : null;
    const targetMeshesSet = new Set(
      targetOrgan && targetOrgan.model_3d && Array.isArray(targetOrgan.model_3d.mesh_names)
        ? targetOrgan.model_3d.mesh_names.map((n) => window.HumanAnatomyDB.normalizeMeshName(n))
        : []
    );
    const hiddenMeshesSet = buildHiddenMeshesSet();

    const skinVisible = Boolean(state.layerVisibility.skin);
    const skinSolidOpaqueFemale =
      skinVisible &&
      state.bodySex === 'female' &&
      state.skinSubLayer === 'epidermis' &&
      state.skinOpacity >= 0.90 &&
      !selectedId &&
      !state.isXray;

    clearMeshHighlights();

    for (const [layerId, meshes] of layerMeshes.entries()) {
      for (const m of meshes) {
        const meshSex = m.userData.sex || 'both';
        if (meshSex !== 'both' && meshSex !== state.bodySex) {
          m.visible = false;
          continue;
        }

        const isHiddenByUser =
          (m.userData.anatomyId && state.hiddenOrganIds.has(m.userData.anatomyId)) ||
          (hiddenMeshesSet.size > 0 && hiddenMeshesSet.has(m.userData.normName));

        if (isHiddenByUser) {
          m.visible = false;
          continue;
        }

        if (layerId === 'skin') {
          const role = m.userData.skinRole;
          if (role === 'hypodermis') {
            if (state.skinSubLayer === 'hypodermis') {
              m.visible = true;
              m.material.color.setHex(m.userData.baseColor);
              m.material.transparent = false;
              m.material.opacity = 1.0;
              m.material.depthWrite = true;
            } else if (state.skinSubLayer === 'dermis') {
              m.visible = true;
              m.material.color.setHex(m.userData.baseColor);
              m.material.transparent = true;
              m.material.opacity = 0.72;
              m.material.depthWrite = false;
            } else {
              m.visible = false;
              continue;
            }
          } else {
            m.visible = true;
            if (state.skinSubLayer === 'dermis') {
              m.material.color.setHex(0xd87c6a);
              const op = Math.min(state.skinOpacity, 0.48);
              m.material.transparent = true;
              m.material.opacity = op;
              m.material.depthWrite = false;
              m.userData.nonPickableWhenGhost = true;
            } else if (state.skinSubLayer === 'hypodermis') {
              m.material.color.setHex(m.userData.baseColor);
              m.material.transparent = true;
              m.material.opacity = 0.18;
              m.material.depthWrite = false;
              m.userData.nonPickableWhenGhost = true;
            } else {
              m.material.color.setHex(m.userData.baseColor);
              const op = state.skinOpacity;
              m.material.transparent = op < 0.99;
              m.material.opacity = op;
              m.material.depthWrite = op >= 0.95;
              m.userData.nonPickableWhenGhost = op < 0.75;
            }
          }

          if (state.isIsolated && selectedId && m.userData.anatomyId !== selectedId && !targetMeshesSet.has(m.userData.normName)) {
            m.visible = false;
          }
          continue;
        }

        if (skinSolidOpaqueFemale) {
          m.visible = false;
          continue;
        }

        const isMatch =
          (selectedId && m.userData.anatomyId === selectedId) ||
          (targetMeshesSet.size > 0 && targetMeshesSet.has(m.userData.normName));

        if (isMatch) {
          m.visible = true;
          m.material.color.setHex(0x38bdf8);
          m.material.emissive.setHex(0x0284c7);
          m.material.emissiveIntensity = 0.55;
          m.material.transparent = false;
          m.material.opacity = 1.0;
          m.material.depthWrite = true;
          highlightedMeshes.push(m);
        } else if (state.isIsolated && selectedId) {
          m.visible = false;
        } else if (state.isXray && (layerId === 'skeletal' || layerId === 'muscular')) {
          m.visible = true;
          m.material.transparent = true;
          m.material.opacity = layerId === 'muscular' ? 0.22 : 0.28;
          m.material.depthWrite = false;
        } else if (selectedId && targetMeshesSet.size > 0) {
          m.visible = true;
          m.material.transparent = true;
          m.material.opacity = 0.34;
          m.material.depthWrite = true;
        } else {
          m.visible = true;
          m.material.color.setHex(m.userData.baseColor);
          m.material.emissive.setHex(0x000000);
          m.material.emissiveIntensity = 0;
          m.material.transparent = m.userData.baseTransparent || false;
          m.material.opacity = m.userData.baseOpacity !== undefined ? m.userData.baseOpacity : 1.0;
          m.material.depthWrite = !m.userData.baseTransparent;
        }
      }
    }
    requestRender();
  }

  function toggleHideOrgan(organId) {
    if (!organId) return;
    if (state.hiddenOrganIds.has(organId)) {
      state.hiddenOrganIds.delete(organId);
    } else {
      state.hiddenOrganIds.add(organId);
    }
    applyXrayAndIsolationVisuals();
    renderLayerButtons();
    renderQuickCard();
    if (state.detailModalOrganId === organId) {
      renderDetailModal(organId);
    }
  }

  function restoreAllHiddenParts() {
    if (!state.hiddenOrganIds.size) return;
    state.hiddenOrganIds.clear();
    applyXrayAndIsolationVisuals();
    renderLayerButtons();
    renderQuickCard();
    if (state.detailModalOrganId) {
      renderDetailModal(state.detailModalOrganId);
    }
  }

  function tweenCameraTo(endPos, endTarget, durationMs) {
    if (!camera || !controls) return;
    cameraTween = {
      startTime: performance.now(),
      duration: durationMs || 650,
      startPos: camera.position.clone(),
      endPos: endPos.clone(),
      startTarget: controls.target.clone(),
      endTarget: endTarget.clone()
    };
    requestRender();
  }

  function setCameraAngle(preset) {
    if (!camera || !controls) return;
    const dist = 2.75;
    if (preset === 'front') tweenCameraTo(new THREE.Vector3(0, 0.08, dist), new THREE.Vector3(0, 0.04, 0));
    else if (preset === 'back') tweenCameraTo(new THREE.Vector3(0, 0.08, -dist), new THREE.Vector3(0, 0.04, 0));
    else if (preset === 'right') tweenCameraTo(new THREE.Vector3(dist, 0.08, 0.05), new THREE.Vector3(0, 0.04, 0));
    else if (preset === 'left') tweenCameraTo(new THREE.Vector3(-dist, 0.08, 0.05), new THREE.Vector3(0, 0.04, 0));
    else if (preset === 'reset') {
      state.isIsolated = false;
      state.isXray = false;
      state.autoRotate = false;
      state.hiddenOrganIds.clear();
      updateControlButtonsState();
      applyXrayAndIsolationVisuals();
      renderLayerButtons();
      renderQuickCard();
      tweenCameraTo(new THREE.Vector3(0, 0.12, 2.95), new THREE.Vector3(0, 0.04, 0));
    }
  }

  function focusHighlightedMeshes() {
    if (!highlightedMeshes.length || !camera || !controls) return;
    const box = new THREE.Box3();
    for (const m of highlightedMeshes) {
      if (!m.visible) continue;
      m.updateMatrixWorld(true);
      box.expandByObject(m);
    }
    if (box.isEmpty()) return;

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    const maxDim = Math.max(size.x, size.y, size.z, 0.16);
    const dist = Math.min(3.2, Math.max(0.55, maxDim * 2.5));
    const dir = camera.position.clone().sub(controls.target).normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.15, 1).normalize();
    tweenCameraTo(center.clone().addScaledVector(dir, dist), center, 700);
  }

  function handleMeshClick(mesh) {
    if (!mesh || !mesh.userData) return;
    let organ = null;
    if (mesh.userData.anatomyId && window.HumanAnatomyDB) {
      organ = window.HumanAnatomyDB.getOrganById(mesh.userData.anatomyId);
    }
    if (!organ && window.HumanAnatomyDB) {
      organ = window.HumanAnatomyDB.findOrganByMeshName(mesh.userData.rawNodeName, mesh.userData.layerId);
    }
    if (organ) {
      selectOrgan(organ.id, { openDetail: false, focusCamera: false });
    } else {
      const nodeDisplay = mesh.userData.rawNodeName || 'Anatomical Structure';
      clearMeshHighlights();
      mesh.material.color.setHex(0x38bdf8);
      mesh.material.emissive.setHex(0x0284c7);
      mesh.material.emissiveIntensity = 0.5;
      highlightedMeshes = [mesh];
      setStatusPill((getLang() === 'en' ? 'Selected 3D part: ' : 'الجزء المحدد: ') + nodeDisplay, false);
      requestRender();
    }
  }

  async function selectOrgan(organId, opts) {
    const options = opts || {};
    if (!window.HumanAnatomyDB) return;
    await window.HumanAnatomyDB.ensureLoaded();
    const organ = window.HumanAnatomyDB.getOrganById(organId);
    if (!organ) return;

    if ((organ.sex === 'female' || organ.sex === 'male') && state.bodySex !== organ.sex) {
      await setBodySex(organ.sex, { silentStatus: true });
    }

    state.selectedOrganId = organ.id;
    state.isIsolated = false;
    state.hiddenOrganIds.delete(organ.id);

    if (options.switchToExplorer !== false) {
      setView('explorer');
    }

    if (organ.model_3d && organ.model_3d.available && organ.model_3d.layer) {
      const targetLayer = organ.model_3d.layer;
      if (targetLayer === 'skin' && organ.id === 'integumentary_008') {
        state.skinSubLayer = 'hypodermis';
      } else if (targetLayer === 'skin' && state.skinOpacity >= 0.90) {
        state.skinOpacity = 0.62;
      }
      state.layerVisibility[targetLayer] = true;
      await ensureLayerLoaded(targetLayer);
      updateSkinPanelUI();
      applyXrayAndIsolationVisuals();
      if (options.focusCamera !== false) {
        focusHighlightedMeshes();
      }
    } else {
      applyXrayAndIsolationVisuals();
    }

    renderLayerButtons();
    renderQuickCard();
    updateControlButtonsState();

    if (options.openDetail) {
      openDetailModal(organ.id);
    }
  }

  // =========================================================================
  // UI Rendering (Layers, Search, Quick Card, 11-System Atlas, Detail Page, Reference + Audit)
  // =========================================================================
  function renderLayerButtons() {
    const container = el('ha-layers-list');
    if (!container) return;
    const c = copy();
    const lang = getLang();

    const hiddenBanner = state.hiddenOrganIds.size > 0
      ? `
        <button type="button" data-ha-restore-hidden="1" class="w-full py-1.5 px-2.5 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 text-[11px] font-extrabold flex items-center justify-between gap-2 mt-1.5">
          <span>${escapeHtml(c.restoreHiddenParts)}</span>
          <span class="font-mono px-1.5 py-0.5 rounded bg-amber-500/20">${state.hiddenOrganIds.size}</span>
        </button>
      `
      : '';

    container.innerHTML = LAYER_CONFIGS.map((cfg) => {
      const active = Boolean(state.layerVisibility[cfg.id]);
      const st = state.layerStatus[cfg.id] || 'idle';
      const label = c.layers[cfg.id] || cfg.id;
      const badge = st === 'loading'
        ? '...'
        : st === 'error'
          ? '!'
          : cfg.available ? '3D' : (lang === 'en' ? 'Data' : 'مرجع');

      return `
        <button
          type="button"
          data-ha-layer="${escapeHtml(cfg.id)}"
          class="ha-layer-btn ${active ? 'is-active' : ''}"
          aria-pressed="${active}"
        >
          <span class="flex items-center gap-2 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${escapeHtml(cfg.color)};box-shadow:0 0 8px ${escapeHtml(cfg.color)}80"></span>
            <span class="truncate font-bold text-xs">${escapeHtml(label)}</span>
          </span>
          <span class="text-[10px] font-mono px-1.5 py-0.5 rounded ha-badge-muted shrink-0">${escapeHtml(badge)}</span>
        </button>
      `;
    }).join('') + hiddenBanner;
  }

  function renderSearchResults() {
    const box = el('ha-search-results');
    if (!box) return;
    const q = state.searchQuery.trim();
    if (!q || !window.HumanAnatomyDB || !state.dbLoaded) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    const matches = window.HumanAnatomyDB.searchOrgans({ query: q }).slice(0, 18);
    box.classList.remove('hidden');

    if (!matches.length) {
      box.innerHTML = `<div class="p-3 text-xs ha-text-muted text-center">${escapeHtml(copy().searchNoResult)}</div>`;
      return;
    }

    box.innerHTML = matches.map((o) => {
      const sys = window.HumanAnatomyDB.getSystemById(o.system_id);
      const name = localizeField(o, 'name');
      const sysName = sys ? localizeField(sys, 'name') : o.system_id;
      const has3D = o.model_3d && o.model_3d.available;
      return `
        <button
          type="button"
          data-ha-select-organ="${escapeHtml(o.id)}"
          class="w-full px-3 py-2 text-start ha-search-item flex items-center justify-between gap-2 border-b last:border-b-0"
        >
          <div class="min-w-0">
            <div class="text-xs font-bold truncate">${escapeHtml(name)}</div>
            <div class="text-[10px] ha-text-muted truncate">${escapeHtml(sysName)} • ${escapeHtml(o.id)}</div>
          </div>
          <span class="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${has3D ? 'bg-sky-500/20 text-sky-400' : 'ha-badge-muted'}">
            ${has3D ? '3D' : (getLang() === 'en' ? 'Info' : 'بيانات')}
          </span>
        </button>
      `;
    }).join('');
  }

  function renderQuickCard() {
    const card = el('ha-quick-card');
    if (!card) return;
    if (!state.selectedOrganId || !window.HumanAnatomyDB) {
      card.classList.add('hidden');
      return;
    }

    const o = window.HumanAnatomyDB.getOrganById(state.selectedOrganId);
    if (!o) {
      card.classList.add('hidden');
      return;
    }

    const c = copy();
    const sys = window.HumanAnatomyDB.getSystemById(o.system_id);
    const has3D = o.model_3d && o.model_3d.available;
    const isHidden = state.hiddenOrganIds.has(o.id);
    const descText = localizeField(o, 'description');

    card.classList.remove('hidden');
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5 mb-1">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md" style="background:${escapeHtml(sys ? sys.accent : '#38bdf8')}22;color:${escapeHtml(sys ? sys.accent : '#38bdf8')}">${escapeHtml(sys ? localizeField(sys, 'name') : o.system_id)}</span>
            <span class="text-[10px] font-mono ha-text-muted">${escapeHtml(o.id)}</span>
            ${has3D && o.model_3d.id ? `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400">${escapeHtml(o.model_3d.id)}</span>` : ''}
          </div>
          <h3 class="text-sm sm:text-base font-extrabold leading-snug">${escapeHtml(localizeField(o, 'name'))}</h3>
          <p class="text-[11px] font-mono ha-text-muted truncate">${escapeHtml(getLang() === 'en' ? o.name_ar : o.name_en)}</p>
        </div>
        <button type="button" data-ha-clear-selection="1" class="w-7 h-7 rounded-lg ha-icon-btn flex items-center justify-center shrink-0" aria-label="${escapeHtml(c.quickClear)}">✕</button>
      </div>
      <div class="space-y-1.5 text-xs">
        ${descText ? `<p class="leading-relaxed ha-text-muted">${escapeHtml(descText)}</p>` : ''}
        <p class="leading-relaxed"><strong class="ha-accent-text">${escapeHtml(c.detailLocation)}:</strong> ${escapeHtml(localizeField(o, 'location'))}</p>
        <p class="leading-relaxed"><strong class="ha-accent-text">${escapeHtml(c.detailFunction)}:</strong> ${escapeHtml(localizeField(o, 'function'))}</p>
      </div>
      ${!has3D ? `<div class="text-[11px] px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-400">${escapeHtml(localizeField(o.model_3d, 'note') || c.no3DAvailableBadge)}</div>` : ''}
      <div class="flex flex-wrap items-center gap-1.5 pt-1">
        <button type="button" data-ha-open-detail="${escapeHtml(o.id)}" class="flex-1 py-2 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs text-center transition-colors">
          ${escapeHtml(c.quickOpenDetail)}
        </button>
        ${has3D ? `
          <button type="button" data-ha-toggle-hide-part="${escapeHtml(o.id)}" class="py-2 px-2.5 rounded-xl ha-icon-btn text-xs font-bold ${isHidden ? 'is-active' : ''}">
            ${escapeHtml(isHidden ? c.quickShowPart : c.quickHidePart)}
          </button>
          <button type="button" data-ha-toggle-isolate="1" class="py-2 px-2.5 rounded-xl ha-icon-btn text-xs font-bold ${state.isIsolated ? 'is-active' : ''}">
            ${escapeHtml(state.isIsolated ? c.quickUnisolate : c.quickIsolate)}
          </button>
          <button type="button" data-ha-focus-cam="1" class="py-2 px-2.5 rounded-xl ha-icon-btn text-xs font-bold">
            ${escapeHtml(c.quickFocus)}
          </button>
        ` : ''}
      </div>
    `;
  }

  function renderSystemsAtlas() {
    const view = el('ha-systems-view');
    if (!view || !window.HumanAnatomyDB) return;
    const db = window.HumanAnatomyDB.getDatabase();
    if (!db) return;

    const c = copy();
    const stats = window.HumanAnatomyDB.getStats();
    const activeSys = state.systemsFilter;
    const filteredOrgans = window.HumanAnatomyDB.searchOrgans({
      query: state.searchQuery,
      systemId: activeSys,
      onlyWith3D: state.only3DFilter
    });

    const bySys = new Map();
    for (const o of filteredOrgans) {
      if (!bySys.has(o.system_id)) bySys.set(o.system_id, []);
      bySys.get(o.system_id).push(o);
    }

    const filterPills = [
      `<button type="button" data-ha-sys-filter="all" class="ha-pill-btn ${activeSys === 'all' ? 'is-active' : ''}">${escapeHtml(c.filterAllSystems)} (${stats.organsCount})</button>`,
      ...db.systems.map((s) => `
        <button type="button" data-ha-sys-filter="${escapeHtml(s.id)}" class="ha-pill-btn ${activeSys === s.id ? 'is-active' : ''}">
          <span class="w-2 h-2 rounded-full inline-block" style="background:${escapeHtml(s.accent)}"></span>
          <span>${escapeHtml(localizeField(s, 'name'))}</span>
          <span class="font-mono text-[10px] opacity-75">(${s.organs.length})</span>
        </button>
      `)
    ].join('');

    const systemBlocks = db.systems
      .filter((s) => activeSys === 'all' || s.id === activeSys)
      .filter((s) => bySys.has(s.id))
      .map((s) => {
        const list = bySys.get(s.id) || [];
        const cards = list.map((o) => {
          const has3D = o.model_3d && o.model_3d.available;
          return `
            <div class="ha-organ-card rounded-2xl p-3.5 flex flex-col justify-between gap-2.5">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1">
                  <span class="font-mono text-[10px] ha-text-muted">${escapeHtml(o.id)}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${has3D ? 'bg-sky-500/15 text-sky-400' : 'ha-badge-muted'}">
                    ${escapeHtml(has3D ? c.badge3D : c.badgeDataOnly)}
                  </span>
                </div>
                <h4 class="text-sm font-extrabold leading-snug">${escapeHtml(localizeField(o, 'name'))}</h4>
                <p class="text-[11px] font-mono ha-text-muted mb-1.5">${escapeHtml(getLang() === 'en' ? o.name_ar : o.name_en)}</p>
                <p class="text-xs ha-text-muted line-clamp-2 leading-relaxed">${escapeHtml(localizeField(o, 'function'))}</p>
              </div>
              <div class="flex items-center gap-1.5 pt-1">
                <button type="button" data-ha-open-detail="${escapeHtml(o.id)}" class="flex-1 py-1.5 px-2.5 rounded-xl ha-icon-btn text-xs font-bold text-center">
                  ${escapeHtml(c.quickOpenDetail)}
                </button>
                ${has3D ? `
                  <button type="button" data-ha-jump-3d="${escapeHtml(o.id)}" class="py-1.5 px-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 text-sky-400 font-bold text-xs shrink-0">
                    3D
                  </button>
                ` : ''}
              </div>
            </div>
          `;
        }).join('');

        return `
          <section class="ha-surface rounded-3xl p-4 sm:p-5 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3 border-b ha-border-b pb-3">
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full" style="background:${escapeHtml(s.accent)}"></span>
                  <h3 class="text-base sm:text-lg font-black">${escapeHtml(localizeField(s, 'name'))}</h3>
                  <span class="text-xs font-mono ha-text-muted">(${escapeHtml(getLang() === 'en' ? s.name_ar : s.name_en)})</span>
                </div>
                <p class="text-xs sm:text-sm ha-text-muted leading-relaxed max-w-3xl">${escapeHtml(localizeField(s, 'overview'))}</p>
              </div>
              <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg ha-badge-muted shrink-0">${list.length} ${escapeHtml(c.organsCountSuffix)}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${cards}</div>
          </section>
        `;
      }).join('');

    view.innerHTML = `
      <div class="max-w-7xl mx-auto p-4 sm:p-6 space-y-5 pb-12">
        <div class="ha-surface rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1">
            <h2 class="text-lg sm:text-xl font-black">${escapeHtml(c.systemsHeroTitle)}</h2>
            <p class="text-xs sm:text-sm ha-text-muted">${escapeHtml(c.systemsHeroDesc.replace('{count}', String(stats.organsCount)))}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-ha-toggle-3d-only="1" class="ha-pill-btn ${state.only3DFilter ? 'is-active' : ''}">
              <span>${escapeHtml(c.only3DFilter)}</span>
              <span class="font-mono text-[10px]">(${stats.mapped3DCount})</span>
            </button>
          </div>
        </div>

        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">${filterPills}</div>

        ${systemBlocks || `<div class="ha-surface rounded-2xl p-8 text-center text-sm ha-text-muted">${escapeHtml(c.searchNoResult)}</div>`}
      </div>
    `;
  }

  async function ensureAuditReportLoaded() {
    if (state.auditReport) return state.auditReport;
    try {
      const res = await fetch('/data/model-audit-report.json');
      if (res.ok) {
        state.auditReport = await res.json();
      }
    } catch (_) {}
    return state.auditReport;
  }

  function renderReferenceView() {
    const view = el('ha-reference-view');
    if (!view || !window.HumanAnatomyDB) return;
    const db = window.HumanAnatomyDB.getDatabase();
    if (!db) return;

    if (!state.auditReport) {
      ensureAuditReportLoaded().then((rep) => {
        if (rep && state.view === 'reference') renderReferenceView();
      });
    }

    const c = copy();
    const lang = getLang();
    const pos = db.anatomical_position;
    const notes = lang === 'en' ? db.notes_en : db.notes_ar;
    const audit = state.auditReport;

    const auditHtml = audit ? `
      <section class="ha-surface rounded-3xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-base font-extrabold ha-accent-text">${escapeHtml(c.refAuditTitle)}</h3>
          <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400">
            ${escapeHtml(String(audit.summary.after_3d_mapped_structures) + '/' + String(audit.summary.total_structures) + ' (' + audit.summary.macroscopic_3d_coverage_pct + '%)')}
          </span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${(audit.resolved_gaps || []).map((gap) => `
            <div class="ha-organ-card rounded-2xl p-3.5 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-emerald-400">${escapeHtml(localizeField(gap, 'title'))}</span>
                <span class="text-[10px] font-mono ha-badge-muted px-2 py-0.5 rounded">✓ ${escapeHtml(gap.id)}</span>
              </div>
              <p class="text-xs ha-text-muted leading-relaxed">${escapeHtml(localizeField(gap, 'detail'))}</p>
            </div>
          `).join('')}
        </div>
        <div class="space-y-2 pt-1">
          <h4 class="text-xs font-extrabold text-amber-400">${escapeHtml(c.refAuditMicroTitle)}</h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            ${(audit.transparent_unavailable_microscopic || []).map((m) => `
              <div class="ha-organ-card rounded-xl p-3 space-y-1 border border-amber-400/25">
                <div class="text-xs font-extrabold">${escapeHtml(localizeField(m, 'name'))}</div>
                <p class="text-[11px] ha-text-muted leading-snug">${escapeHtml(localizeField(m, 'reason'))}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    ` : '';

    view.innerHTML = `
      <div class="max-w-6xl mx-auto p-4 sm:p-6 space-y-5 pb-12">
        ${auditHtml}

        <section class="ha-surface rounded-3xl p-5 space-y-3">
          <h2 class="text-lg font-black">${escapeHtml(c.refPositionTitle)}</h2>
          <p class="text-sm font-bold ha-accent-text">${escapeHtml(localizeField(pos, 'name'))}</p>
          <p class="text-sm ha-text-muted leading-relaxed">${escapeHtml(localizeField(pos, 'description'))}</p>
        </section>

        <section class="ha-surface rounded-3xl p-5 space-y-3">
          <h3 class="text-base font-extrabold">${escapeHtml(c.refPlanesTitle)}</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            ${(pos.planes || []).map((p) => `
              <div class="ha-organ-card rounded-2xl p-4 space-y-1">
                <div class="text-sm font-extrabold">${escapeHtml(p[lang] || p.en)}</div>
                <div class="text-[11px] font-mono ha-text-muted">${escapeHtml(lang === 'en' ? p.ar : p.en)}</div>
                <p class="text-xs ha-text-muted leading-relaxed pt-1">${escapeHtml(localizeField(p, 'meaning'))}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="ha-surface rounded-3xl p-5 space-y-3">
          <h3 class="text-base font-extrabold">${escapeHtml(c.refDirectionsTitle)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            ${(pos.directional_terms || []).map((d) => `
              <div class="ha-organ-card rounded-xl p-3 space-y-1">
                <div class="text-xs font-extrabold ha-accent-text">${escapeHtml(d[lang] || d.en)}</div>
                <div class="text-[11px] font-mono ha-text-muted">${escapeHtml(lang === 'en' ? d.ar : d.en)}</div>
                <p class="text-[11px] ha-text-muted leading-snug">${escapeHtml(localizeField(d, 'meaning'))}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="ha-surface rounded-3xl p-5 space-y-3">
          <h3 class="text-base font-extrabold">${escapeHtml(c.refOrganizationTitle)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${(db.organization_levels || []).map((lvl) => `
              <div class="ha-organ-card rounded-2xl p-4 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 font-mono text-xs font-bold flex items-center justify-center">${lvl.order}</span>
                  <span class="text-sm font-extrabold">${escapeHtml(lvl[lang] || lvl.en)}</span>
                </div>
                <p class="text-xs ha-text-muted leading-relaxed pt-1">${escapeHtml(localizeField(lvl, 'meaning'))}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="ha-surface rounded-3xl p-5 space-y-3">
          <h3 class="text-base font-extrabold">${escapeHtml(c.refSourcesTitle)}</h3>
          <ul class="space-y-1.5 text-xs">
            ${(db.sources || []).map((src) => `
              <li class="flex items-center justify-between gap-2 ha-organ-card rounded-xl px-3.5 py-2.5">
                <span class="font-bold">${escapeHtml(src.name)}</span>
                <a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] ha-accent-text underline shrink-0">Ref ↗</a>
              </li>
            `).join('')}
          </ul>
          <div class="pt-2 space-y-1">
            <h4 class="text-xs font-bold ha-text-muted">${escapeHtml(c.refDisclaimerTitle)}</h4>
            <ul class="text-xs ha-text-muted space-y-1 list-disc list-inside">
              ${(notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
            </ul>
          </div>
        </section>
      </div>
    `;
  }

  function openDetailModal(organId) {
    state.detailModalOrganId = organId;
    renderDetailModal(organId);
    const modal = el('ha-detail-modal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeDetailModal() {
    state.detailModalOrganId = null;
    const modal = el('ha-detail-modal');
    if (modal) modal.classList.add('hidden');
  }

  function renderDetailModal(organId) {
    const body = el('ha-detail-modal-body');
    if (!body || !window.HumanAnatomyDB) return;
    const o = window.HumanAnatomyDB.getOrganById(organId);
    if (!o) return;

    const c = copy();
    const lang = getLang();
    const sys = window.HumanAnatomyDB.getSystemById(o.system_id);
    const relations = window.HumanAnatomyDB.getRelationshipsForOrgan(o.id);
    const has3D = o.model_3d && o.model_3d.available;
    const isHidden = state.hiddenOrganIds.has(o.id);

    const descText = localizeField(o, 'description');
    const originText = localizeField(o, 'origin');
    const insertionText = localizeField(o, 'insertion');
    const pathwayText = localizeField(o, 'pathway');
    const organSources = Array.isArray(o.sources) ? o.sources : [];

    body.innerHTML = `
      <div class="flex items-start justify-between gap-3 border-b ha-border-b pb-4">
        <div class="space-y-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-lg" style="background:${escapeHtml(sys ? sys.accent : '#38bdf8')}22;color:${escapeHtml(sys ? sys.accent : '#38bdf8')}">${escapeHtml(sys ? localizeField(sys, 'name') : o.system_id)}</span>
            <span class="font-mono text-xs ha-text-muted">${escapeHtml(c.detailIdLabel)}: ${escapeHtml(o.id)}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${has3D ? 'bg-sky-500/15 text-sky-400' : 'ha-badge-muted'}">
              ${escapeHtml(has3D ? c.badge3D : c.badgeDataOnly)}
            </span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black">${escapeHtml(localizeField(o, 'name'))}</h2>
          <p class="text-xs font-mono ha-text-muted">${escapeHtml(lang === 'en' ? o.name_ar : o.name_en)}</p>
        </div>
        <button type="button" data-ha-close-detail="1" class="w-9 h-9 rounded-xl ha-icon-btn flex items-center justify-center shrink-0" aria-label="${escapeHtml(c.detailBack)}">✕</button>
      </div>

      ${descText ? `
        <div class="ha-organ-card rounded-2xl p-4 space-y-1.5 mt-4">
          <h4 class="text-xs font-extrabold ha-accent-text">${escapeHtml(c.detailDescription)}</h4>
          <p class="text-sm leading-relaxed">${escapeHtml(descText)}</p>
        </div>
      ` : ''}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 py-4">
        <div class="ha-organ-card rounded-2xl p-4 space-y-1.5">
          <h4 class="text-xs font-extrabold ha-accent-text">${escapeHtml(c.detailLocation)}</h4>
          <p class="text-sm leading-relaxed">${escapeHtml(localizeField(o, 'location'))}</p>
        </div>
        <div class="ha-organ-card rounded-2xl p-4 space-y-1.5">
          <h4 class="text-xs font-extrabold ha-accent-text">${escapeHtml(c.detailFunction)}</h4>
          <p class="text-sm leading-relaxed">${escapeHtml(localizeField(o, 'function'))}</p>
        </div>
      </div>

      <div class="ha-organ-card rounded-2xl p-4 space-y-2 mb-4">
        <h4 class="text-xs font-extrabold ha-accent-text">${escapeHtml(c.detailStructure)}</h4>
        <p class="text-sm leading-relaxed">${escapeHtml(localizeField(o, 'structure'))}</p>
      </div>

      ${(originText || insertionText || pathwayText) ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-4">
          ${originText ? `<div class="ha-organ-card rounded-2xl p-4 space-y-1"><h4 class="text-xs font-extrabold text-rose-400">${escapeHtml(c.detailOrigin)}</h4><p class="text-sm">${escapeHtml(originText)}</p></div>` : ''}
          ${insertionText ? `<div class="ha-organ-card rounded-2xl p-4 space-y-1"><h4 class="text-xs font-extrabold text-rose-400">${escapeHtml(c.detailInsertion)}</h4><p class="text-sm">${escapeHtml(insertionText)}</p></div>` : ''}
          ${pathwayText ? `<div class="md:col-span-2 ha-organ-card rounded-2xl p-4 space-y-1"><h4 class="text-xs font-extrabold text-amber-400">${escapeHtml(c.detailPathway)}</h4><p class="text-sm">${escapeHtml(pathwayText)}</p></div>` : ''}
        </div>
      ` : ''}

      ${Array.isArray(o.substructures) && o.substructures.length ? `
        <div class="space-y-2 mb-4">
          <h4 class="text-xs font-extrabold ha-text-muted">${escapeHtml(c.detailSubstructures)}</h4>
          <div class="flex flex-wrap gap-2">
            ${o.substructures.map((sub) => `
              <span class="text-xs font-semibold px-3 py-1.5 rounded-xl ha-badge-muted">${escapeHtml(sub[lang] || sub.ar || sub.en)}</span>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${relations.length ? `
        <div class="space-y-2 mb-4">
          <h4 class="text-xs font-extrabold ha-text-muted">${escapeHtml(c.detailRelations)}</h4>
          <div class="space-y-2">
            ${relations.map((rel) => {
              const peer = window.HumanAnatomyDB.getOrganById(rel.peerId);
              if (!peer) return '';
              return `
                <button type="button" data-ha-open-detail="${escapeHtml(peer.id)}" class="w-full text-start ha-organ-card rounded-xl p-3 hover:border-sky-400 transition-colors flex items-center justify-between gap-3">
                  <div>
                    <div class="text-xs font-extrabold ha-accent-text">${escapeHtml(localizeField(peer, 'name'))} (${escapeHtml(peer.id)})</div>
                    <p class="text-xs ha-text-muted mt-0.5">${escapeHtml(localizeField(rel, 'description'))}</p>
                  </div>
                  <span class="text-xs font-bold shrink-0">→</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ha-organ-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div class="space-y-1">
          <div class="text-xs font-extrabold">${escapeHtml(c.detailModelInfo)}</div>
          <div class="text-xs ha-text-muted">
            ${has3D
              ? escapeHtml((o.model_3d.attribution || 'Z-Anatomy / BodyParts3D') + ' • ' + (c.layers[o.model_3d.layer] || o.model_3d.layer))
              : escapeHtml(localizeField(o.model_3d, 'note') || c.no3DAvailableBadge)}
          </div>
          ${has3D && o.model_3d.id ? `<div class="text-[11px] font-mono ha-accent-text">${escapeHtml(c.detailModelIdLabel)}: ${escapeHtml(o.model_3d.id)}</div>` : ''}
        </div>
        ${has3D ? `
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-ha-toggle-hide-part="${escapeHtml(o.id)}" class="py-2.5 px-3.5 rounded-xl ha-icon-btn text-xs font-extrabold ${isHidden ? 'is-active' : ''}">
              ${escapeHtml(isHidden ? c.quickShowPart : c.quickHidePart)}
            </button>
            <button type="button" data-ha-jump-3d="${escapeHtml(o.id)}" class="py-2.5 px-5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs shrink-0">
              ${escapeHtml(c.openIn3D)}
            </button>
          </div>
        ` : ''}
      </div>

      ${organSources.length ? `
        <div class="space-y-2">
          <h4 class="text-xs font-extrabold ha-text-muted">${escapeHtml(c.detailSources)}</h4>
          <ul class="space-y-1.5 text-xs">
            ${organSources.map((src) => `
              <li class="flex items-center justify-between gap-2 ha-organ-card rounded-xl px-3 py-2">
                <div class="min-w-0">
                  <div class="font-bold truncate">${escapeHtml(src.name)}</div>
                  ${(src['section_' + lang] || src.section_en || src.section_ar) ? `<div class="text-[11px] ha-text-muted truncate">${escapeHtml(src['section_' + lang] || src.section_en || src.section_ar)}</div>` : ''}
                </div>
                ${src.url ? `<a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] ha-accent-text underline shrink-0">Ref ↗</a>` : ''}
              </li>
            `).join('')}
          </ul>
        </div>
      ` : ''}
    `;
  }

  function setView(viewName) {
    if (viewName !== state.view) state.previousView = state.view;
    state.view = viewName;

    const explorerEl = el('ha-explorer-view');
    const systemsEl = el('ha-systems-view');
    const refEl = el('ha-reference-view');

    if (explorerEl) explorerEl.classList.toggle('hidden', viewName !== 'explorer');
    if (systemsEl) systemsEl.classList.toggle('hidden', viewName !== 'systems');
    if (refEl) refEl.classList.toggle('hidden', viewName !== 'reference');

    document.querySelectorAll('[data-ha-view-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-view-btn') === viewName);
    });

    if (viewName === 'systems') renderSystemsAtlas();
    if (viewName === 'reference') renderReferenceView();
    if (viewName === 'explorer') requestRender();
  }

  function updateControlButtonsState() {
    const xrayBtn = el('ha-btn-xray');
    const rotBtn = el('ha-cam-rotate');
    if (xrayBtn) xrayBtn.classList.toggle('is-active', state.isXray);
    if (rotBtn) rotBtn.classList.toggle('is-active', state.autoRotate);
  }

  // =========================================================================
  // Lifecycle: Open / Close / Event Delegation
  // =========================================================================
  async function open(opts) {
    const options = opts || {};
    const sec = el('human-anatomy-atlas-section');
    if (!sec) return;

    state.isOpen = true;
    sec.classList.remove('hidden');
    applyTheme();
    applyTexts();
    setView(options.view || state.view || 'explorer');

    if (window.location.hash !== '#human-anatomy-atlas') {
      try {
        window.history.replaceState(null, '', '#human-anatomy-atlas');
      } catch (_) {}
    }

    initThreeEngine();

    if (!state.dbLoaded && window.HumanAnatomyDB) {
      setStatusPill(copy().statusLoadingDb, false);
      try {
        await window.HumanAnatomyDB.ensureLoaded();
        state.dbLoaded = true;
        renderSearchResults();
        if (state.view === 'systems') renderSystemsAtlas();
        if (state.view === 'reference') renderReferenceView();
      } catch (err) {
        console.error('[HumanAnatomyAtlas] DB load failed:', err);
        setStatusPill(getLang() === 'en' ? 'Failed to load database.' : 'تعذر تحميل قاعدة البيانات.', true);
      }
    }

    for (const cfg of LAYER_CONFIGS) {
      if (state.layerVisibility[cfg.id]) {
        await ensureLayerLoaded(cfg.id);
      }
    }

    if (options.organId) {
      await selectOrgan(options.organId, { openDetail: Boolean(options.openDetail) });
    }
    requestRender();
  }

  function close() {
    const sec = el('human-anatomy-atlas-section');
    if (!sec) return;
    state.isOpen = false;
    state.autoRotate = false;
    closeDetailModal();
    sec.classList.add('hidden');
    if (animFrameId) {
      window.cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    if (window.location.hash === '#human-anatomy-atlas') {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (_) {}
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  }

  function bindSectionEvents() {
    const sec = el('human-anatomy-atlas-section');
    if (!sec || sec.dataset.bound === '1') return;
    sec.dataset.bound = '1';

    sec.addEventListener('click', async (e) => {
      const target = e.target.closest('button, [data-ha-select-organ]');
      if (!target) return;

      if (target.id === 'ha-close-atlas') {
        close();
        return;
      }
      if (target.id === 'ha-theme-toggle') {
        toggleTheme();
        return;
      }
      if (target.id === 'ha-lang-toggle') {
        if (typeof window.toggleAppLanguage === 'function') window.toggleAppLanguage();
        return;
      }
      if (target.id === 'ha-perf-toggle') {
        const hud = el('ha-perf-hud');
        if (hud) {
          hud.classList.toggle('hidden');
          updateHudDom();
          requestRender();
        }
        return;
      }
      if (target.id === 'ha-perf-close') {
        const hud = el('ha-perf-hud');
        if (hud) hud.classList.add('hidden');
        return;
      }
      if (target.id === 'ha-mobile-layers-toggle') {
        state.mobileLayersOpen = !state.mobileLayersOpen;
        const drawer = el('ha-side-panel');
        if (drawer) drawer.classList.toggle('is-mobile-open', state.mobileLayersOpen);
        return;
      }
      if (target.hasAttribute('data-ha-view-btn')) {
        setView(target.getAttribute('data-ha-view-btn'));
        return;
      }
      if (target.hasAttribute('data-ha-body-sex')) {
        await setBodySex(target.getAttribute('data-ha-body-sex'));
        return;
      }
      if (target.hasAttribute('data-ha-skin-layer')) {
        state.skinSubLayer = target.getAttribute('data-ha-skin-layer');
        updateSkinPanelUI();
        applyXrayAndIsolationVisuals();
        if (state.skinSubLayer === 'hypodermis') setStatusPill(copy().statusSkinHypoNote, false);
        else if (state.skinSubLayer === 'dermis') setStatusPill(copy().statusSkinDermisNote, false);
        else setStatusPill(copy().statusReady, false);
        return;
      }
      if (target.id === 'ha-skin-solid-toggle') {
        state.skinSubLayer = 'epidermis';
        state.skinOpacity = state.skinOpacity >= 0.95 ? 0.62 : 1.0;
        updateSkinPanelUI();
        applyXrayAndIsolationVisuals();
        return;
      }
      if (target.hasAttribute('data-ha-layer')) {
        const lid = target.getAttribute('data-ha-layer');
        state.layerVisibility[lid] = !state.layerVisibility[lid];
        renderLayerButtons();
        updateSkinPanelUI();
        if (state.layerVisibility[lid]) {
          await ensureLayerLoaded(lid);
        } else if (layerGroups.has(lid)) {
          layerGroups.get(lid).visible = false;
          applyXrayAndIsolationVisuals();
          requestRender();
        }
        return;
      }
      if (target.id === 'ha-btn-show-all') {
        for (const cfg of LAYER_CONFIGS) {
          if (!cfg.available) continue;
          state.layerVisibility[cfg.id] = true;
          ensureLayerLoaded(cfg.id);
        }
        renderLayerButtons();
        updateSkinPanelUI();
        return;
      }
      if (target.id === 'ha-btn-hide-all') {
        for (const cfg of LAYER_CONFIGS) {
          state.layerVisibility[cfg.id] = false;
          if (layerGroups.has(cfg.id)) layerGroups.get(cfg.id).visible = false;
        }
        renderLayerButtons();
        updateSkinPanelUI();
        requestRender();
        return;
      }
      if (target.id === 'ha-btn-xray') {
        state.isXray = !state.isXray;
        applyXrayAndIsolationVisuals();
        updateControlButtonsState();
        return;
      }
      if (target.id === 'ha-btn-reset' || target.id === 'ha-cam-reset') {
        setCameraAngle('reset');
        return;
      }
      if (target.hasAttribute('data-ha-cam')) {
        setCameraAngle(target.getAttribute('data-ha-cam'));
        return;
      }
      if (target.id === 'ha-cam-zoom-in' && camera && controls) {
        const offset = camera.position.clone().sub(controls.target).multiplyScalar(0.8);
        if (offset.length() >= controls.minDistance) {
          tweenCameraTo(controls.target.clone().add(offset), controls.target.clone(), 280);
        }
        return;
      }
      if (target.id === 'ha-cam-zoom-out' && camera && controls) {
        const offset = camera.position.clone().sub(controls.target).multiplyScalar(1.25);
        if (offset.length() <= controls.maxDistance) {
          tweenCameraTo(controls.target.clone().add(offset), controls.target.clone(), 280);
        }
        return;
      }
      if (target.id === 'ha-cam-rotate') {
        state.autoRotate = !state.autoRotate;
        updateControlButtonsState();
        requestRender();
        return;
      }
      if (target.id === 'ha-status-retry') {
        for (const [lid, st] of Object.entries(state.layerStatus)) {
          if (st === 'error') {
            state.layerStatus[lid] = 'idle';
            ensureLayerLoaded(lid);
          }
        }
        return;
      }
      if (target.hasAttribute('data-ha-select-organ')) {
        const oid = target.getAttribute('data-ha-select-organ');
        state.searchQuery = '';
        const input = el('ha-search-input');
        if (input) input.value = '';
        renderSearchResults();
        await selectOrgan(oid, { openDetail: false, focusCamera: true });
        return;
      }
      if (target.hasAttribute('data-ha-toggle-hide-part')) {
        toggleHideOrgan(target.getAttribute('data-ha-toggle-hide-part'));
        return;
      }
      if (target.hasAttribute('data-ha-restore-hidden')) {
        restoreAllHiddenParts();
        return;
      }
      if (target.hasAttribute('data-ha-clear-selection')) {
        state.selectedOrganId = null;
        state.isIsolated = false;
        applyXrayAndIsolationVisuals();
        renderQuickCard();
        return;
      }
      if (target.hasAttribute('data-ha-toggle-isolate')) {
        state.isIsolated = !state.isIsolated;
        applyXrayAndIsolationVisuals();
        renderQuickCard();
        return;
      }
      if (target.hasAttribute('data-ha-focus-cam')) {
        focusHighlightedMeshes();
        return;
      }
      if (target.hasAttribute('data-ha-open-detail')) {
        openDetailModal(target.getAttribute('data-ha-open-detail'));
        return;
      }
      if (target.hasAttribute('data-ha-close-detail')) {
        closeDetailModal();
        return;
      }
      if (target.hasAttribute('data-ha-jump-3d')) {
        const oid = target.getAttribute('data-ha-jump-3d');
        closeDetailModal();
        await selectOrgan(oid, { openDetail: false, focusCamera: true, switchToExplorer: true });
        return;
      }
      if (target.hasAttribute('data-ha-sys-filter')) {
        state.systemsFilter = target.getAttribute('data-ha-sys-filter');
        renderSystemsAtlas();
        return;
      }
      if (target.hasAttribute('data-ha-toggle-3d-only')) {
        state.only3DFilter = !state.only3DFilter;
        renderSystemsAtlas();
      }
    });

    const searchInput = el('ha-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value || '';
        renderSearchResults();
        if (state.view === 'systems') renderSystemsAtlas();
      });
    }

    const skinSlider = el('ha-skin-opacity-slider');
    if (skinSlider) {
      skinSlider.addEventListener('input', (e) => {
        const pct = Math.max(15, Math.min(100, Number(e.target.value) || 62));
        state.skinOpacity = pct / 100;
        if (state.skinSubLayer !== 'epidermis') state.skinSubLayer = 'epidermis';
        updateSkinPanelUI();
        applyXrayAndIsolationVisuals();
      });
    }
  }

  window.addEventListener('languageChanged', () => {
    if (state.isOpen) applyTexts();
  });

  window.addEventListener('humanAnatomyDbUpdated', () => {
    if (!state.isOpen) return;
    renderSearchResults();
    renderQuickCard();
    if (state.view === 'systems') renderSystemsAtlas();
    if (state.view === 'reference') renderReferenceView();
    if (state.detailModalOrganId) renderDetailModal(state.detailModalOrganId);
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#human-anatomy-atlas') open();
    else if (state.isOpen) close();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isOpen) {
      if (state.detailModalOrganId) closeDetailModal();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    bindSectionEvents();
    if (window.location.hash === '#human-anatomy-atlas') {
      open();
    }
  });

  window.HumanAnatomyAtlas = {
    open,
    close,
    selectOrgan,
    setView,
    setBodySex,
    toggleTheme,
    isOpen: () => state.isOpen,
    getState: () => ({
      bodySex: state.bodySex,
      skinSubLayer: state.skinSubLayer,
      skinOpacity: state.skinOpacity,
      layerVisibility: Object.assign({}, state.layerVisibility)
    }),
    getPerformanceMetrics: () => Object.assign({}, perfMetrics)
  };

  window.openHumanAnatomyAtlas = function (opts) {
    open(opts);
  };
})();
