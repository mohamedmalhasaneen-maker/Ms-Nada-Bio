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
  const SKIN_TONE_STORAGE_KEY = 'bio_human_atlas_skin_tone';
  const HAIR_COLOR_STORAGE_KEY = 'bio_human_atlas_hair_color';

  // Photorealistic Medical Organ & Tissue Color Rules (Zero Neon / Lifelike Clinical Atlas)
  const ORGAN_COLOR_RULES = [
    { match: /liver|segment of liver/i, color: 0x6b2420, roughness: 0.36 },
    { match: /gallbladder|bile duct/i, color: 0x2f5d3a, roughness: 0.34 },
    { match: /lung|bronchus|trachea|pleura/i, color: 0xc48b92, roughness: 0.54 },
    { match: /stomach|oesophagus|duodenum|jejunum|ileum/i, color: 0xc97b6d, roughness: 0.46 },
    { match: /colon|rectum|appendix|taenia|omentum|mesocolon|cecum/i, color: 0xd49581, roughness: 0.48 },
    { match: /kidney|renal/i, color: 0x7a2b2e, roughness: 0.36 },
    { match: /spleen/i, color: 0x5c2438, roughness: 0.38 },
    { match: /bladder|ureter|urethra/i, color: 0xc28a6c, roughness: 0.46 },
    { match: /pancreas/i, color: 0xd4b26f, roughness: 0.50 },
    { match: /thyroid/i, color: 0x9e4b3a, roughness: 0.42 },
    { match: /parathyroid/i, color: 0xc79248, roughness: 0.44 },
    { match: /suprarenal|adrenal/i, color: 0xd1a24a, roughness: 0.44 },
    { match: /adenohypophysis|neurohypophysis/i, color: 0xb9828d, roughness: 0.42 },
    { match: /pineal/i, color: 0xc5b296, roughness: 0.46 },
    { match: /hypothalamus/i, color: 0xcfa4b0, roughness: 0.44 },
    { match: /thymus/i, color: 0xc99c8c, roughness: 0.48 },
    { match: /testis|epididymis|ductus|ejaculatory|prostate|seminal|penis/i, color: 0xb06570, roughness: 0.46 },
    // Female Reproductive System (Natural Medical Atlas Tissue Tones)
    { match: /vh_f_.*(broad_ligament|round_ligament|uterosacral_ligament|ovarian_ligament|suspensory_ligament)/i, color: 0xd8ccb8, roughness: 0.44, transparent: true, opacity: 0.88 },
    { match: /vh_f_.*(uterus|cornua|uterine_segment)/i, color: 0xa8485c, roughness: 0.40 },
    { match: /vh_f_.*(cervix|cervicovaginal)/i, color: 0xb85c6e, roughness: 0.42 },
    { match: /vh_f_.*vagina/i, color: 0xb55d6e, roughness: 0.44 },
    { match: /vh_f_.*vulva_labia_majora/i, color: 0xc79282, roughness: 0.56 },
    { match: /vh_f_.*vulva_labia_minora/i, color: 0xc07272, roughness: 0.46 },
    { match: /vh_f_.*clitoris/i, color: 0xb04e60, roughness: 0.40 },
    { match: /vh_f_.*vestibule/i, color: 0xbd6874, roughness: 0.42 },
    { match: /vh_f_.*ovary/i, color: 0xe5cc9c, roughness: 0.42 },
    { match: /vh_f_.*(uterine_tube|fallopian|fibria|ostium)/i, color: 0xc46072, roughness: 0.44 },
    { match: /vh_f_.*fat_/i, color: 0xe8c97a, roughness: 0.52 },
    { match: /vh_f_.*(mammary|lactiferous)/i, color: 0xe0b1b6, roughness: 0.46 },
    { match: /vh_f_.*(nipple|areola)/i, color: 0xa66b60, roughness: 0.50 },
    { match: /pharynx|tongue|palate|uvula|gingiva|parotid|submandibular|sublingual|epiglottis|mucosa/i, color: 0xc26e72, roughness: 0.46 }
  ];

  // Exact 5 Reference Human Skin Tone Presets (applied identically to Male & Female outer Skin Mesh)
  const SKIN_TONES = {
    very_light: { hex: 0xE8C2AD, ar: 'بشرة فاتحة جدًا', en: 'Very Light' },
    light:      { hex: 0xE6B99B, ar: 'بشرة فاتحة',       en: 'Light' },
    wheatish:   { hex: 0xC98F75, ar: 'بشرة قمحية',       en: 'Wheatish' },
    tan:        { hex: 0xA66C55, ar: 'بشرة سمراء',       en: 'Tan' },
    dark:       { hex: 0x765044, ar: 'بشرة داكنة',       en: 'Dark' }
  };

  // 5 Natural Hair Color Presets (applied dynamically to scalp base, layered cards, and harmonized brows/lashes)
  const HAIR_COLORS = {
    black:       { hex: 0x1e1a18, scalp: 0x171412, brow: 0x1c1816, lash: 0x141110, ar: 'أسود طبيعي',  en: 'Natural Black' },
    espresso:    { hex: 0x3b2820, scalp: 0x261914, brow: 0x2e1f18, lash: 0x1b1310, ar: 'بني داكن',    en: 'Espresso' },
    chestnut:    { hex: 0x6b3f26, scalp: 0x452818, brow: 0x4a2c1c, lash: 0x241711, ar: 'كستنائي',     en: 'Chestnut' },
    dark_blonde: { hex: 0x9d7648, scalp: 0x6e5130, brow: 0x6b4e2f, lash: 0x2e2116, ar: 'أشقر داكن',   en: 'Dark Blonde' },
    auburn:      { hex: 0x7a3420, scalp: 0x522214, brow: 0x572617, lash: 0x24140f, ar: 'نحاسي داكن',  en: 'Auburn' }
  };

  function applySRGBColorToMaterial(mat, hex) {
    if (!mat || !mat.color) return;
    mat.color.setHex(hex);
    // Three.js r128 does not auto-convert hex colors from sRGB to linear when sRGBEncoding output is enabled
    if (typeof mat.color.convertSRGBToLinear === 'function') {
      mat.color.convertSRGBToLinear();
    }
  }

  // Ligament / Tendon / Capsule classifier inside /models/muscles.glb & /models/nervous_system.glb
  const LIGAMENT_NODE_REGEX = /(ligament|tendon|retinaculum|capsule|membrane|aponeurosis|linea alba)/i;
  const EXCLUDE_FASCIA_REGEX = /(fascia|bursa|fat pad|labrum)/i;

  // Endocrine & Reproductive node classifiers across shared Z-Anatomy GLBs
  const ENDOCRINE_NODE_REGEX = /(adenohypophysis|neurohypophysis|pineal|hypothalamus|thyroid gland|parathyroid|thymus|suprarenal|adrenal|pancreas|testis|vh_f_.*ovary)/i;
  const MALE_REPRO_NODE_REGEX = /(testis|epididymis|ductus deferens|ejaculatory duct|prostate|seminal gland|penis|glans penis|corpus cavernosum|corpus spongiosum|testicular artery|testicular vein)/i;

  // Male vs Female node classification in shared GLBs
  const MALE_PELVIS_REGEX = /^(Hip bone|Sacrum|Coccyx)/i;
  const MALE_ONLY_ALL_LAYERS_REGEX = /(testis|testicular artery|testicular vein|epididymis|ductus deferens|ejaculatory duct|prostate|seminal gland|penis|glans penis|corpus cavernosum|corpus spongiosum)/i;

  // Male & Female Reproductive Individual Toggle Groups (separated cleanly into External vs Internal)
  const FEMALE_REPRO_SUBPARTS = [
    { key: 'vulva', organId: 'reproductive_015', group: 'external', label_ar: 'الفرج والفتحات', label_en: 'Vulva & Openings' },
    { key: 'mammary', organId: 'reproductive_016', group: 'external', label_ar: 'الغدد الثديية', label_en: 'Mammary' },
    { key: 'vagina', organId: 'reproductive_014', group: 'internal', label_ar: 'المهبل', label_en: 'Vagina' },
    { key: 'uterus', organId: 'reproductive_011', group: 'internal', label_ar: 'الرحم', label_en: 'Uterus' },
    { key: 'cervix', organId: 'reproductive_013', group: 'internal', label_ar: 'عنق الرحم', label_en: 'Cervix' },
    { key: 'tubes', organId: 'reproductive_010', group: 'internal', label_ar: 'قناتا فالوب', label_en: 'Fallopian Tubes' },
    { key: 'ovaries', organId: 'reproductive_009', group: 'internal', label_ar: 'المبيضان', label_en: 'Ovaries' },
    { key: 'ligaments', organId: 'reproductive_017', group: 'internal', label_ar: 'الأربطة الداعمة', label_en: 'Ligaments' }
  ];

  const MALE_REPRO_SUBPARTS = [
    { key: 'penis', organId: 'reproductive_008', group: 'external', label_ar: 'القضيب والصفن', label_en: 'Penis & Scrotum' },
    { key: 'testes', organId: 'reproductive_001', group: 'external', label_ar: 'الخصيتان', label_en: 'Testes' },
    { key: 'epididymis', organId: 'reproductive_003', group: 'external', label_ar: 'البربخ', label_en: 'Epididymis' },
    { key: 'vas', organId: 'reproductive_004', group: 'internal', label_ar: 'الأسهر', label_en: 'Vas Deferens' },
    { key: 'seminal', organId: 'reproductive_005', group: 'internal', label_ar: 'الحويصلتان المنويتان', label_en: 'Seminal Vesicles' },
    { key: 'prostate', organId: 'reproductive_006', group: 'internal', label_ar: 'البروستاتا', label_en: 'Prostate' },
    { key: 'bulbourethral', organId: 'reproductive_007', group: 'internal', label_ar: 'غدتا كوبر', label_en: 'Bulbourethral' }
  ];

  const LAYER_CONFIGS = [
    { id: 'skeletal', color: '#ded4b8', hex: 0xded4b8, roughness: 0.56, glb: '/models/skeleton.glb', femalePelvisGlb: '/models/female_pelvis.glb', defaultVisible: true, available: true },
    { id: 'muscular', color: '#9e2b31', hex: 0x9e2b31, roughness: 0.54, glb: '/models/muscles.glb', defaultVisible: false, available: true },
    { id: 'nervous', color: '#d9c282', hex: 0xd9c282, roughness: 0.44, glb: '/models/nerves.glb', defaultVisible: false, available: true },
    { id: 'organs', color: '#c97b6d', hex: 0xc97b6d, roughness: 0.46, glb: '/models/organs.glb', defaultVisible: false, available: true },
    { id: 'ligaments', color: '#d9cfb4', hex: 0xd9cfb4, roughness: 0.44, glb: '/models/muscles.glb', defaultVisible: false, available: true },
    { id: 'cardiovascular', color: '#b02226', hex: 0xb02226, roughness: 0.34, glb: '/models/cardiovascular.glb', defaultVisible: false, available: true },
    { id: 'vessels', color: '#7eb08a', hex: 0x7eb08a, roughness: 0.40, glb: '/models/lymphatic.glb', defaultVisible: false, available: true },
    { id: 'endocrine', color: '#d1a24a', hex: 0xd1a24a, roughness: 0.44, glb: '/models/organs.glb', defaultVisible: false, available: true },
    { id: 'reproductive', color: '#be5d72', hex: 0xbe5d72, roughness: 0.44, glb: '/models/organs.glb', femaleReproGlb: '/models/female_reproductive.glb', femaleReproExtraGlb: '/models/female_reproductive_extra.glb', defaultVisible: false, available: true },
    { id: 'skin', color: '#cfa983', hex: 0xcfa983, roughness: 0.64, glb: '/models/male_skin.glb', femaleGlb: '/models/female_skin.glb', hypodermisMaleGlb: '/models/male_hypodermis.glb', hypodermisFemaleGlb: '/models/female_hypodermis.glb', defaultVisible: false, available: true }
  ];

  // Bilingual UI Copy
  const UI_COPY = {
    ar: {
      brandTitle: 'أطلس التشريح البشري ثلاثي الأبعاد',
      brandSubtitle: 'نظام تشريحي متكامل • 11 جهازاً حيوياً',
      backMainAtlas: 'الأطلس المنهجي',
      navExplorer: 'المستكشف 3D',
      navSystems: 'الأجهزة الـ 11',
      navReference: 'الفهارس والمرجع',
      themeLightTip: 'التبديل للوضع النهاري السريري',
      themeDarkTip: 'التبديل للوضع الليلي التشريحي',
      fullscreenEnterTip: 'ملء الشاشة',
      fullscreenExitTip: 'إنهاء ملء الشاشة',
      langBtnLabel: 'EN',
      sexTitle: 'نوع الجسم',
      sexMaleShort: 'رجل',
      sexFemaleShort: 'امرأة',
      sexMaleBtn: 'جسم رجل',
      sexFemaleBtn: 'جسم امرأة',
      sexMaleBadge: 'Male (Z-Anatomy)',
      sexFemaleBadge: 'Female (NIH VH_F)',
      layersTitle: 'طبقات الجسم التشريحية (10)',
      sidePanelBtn: 'القائمة والطبقات',
      sidePanelTitle: 'القائمة التشريحية',
      viewModesTitle: 'أوضاع العرض التشريحي',
      modeSkinOnly: 'الجلد فقط',
      modeFullAnatomy: 'الجسم الكامل',
      modeSkeletonOnly: 'الهيكل العظمي',
      modeMusclesOnly: 'العضلات فقط',
      modeInternalAnatomy: 'الأعضاء الداخلية',
      modeCutaway: 'مقطع تشريحي',
      modeSkinSkeleton: 'جلد + هيكل',
      modeReproductiveOnly: 'الجهاز التناسلي',
      cutawayLabel: 'مستوى القطع التشريحي',
      cutCoronal: 'إكليلي',
      cutSagittal: 'سهمي',
      cutSagR: 'أيمن',
      cutSagL: 'أيسر',
      cutTrans: 'مستعرض',
      cutFlipBtn: 'عكس الاتجاه',
      cutGuideBtn: 'إطار القطع',
      cutResetBtn: 'إعادة المقطع',
      cutScopeAll: 'قطع شامل',
      cutScopeBones: 'حفظ العظام',
      cutScopeWall: 'جلد وعضلات',
      statusCutawayReady: 'وضع المقطع التشريحي 3D نشط • اسحب شريط العمق أو انقر على أي عضو داخلي للفحص',
      statusCutawayReset: 'تمت إعادة المقطع التشريحي إلى وضعه الأصلي',
      reproPanelTitle: 'أجزاء الجهاز التناسلي',
      reproPanelTitleMale: 'الجهاز التناسلي الذكري',
      reproPanelTitleFemale: 'الجهاز التناسلي الأنثوي',
      reproScopeAll: 'الكل',
      reproScopeExternal: 'خارجي',
      reproScopeInternal: 'داخلي',
      reproExternalHeader: 'الأعضاء الخارجية',
      reproInternalHeader: 'الأعضاء الداخلية',
      skinPanelTitle: 'مستكشف طبقات الجلد',
      skinOnlyLabel: 'الجلد فقط',
      skinMusclesLabel: 'جلد + عضلات',
      skinToneLabel: 'درجة البشرة',
      skinEpidermis: 'البشرة',
      skinDermis: 'الأدمة',
      skinHypodermis: 'تحت الجلد',
      skinOpacityLabel: 'شفافية الجلد',
      skinSolidLabel: 'كامل 100%',
      skinTranslucentLabel: 'شفاف 62%',
      skinHairColorLabel: 'لون الشعر',
      skinHairHideLabel: 'إخفاء الشعر',
      skinHairShowLabel: 'إظهار الشعر',
      searchPlaceholder: 'ابحث بالعربية، الإنجليزية، أو اللاتينية...',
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
      quickUnisolate: 'إظهار الهيكل بالكامل',
      viewModeFull: 'كامل',
      viewModeContext: 'بسياق',
      viewModeIsolated: 'معزول',
      restoreFullAnatomy: 'إظهار الهيكل بالكامل',
      latinLabel: 'الاسم اللاتيني',
      pdfSourceLabel: 'المرجع الرسمي (PDF)',
      parentLabel: 'التركيب الرئيسي',
      childrenLabel: 'الأجزاء الفرعية التفاعلية',
      refIndexesTitle: 'فهارس مرجع داتا التشريح.pdf التفاعلية (10 أجزاء — 266 صفحة)',
      missingMeshBadge: 'غير متاح كمجسم منفصل',
      isolate3DBtn: 'عزل 3D',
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
        organs: 'الأعضاء الداخلية',
        ligaments: 'الأربطة والأوتار',
        cardiovascular: 'القلب والأوعية الدموية',
        vessels: 'الجهاز الليمفاوي والعقد',
        endocrine: 'الغدد الصماء',
        reproductive: 'الجهاز التناسلي',
        skin: 'الجلد وطبقاته'
      }
    },
    en: {
      brandTitle: '3D Human Anatomy Atlas',
      brandSubtitle: 'Complete Anatomical System • 11 Organ Systems',
      backMainAtlas: 'Curriculum Atlas',
      navExplorer: '3D Explorer',
      navSystems: '11 Systems',
      navReference: 'Indexes & Reference',
      themeLightTip: 'Switch to Clinical Light Mode',
      themeDarkTip: 'Switch to Dark Studio Mode',
      fullscreenEnterTip: 'Enter Fullscreen',
      fullscreenExitTip: 'Exit Fullscreen',
      langBtnLabel: 'عربي',
      sexTitle: 'Body Model',
      sexMaleShort: 'Male',
      sexFemaleShort: 'Female',
      sexMaleBtn: 'Male Body',
      sexFemaleBtn: 'Female Body',
      sexMaleBadge: 'Male (Z-Anatomy)',
      sexFemaleBadge: 'Female (NIH VH_F)',
      layersTitle: 'Anatomical Body Layers (10)',
      sidePanelBtn: 'Menu & Layers',
      sidePanelTitle: 'Controls & Layers',
      viewModesTitle: 'Anatomical Display Modes',
      modeSkinOnly: 'Skin Only',
      modeFullAnatomy: 'Full Body',
      modeSkeletonOnly: 'Skeleton Only',
      modeMusclesOnly: 'Muscles Only',
      modeInternalAnatomy: 'Internal Anatomy',
      modeCutaway: 'Cutaway',
      modeSkinSkeleton: 'Skin + Skeleton',
      modeReproductiveOnly: 'Reproductive',
      cutawayLabel: 'Anatomical Section Plane',
      cutCoronal: 'Coronal',
      cutSagittal: 'Sagittal',
      cutSagR: 'Right',
      cutSagL: 'Left',
      cutTrans: 'Transverse',
      cutFlipBtn: 'Flip Side',
      cutGuideBtn: 'Plane Frame',
      cutResetBtn: 'Reset Cut',
      cutScopeAll: 'All Layers',
      cutScopeBones: 'Keep Bones',
      cutScopeWall: 'Wall Only',
      statusCutawayReady: '3D Anatomical Section active • Drag depth slider or tap any exposed internal organ to inspect',
      statusCutawayReset: 'Anatomical section reset to default orientation and depth',
      reproPanelTitle: 'Reproductive System',
      reproPanelTitleMale: 'Male Reproductive Parts',
      reproPanelTitleFemale: 'Female Reproductive Parts',
      reproScopeAll: 'All',
      reproScopeExternal: 'External',
      reproScopeInternal: 'Internal',
      reproExternalHeader: 'External Structures',
      reproInternalHeader: 'Internal Organs',
      skinPanelTitle: 'Skin Layer Explorer',
      skinOnlyLabel: 'Skin Only',
      skinMusclesLabel: 'Skin + Muscles',
      skinToneLabel: 'Skin Tone',
      skinEpidermis: 'Epidermis',
      skinDermis: 'Dermis',
      skinHypodermis: 'Hypodermis',
      skinOpacityLabel: 'Skin Opacity',
      skinSolidLabel: 'Solid 100%',
      skinTranslucentLabel: 'Sheer 62%',
      skinHairColorLabel: 'Hair Color',
      skinHairHideLabel: 'Hide Hair',
      skinHairShowLabel: 'Show Hair',
      searchPlaceholder: 'Search Arabic, English, or Latin name...',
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
      quickUnisolate: 'Show Full Anatomy',
      viewModeFull: 'Full View',
      viewModeContext: 'Context',
      viewModeIsolated: 'Isolated',
      restoreFullAnatomy: 'Show Full Anatomy',
      latinLabel: 'Latin Name',
      pdfSourceLabel: 'Reference Source (PDF)',
      parentLabel: 'Parent Structure',
      childrenLabel: 'Interactive Sub-parts',
      refIndexesTitle: 'Interactive PDF Reference Indexes (10 Parts — 266 Pages)',
      missingMeshBadge: 'No Independent Mesh',
      isolate3DBtn: 'Isolate 3D',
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
        organs: 'Internal Viscera',
        ligaments: 'Ligaments & Tendons',
        cardiovascular: 'Heart & Vessels',
        vessels: 'Lymphatic & Nodes',
        endocrine: 'Endocrine Glands',
        reproductive: 'Reproductive System',
        skin: 'Skin & Hypodermis'
      }
    }
  };

  const state = {
    isOpen: false,
    view: 'explorer', // 'explorer' | 'systems' | 'reference'
    previousView: 'explorer',
    bodySex: 'male', // 'male' | 'female'
    skinTone: (function () {
      try {
        const saved = window.localStorage.getItem(SKIN_TONE_STORAGE_KEY);
        return saved && SKIN_TONES[saved] ? saved : 'wheatish';
      } catch (_) {
        return 'wheatish';
      }
    })(),
    skinSubLayer: 'epidermis', // 'epidermis' | 'dermis' | 'hypodermis'
    skinOpacity: 0.62,
    skinHairVisible: true,
    skinHairColor: (function () {
      try {
        const saved = window.localStorage.getItem(HAIR_COLOR_STORAGE_KEY);
        return saved && HAIR_COLORS[saved] ? saved : 'espresso';
      } catch (_) {
        return 'espresso';
      }
    })(),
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
    selectedNodeCard: null, // synthesized scientific card for unmapped Z-Anatomy meshes
    detailModalOrganId: null,
    searchQuery: '',
    systemsFilter: 'all',
    only3DFilter: false,
    isIsolated: false,
    viewIsolationMode: 'full', // 'full' | 'context' | 'isolated'
    expandedPdfPart: 1,
    isXray: false,
    autoRotate: false,
    mobileLayersOpen: false,
    desktopLayersOpen: true,
    activeViewMode: 'skeleton-only',
    reproScope: 'all', // 'all' | 'external' | 'internal'
    cutawayEnabled: false,
    cutawayAxis: 'coronal', // 'coronal' | 'sagittal' | 'transverse'
    cutawayFlipped: false,
    cutawayScope: 'all', // 'all' | 'keep-bones' | 'skin-muscles'
    cutawayShowGuide: true,
    cutawayPct: 52,
    hiddenOrganIds: new Set(),
    layerVisibility: {
      skeletal: true,
      muscular: false,
      nervous: false,
      organs: false,
      ligaments: false,
      cardiovascular: false,
      vessels: false,
      endocrine: false,
      reproductive: false,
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
  let qualityTier = 'balanced'; // 'high' | 'balanced' | 'fast'
  let activeDpr = 1.25;
  let motionLodActive = false;
  let slowFrameStreak = 0;
  let fastFrameStreak = 0;
  let bodySexRequestSeq = 0;
  let hemiLightRef = null;
  let keyLightRef = null;
  let fillLightRef = null;
  let rimLightRef = null;
  let sectionPlaneGuide = null;

  const perfMetrics = {
    frameCount: 0,
    lastFpsUpdate: 0,
    currentFps: 60,
    lastFrameDuration: 1.2,
    avgFrameDuration: 1.2,
    loadTimeMs: 0,
    interactionLatencyMs: 2,
    activeMeshes: 0,
    contextLostCount: 0,
    qualityTier: 'BALANCED',
    dpr: 1.25
  };

  // Pre-allocated scratch math objects (Zero GC inside render loop)
  const _tmpOffset = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpRight = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpUp = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpNdc = typeof THREE !== 'undefined' ? new THREE.Vector2() : null;
  const _tmpNormalMat = typeof THREE !== 'undefined' ? new THREE.Matrix3() : null;
  const _tmpVecA = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;
  const _tmpNormA = typeof THREE !== 'undefined' ? new THREE.Vector3() : null;

  // GLB fetch cache & layer groups & shared material pools
  let gltfLoaderInstance = null;
  let dracoLoaderInstance = null;
  function getGltfLoader() {
    if (window.AnatomySharedCore && window.AnatomySharedCore.getGltfLoader) {
      return window.AnatomySharedCore.getGltfLoader();
    }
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
  const layerLoadLocks = new Map(); // layerId -> Promise<void>
  const materialPool = new Map(); // styleKey -> THREE.MeshStandardMaterial
  const cutawayMaterialCache = new Map(); // baseMaterial.uuid -> THREE.Material (isolated clipped DoubleSide clones)
  let sharedHighlightMaterial = null;
  let sharedXraySkeletalMaterial = null;
  let sharedXrayMuscularMaterial = null;
  let sharedTransform = null; // { scale: number, offset: THREE.Vector3 } from skeleton.glb
  let highlightedMeshes = [];
  let highlightOutlineMeshes = [];
  let highlightTempMaterials = [];
  let selectedNodeMeshRef = null;

  function getPooledMaterial(opts) {
    if (window.AnatomySharedCore && window.AnatomySharedCore.getPooledMaterial) {
      return window.AnatomySharedCore.getPooledMaterial(opts);
    }
    const color = opts.color !== undefined ? opts.color : 0xe5dec9;
    const roughness = opts.roughness !== undefined ? opts.roughness : 0.5;
    const metalness = opts.metalness !== undefined ? opts.metalness : 0.03;
    const transparent = Boolean(opts.transparent);
    const opacity = opts.opacity !== undefined ? opts.opacity : 1.0;
    const depthWrite = opts.depthWrite !== undefined ? Boolean(opts.depthWrite) : !transparent;
    const side = opts.side !== undefined ? opts.side : THREE.FrontSide;
    const polygonOffset = Boolean(opts.polygonOffset);
    const key = [color, roughness.toFixed(2), metalness.toFixed(2), transparent ? 1 : 0, opacity.toFixed(2), depthWrite ? 1 : 0, side, polygonOffset ? 1 : 0].join('_');
    if (materialPool.has(key)) return materialPool.get(key);
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      transparent,
      opacity,
      depthWrite,
      side,
      polygonOffset,
      polygonOffsetFactor: polygonOffset ? -1 : 0,
      polygonOffsetUnits: polygonOffset ? -1 : 0
    });
    materialPool.set(key, mat);
    return mat;
  }

  const contextGhostMaterialCache = new WeakMap();
  function getContextGhostMaterial(baseMat) {
    if (!baseMat) return baseMat;
    if (contextGhostMaterialCache.has(baseMat)) return contextGhostMaterialCache.get(baseMat);
    const cloned = baseMat.clone();
    cloned.transparent = true;
    cloned.opacity = 0.14;
    cloned.depthWrite = false;
    cloned.needsUpdate = true;
    contextGhostMaterialCache.set(baseMat, cloned);
    return cloned;
  }

  function updateIsolationBarUI() {
    const bar = el('ha-isolation-bar');
    const hasSelection = Boolean(state.selectedOrganId || state.selectedNodeCard);
    const mode = state.viewIsolationMode || (state.isIsolated ? 'isolated' : 'full');
    const restoreBtn = el('ha-restore-full-btn');
    const restoreLbl = el('ha-restore-full-label');
    const c = copy();
    if (restoreLbl) restoreLbl.textContent = c.restoreFullAnatomy;
    const lblFull = el('ha-iso-full-label');
    const lblCtx = el('ha-iso-context-label');
    const lblIso = el('ha-iso-isolated-label');
    if (lblFull) lblFull.textContent = c.viewModeFull;
    if (lblCtx) lblCtx.textContent = c.viewModeContext;
    if (lblIso) lblIso.textContent = c.viewModeIsolated;

    if (bar) {
      bar.classList.toggle('hidden', !hasSelection && mode === 'full');
    }
    if (restoreBtn) {
      restoreBtn.classList.toggle('hidden', mode === 'full');
    }
    document.querySelectorAll('[data-ha-iso-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-iso-mode') === mode);
    });
  }

  function setViewIsolationMode(mode) {
    const valid = mode === 'isolated' || mode === 'context' || mode === 'full' ? mode : 'full';
    state.viewIsolationMode = valid;
    state.isIsolated = valid === 'isolated';
    updateIsolationBarUI();
    applyXrayAndIsolationVisuals();
    renderQuickCard();
    if (state.detailModalOrganId) renderDetailModal(state.detailModalOrganId);
    const c = copy();
    if (valid === 'full') setStatusPill(c.statusReady, false);
    else if (valid === 'context') setStatusPill((getLang() === 'en' ? 'Context View: selected opaque, surroundings semi-transparent' : 'وضع السياق: التركيب المحدد واضح والمحيط شفاف جزئياً'), false);
    else setStatusPill((getLang() === 'en' ? 'Isolated View active — tap "Show Full Anatomy" to restore' : 'وضع العزل نشط — اضغط «إظهار الهيكل بالكامل» للاستعادة'), false);
    requestRender();
  }

  function ensureSharedEffectMaterials() {
    if (typeof THREE === 'undefined') return;
    if (!sharedHighlightMaterial) {
      sharedHighlightMaterial = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.55,
        roughness: 0.38,
        metalness: 0.06,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
        side: THREE.FrontSide
      });
    }
    if (!sharedXraySkeletalMaterial) {
      sharedXraySkeletalMaterial = new THREE.MeshStandardMaterial({
        color: 0xe5dec9,
        roughness: 0.55,
        metalness: 0.03,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.DoubleSide
      });
    }
    if (!sharedXrayMuscularMaterial) {
      sharedXrayMuscularMaterial = new THREE.MeshStandardMaterial({
        color: 0xa83238,
        roughness: 0.55,
        metalness: 0.03,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.DoubleSide
      });
    }
  }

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
    document.documentElement.setAttribute('data-app-theme', state.theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, state.theme);
      window.localStorage.setItem('bio_atlas_theme_v1', state.theme);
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
    updateFullscreenButtonUI();
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function updateFullscreenButtonUI() {
    const fsBtn = el('ha-fullscreen-toggle');
    if (!fsBtn) return;
    const c = copy();
    const active = isFullscreenActive();
    const tip = active ? c.fullscreenExitTip : c.fullscreenEnterTip;
    fsBtn.setAttribute('title', tip);
    fsBtn.setAttribute('aria-label', tip);
    fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    fsBtn.innerHTML = active
      ? '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5"/></svg>'
      : '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>';
  }

  function toggleFullscreen() {
    if (!isFullscreenActive()) {
      const target = document.documentElement;
      const req = target.requestFullscreen || target.webkitRequestFullscreen;
      if (typeof req === 'function') {
        const res = req.call(target);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (typeof exit === 'function') {
        const res = exit.call(document);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    }
  }

  function syncSidePanelUI() {
    const drawer = el('ha-side-panel');
    const toggleBtn = el('ha-mobile-layers-toggle');
    const chevron = el('ha-mobile-layers-chevron');
    const closeBtn = el('ha-side-panel-close');
    const isDesktop = typeof window !== 'undefined' ? window.innerWidth >= 768 : true;
    const isOpen = isDesktop ? Boolean(state.desktopLayersOpen) : Boolean(state.mobileLayersOpen);
    if (drawer) {
      drawer.classList.toggle('is-desktop-collapsed', isDesktop && !state.desktopLayersOpen);
      drawer.classList.toggle('is-mobile-open', !isDesktop && Boolean(state.mobileLayersOpen));
    }
    if (toggleBtn) {
      toggleBtn.classList.toggle('is-active', isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    if (chevron) {
      chevron.textContent = isOpen ? '▲' : '▼';
    }
    if (closeBtn) {
      const tip = getLang() === 'en' ? 'Close menu' : 'إغلاق القائمة';
      closeBtn.setAttribute('aria-label', tip);
      closeBtn.setAttribute('title', tip);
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
      'ha-view-modes-title': c.viewModesTitle,
      'ha-mode-skin-only': c.modeSkinOnly,
      'ha-mode-full-anatomy': c.modeFullAnatomy,
      'ha-mode-skeleton-only': c.modeSkeletonOnly,
      'ha-mode-muscles-only': c.modeMusclesOnly,
      'ha-mode-internal-anatomy': c.modeInternalAnatomy,
      'ha-mode-cutaway': c.modeCutaway,
      'ha-mode-skin-skeleton': c.modeSkinSkeleton,
      'ha-mode-reproductive-only': c.modeReproductiveOnly,
      'ha-cutaway-label': c.cutawayLabel,
      'ha-cut-coronal': c.cutCoronal,
      'ha-cut-sagittal': c.cutSagittal,
      'ha-cut-sagr': c.cutSagR,
      'ha-cut-sagl': c.cutSagL,
      'ha-cut-trans': c.cutTrans,
      'ha-cutaway-flip-label': c.cutFlipBtn,
      'ha-cutaway-guide-label': c.cutGuideBtn,
      'ha-cutaway-reset-label': c.cutResetBtn,
      'ha-cut-scope-all': c.cutScopeAll,
      'ha-cut-scope-bones': c.cutScopeBones,
      'ha-cut-scope-wall': c.cutScopeWall,
      'ha-repro-panel-title': state.bodySex === 'female' ? c.reproPanelTitleFemale : c.reproPanelTitleMale,
      'ha-repro-scope-all': c.reproScopeAll,
      'ha-repro-scope-external': c.reproScopeExternal,
      'ha-repro-scope-internal': c.reproScopeInternal,
      'ha-skin-panel-title': c.skinPanelTitle,
      'ha-skin-only-btn': c.skinOnlyLabel,
      'ha-skin-muscles-btn': c.skinMusclesLabel,
      'ha-skin-tone-label': c.skinToneLabel,
      'ha-skin-hair-color-label': c.skinHairColorLabel,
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
      'ha-mobile-layers-label': c.sidePanelBtn,
      'ha-side-panel-title': c.sidePanelTitle
    };
    for (const [id, text] of Object.entries(mapText)) {
      const node = el(id);
      if (node) node.textContent = text;
    }

    const searchInput = el('ha-search-input');
    if (searchInput) searchInput.placeholder = c.searchPlaceholder;

    syncSidePanelUI();

    updateBodySexUI();
    updateDisplayModeButtonsUI();
    updateCutawayControlsUI();
    updateSkinPanelUI();
    updateReproPanelUI();
    updateIsolationBarUI();
    renderLayerButtons();
    renderSearchResults();
    renderQuickCard();

    if (state.view === 'systems') renderSystemsAtlas();
    if (state.view === 'reference') renderReferenceView();
    if (state.detailModalOrganId) renderDetailModal(state.detailModalOrganId);

    applyTheme();
  }

  // =========================================================================
  // Direct-Tracking Pointer Orbit Engine, Adaptive Quality & Dev Diagnostics
  // =========================================================================
  function clampTargetAndRadius(targetVec, radiusVal, minD, maxD) {
    targetVec.x = THREE.MathUtils.clamp(targetVec.x, -0.45, 0.45);
    targetVec.y = THREE.MathUtils.clamp(targetVec.y, -1.04, 1.04);
    targetVec.z = THREE.MathUtils.clamp(targetVec.z, -0.35, 0.35);
    return THREE.MathUtils.clamp(radiusVal, minD, maxD);
  }

  class AtlasDirectOrbitController {
    constructor(cam, domEl, onInteractStart, onChange, onTap) {
      this.camera = cam;
      this.domElement = domEl;
      this.onInteractStart = onInteractStart;
      this.onChange = onChange;
      this.onTap = onTap;

      this.target = new THREE.Vector3(0, 0.04, 0);
      this.minDistance = 0.42;
      this.maxDistance = 4.6;
      this.minPolarAngle = 0.06;
      this.maxPolarAngle = Math.PI - 0.06;

      this.theta = 0;
      this.phi = Math.PI / 2;
      this.radius = 2.95;

      this.velTheta = 0;
      this.velPhi = 0;
      this.lastMoveTime = 0;
      this.activePointers = new Map();
      this.mode = 'none'; // 'none' | 'rotate' | 'pan' | 'pinch'
      this.prevSingle = { x: 0, y: 0 };
      this.tapCandidate = { active: false, pointerId: -1, startX: 0, startY: 0, startTime: 0, maxDist: 0 };
      this.prevPinchDist = 0;
      this.prevPinchMid = { x: 0, y: 0 };

      this.syncFromCamera();
      this._bindEvents();
    }

    syncFromCamera() {
      const offset = _tmpOffset || new THREE.Vector3();
      offset.copy(this.camera.position).sub(this.target);
      this.radius = clampTargetAndRadius(this.target, offset.length() || 2.95, this.minDistance, this.maxDistance);
      this.theta = Math.atan2(offset.x, offset.z);
      const cosPhi = THREE.MathUtils.clamp(offset.y / this.radius, -1, 1);
      this.phi = THREE.MathUtils.clamp(Math.acos(cosPhi), this.minPolarAngle, this.maxPolarAngle);
      this.applyCamera();
    }

    applyCamera() {
      const sinPhiRadius = this.radius * Math.sin(this.phi);
      this.camera.position.set(
        this.target.x + sinPhiRadius * Math.sin(this.theta),
        this.target.y + this.radius * Math.cos(this.phi),
        this.target.z + sinPhiRadius * Math.cos(this.theta)
      );
      this.camera.lookAt(this.target);
    }

    stopInertia() {
      this.velTheta = 0;
      this.velPhi = 0;
    }

    isDragging() {
      return this.activePointers.size > 0;
    }

    hasInertia() {
      return Math.abs(this.velTheta) > 0.004 || Math.abs(this.velPhi) > 0.004;
    }

    step(dt, autoRotate, autoRotateSpeed) {
      let moved = false;

      if (this.activePointers.size === 0) {
        if (this.hasInertia()) {
          this.theta += this.velTheta * dt;
          this.phi = THREE.MathUtils.clamp(
            this.phi + this.velPhi * dt,
            this.minPolarAngle,
            this.maxPolarAngle
          );
          const decay = Math.exp(-8.5 * dt);
          this.velTheta *= decay;
          this.velPhi *= decay;
          if (!this.hasInertia()) this.stopInertia();
          moved = true;
        } else if (autoRotate) {
          this.theta += (autoRotateSpeed || 0.72) * dt;
          moved = true;
        }
      }

      if (moved) {
        this.applyCamera();
      }
      return moved;
    }

    _getTwoPointers() {
      const iter = this.activePointers.values();
      return [iter.next().value, iter.next().value];
    }

    _bindEvents() {
      const dom = this.domElement;
      dom.style.touchAction = 'none';

      this._onPointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0 && e.button !== 2 && e.pointerType === 'mouse') return;
        this.stopInertia();
        if (this.onInteractStart) this.onInteractStart();

        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (dom.setPointerCapture) {
          try { dom.setPointerCapture(e.pointerId); } catch (_) {}
        }

        if (this.activePointers.size === 1) {
          this.prevSingle.x = e.clientX;
          this.prevSingle.y = e.clientY;
          this.lastMoveTime = performance.now();
          this.mode = (e.pointerType === 'mouse' && (e.button === 2 || e.shiftKey)) ? 'pan' : 'rotate';
          this.tapCandidate = {
            active: e.button !== 2,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startTime: performance.now(),
            maxDist: 0
          };
        } else if (this.activePointers.size === 2) {
          this.mode = 'pinch';
          this.tapCandidate.active = false;
          const [p1, p2] = this._getTwoPointers();
          this.prevPinchDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
          this.prevPinchMid.x = (p1.x + p2.x) * 0.5;
          this.prevPinchMid.y = (p1.y + p2.y) * 0.5;
        }
      };

      this._onPointerMove = (e) => {
        const entry = this.activePointers.get(e.pointerId);
        if (!entry) return;
        entry.x = e.clientX;
        entry.y = e.clientY;

        const now = performance.now();

        if (this.activePointers.size === 1) {
          const dx = e.clientX - this.prevSingle.x;
          const dy = e.clientY - this.prevSingle.y;
          this.prevSingle.x = e.clientX;
          this.prevSingle.y = e.clientY;

          if (this.tapCandidate.active && e.pointerId === this.tapCandidate.pointerId) {
            const distFromStart = Math.hypot(e.clientX - this.tapCandidate.startX, e.clientY - this.tapCandidate.startY);
            if (distFromStart > this.tapCandidate.maxDist) this.tapCandidate.maxDist = distFromStart;
          }

          if (dx === 0 && dy === 0) return;

          const minDim = Math.max(300, Math.min(dom.clientWidth || window.innerWidth, dom.clientHeight || window.innerHeight));

          if (this.mode === 'pan') {
            this._panByPixels(dx, dy, minDim);
            this.stopInertia();
          } else {
            // Direct 1:1 immediate rotation matching finger/mouse travel with zero lag
            const rotScale = (2.35 * Math.PI) / minDim;
            const dTheta = -dx * rotScale;
            const dPhi = -dy * rotScale;

            this.theta += dTheta;
            this.phi = THREE.MathUtils.clamp(this.phi + dPhi, this.minPolarAngle, this.maxPolarAngle);

            const dt = Math.max(0.004, Math.min(0.05, (now - this.lastMoveTime) / 1000));
            const instVelTheta = THREE.MathUtils.clamp(dTheta / dt, -14, 14);
            const instVelPhi = THREE.MathUtils.clamp(dPhi / dt, -10, 10);
            this.velTheta = this.velTheta * 0.35 + instVelTheta * 0.65;
            this.velPhi = this.velPhi * 0.35 + instVelPhi * 0.65;
            this.lastMoveTime = now;
          }

          this.applyCamera();
          if (this.onChange) this.onChange();
        } else if (this.activePointers.size >= 2) {
          this.stopInertia();
          const [p1, p2] = this._getTwoPointers();
          const currDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
          const midX = (p1.x + p2.x) * 0.5;
          const midY = (p1.y + p2.y) * 0.5;

          const zoomRatio = this.prevPinchDist / currDist;
          this.radius = clampTargetAndRadius(this.target, this.radius * zoomRatio, this.minDistance, this.maxDistance);

          const mdx = midX - this.prevPinchMid.x;
          const mdy = midY - this.prevPinchMid.y;
          const minDim = Math.max(300, Math.min(dom.clientWidth || window.innerWidth, dom.clientHeight || window.innerHeight));
          this._panByPixels(mdx, mdy, minDim);

          this.prevPinchDist = currDist;
          this.prevPinchMid.x = midX;
          this.prevPinchMid.y = midY;

          this.applyCamera();
          if (this.onChange) this.onChange();
        }
      };

      const finishPointer = (e, isCancel) => {
        if (!this.activePointers.has(e.pointerId)) return;
        this.activePointers.delete(e.pointerId);
        if (dom.releasePointerCapture) {
          try { dom.releasePointerCapture(e.pointerId); } catch (_) {}
        }

        const now = performance.now();

        if (!isCancel && this.activePointers.size === 0 && this.tapCandidate.active && e.pointerId === this.tapCandidate.pointerId) {
          const tapDuration = now - this.tapCandidate.startTime;
          perfMetrics.interactionLatencyMs = Math.max(1, Math.round(tapDuration));
          if (this.tapCandidate.maxDist <= 7 && tapDuration <= 380) {
            this.stopInertia();
            if (this.onTap) this.onTap(e);
            this.tapCandidate.active = false;
            return;
          }
        }
        this.tapCandidate.active = false;

        if (this.activePointers.size === 1) {
          // Remaining finger after pinch: reset baseline seamlessly so camera never jumps
          const remaining = this.activePointers.values().next().value;
          this.prevSingle.x = remaining.x;
          this.prevSingle.y = remaining.y;
          this.mode = 'rotate';
          this.stopInertia();
        } else if (this.activePointers.size === 0) {
          this.mode = 'none';
          // If user paused finger before lifting, stop cleanly without drifting
          if (now - this.lastMoveTime > 55) {
            this.stopInertia();
          }
          if (this.onChange) this.onChange();
        }
      };

      this._onWheel = (e) => {
        e.preventDefault();
        this.stopInertia();
        if (this.onInteractStart) this.onInteractStart();
        const scale = e.deltaY > 0 ? 1.1 : 0.9;
        this.radius = clampTargetAndRadius(this.target, this.radius * scale, this.minDistance, this.maxDistance);
        this.applyCamera();
        if (this.onChange) this.onChange();
      };

      this._onContextMenu = (e) => e.preventDefault();

      this._onWindowBlur = () => {
        this.activePointers.clear();
        this.stopInertia();
        this.mode = 'none';
        this.tapCandidate.active = false;
      };

      dom.addEventListener('pointerdown', this._onPointerDown);
      dom.addEventListener('pointermove', this._onPointerMove);
      dom.addEventListener('pointerup', (e) => finishPointer(e, false));
      dom.addEventListener('pointercancel', (e) => finishPointer(e, true));
      dom.addEventListener('wheel', this._onWheel, { passive: false });
      dom.addEventListener('contextmenu', this._onContextMenu);
      window.addEventListener('blur', this._onWindowBlur);
    }

    _panByPixels(dx, dy, viewportMinDim) {
      const panFactor = (this.radius * 1.15) / viewportMinDim;
      const right = _tmpRight || new THREE.Vector3();
      const up = _tmpUp || new THREE.Vector3();
      this.camera.matrixWorld.extractBasis(right, up, _tmpOffset || new THREE.Vector3());
      this.target.addScaledVector(right, -dx * panFactor);
      this.target.addScaledVector(up, dy * panFactor);
      clampTargetAndRadius(this.target, this.radius, this.minDistance, this.maxDistance);
    }
  }

  function applyMotionLod(isMoving) {
    const shouldHideMicro = isMoving && (qualityTier === 'balanced' || qualityTier === 'fast') && (!controls || controls.radius > 1.75);
    if (shouldHideMicro === motionLodActive) return;
    motionLodActive = shouldHideMicro;
    for (const [layerId, meshes] of layerMeshes.entries()) {
      if (!state.layerVisibility[layerId]) continue;
      for (const m of meshes) {
        if (m.userData && m.userData.isMicroDetail) {
          m.visible = !shouldHideMicro && !m.userData.logicalHidden;
        }
      }
    }
  }

  function updateAutoQuality(frameMs, wasMoving) {
    if (!wasMoving) return;
    if (frameMs > 27) {
      slowFrameStreak++;
      fastFrameStreak = 0;
      if (slowFrameStreak >= 10 && qualityTier !== 'fast') {
        qualityTier = qualityTier === 'high' ? 'balanced' : 'fast';
        perfMetrics.qualityTier = qualityTier.toUpperCase();
        slowFrameStreak = 0;
        if (rimLightRef) rimLightRef.visible = qualityTier === 'high';
        if (fillLightRef) fillLightRef.intensity = qualityTier === 'fast' ? 0.35 : 0.52;
      }
    } else if (frameMs < 11) {
      fastFrameStreak++;
      slowFrameStreak = 0;
      if (fastFrameStreak >= 35 && qualityTier === 'fast' && !isSoftwareGl && window.innerWidth >= 1024) {
        qualityTier = 'balanced';
        perfMetrics.qualityTier = 'BALANCED';
        fastFrameStreak = 0;
        if (fillLightRef) fillLightRef.intensity = 0.52;
      }
    } else {
      slowFrameStreak = 0;
    }
  }

  function requestRender() {
    needsRender = true;
    if (state.isOpen && !document.hidden && !animFrameId) {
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
    const meshEl = el('hud-meshes');
    const texEl = el('hud-textures');
    const geoEl = el('hud-geoms');
    const ltEl = el('hud-loadtime');
    const latEl = el('hud-latency');
    const qualEl = el('hud-quality');
    const ctxEl = el('hud-context');

    if (fpsEl) {
      fpsEl.textContent = String(perfMetrics.currentFps);
      fpsEl.className = 'font-bold ' + (perfMetrics.currentFps >= 45 ? 'text-emerald-400' : perfMetrics.currentFps >= 28 ? 'text-amber-400' : 'text-rose-400');
    }
    if (ftEl) ftEl.textContent = perfMetrics.avgFrameDuration.toFixed(1) + 'ms (last ' + perfMetrics.lastFrameDuration.toFixed(1) + 'ms)';
    if (renderer && renderer.info) {
      if (dcEl) dcEl.textContent = String(renderer.info.render.calls);
      if (triEl) triEl.textContent = renderer.info.render.triangles.toLocaleString();
      if (texEl) texEl.textContent = String(renderer.info.memory.textures);
      if (geoEl) geoEl.textContent = String(renderer.info.memory.geometries);
    }
    if (meshEl) meshEl.textContent = String(perfMetrics.activeMeshes);
    if (ltEl) ltEl.textContent = perfMetrics.loadTimeMs + 'ms';
    if (latEl) latEl.textContent = perfMetrics.interactionLatencyMs + 'ms';
    if (qualEl) qualEl.textContent = perfMetrics.qualityTier + ' @' + perfMetrics.dpr + 'x';
    if (ctxEl) {
      ctxEl.textContent = perfMetrics.contextLostCount === 0 ? 'OK (0 lost)' : 'Recovered (' + perfMetrics.contextLostCount + ' lost)';
      ctxEl.className = perfMetrics.contextLostCount === 0 ? 'text-emerald-400' : 'text-amber-400';
    }
  }

  function renderLoop(now) {
    animFrameId = null;
    if (!state.isOpen || document.hidden || !renderer || !scene || !camera) return;

    const t0 = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - (lastFrameTime || now)) / 1000));
    lastFrameTime = now;

    let keepGoing = false;
    const userMoving = controls ? (controls.isDragging() || controls.hasInertia()) : false;

    if (cameraTween) {
      const elapsed = now - cameraTween.startTime;
      const t = Math.min(1, elapsed / cameraTween.duration);
      const ease = 1 - Math.pow(1 - t, 4);
      camera.position.lerpVectors(cameraTween.startPos, cameraTween.endPos, ease);
      if (controls) {
        controls.target.lerpVectors(cameraTween.startTarget, cameraTween.endTarget, ease);
        controls.syncFromCamera();
      }
      needsRender = true;
      if (t >= 1) cameraTween = null;
      else keepGoing = true;
    } else if (controls) {
      const stepped = controls.step(dt, Boolean(state.autoRotate), 0.72);
      if (stepped || controls.isDragging() || controls.hasInertia() || state.autoRotate) {
        if (stepped) needsRender = true;
        if (controls.isDragging() || controls.hasInertia() || state.autoRotate) keepGoing = true;
      }
    }

    const isSceneMoving = userMoving || Boolean(cameraTween) || Boolean(state.autoRotate);
    applyMotionLod(isSceneMoving);

    if (needsRender) {
      needsRender = false;
      renderer.render(scene, camera);
    }

    const t1 = performance.now();
    const frameDur = t1 - t0;
    perfMetrics.lastFrameDuration = frameDur;
    perfMetrics.avgFrameDuration = perfMetrics.avgFrameDuration * 0.85 + frameDur * 0.15;
    perfMetrics.frameCount++;

    updateAutoQuality(frameDur, isSceneMoving);

    if (now - perfMetrics.lastFpsUpdate >= 350) {
      perfMetrics.currentFps = Math.min(120, Math.round((perfMetrics.frameCount * 1000) / Math.max(16, now - perfMetrics.lastFpsUpdate)));
      perfMetrics.frameCount = 0;
      perfMetrics.lastFpsUpdate = now;
      updateHudDom();
    }

    if (keepGoing) {
      animFrameId = window.requestAnimationFrame(renderLoop);
    } else {
      // Restored crisp detail when settled
      if (motionLodActive) {
        applyMotionLod(false);
        renderer.render(scene, camera);
      }
      updateHudDom();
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
    camera = new THREE.PerspectiveCamera(42, width / height, 0.015, 50);
    camera.position.set(0, 0.12, 2.95);

    const isMobileOrTablet = Math.min(window.innerWidth, window.innerHeight) <= 1024 || ('ontouchstart' in window);
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;

    renderer = new THREE.WebGLRenderer({
      antialias: !isMobileOrTablet,
      alpha: true,
      powerPreference: 'high-performance'
    });

    try {
      const gl = renderer.getContext();
      const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
      const rName = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
      isSoftwareGl = /SwiftShader|llvmpipe|Software Rasterizer|softpipe/i.test(String(rName || ''));
    } catch (_) {
      isSoftwareGl = false;
    }

    if (isSoftwareGl || cores <= 2 || mem <= 2) {
      qualityTier = 'fast';
      activeDpr = 1.0;
    } else if (isMobileOrTablet) {
      qualityTier = 'balanced';
      activeDpr = Math.min(window.devicePixelRatio || 1, 1.35);
    } else {
      qualityTier = 'high';
      activeDpr = Math.min(window.devicePixelRatio || 1, 1.75);
    }

    perfMetrics.qualityTier = qualityTier.toUpperCase();
    perfMetrics.dpr = Number(activeDpr.toFixed(2));

    // Set backing DPR once (never resize framebuffer during touch start/end)
    renderer.setPixelRatio(activeDpr);
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.localClippingEnabled = true;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.00;

    renderer.domElement.className = 'w-full h-full block outline-none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Procedural Studio Softbox PMREM Environment (zero external dependencies, lifelike non-plastic specular)
    try {
      if (typeof THREE.PMREMGenerator === 'function') {
        const envCanvas = document.createElement('canvas');
        envCanvas.width = 256;
        envCanvas.height = 128;
        const ctx = envCanvas.getContext('2d');
        const grad = ctx.createLinearGradient(0, 0, 0, 128);
        grad.addColorStop(0, '#f4f7fb');
        grad.addColorStop(0.45, '#c2ccd9');
        grad.addColorStop(0.55, '#526072');
        grad.addColorStop(1, '#1e293b');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 128);
        ctx.fillStyle = 'rgba(255,252,245,0.78)';
        ctx.fillRect(36, 14, 58, 30);
        ctx.fillStyle = 'rgba(210,228,248,0.58)';
        ctx.fillRect(168, 22, 54, 26);
        const eqTex = new THREE.CanvasTexture(envCanvas);
        eqTex.mapping = THREE.EquirectangularReflectionMapping;
        if (THREE.sRGBEncoding !== undefined) eqTex.encoding = THREE.sRGBEncoding;
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromEquirectangular(eqTex).texture;
        eqTex.dispose();
        pmrem.dispose();
      }
    } catch (_) {}

    // Balanced three-point clinical lighting so all 5 skin tones stay lifelike without chalky highlights or orange cast
    hemiLightRef = new THREE.HemisphereLight(0xfaf8f5, 0x2d3748, 0.72);
    scene.add(hemiLightRef);

    keyLightRef = new THREE.DirectionalLight(0xfff8ee, 0.96);
    keyLightRef.position.set(2.4, 3.3, 3.2);
    scene.add(keyLightRef);

    fillLightRef = new THREE.DirectionalLight(0xcfe0f5, qualityTier === 'fast' ? 0.36 : 0.44);
    fillLightRef.position.set(-2.8, 1.3, 2.3);
    scene.add(fillLightRef);

    rimLightRef = new THREE.DirectionalLight(0xb8dcf5, 0.32);
    rimLightRef.position.set(0, 2.4, -3.2);
    rimLightRef.visible = qualityTier === 'high';
    scene.add(rimLightRef);

    rootGroup = new THREE.Group();
    scene.add(rootGroup);

    ensureSectionPlaneGuide();
    ensureSharedEffectMaterials();

    const raycaster = new THREE.Raycaster();
    const onInteractStart = () => {
      cameraTween = null;
      requestRender();
    };
    const onControlChange = () => {
      requestRender();
    };
    const onControlTap = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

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
      if (!pickable.length) return;

      // Multi-ray touch-friendly fan so thin nerves, arteries, veins, lymph nodes & small glands pick reliably
      const isTouch = e.pointerType === 'touch' || ('ontouchstart' in window && window.innerWidth <= 1024);
      const pxRadius = isTouch ? 9 : 4;
      const dxNdc = (pxRadius / rect.width) * 2;
      const dyNdc = (pxRadius / rect.height) * 2;
      const cx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const cy = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const probes = [
        [0, 0, 0],
        [dxNdc, 0, 1],
        [-dxNdc, 0, 1],
        [0, dyNdc, 1],
        [0, -dyNdc, 1]
      ];

      const bestByKey = new Map();
      const ndc = _tmpNdc || new THREE.Vector2();

      const isCutawayNow = isCutawayActiveNow();

      for (const [ox, oy, ring] of probes) {
        ndc.set(cx + ox, cy + oy);
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(pickable, false);
        let accepted = 0;
        for (let i = 0; i < hits.length && accepted < 6; i++) {
          const hit = hits[i];
          const mesh = hit.object;
          // Skip triangles clipped behind the active 3D section plane so exposed internal organs pick accurately
          if (isCutawayNow && isMeshClippedByCutaway(mesh) && cutawayPlane.distanceToPoint(hit.point) < -0.0015) {
            continue;
          }
          accepted++;
          const ud = mesh.userData || {};
          const key = ud.anatomyId || ud.normName || mesh.uuid;
          const score = hit.distance + ring * 0.015;
          const prev = bestByKey.get(key);
          if (!prev || score < prev.score) {
            bestByKey.set(key, {
              key,
              mesh,
              distance: hit.distance,
              score,
              ring,
              isSmall: Boolean(ud.isMicroDetail || ud.layerId === 'nervous' || ud.layerId === 'cardiovascular' || ud.layerId === 'vessels' || ud.layerId === 'endocrine')
            });
          }
        }
      }

      if (!bestByKey.size) {
        return;
      }

      const candidates = Array.from(bestByKey.values()).sort((a, b) => {
        if (Math.abs(a.score - b.score) < 0.02 && a.isSmall !== b.isSmall) {
          return a.isSmall ? -1 : 1;
        }
        return a.score - b.score;
      });

      const primary = candidates[0];
      handleMeshClick(primary.mesh, {});
    };

    if (window.AnatomySharedCore && window.AnatomySharedCore.DirectOrbitController) {
      controls = new window.AnatomySharedCore.DirectOrbitController(camera, renderer.domElement, {
        target: new THREE.Vector3(0, 0.04, 0),
        minDistance: 0.42,
        maxDistance: 4.6,
        targetBounds: { x: 0.45, y: 1.04, z: 0.35 },
        rotScaleMultiplier: 2.35,
        onInteractStart,
        onChange: onControlChange,
        onTap: onControlTap,
        onLatencySample: (ms) => {
          perfMetrics.interactionLatencyMs = ms;
        }
      });
    } else {
      controls = new AtlasDirectOrbitController(
        camera,
        renderer.domElement,
        onInteractStart,
        onControlChange,
        onControlTap
      );
    }

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      perfMetrics.contextLostCount++;
      updateHudDom();
      setStatusPill(getLang() === 'en' ? 'WebGL paused temporarily...' : 'تم إيقاف WebGL مؤقتاً...', true);
    });
    renderer.domElement.addEventListener('webglcontextrestored', () => {
      updateHudDom();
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
        syncSidePanelUI();
        requestRender();
      });
      resizeObserver.observe(container);
    }

    engineInitialized = true;
    requestRender();
  }

  function loadRawGLB(url, layerNameForStatus) {
    if (glbCache.has(url)) return glbCache.get(url);

    const tStart = performance.now();
    const onProgress = (xhr) => {
      if (xhr && xhr.total > 0) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        setStatusPill(
          copy().statusLoadingLayer
            .replace('{layer}', layerNameForStatus)
            .replace('{pct}', String(pct)),
          false
        );
      }
    };

    if (window.AnatomySharedCore && window.AnatomySharedCore.loadGLBCached) {
      const p = window.AnatomySharedCore.loadGLBCached(url, onProgress)
        .then((sceneObj) => {
          perfMetrics.loadTimeMs = Math.round(performance.now() - tStart);
          return sceneObj;
        })
        .catch((err) => {
          glbCache.delete(url);
          throw err;
        });
      glbCache.set(url, p);
      return p;
    }

    const loader = getGltfLoader();
    if (!loader) return Promise.reject(new Error('GLTFLoader unavailable'));

    const p = new Promise((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          perfMetrics.loadTimeMs = Math.round(performance.now() - tStart);
          resolve(gltf.scene);
        },
        onProgress,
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

  // =========================================================================
  // Procedural Organic Micro-Textures (Skin Pores / Muscle Striations — Zero 404s)
  // =========================================================================
  let cachedSkinBumpTex = null;
  let cachedMuscleBumpTex = null;

  // 100% seamless torus-periodic tileable micro-pore skin bump map (ZERO sine stripes, ZERO tile seams!)
  function _hash2Periodic(ix, iy, period, seed) {
    const x = ((ix % period) + period) % period;
    const y = ((iy % period) + period) % period;
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function _valueNoisePeriodic(u, v, period, seed) {
    const fx = u * period;
    const fy = v * period;
    const ix = Math.floor(fx);
    const iy = Math.floor(fy);
    const tx = fx - ix;
    const ty = fy - iy;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const a = _hash2Periodic(ix, iy, period, seed);
    const b = _hash2Periodic(ix + 1, iy, period, seed);
    const c = _hash2Periodic(ix, iy + 1, period, seed);
    const d = _hash2Periodic(ix + 1, iy + 1, period, seed);
    return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
  }

  function getSkinBumpTexture() {
    if (cachedSkinBumpTex || typeof THREE === 'undefined' || typeof document === 'undefined') return cachedSkinBumpTex;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(size, size);
    const d = img.data;
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        // Isotropic multi-octave seamless dermal pore noise (no directional stripes or ripples)
        const n1 = _valueNoisePeriodic(u, v, 16, 1.3);
        const n2 = _valueNoisePeriodic(u, v, 32, 2.7);
        const n3 = _valueNoisePeriodic(u, v, 64, 5.1);
        const n4 = _hash2Periodic(x, y, size, 9.4);
        const fbm = n1 * 0.30 + n2 * 0.32 + n3 * 0.24 + n4 * 0.14;
        const val = Math.max(0, Math.min(255, Math.round(128 + (fbm - 0.5) * 92)));
        const idx = (y * size + x) * 4;
        d[idx] = d[idx + 1] = d[idx + 2] = val;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    cachedSkinBumpTex = new THREE.CanvasTexture(canvas);
    cachedSkinBumpTex.wrapS = cachedSkinBumpTex.wrapT = THREE.RepeatWrapping;
    cachedSkinBumpTex.repeat.set(8, 12);
    return cachedSkinBumpTex;
  }

  let cachedSkinRoughTex = null;
  function getSkinRoughnessTexture() {
    if (cachedSkinRoughTex || typeof THREE === 'undefined' || typeof document === 'undefined') return cachedSkinRoughTex;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(size, size);
    const d = img.data;
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        // Seamless gentle matte-to-satin roughness breakup (0.60..0.74 — zero blotches, zero plastic glare!)
        const n1 = _valueNoisePeriodic(u, v, 8, 11.2);
        const n2 = _valueNoisePeriodic(u, v, 24, 15.8);
        const fbm = n1 * 0.60 + n2 * 0.40;
        const rVal = Math.max(0.60, Math.min(0.75, 0.67 + (fbm - 0.5) * 0.12));
        const val = Math.round(rVal * 255);
        const idx = (y * size + x) * 4;
        d[idx] = d[idx + 1] = d[idx + 2] = val;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    cachedSkinRoughTex = new THREE.CanvasTexture(canvas);
    cachedSkinRoughTex.wrapS = cachedSkinRoughTex.wrapT = THREE.RepeatWrapping;
    cachedSkinRoughTex.repeat.set(6, 10);
    return cachedSkinRoughTex;
  }

  let cachedDermisTex = null;
  function getDermisTextures() {
    if (cachedDermisTex || typeof THREE === 'undefined' || typeof document === 'undefined') return cachedDermisTex || { map: null, bumpMap: null };
    const size = 256;
    const cCan = document.createElement('canvas'); cCan.width = size; cCan.height = size;
    const bCan = document.createElement('canvas'); bCan.width = size; bCan.height = size;
    const cctx = cCan.getContext('2d');
    const bctx = bCan.getContext('2d');
    const cImg = cctx.createImageData(size, size);
    const bImg = bctx.createImageData(size, size);
    const cd = cImg.data, bd = bImg.data;
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        // Seamless fibrous collagen/elastin weave + subtle dermal capillary mottling
        const f1 = _valueNoisePeriodic(u, v, 10, 3.1);
        const f2 = _valueNoisePeriodic(u * 1.0, v * 1.0, 22, 7.4);
        const f3 = _valueNoisePeriodic(u, v, 44, 13.7);
        const fiber = Math.sin((u * 18 + f1 * 2.2) * Math.PI * 2) * 0.5 + 0.5;
        const veinRaw = Math.abs(_valueNoisePeriodic(u, v, 8, 21.3) - 0.5);
        const capillary = Math.max(0, 1.0 - veinRaw * 16.0);
        const tone = 0.72 + f1 * 0.14 + f2 * 0.10 + fiber * 0.08 + f3 * 0.04;
        const r = Math.min(255, Math.max(0, Math.round(tone * 224 + capillary * 12)));
        const g = Math.min(255, Math.max(0, Math.round(tone * 122 - capillary * 28)));
        const b = Math.min(255, Math.max(0, Math.round(tone * 108 - capillary * 22)));
        const idx = (y * size + x) * 4;
        cd[idx] = r; cd[idx + 1] = g; cd[idx + 2] = b; cd[idx + 3] = 255;
        const bv = Math.min(255, Math.max(0, Math.round(128 + (fiber - 0.5) * 72 + (f2 - 0.5) * 56 - capillary * 38)));
        bd[idx] = bd[idx + 1] = bd[idx + 2] = bv; bd[idx + 3] = 255;
      }
    }
    cctx.putImageData(cImg, 0, 0);
    bctx.putImageData(bImg, 0, 0);
    const map = new THREE.CanvasTexture(cCan);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(4, 7);
    map.encoding = THREE.sRGBEncoding;
    const bumpMap = new THREE.CanvasTexture(bCan);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(4, 7);
    cachedDermisTex = { map, bumpMap };
    return cachedDermisTex;
  }

  let cachedHypoTex = null;
  function getHypodermisTextures() {
    if (cachedHypoTex || typeof THREE === 'undefined' || typeof document === 'undefined') return cachedHypoTex || { map: null, bumpMap: null };
    const size = 256;
    const cCan = document.createElement('canvas'); cCan.width = size; cCan.height = size;
    const bCan = document.createElement('canvas'); bCan.width = size; bCan.height = size;
    const cctx = cCan.getContext('2d');
    const bctx = bCan.getContext('2d');
    const cImg = cctx.createImageData(size, size);
    const bImg = bctx.createImageData(size, size);
    const cd = cImg.data, bd = bImg.data;
    // Periodic adipose lobule cell grid (warm golden-amber lobules separated by soft fibrous septa)
    const cells = 12;
    const pts = [];
    for (let cy = 0; cy < cells; cy++) {
      for (let cx = 0; cx < cells; cx++) {
        pts.push([
          cx + 0.18 + _hash2Periodic(cx, cy, cells, 2.9) * 0.64,
          cy + 0.18 + _hash2Periodic(cx, cy, cells, 8.7) * 0.64
        ]);
      }
    }
    for (let y = 0; y < size; y++) {
      const fy = (y / size) * cells;
      const iy = Math.floor(fy);
      for (let x = 0; x < size; x++) {
        const fx = (x / size) * cells;
        const ix = Math.floor(fx);
        let d1 = 9, d2 = 9;
        for (let oy = -1; oy <= 1; oy++) {
          const ny = (iy + oy + cells) % cells;
          for (let ox = -1; ox <= 1; ox++) {
            const nx = (ix + ox + cells) % cells;
            const p = pts[ny * cells + nx];
            const px = p[0] + (ix + ox < 0 ? -cells : (ix + ox >= cells ? cells : 0));
            const py = p[1] + (iy + oy < 0 ? -cells : (iy + oy >= cells ? cells : 0));
            const d = Math.hypot(fx - px, fy - py);
            if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
          }
        }
        const edge = Math.min(1, Math.max(0, (d2 - d1) * 3.4));
        const lobeDome = Math.pow(edge, 0.45);
        const micro = _valueNoisePeriodic(x / size, y / size, 24, 15.2);
        const r = Math.min(255, Math.max(0, Math.round((168 + 52 * lobeDome + (micro - 0.5) * 18))));
        const g = Math.min(255, Math.max(0, Math.round((122 + 44 * lobeDome + (micro - 0.5) * 14))));
        const b = Math.min(255, Math.max(0, Math.round((52 + 24 * lobeDome + (micro - 0.5) * 10))));
        const idx = (y * size + x) * 4;
        cd[idx] = r; cd[idx + 1] = g; cd[idx + 2] = b; cd[idx + 3] = 255;
        const bv = Math.min(255, Math.max(0, Math.round(70 + lobeDome * 155 + (micro - 0.5) * 20)));
        bd[idx] = bd[idx + 1] = bd[idx + 2] = bv; bd[idx + 3] = 255;
      }
    }
    cctx.putImageData(cImg, 0, 0);
    bctx.putImageData(bImg, 0, 0);
    const map = new THREE.CanvasTexture(cCan);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(5, 9);
    map.encoding = THREE.sRGBEncoding;
    const bumpMap = new THREE.CanvasTexture(bCan);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(5, 9);
    cachedHypoTex = { map, bumpMap };
    return cachedHypoTex;
  }

  // Safely builds a continuous anatomical subsurface tissue shell (Dermis or Hypodermis)
  // inset smoothly inward along outward vertex normals of the intact outer skin shell.
  // On double-walled male_skin.glb, isolates ONLY the positive-volume outer shell so
  // offsetting inward never collides with or explodes the inner cavity wall.
  function buildSubsurfaceShellGeometry(envGeo, insetMeters, sex) {
    if (!envGeo || !envGeo.attributes || !envGeo.attributes.position) return null;
    const srcPos = envGeo.attributes.position;
    const srcIdx = envGeo.index;
    const vCount = srcPos.count;

    // Filter to outer positive-volume shell on double-walled male mesh
    let keptIdx = null;
    if (sex === 'male' && srcIdx) {
      const triCount = Math.floor(srcIdx.count / 3);
      const uf = new Int32Array(vCount);
      for (let i = 0; i < vCount; i++) uf[i] = i;
      const find = (x) => { while (uf[x] !== x) { uf[x] = uf[uf[x]]; x = uf[x]; } return x; };
      const uni = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) uf[ra] = rb; };
      for (let t = 0; t < triCount; t++) {
        const a = srcIdx.getX(t * 3), b = srcIdx.getX(t * 3 + 1), c = srcIdx.getX(t * 3 + 2);
        uni(a, b); uni(b, c);
      }
      const volMap = new Map();
      const cntMap = new Map();
      for (let t = 0; t < triCount; t++) {
        const a = srcIdx.getX(t * 3), b = srcIdx.getX(t * 3 + 1), c = srcIdx.getX(t * 3 + 2);
        const r = find(a);
        const ax = srcPos.getX(a), ay = srcPos.getY(a), az = srcPos.getZ(a);
        const bx = srcPos.getX(b), by = srcPos.getY(b), bz = srcPos.getZ(b);
        const cx = srcPos.getX(c), cy = srcPos.getY(c), cz = srcPos.getZ(c);
        const vol = (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6;
        volMap.set(r, (volMap.get(r) || 0) + vol);
        cntMap.set(r, (cntMap.get(r) || 0) + 1);
      }
      let outerRoot = -1, bestVol = -Infinity;
      for (const [r, v] of volMap.entries()) {
        if ((cntMap.get(r) || 0) > 1000 && v > bestVol) { bestVol = v; outerRoot = r; }
      }
      if (outerRoot >= 0) {
        const arr = [];
        for (let t = 0; t < triCount; t++) {
          const a = srcIdx.getX(t * 3);
          if (find(a) === outerRoot) {
            arr.push(a, srcIdx.getX(t * 3 + 1), srcIdx.getX(t * 3 + 2));
          }
        }
        keptIdx = arr;
      }
    }

    const geo = new THREE.BufferGeometry();
    const outPos = new Float32Array(vCount * 3);
    const srcNorm = envGeo.attributes.normal;
    for (let i = 0; i < vCount; i++) {
      const px = srcPos.getX(i), py = srcPos.getY(i), pz = srcPos.getZ(i);
      const nx = srcNorm ? srcNorm.getX(i) : 0;
      const ny = srcNorm ? srcNorm.getY(i) : 0;
      const nz = srcNorm ? srcNorm.getZ(i) : 0;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      // Reduce inset gently on delicate narrow extremities (fingers, toes, ears, nose) to avoid pinching
      const isExtremity = py < 0.08 || (py > 0.65 && py < 0.86 && Math.abs(px) > 0.21) || py > 1.50;
      const d = isExtremity ? insetMeters * 0.45 : insetMeters;
      outPos[i * 3] = px - (nx / nLen) * d;
      outPos[i * 3 + 1] = py - (ny / nLen) * d;
      outPos[i * 3 + 2] = pz - (nz / nLen) * d;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
    if (envGeo.attributes.uv) {
      geo.setAttribute('uv', envGeo.attributes.uv.clone());
    }
    if (keptIdx) geo.setIndex(keptIdx);
    else if (srcIdx) geo.setIndex(srcIdx.clone());
    geo.computeVertexNormals();
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    return geo;
  }

  // Three.js r128 WebGL 1 & 2 safe Subsurface Scattering (SSS) + UV-free 3D object-space micro-grain
  function skinSSSOnBeforeCompile(shader) {
    if (!shader || !shader.fragmentShader || !shader.fragmentShader.includes('#include <lights_fragment_end>')) return;
    if (shader.vertexShader && shader.vertexShader.includes('#include <common>') && shader.vertexShader.includes('#include <begin_vertex>')) {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vObjPosSkin;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjPosSkin = position;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vObjPosSkin;');
    }
    const hasObjPos = shader.fragmentShader.includes('vObjPosSkin');
    const microGrainLine = hasObjPos
      ? '  float skinHash = fract( sin( dot( floor( vObjPosSkin * 420.0 ), vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 );\n  vec3 baseSkinRGB = diffuseColor.rgb * ( 0.988 + 0.024 * skinHash );\n'
      : '  vec3 baseSkinRGB = diffuseColor.rgb;\n';
    const sssChunk = [
      '#include <lights_fragment_end>',
      '{',
      microGrainLine,
      '  vec3 sssTint = vec3(0.95, 0.44, 0.32);',
      '  vec3 viewDirSSS = normalize( geometry.viewDir );',
      '  vec3 normSSS = normalize( normal );',
      '  float ndvSSS = clamp( dot( normSSS, viewDirSSS ), 0.0, 1.0 );',
      '  float fresnelSSS = ( 1.0 - ndvSSS );',
      '  fresnelSSS = fresnelSSS * fresnelSSS * ( 1.0 - ndvSSS * 0.35 );',
      '  vec3 sssAccum = vec3( 0.0 );',
      '  vec3 lDirSSS = vec3( 0.0 );',
      '  float ndlSSS = 0.0;',
      '  float tBand = 0.0;',
      '  float terminator = 0.0;',
      '  float wrapBoost = 0.0;',
      '  float backTerm = 0.0;',
      '  float backScatter = 0.0;',
      '  #if ( NUM_DIR_LIGHTS > 0 )',
      '    #pragma unroll_loop_start',
      '    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {',
      '      lDirSSS = directionalLights[ i ].direction;',
      '      ndlSSS = dot( normSSS, lDirSSS );',
      '      tBand = ( ndlSSS - 0.10 ) / 0.38;',
      '      terminator = exp( -tBand * tBand );',
      '      wrapBoost = max( 0.0, ( ndlSSS + 0.36 ) / 1.36 ) - max( 0.0, ndlSSS );',
      '      backTerm = clamp( dot( viewDirSSS, -lDirSSS ), 0.0, 1.0 );',
      '      backScatter = backTerm * backTerm * ( 0.30 + 0.70 * fresnelSSS );',
      '      sssAccum += directionalLights[ i ].color * ( terminator * 0.15 + wrapBoost * 0.09 + backScatter * 0.12 );',
      '    }',
      '    #pragma unroll_loop_end',
      '  #endif',
      '  reflectedLight.directDiffuse += baseSkinRGB * sssTint * sssAccum;',
      '  reflectedLight.indirectDiffuse += baseSkinRGB * mix( vec3( 1.0 ), sssTint, 0.24 ) * ( fresnelSSS * 0.08 );',
      '}'
    ].join('\n');
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_end>', sssChunk);
  }

  function skinSSSCacheKey() {
    return 'atlas-skin-sss-r128-v2';
  }

  function attachSkinSSSShader(mat) {
    if (!mat) return mat;
    mat.onBeforeCompile = skinSSSOnBeforeCompile;
    mat.customProgramCacheKey = skinSSSCacheKey;
    return mat;
  }

  // =========================================================================
  // Sculpted Anatomical 3D Hands & Feet Rebuilder (Male & Female Dimorphic)
  // Cleanly clips raw fused hand/foot ends at wrist (y=0.880) & ankle (y=0.112),
  // bridges watertight to the exact clipped forearm/shin loop, and builds
  // sculpted Palms, Thenar/Hypothenar, Knuckles, Feet (Heel, Arch, Malleoli),
  // 5 separated articulated Fingers & 5 separated articulated Toes per side,
  // plus 20 exact 3D Nailbed Anchor Frames for curved Keratin Nails.
  // =========================================================================
  function _detectNarrowestWristY(geometry, sideSign, armXMin, yMin, yMax) {
    const pos = geometry.attributes.position;
    let bestY = (yMin + yMax) * 0.5;
    let bestPerim = Infinity;
    const steps = 14;
    for (let s = 0; s <= steps; s++) {
      const yT = yMin + (s / steps) * (yMax - yMin);
      let mnx = Infinity, mxx = -Infinity, mnz = Infinity, mxz = -Infinity, c = 0;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        if (x * sideSign > armXMin && Math.abs(y - yT) < 0.0045) {
          if (x < mnx) mnx = x;
          if (x > mxx) mxx = x;
          if (z < mnz) mnz = z;
          if (z > mxz) mxz = z;
          c++;
        }
      }
      if (c >= 12) {
        const perim = (mxx - mnx) + (mxz - mnz);
        if (perim < bestPerim) {
          bestPerim = perim;
          bestY = yT;
        }
      }
    }
    return bestY;
  }

  function _clipAndExtractLimbBoundaries(geometry, wristCutYL, wristCutYR, armXMin, ankleCutY) {
    const posAttr = geometry.attributes.position;
    if (!posAttr) return null;
    if (!geometry.attributes.normal) geometry.computeVertexNormals();
    const normAttr = geometry.attributes.normal;
    const uvAttr = geometry.attributes.uv || null;
    const idxAttr = geometry.index || null;

    const srcCount = posAttr.count;
    const triCount = idxAttr ? Math.floor(idxAttr.count / 3) : Math.floor(srcCount / 3);

    const outPos = [];
    const outNorm = [];
    const outUv = [];
    const outIdx = [];
    const remap = new Int32Array(srcCount);
    remap.fill(-1);

    const copyOrigVert = (vi) => {
      let nv = remap[vi];
      if (nv >= 0) return nv;
      nv = outPos.length / 3;
      remap[vi] = nv;
      outPos.push(posAttr.getX(vi), posAttr.getY(vi), posAttr.getZ(vi));
      outNorm.push(normAttr.getX(vi), normAttr.getY(vi), normAttr.getZ(vi));
      if (uvAttr) {
        outUv.push(uvAttr.getX(vi), uvAttr.getY(vi));
      } else {
        const x = posAttr.getX(vi), y = posAttr.getY(vi), z = posAttr.getZ(vi);
        outUv.push(Math.atan2(x, z) / (Math.PI * 2) + 0.5, y * 0.65);
      }
      return nv;
    };

    const emitInterpVert = (a, b, t) => {
      const nv = outPos.length / 3;
      const ax = a[0], ay = a[1], az = a[2];
      const bx = b[0], by = b[1], bz = b[2];
      outPos.push(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t);
      const nx = a[3] + (b[3] - a[3]) * t;
      const ny = a[4] + (b[4] - a[4]) * t;
      const nz = a[5] + (b[5] - a[5]) * t;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      outNorm.push(nx / nLen, ny / nLen, nz / nLen);
      outUv.push(a[6] + (b[6] - a[6]) * t, a[7] + (b[7] - a[7]) * t);
      return nv;
    };

    const readV = (vi) => {
      const x = posAttr.getX(vi), y = posAttr.getY(vi), z = posAttr.getZ(vi);
      const nx = normAttr.getX(vi), ny = normAttr.getY(vi), nz = normAttr.getZ(vi);
      const u = uvAttr ? uvAttr.getX(vi) : (Math.atan2(x, z) / (Math.PI * 2) + 0.5);
      const v = uvAttr ? uvAttr.getY(vi) : (y * 0.65);
      return [x, y, z, nx, ny, nz, u, v];
    };

    const boundaries = { LW: [], RW: [], LA: [], RA: [] };
    const wristBandMinX = Math.max(0.18, armXMin - 0.025);

    const clipTriAgainstY = (i0, i1, i2, cutY, bucket) => {
      const verts = [readV(i0), readV(i1), readV(i2)];
      const above = verts.map((v) => v[1] >= cutY);
      const aboveCount = (above[0] ? 1 : 0) + (above[1] ? 1 : 0) + (above[2] ? 1 : 0);
      if (aboveCount === 0) return;
      if (aboveCount === 3) {
        outIdx.push(copyOrigVert(i0), copyOrigVert(i1), copyOrigVert(i2));
        return;
      }

      // Rotate so index 0 is the lone vertex on its side
      let aIdx, bIdx, cIdx;
      const ids = [i0, i1, i2];
      if (aboveCount === 1) {
        const k = above[0] ? 0 : (above[1] ? 1 : 2);
        aIdx = k; bIdx = (k + 1) % 3; cIdx = (k + 2) % 3;
        const va = verts[aIdx], vb = verts[bIdx], vc = verts[cIdx];
        const tAB = (cutY - va[1]) / ((vb[1] - va[1]) || -1e-6);
        const tAC = (cutY - va[1]) / ((vc[1] - va[1]) || -1e-6);
        const pAB = emitInterpVert(va, vb, Math.max(0, Math.min(1, tAB)));
        const pAC = emitInterpVert(va, vc, Math.max(0, Math.min(1, tAC)));
        outIdx.push(copyOrigVert(ids[aIdx]), pAB, pAC);
        bucket.push({
          aIdx: pAB,
          bIdx: pAC,
          ax: outPos[pAB * 3], az: outPos[pAB * 3 + 2],
          bx: outPos[pAC * 3], bz: outPos[pAC * 3 + 2]
        });
      } else {
        const k = !above[0] ? 0 : (!above[1] ? 1 : 2);
        aIdx = k; bIdx = (k + 1) % 3; cIdx = (k + 2) % 3;
        const va = verts[aIdx], vb = verts[bIdx], vc = verts[cIdx];
        const tBA = (cutY - vb[1]) / ((va[1] - vb[1]) || -1e-6);
        const tCA = (cutY - vc[1]) / ((va[1] - vc[1]) || -1e-6);
        const pBA = emitInterpVert(vb, va, Math.max(0, Math.min(1, tBA)));
        const pCA = emitInterpVert(vc, va, Math.max(0, Math.min(1, tCA)));
        const kvB = copyOrigVert(ids[bIdx]);
        const kvC = copyOrigVert(ids[cIdx]);
        outIdx.push(kvB, kvC, pCA);
        outIdx.push(kvB, pCA, pBA);
        bucket.push({
          aIdx: pBA,
          bIdx: pCA,
          ax: outPos[pBA * 3], az: outPos[pBA * 3 + 2],
          bx: outPos[pCA * 3], bz: outPos[pCA * 3 + 2]
        });
      }
    };

    // Pass 1: Pure topological wrist/ankle separation via Union-Find.
    // Cutting ONLY triangles that cross ankleCutY or wristCutY (on the forearm side)
    // cleanly detaches raw hands & feet WITHOUT ever slicing through the outer hip/thigh!
    // Keeps EVERY main body shell (supports both single-shell female_skin.glb AND
    // double-walled outer+inner shells of male_skin.glb) while dropping all detached
    // hands, feet, floating scraps, and stray micro-fragments.
    const triType = new Uint8Array(triCount); // 0=body/hand/other, 1=ankleCut, 2=wristCut, 3=belowAnkle
    const ufParent = new Int32Array(srcCount);
    for (let i = 0; i < srcCount; i++) ufParent[i] = i;
    const ufFind = (x) => {
      while (ufParent[x] !== x) {
        ufParent[x] = ufParent[ufParent[x]];
        x = ufParent[x];
      }
      return x;
    };
    const ufUnion = (a, b) => {
      const ra = ufFind(a), rb = ufFind(b);
      if (ra !== rb) ufParent[ra] = rb;
    };

    for (let t = 0; t < triCount; t++) {
      const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
      const i1 = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;

      const x0 = posAttr.getX(i0), y0 = posAttr.getY(i0);
      const x1 = posAttr.getX(i1), y1 = posAttr.getY(i1);
      const x2 = posAttr.getX(i2), y2 = posAttr.getY(i2);
      const minY = Math.min(y0, y1, y2);
      const maxY = Math.max(y0, y1, y2);
      const avgX = (x0 + x1 + x2) / 3;
      const wy = avgX >= 0 ? wristCutYL : wristCutYR;

      if (maxY < ankleCutY) {
        triType[t] = 3;
      } else if (minY < ankleCutY) {
        triType[t] = 1;
      } else if (Math.abs(avgX) > wristBandMinX && minY < wy && maxY >= wy) {
        triType[t] = 2;
      } else {
        triType[t] = 0;
        ufUnion(i0, i1);
        ufUnion(i1, i2);
      }
    }

    const compStats = new Map();
    for (let t = 0; t < triCount; t++) {
      if (triType[t] !== 0) continue;
      const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
      const i1 = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;
      const r = ufFind(i0);
      let st = compStats.get(r);
      if (!st) {
        st = { tris: 0, maxY: -Infinity };
        compStats.set(r, st);
      }
      st.tris++;
      const mY = Math.max(posAttr.getY(i0), posAttr.getY(i1), posAttr.getY(i2));
      if (mY > st.maxY) st.maxY = mY;
    }

    const bodyMinTopY = Math.max(wristCutYL, wristCutYR) + 0.04;
    const keptRoots = new Set();
    let largestRoot = -1;
    let largestTris = 0;
    for (const [r, st] of compStats.entries()) {
      if (st.tris > largestTris) {
        largestTris = st.tris;
        largestRoot = r;
      }
      if (st.tris >= 200 && st.maxY >= bodyMinTopY) {
        keptRoots.add(r);
      }
    }
    if (keptRoots.size === 0 && largestRoot >= 0) {
      keptRoots.add(largestRoot);
    }

    // Pass 2: Emit intact body shell(s) and clip ONLY ankle/wrist cut bands belonging to kept body shell(s)
    for (let t = 0; t < triCount; t++) {
      const tp = triType[t];
      if (tp === 3) continue;
      const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
      const i1 = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;

      if (tp === 0) {
        if (keptRoots.has(ufFind(i0))) {
          outIdx.push(copyOrigVert(i0), copyOrigVert(i1), copyOrigVert(i2));
        }
      } else if (tp === 1) {
        const touchesBody =
          (posAttr.getY(i0) >= ankleCutY && keptRoots.has(ufFind(i0))) ||
          (posAttr.getY(i1) >= ankleCutY && keptRoots.has(ufFind(i1))) ||
          (posAttr.getY(i2) >= ankleCutY && keptRoots.has(ufFind(i2)));
        if (touchesBody) {
          const avgX = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
          clipTriAgainstY(i0, i1, i2, ankleCutY, avgX >= 0 ? boundaries.LA : boundaries.RA);
        }
      } else if (tp === 2) {
        const avgX = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
        const wy = avgX >= 0 ? wristCutYL : wristCutYR;
        const touchesBody =
          (posAttr.getY(i0) >= wy && keptRoots.has(ufFind(i0))) ||
          (posAttr.getY(i1) >= wy && keptRoots.has(ufFind(i1))) ||
          (posAttr.getY(i2) >= wy && keptRoots.has(ufFind(i2)));
        if (touchesBody) {
          clipTriAgainstY(i0, i1, i2, wy, avgX >= 0 ? boundaries.LW : boundaries.RW);
        }
      }
    }

    // Topological Hole Closer (defensive safety for any unexpected non-limb open loops):
    // Seals tiny holes with a centroid fan, and elongated vertical loops with a clean
    // Y-ordered zipper/strip triangulation so giant stretched dagger triangles never form.
    const limbCutVerts = new Set();
    for (const key of ['LW', 'RW', 'LA', 'RA']) {
      for (const seg of boundaries[key]) {
        limbCutVerts.add(seg.aIdx);
        limbCutVerts.add(seg.bIdx);
      }
    }
    const edgeCounts = new Map();
    const edgeDir = new Map();
    const maxV = outPos.length / 3 + 1;
    const triN = Math.floor(outIdx.length / 3);
    for (let t = 0; t < triN; t++) {
      const a = outIdx[t * 3], b = outIdx[t * 3 + 1], c = outIdx[t * 3 + 2];
      const edges = [[a, b], [b, c], [c, a]];
      for (let e = 0; e < 3; e++) {
        const u = edges[e][0], v = edges[e][1];
        const lo = u < v ? u : v, hi = u < v ? v : u;
        const ek = lo * maxV + hi;
        edgeCounts.set(ek, (edgeCounts.get(ek) || 0) + 1);
        edgeDir.set(ek, [u, v]);
      }
    }
    const adjOpen = new Map();
    const pushAdj = (u, v) => {
      let arr = adjOpen.get(u);
      if (!arr) { arr = []; adjOpen.set(u, arr); }
      arr.push(v);
    };
    const openEdgeList = [];
    for (const [ek, cnt] of edgeCounts.entries()) {
      if (cnt !== 1) continue;
      const [u, v] = edgeDir.get(ek);
      if (limbCutVerts.has(u) || limbCutVerts.has(v)) continue;
      openEdgeList.push([v, u]);
      pushAdj(v, u);
      pushAdj(u, v);
    }

    const usedVerts = new Set();
    const emitOrientedCapTri = (ia, ib, ic, cnx, cny, cnz) => {
      if (ia === ib || ib === ic || ia === ic) return;
      const ax = outPos[ia * 3], ay = outPos[ia * 3 + 1], az = outPos[ia * 3 + 2];
      const bx = outPos[ib * 3], by = outPos[ib * 3 + 1], bz = outPos[ib * 3 + 2];
      const cxv = outPos[ic * 3], cyv = outPos[ic * 3 + 1], czv = outPos[ic * 3 + 2];
      const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
      const e2x = cxv - ax, e2y = cyv - ay, e2z = czv - az;
      const tnx = e1y * e2z - e1z * e2y;
      const tny = e1z * e2x - e1x * e2z;
      const tnz = e1x * e2y - e1y * e2x;
      if (tnx * cnx + tny * cny + tnz * cnz >= 0) {
        outIdx.push(ia, ib, ic);
      } else {
        outIdx.push(ia, ic, ib);
      }
    };

    for (const startEdge of openEdgeList) {
      const sv = startEdge[0];
      if (usedVerts.has(sv)) continue;
      const compVerts = [];
      const stack = [sv];
      usedVerts.add(sv);
      while (stack.length) {
        const cur = stack.pop();
        compVerts.push(cur);
        const nb = adjOpen.get(cur);
        if (nb) {
          for (let j = 0; j < nb.length; j++) {
            const nxt = nb[j];
            if (!usedVerts.has(nxt)) { usedVerts.add(nxt); stack.push(nxt); }
          }
        }
      }
      if (compVerts.length < 3) continue;
      const compSet = new Set(compVerts);
      const compEdges = openEdgeList.filter((e) => compSet.has(e[0]) && compSet.has(e[1]));
      if (compEdges.length < 3) continue;

      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
      let cx = 0, cy = 0, cz = 0;
      let nSumX = 0, nSumY = 0, nSumZ = 0;
      let uSum = 0, vSum = 0;
      for (const vi of compVerts) {
        const vx = outPos[vi * 3], vy = outPos[vi * 3 + 1], vz = outPos[vi * 3 + 2];
        if (vx < minX) minX = vx; if (vx > maxX) maxX = vx;
        if (vy < minY) minY = vy; if (vy > maxY) maxY = vy;
        if (vz < minZ) minZ = vz; if (vz > maxZ) maxZ = vz;
        cx += vx; cy += vy; cz += vz;
        nSumX += outNorm[vi * 3]; nSumY += outNorm[vi * 3 + 1]; nSumZ += outNorm[vi * 3 + 2];
        uSum += outUv[vi * 2]; vSum += outUv[vi * 2 + 1];
      }
      const invN = 1 / compVerts.length;
      cx *= invN; cy *= invN; cz *= invN;
      const nLen = Math.hypot(nSumX, nSumY, nSumZ) || 1;
      let cnx = nSumX / nLen, cny = nSumY / nLen, cnz = nSumZ / nLen;
      const dxSpan = maxX - minX, dySpan = maxY - minY, dzSpan = maxZ - minZ;

      // For elongated loops (never expected on female_skin.glb now, defensive only),
      // skip huge global loops belonging to double-shell rims (dySpan > 0.25) and
      // zipper-triangulate moderate loops cleanly across the shorter axis!
      if (dySpan > 0.25 || dxSpan > 0.25 || dzSpan > 0.25) continue;

      if (compVerts.length > 12 && dySpan > 1.8 * Math.max(dzSpan, dxSpan, 0.01)) {
        // Build ordered adjacency around the loop and split at minY & maxY into anterior/posterior chains
        const sortedY = compVerts.slice().sort((a, b) => outPos[a * 3 + 1] - outPos[b * 3 + 1]);
        const midZ = (minZ + maxZ) * 0.5;
        const leftChain = [];
        const rightChain = [];
        for (const vi of sortedY) {
          if (outPos[vi * 3 + 2] <= midZ) leftChain.push(vi);
          else rightChain.push(vi);
        }
        let li = 0, ri = 0;
        while (li < leftChain.length - 1 || ri < rightChain.length - 1) {
          if (li >= leftChain.length - 1) {
            emitOrientedCapTri(leftChain[li], rightChain[ri], rightChain[ri + 1], cnx, cny, cnz);
            ri++;
          } else if (ri >= rightChain.length - 1) {
            emitOrientedCapTri(leftChain[li], rightChain[ri], leftChain[li + 1], cnx, cny, cnz);
            li++;
          } else if (outPos[leftChain[li + 1] * 3 + 1] <= outPos[rightChain[ri + 1] * 3 + 1]) {
            emitOrientedCapTri(leftChain[li], rightChain[ri], leftChain[li + 1], cnx, cny, cnz);
            li++;
          } else {
            emitOrientedCapTri(leftChain[li], rightChain[ri], rightChain[ri + 1], cnx, cny, cnz);
            ri++;
          }
        }
      } else {
        const capDist = compVerts.length > 10 ? 0.0012 : 0.0004;
        const capIdx = outPos.length / 3;
        outPos.push(cx + cnx * capDist, cy + cny * capDist, cz + cnz * capDist);
        outNorm.push(cnx, cny, cnz);
        outUv.push(uSum * invN, vSum * invN);
        for (const [eu, ev] of compEdges) {
          emitOrientedCapTri(eu, ev, capIdx, cnx, cny, cnz);
        }
      }
    }

    return { outPos, outNorm, outUv, outIdx, boundaries };
  }

  function _analyzeLimbBoundary(segs, cutY, fallbackCx, fallbackCz, fallbackRx, fallbackRz) {
    if (!segs || segs.length < 3) {
      const N = 72;
      const radii = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const th = (i / N) * Math.PI * 2;
        const c = Math.cos(th), s = Math.sin(th);
        radii[i] = 1 / Math.hypot(c / fallbackRx, s / fallbackRz);
      }
      return { cx: fallbackCx, cz: fallbackCz, cutY, radii, segs: [] };
    }

    // True segment-midpoint centroid (prevents stray outlier spikes from skewing center!)
    let sumX = 0, sumZ = 0, sumW = 0;
    for (const seg of segs) {
      const mx = (seg.ax + seg.bx) * 0.5;
      const mz = (seg.az + seg.bz) * 0.5;
      const len = Math.hypot(seg.bx - seg.ax, seg.bz - seg.az) || 1e-4;
      sumX += mx * len;
      sumZ += mz * len;
      sumW += len;
    }
    const cx = sumW > 0 ? sumX / sumW : fallbackCx;
    const cz = sumW > 0 ? sumZ / sumW : fallbackCz;

    const N = 72;
    const radii = new Float32Array(N);
    const hitCount = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      const th = (i / N) * Math.PI * 2;
      const dx = Math.cos(th), dz = Math.sin(th);
      let sumR = 0;
      let cntR = 0;
      for (const seg of segs) {
        const px = seg.ax - cx, pz = seg.az - cz;
        const qx = seg.bx - seg.ax, qz = seg.bz - seg.az;
        const denom = dx * qz - dz * qx;
        if (Math.abs(denom) < 1e-9) continue;
        const u = (px * dz - pz * dx) / (-denom);
        const t = (px * qz - pz * qx) / denom;
        if (t > 0.004 && t < 0.12 && u >= -0.05 && u <= 1.05) {
          sumR += t;
          cntR++;
        }
      }
      if (cntR > 0) {
        radii[i] = sumR / cntR;
        hitCount[i] = 1;
      }
    }

    // Fill any missed angular bins & apply 2 passes of circular smoothing (silky seamless loop!)
    for (let i = 0; i < N; i++) {
      if (hitCount[i]) continue;
      let prev = i, next = i;
      for (let s = 1; s < N; s++) {
        if (hitCount[(i - s + N) % N]) { prev = (i - s + N) % N; break; }
      }
      for (let s = 1; s < N; s++) {
        if (hitCount[(i + s) % N]) { next = (i + s) % N; break; }
      }
      if (hitCount[prev] && hitCount[next]) {
        radii[i] = (radii[prev] + radii[next]) * 0.5;
      } else {
        const th = (i / N) * Math.PI * 2;
        radii[i] = 1 / Math.hypot(Math.cos(th) / fallbackRx, Math.sin(th) / fallbackRz);
      }
    }
    let cur = radii;
    for (let pass = 0; pass < 2; pass++) {
      const nextArr = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        nextArr[i] = cur[(i - 1 + N) % N] * 0.25 + cur[i] * 0.50 + cur[(i + 1) % N] * 0.25;
      }
      cur = nextArr;
    }
    return { cx, cz, cutY, radii: cur, segs };
  }

  function _samplePolarRadius(radii, theta) {
    const N = radii.length;
    let t = theta % (Math.PI * 2);
    if (t < 0) t += Math.PI * 2;
    const f = (t / (Math.PI * 2)) * N;
    const i0 = Math.floor(f) % N;
    const i1 = (i0 + 1) % N;
    const frac = f - Math.floor(f);
    return radii[i0] * (1 - frac) + radii[i1] * frac;
  }

  function _appendLimbMeshData(target, localPos, localIdx, localUv, localShading, boundary, ring0Count, ring0StartIdx, bridgeOffsetY) {
    const baseV = target.outPos.length / 3;
    const vCount = localPos.length / 3;

    // Compute clean vertex normals for the new sculpted limb before appending
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(localPos, 3));
    lGeo.setIndex(localIdx);
    lGeo.computeVertexNormals();
    const lNorm = lGeo.attributes.normal.array;

    for (let i = 0; i < localPos.length; i++) {
      target.outPos.push(localPos[i]);
      target.outNorm.push(lNorm[i]);
    }
    for (let i = 0; i < localUv.length; i++) {
      target.outUv.push(localUv[i]);
    }
    for (let i = 0; i < localIdx.length; i++) {
      target.outIdx.push(baseV + localIdx[i]);
    }
    for (let i = 0; i < vCount; i++) {
      const o = i * 4;
      target.limbShadeHints.set(baseV + i, [localShading[o], localShading[o + 1], localShading[o + 2], localShading[o + 3]]);
    }

    // Watertight outward-oriented bridge + matched blended seam normals (ZERO crease ring at wrist/ankle!)
    if (ring0Count > 0 && boundary) {
      const cx = boundary.cx, cz = boundary.cz;
      const twoPi = Math.PI * 2;
      const ringVertexForAngle = (x, z) => {
        let th = Math.atan2(z - cz, x - cx);
        if (th < 0) th += twoPi;
        const idx = Math.round((th / twoPi) * ring0Count) % ring0Count;
        return baseV + ring0StartIdx + idx;
      };
      const pushOutwardTri = (ia, ib, ic) => {
        if (ia === ib || ib === ic || ia === ic) return;
        const ax = target.outPos[ia * 3], ay = target.outPos[ia * 3 + 1], az = target.outPos[ia * 3 + 2];
        const bx = target.outPos[ib * 3], by = target.outPos[ib * 3 + 1], bz = target.outPos[ib * 3 + 2];
        const cxv = target.outPos[ic * 3], cyv = target.outPos[ic * 3 + 1], czv = target.outPos[ic * 3 + 2];
        const ex1 = bx - ax, ey1 = by - ay, ez1 = bz - az;
        const ex2 = cxv - ax, ey2 = cyv - ay, ez2 = czv - az;
        const nx = ey1 * ez2 - ez1 * ey2;
        const nz = ex1 * ey2 - ey1 * ex2;
        const mx = (ax + bx + cxv) / 3 - cx;
        const mz = (az + bz + czv) / 3 - cz;
        if (nx * mx + nz * mz >= 0) {
          target.outIdx.push(ia, ib, ic);
        } else {
          target.outIdx.push(ia, ic, ib);
        }
      };

      const ringNormSumX = new Float32Array(ring0Count);
      const ringNormSumY = new Float32Array(ring0Count);
      const ringNormSumZ = new Float32Array(ring0Count);
      const ringNormCnt = new Float32Array(ring0Count);

      if (boundary.segs && boundary.segs.length > 0) {
        const segVerts = new Set();
        for (const seg of boundary.segs) {
          const ra = ringVertexForAngle(seg.ax, seg.az);
          const rb = ringVertexForAngle(seg.bx, seg.bz);
          const rkA = ra - (baseV + ring0StartIdx);
          const rkB = rb - (baseV + ring0StartIdx);
          // Always seal every intermediate ring vertex along the shortest circular arc (zero wrap/skip gaps!)
          pushOutwardTri(seg.aIdx, seg.bIdx, ra);
          if (rkA !== rkB) {
            const fwd = (rkB - rkA + ring0Count) % ring0Count;
            const bwd = (rkA - rkB + ring0Count) % ring0Count;
            const step = fwd <= bwd ? 1 : -1;
            const steps = Math.min(fwd, bwd);
            let curK = rkA;
            for (let s = 0; s < steps; s++) {
              const nxtK = (curK + step + ring0Count) % ring0Count;
              pushOutwardTri(seg.bIdx, baseV + ring0StartIdx + nxtK, baseV + ring0StartIdx + curK);
              curK = nxtK;
            }
          }
          ringNormSumX[rkA] += target.outNorm[seg.aIdx * 3];
          ringNormSumY[rkA] += target.outNorm[seg.aIdx * 3 + 1];
          ringNormSumZ[rkA] += target.outNorm[seg.aIdx * 3 + 2];
          ringNormCnt[rkA] += 1;
          ringNormSumX[rkB] += target.outNorm[seg.bIdx * 3];
          ringNormSumY[rkB] += target.outNorm[seg.bIdx * 3 + 1];
          ringNormSumZ[rkB] += target.outNorm[seg.bIdx * 3 + 2];
          ringNormCnt[rkB] += 1;
          segVerts.add(seg.aIdx);
          segVerts.add(seg.bIdx);
        }
        // Blend ring0 & clipped seam vertex normals identically so lighting crosses cutY invisibly!
        for (let k = 0; k < ring0Count; k++) {
          const vi = baseV + ring0StartIdx + k;
          let nx = target.outNorm[vi * 3];
          let ny = target.outNorm[vi * 3 + 1];
          let nz = target.outNorm[vi * 3 + 2];
          if (ringNormCnt[k] > 0) {
            nx = (nx + ringNormSumX[k] / ringNormCnt[k]) * 0.5;
            ny = (ny + ringNormSumY[k] / ringNormCnt[k]) * 0.5;
            nz = (nz + ringNormSumZ[k] / ringNormCnt[k]) * 0.5;
          }
          const len = Math.hypot(nx, ny, nz) || 1;
          target.outNorm[vi * 3] = nx / len;
          target.outNorm[vi * 3 + 1] = ny / len;
          target.outNorm[vi * 3 + 2] = nz / len;
        }
        for (const svi of segVerts) {
          const rv = ringVertexForAngle(target.outPos[svi * 3], target.outPos[svi * 3 + 2]);
          const nx = (target.outNorm[svi * 3] + target.outNorm[rv * 3]) * 0.5;
          const ny = (target.outNorm[svi * 3 + 1] + target.outNorm[rv * 3 + 1]) * 0.5;
          const nz = (target.outNorm[svi * 3 + 2] + target.outNorm[rv * 3 + 2]) * 0.5;
          const len = Math.hypot(nx, ny, nz) || 1;
          target.outNorm[svi * 3] = nx / len;
          target.outNorm[svi * 3 + 1] = ny / len;
          target.outNorm[svi * 3 + 2] = nz / len;
        }
        // Keep duplicate wrapped vertex (k === ring0Count - 1) synchronized with k === 0
        if (ring0Count > 2) {
          const v0 = baseV + ring0StartIdx;
          const vLast = baseV + ring0StartIdx + ring0Count - 1;
          target.outNorm[vLast * 3] = target.outNorm[v0 * 3];
          target.outNorm[vLast * 3 + 1] = target.outNorm[v0 * 3 + 1];
          target.outNorm[vLast * 3 + 2] = target.outNorm[v0 * 3 + 2];
        }
      }
      void bridgeOffsetY;
    }

    lGeo.dispose();
  }

  function _evalJointChain(joints, t) {
    const segs = joints.length - 1;
    const scaled = Math.max(0, Math.min(segs - 1e-6, t * segs));
    const idx = Math.floor(scaled);
    const f = scaled - idx;
    const p0 = joints[Math.max(0, idx - 1)];
    const p1 = joints[idx];
    const p2 = joints[Math.min(segs, idx + 1)];
    const p3 = joints[Math.min(segs, idx + 2)];
    const f2 = f * f, f3 = f2 * f;
    // Smooth Catmull-Rom spline through calibrated phalanx joints
    const cr = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f2 + (-a + 3 * b - 3 * c + d) * f3);
    return new THREE.Vector3(cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1]), cr(p0[2], p1[2], p2[2], p3[2]));
  }

  function _buildArticulatedDigitGeometry(opts) {
    const {
      joints,
      rBaseX, rTipX, rBaseD, rTipD,
      jointTs, // e.g. [0.44, 0.74] for PIP/DIP or [0.48] for Thumb/Hallux IP
      dorsalRef, // approximate dorsal outward unit vector
      isThumb,
      isToe,
      isHallux,
      nailWidthFrac,
      nailLengthFrac,
      positions, indices, uvs, shading, nailSpecs,
      sex, sgn, digitLabel
    } = opts;

    const uSegs = 28;
    const vSegs = 20;
    const startV = positions.length / 3;

    // Parallel-transport frame along the finger/toe spline so nailbed orientation never twists
    const centers = [];
    const tangents = [];
    const dorsals = [];
    const laterals = [];
    for (let u = 0; u <= uSegs; u++) {
      const t = u / uSegs;
      centers.push(_evalJointChain(joints, t));
    }
    for (let u = 0; u <= uSegs; u++) {
      const prev = centers[Math.max(0, u - 1)];
      const next = centers[Math.min(uSegs, u + 1)];
      const tan = new THREE.Vector3().subVectors(next, prev).normalize();
      tangents.push(tan);
      const lat = new THREE.Vector3().crossVectors(dorsalRef, tan).normalize();
      const dor = new THREE.Vector3().crossVectors(tan, lat).normalize();
      dorsals.push(dor);
      laterals.push(lat);
    }

    for (let u = 0; u <= uSegs; u++) {
      const t = u / uSegs;
      const ctr = centers[u];
      const dor = dorsals[u];
      const lat = laterals[u];

      // Natural taper + flared web root + anatomical phalangeal joint swells & waisting
      const rootFlare = 1.0 + (isThumb ? 0.36 : (isToe ? 0.20 : 0.16)) * Math.pow(Math.max(0, 1 - t / 0.18), 1.6);
      const tipDome = t > 0.90 ? Math.sqrt(Math.max(0.06, 1 - Math.pow((t - 0.90) / 0.10, 2))) : 1.0;

      let jointSwell = 0;
      let creaseDip = 0;
      for (const jt of jointTs) {
        const d = (t - jt) / 0.065;
        jointSwell += 0.115 * Math.exp(-d * d);
        const dc = (t - jt) / 0.025;
        creaseDip += Math.exp(-dc * dc);
      }
      // Distal pulp pillow just proximal to tip on palmar/plantar pad
      const pulp = Math.exp(-Math.pow((t - 0.87) / 0.075, 2));
      const baseScale = rootFlare * (1.0 + jointSwell) * tipDome;
      const rx = (rBaseX + (rTipX - rBaseX) * t) * baseScale;
      const rd = (rBaseD + (rTipD - rBaseD) * t) * baseScale;

      for (let v = 0; v <= vSegs; v++) {
        const phi = (v / vSegs) * Math.PI * 2;
        const cLat = Math.cos(phi); // +/- lateral
        const sDor = Math.sin(phi); // +1 = dorsal, -1 = palmar/plantar

        // Anatomical cross-section: gently flatter dorsal back, rounded flexor belly, dorsal nailbed trough
        let localLat = cLat * rx;
        let localDor = sDor * rd;

        if (sDor > 0) {
          // Dorsal joint wrinkle micro-crest + slightly flatter nailbed shelf (t=0.77..0.95)
          localDor *= (0.93 + 0.07 * jointSwell);
          const nailZone = _smoothstep(0.75, 0.80, t) * (1 - _smoothstep(0.95, 0.98, t));
          const latSpan = 1 - _smoothstep(0.56, 0.82, Math.abs(cLat));
          const nailBedDip = nailZone * latSpan * sDor;
          localDor -= (isToe ? 0.00085 : 0.00105) * nailBedDip;
          // Raised lateral & proximal nail fold rim framing the nail plate
          const rimZone = _smoothstep(0.73, 0.775, t) * (1 - _smoothstep(0.94, 0.98, t));
          const rimRidge = rimZone * Math.exp(-Math.pow((Math.abs(cLat) - 0.76) / 0.14, 2)) * Math.max(0, sDor);
          const proxCuticle = Math.exp(-Math.pow((t - 0.765) / 0.022, 2)) * latSpan * Math.max(0, sDor);
          localDor += (0.00055 * rimRidge + 0.00048 * proxCuticle);
        } else {
          // Palmar/Plantar flexor crease indentation at PIP/DIP & bulbous distal tactile pulp pad
          localDor *= (0.98 + 0.16 * pulp);
          const palmarMask = -sDor;
          localDor += 0.00055 * creaseDip * palmarMask; // slight inward recess at palmar crease
        }

        const px = ctr.x + lat.x * localLat + dor.x * localDor;
        const py = ctr.y + lat.y * localLat + dor.y * localDor;
        const pz = ctr.z + lat.z * localLat + dor.z * localDor;
        positions.push(px, py, pz);
        uvs.push(v / vSegs, t);

        // Shading hints: [jointCreaseAO, palmSoleWarmth, webAO, nailFoldWarmth]
        const aoJoint = creaseDip * (sDor < 0 ? 0.85 : 0.35);
        const palmWarm = (sDor < 0 ? Math.min(1, -sDor * 1.15) : 0) * (isToe ? 0.85 : 0.95);
        const webShadow = Math.max(0, 1 - t / 0.20) * (Math.abs(cLat) * 0.75);
        const nailFold = _smoothstep(0.73, 0.79, t) * (1 - _smoothstep(0.95, 0.99, t)) * Math.max(0, sDor);
        shading.push(aoJoint, palmWarm, webShadow, nailFold);
      }
    }

    const rowStride = vSegs + 1;
    for (let u = 0; u < uSegs; u++) {
      for (let v = 0; v < vSegs; v++) {
        const a = startV + u * rowStride + v;
        const b = a + rowStride;
        indices.push(a, a + 1, b);
        indices.push(b, a + 1, b + 1);
      }
    }

    // Closed fingertip dome pole cap (100% watertight, outward-facing)
    const tipCtr = centers[uSegs].clone().addScaledVector(tangents[uSegs], isToe ? 0.0012 : 0.0014);
    const poleIdx = positions.length / 3;
    positions.push(tipCtr.x, tipCtr.y, tipCtr.z);
    uvs.push(0.5, 1.0);
    shading.push(0, 0.5, 0, 0.3);
    const lastRing = startV + uSegs * rowStride;
    for (let v = 0; v < vSegs; v++) {
      indices.push(lastRing + v, lastRing + v + 1, poleIdx);
    }

    // Exact 3D Nailbed Anchor Frame directly on distal phalanx dorsal shelf
    const nailU = Math.round(uSegs * 0.86);
    const nCtr = centers[nailU];
    const nTan = tangents[nailU];
    const nDor = dorsals[nailU];
    const nLat = laterals[nailU];
    const nT = nailU / uSegs;
    const nRx = rBaseX + (rTipX - rBaseX) * nT;
    const nRd = rBaseD + (rTipD - rBaseD) * nT;
    const nOrigin = nCtr.clone().addScaledVector(nDor, nRd * 0.84);
    const nWidth = nRx * 2 * (nailWidthFrac || 0.72);
    const segLen = centers[uSegs].distanceTo(centers[Math.round(uSegs * 0.62)]);
    const nLength = segLen * (nailLengthFrac || 0.58);

    nailSpecs.push({
      origin: [nOrigin.x, nOrigin.y, nOrigin.z],
      tangent: [nTan.x, nTan.y, nTan.z],
      dorsal: [nDor.x, nDor.y, nDor.z],
      lateral: [nLat.x, nLat.y, nLat.z],
      width: nWidth,
      length: nLength,
      archDepth: isToe ? (isHallux ? 0.0018 : 0.0011) : (isThumb ? 0.0022 : 0.0019),
      isToe: Boolean(isToe),
      isThumb: Boolean(isThumb),
      isHallux: Boolean(isHallux),
      sex,
      side: sgn > 0 ? 'left' : 'right',
      label: digitLabel
    });
  }

  function _buildSculptedHandMeshData(sex, sgn, boundary, target, nailSpecs) {
    const isFemale = sex === 'female';
    const positions = [];
    const indices = [];
    const uvs = [];
    const shading = [];

    const xOf = (lx) => sgn * lx;
    const wristY = boundary.cutY;

    // 1) Palm Loft (wristCutY -> distal metacarpal web arch)
    // 48 radial x 17 longitudinal rows; row 0 matches exact clipped forearm perimeter
    const radSegs = 48;
    const uRows = 16;
    const twoPi = Math.PI * 2;
    const palmTargetCx = xOf(isFemale ? 0.264 : 0.266);
    const palmTargetCz = isFemale ? 0.028 : 0.035;

    // Finger MCP root anchors (inside palm web edge) for smooth scalloped knuckle mounds & U-webs
    const mcpAngles = isFemale
      ? [0.16, 0.36, 0.56, 0.78]  // fractional lateral U across dorsal/palmar arch (Index -> Little)
      : [0.15, 0.36, 0.57, 0.79];
    void mcpAngles;

    const palmSpanY = wristY - (isFemale ? 0.782 : 0.785);
    for (let row = 0; row <= uRows; row++) {
      const u = row / uRows; // 0 = true narrow wrist cut, 1 = distal web bridge
      const yBase = wristY - u * palmSpanY; // seamlessly covers distal forearm -> carpal wrist -> palm!

      // Centerline bends smoothly forward (+Z) and medially toward metacarpal heads
      const bend = _smoothstep(0.06, 0.90, u);
      const cx = boundary.cx * (1 - bend) + (palmTargetCx - sgn * 0.003 * bend) * bend;
      const cz = boundary.cz * (1 - bend) + palmTargetCz * bend;

      // Smooth forearm -> wrist -> palm breadth evolution (NO artificial pinch-ring collar!)
      const palmExpand = _smoothstep(0.28, 0.78, u);
      const webTaper = 1 - 0.12 * _smoothstep(0.84, 1.0, u);
      const palmRx = ((isFemale ? 0.0320 : 0.0365) * (1 - palmExpand) + (isFemale ? 0.0410 : 0.0445) * palmExpand) * webTaper;
      const palmRz = ((isFemale ? 0.0250 : 0.0245) * (1 - palmExpand) + (isFemale ? 0.0192 : 0.0190) * palmExpand) * (1 - 0.14 * _smoothstep(0.86, 1.0, u));

      for (let k = 0; k <= radSegs; k++) {
        const theta = (k / radSegs) * twoPi;
        const c = Math.cos(theta); // +sgn*c is radial (Thumb side = +1 when sgn=+1, Little = -1)
        const s = Math.sin(theta); // +1 is anterior/palmar (+Z), -1 is posterior/dorsal (-Z)
        const radDir = sgn * c; // +1 = radial (Thumb side), -1 = ulnar (Little side)

        // Blend seamlessly from exact clipped forearm perimeter at row=0 (u=0 -> u=0.22)
        const rClip = _samplePolarRadius(boundary.radii, theta);
        const clipX = boundary.cx + Math.cos(theta) * rClip;
        const clipZ = boundary.cz + Math.sin(theta) * rClip;

        // Soft super-elliptical anatomical hand section
        const sq = Math.pow(Math.abs(c), 2.15) + Math.pow(Math.abs(s), 2.05);
        const superK = sq > 1e-6 ? 1 / Math.pow(sq, 0.5 * 0.14) : 1.0;
        let px = cx + c * palmRx * superK;
        let pz = cz + s * palmRz * superK;
        let py = yBase;

        // Anatomical Palm Muscle Relief (Thenar, Hypothenar, Palmar Hollow, MCP Knuckles & Webs)
        const palmarMask = Math.max(0, s);
        const dorsalMask = Math.max(0, -s);

        // 1) Prominent Thenar Eminence muscular pad (radial palmar base of thumb)
        const thenar =
          _smoothstep(0.18, 0.36, u) * (1 - _smoothstep(0.62, 0.82, u)) *
          Math.pow(Math.max(0, radDir * 0.65 + s * 0.76), 2.2) * palmarMask;
        pz += (isFemale ? 0.0072 : 0.0092) * thenar;
        px += sgn * (isFemale ? 0.0048 : 0.0062) * thenar;

        // 2) Hypothenar Eminence (ulnar palmar heel ridge)
        const hypo =
          _smoothstep(0.20, 0.42, u) * (1 - _smoothstep(0.75, 0.94, u)) *
          Math.pow(Math.max(0, -radDir * 0.75 + s * 0.62), 2.4) * palmarMask;
        pz += (isFemale ? 0.0042 : 0.0055) * hypo;

        // 3) Central Palmar Hollow (subtle concave cup between thenar & hypothenar)
        const hollow =
          _smoothstep(0.32, 0.54, u) * (1 - _smoothstep(0.74, 0.90, u)) *
          Math.exp(-Math.pow(radDir / 0.42, 2)) * palmarMask;
        pz -= (isFemale ? 0.0028 : 0.0034) * hollow;

        // 4) Distal Metacarpal Palmar Pad (under MCP heads)
        const mcpPad = _smoothstep(0.70, 0.86, u) * (1 - _smoothstep(0.92, 1.0, u)) * palmarMask;
        pz += (isFemale ? 0.0026 : 0.0034) * mcpPad;

        // 5) 4 Dorsal Extensor Tendon Ridges & MCP Knuckle Mounds
        const knuckleBand = _smoothstep(0.68, 0.88, u) * (1 - _smoothstep(0.93, 1.0, u));
        const rayRipple = 0.5 + 0.5 * Math.cos((radDir + 0.12) * Math.PI * 3.15);
        pz -= (isFemale ? 0.0020 : 0.0029) * rayRipple * knuckleBand * dorsalMask;
        // Subtle extensor tendons along dorsal metacarpals
        const tendon = _smoothstep(0.26, 0.55, u) * (1 - _smoothstep(0.78, 0.92, u)) * rayRipple * dorsalMask;
        pz -= 0.0008 * tendon;

        // 6) Scalloped distal edge & interdigital U-webs between the 4 finger roots
        if (u > 0.78) {
          const wT = _smoothstep(0.78, 1.0, u);
          const radialArch = 0.006 * (1 - radDir * radDir); // middle slightly lower than outer fingers
          py -= radialArch * wT;
          py += 0.0045 * (1 - rayRipple) * wT; // web valley pulls up smoothly between fingers
        }

        // Smooth continuous Hermite transition from exact clipped wrist perimeter (u=0 -> u=0.46, ZERO ring step!)
        const skinW = 1 - _smoothstep(0.0, 0.46, u);
        if (skinW > 0) {
          px = px * (1 - skinW) + clipX * skinW;
          pz = pz * (1 - skinW) + clipZ * skinW;
          if (row === 0) py = wristY;
        }

        positions.push(px, py, pz);
        uvs.push(k / radSegs, u);

        // Palm shading hints
        const palmWarm = palmarMask * _smoothstep(0.18, 0.42, u);
        const creaseAO = (hollow * 0.45 + (1 - rayRipple) * _smoothstep(0.84, 1.0, u) * 0.85);
        shading.push(creaseAO, palmWarm, _smoothstep(0.84, 1.0, u) * 0.55, 0);
      }
    }

    const pStride = radSegs + 1;
    for (let row = 0; row < uRows; row++) {
      for (let k = 0; k < radSegs; k++) {
        const a = row * pStride + k;
        const b = a + pStride;
        indices.push(a, a + 1, b);
        indices.push(b, a + 1, b + 1);
      }
    }
    // Close distal palm rim softly inside finger roots (no bottom hole)
    const endTipIdx = positions.length / 3;
    const endTipY = wristY - (isFemale ? 0.101 : 0.096);
    positions.push(palmTargetCx, endTipY, palmTargetCz + 0.008);
    uvs.push(0.5, 1.0);
    shading.push(0.5, 0.4, 0.7, 0);
    const lastPalmRing = uRows * pStride;
    for (let k = 0; k < radSegs; k++) {
      indices.push(lastPalmRing + k, lastPalmRing + k + 1, endTipIdx);
    }

    // 2) Five Separated Articulated 3D Fingers aligned 1:1 with calibrated Skeleton bones!
    const handDigits = isFemale ? [
      {
        label: 'Thumb',
        isThumb: true,
        rBaseX: 0.0112, rTipX: 0.0084, rBaseD: 0.0100, rTipD: 0.0076,
        jointTs: [0.50],
        dorsalRef: new THREE.Vector3(sgn * 0.62, 0.18, -0.76).normalize(),
        nailWidthFrac: 0.78, nailLengthFrac: 0.62,
        joints: [
          [xOf(0.278), 0.834, 0.029],
          [xOf(0.290), 0.816, 0.040],
          [xOf(0.299), 0.798, 0.052],
          [xOf(0.305), 0.774, 0.066]
        ]
      },
      {
        label: 'Index finger',
        isThumb: false,
        rBaseX: 0.0078, rTipX: 0.0060, rBaseD: 0.0070, rTipD: 0.0054,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(sgn * 0.12, 0.25, -0.96).normalize(),
        nailWidthFrac: 0.73, nailLengthFrac: 0.58,
        joints: [
          [xOf(0.280), 0.786, 0.037],
          [xOf(0.285), 0.766, 0.048],
          [xOf(0.290), 0.746, 0.063],
          [xOf(0.293), 0.728, 0.078],
          [xOf(0.295), 0.720, 0.085]
        ]
      },
      {
        label: 'Middle finger',
        isThumb: false,
        rBaseX: 0.0082, rTipX: 0.0062, rBaseD: 0.0073, rTipD: 0.0056,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(0, 0.26, -0.965).normalize(),
        nailWidthFrac: 0.74, nailLengthFrac: 0.58,
        joints: [
          [xOf(0.263), 0.785, 0.040],
          [xOf(0.266), 0.763, 0.052],
          [xOf(0.268), 0.741, 0.068],
          [xOf(0.270), 0.722, 0.084],
          [xOf(0.271), 0.713, 0.091]
        ]
      },
      {
        label: 'Ring finger',
        isThumb: false,
        rBaseX: 0.0077, rTipX: 0.0058, rBaseD: 0.0069, rTipD: 0.0052,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(-sgn * 0.06, 0.27, -0.96).normalize(),
        nailWidthFrac: 0.73, nailLengthFrac: 0.58,
        joints: [
          [xOf(0.247), 0.787, 0.040],
          [xOf(0.248), 0.767, 0.052],
          [xOf(0.249), 0.745, 0.069],
          [xOf(0.250), 0.727, 0.084],
          [xOf(0.251), 0.719, 0.091]
        ]
      },
      {
        label: 'Little finger',
        isThumb: false,
        rBaseX: 0.0070, rTipX: 0.0051, rBaseD: 0.0063, rTipD: 0.0046,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(-sgn * 0.14, 0.28, -0.95).normalize(),
        nailWidthFrac: 0.72, nailLengthFrac: 0.55,
        joints: [
          [xOf(0.233), 0.793, 0.039],
          [xOf(0.232), 0.779, 0.048],
          [xOf(0.231), 0.759, 0.064],
          [xOf(0.230), 0.743, 0.077],
          [xOf(0.229), 0.736, 0.083]
        ]
      }
    ] : [
      {
        label: 'Thumb',
        isThumb: true,
        rBaseX: 0.0114, rTipX: 0.0088, rBaseD: 0.0102, rTipD: 0.0078,
        jointTs: [0.50],
        dorsalRef: new THREE.Vector3(sgn * 0.62, 0.18, -0.76).normalize(),
        nailWidthFrac: 0.78, nailLengthFrac: 0.60,
        joints: [
          [xOf(0.288), 0.836, 0.035],
          [xOf(0.305), 0.821, 0.046],
          [xOf(0.317), 0.806, 0.058],
          [xOf(0.326), 0.786, 0.072]
        ]
      },
      {
        label: 'Index finger',
        isThumb: false,
        rBaseX: 0.0092, rTipX: 0.0073, rBaseD: 0.0082, rTipD: 0.0065,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(sgn * 0.12, 0.25, -0.96).normalize(),
        nailWidthFrac: 0.74, nailLengthFrac: 0.56,
        joints: [
          [xOf(0.291), 0.790, 0.038],
          [xOf(0.300), 0.770, 0.048],
          [xOf(0.308), 0.750, 0.062],
          [xOf(0.312), 0.737, 0.077],
          [xOf(0.315), 0.728, 0.085]
        ]
      },
      {
        label: 'Middle finger',
        isThumb: false,
        rBaseX: 0.0096, rTipX: 0.0076, rBaseD: 0.0086, rTipD: 0.0068,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(0, 0.26, -0.965).normalize(),
        nailWidthFrac: 0.75, nailLengthFrac: 0.56,
        joints: [
          [xOf(0.273), 0.790, 0.040],
          [xOf(0.277), 0.768, 0.052],
          [xOf(0.281), 0.747, 0.067],
          [xOf(0.284), 0.730, 0.084],
          [xOf(0.286), 0.721, 0.092]
        ]
      },
      {
        label: 'Ring finger',
        isThumb: false,
        rBaseX: 0.0090, rTipX: 0.0071, rBaseD: 0.0080, rTipD: 0.0064,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(-sgn * 0.06, 0.27, -0.96).normalize(),
        nailWidthFrac: 0.74, nailLengthFrac: 0.56,
        joints: [
          [xOf(0.256), 0.792, 0.040],
          [xOf(0.257), 0.772, 0.051],
          [xOf(0.258), 0.750, 0.068],
          [xOf(0.259), 0.737, 0.083],
          [xOf(0.260), 0.728, 0.092]
        ]
      },
      {
        label: 'Little finger',
        isThumb: false,
        rBaseX: 0.0080, rTipX: 0.0063, rBaseD: 0.0072, rTipD: 0.0056,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(-sgn * 0.14, 0.28, -0.95).normalize(),
        nailWidthFrac: 0.72, nailLengthFrac: 0.54,
        joints: [
          [xOf(0.240), 0.798, 0.039],
          [xOf(0.238), 0.785, 0.049],
          [xOf(0.235), 0.764, 0.063],
          [xOf(0.234), 0.749, 0.075],
          [xOf(0.233), 0.740, 0.083]
        ]
      }
    ];

    for (const d of handDigits) {
      _buildArticulatedDigitGeometry({
        joints: d.joints,
        rBaseX: d.rBaseX, rTipX: d.rTipX, rBaseD: d.rBaseD, rTipD: d.rTipD,
        jointTs: d.jointTs,
        dorsalRef: d.dorsalRef,
        isThumb: d.isThumb,
        isToe: false,
        isHallux: false,
        nailWidthFrac: d.nailWidthFrac,
        nailLengthFrac: d.nailLengthFrac,
        positions, indices, uvs, shading, nailSpecs,
        sex, sgn, digitLabel: d.label
      });
    }

    _appendLimbMeshData(target, positions, indices, uvs, shading, boundary, radSegs + 1, 0, 0);
  }

  function _buildSculptedFootMeshData(sex, sgn, boundary, target, nailSpecs) {
    const isFemale = sex === 'female';
    const positions = [];
    const indices = [];
    const uvs = [];
    const shading = [];

    const xOf = (lx) => sgn * lx;
    const ankleY = boundary.cutY;

    // 1) Continuous 90-deg Ankle -> Malleoli -> Heel -> Instep -> Medial Arch -> Forefoot Ball Loft
    // 48 radial x 24 longitudinal rows; row 0 matches clipped shin loop seamlessly
    const radSegs = 48;
    const uRows = 24;
    const twoPi = Math.PI * 2;
    const footTargetCx = xOf(isFemale ? 0.088 : 0.092);
    const heelCx = xOf(isFemale ? 0.079 : 0.080);

    for (let row = 0; row <= uRows; row++) {
      const u = row / uRows; // 0 = shin cut (y=0.112), 0.56 = midfoot bend, 1.0 = forefoot metatarsal ball

      // 90-deg smooth plane rotation from horizontal ankle (u=0..0.52) to vertical forefoot slice (u>=0.54)
      const bendT = _smoothstep(0.14, 0.58, u);
      const tilt = bendT * (Math.PI * 0.5);
      const fwdT = _smoothstep(0.45, 1.0, u);

      // Center of slice sweeps from ankle (y=0.112, z=boundary.cz) around talus into forefoot ball (y=0.023, z=+0.080)
      const ankleShiftW = _smoothstep(0.05, 0.55, u);
      const cxFoot = heelCx * (1 - fwdT) + (footTargetCx + xOf(0.015) * fwdT) * fwdT;
      const cx = boundary.cx * (1 - ankleShiftW) + cxFoot * ankleShiftW;

      const sliceY = ankleY * (1 - bendT) + ((isFemale ? 0.047 : 0.050) * (1 - fwdT) + (isFemale ? 0.024 : 0.026) * fwdT) * bendT;
      const sliceZ = boundary.cz * (1 - bendT) + (-0.032 * (1 - fwdT) + 0.074 * fwdT) * bendT;

      // Smooth continuous supramalleolar -> ankle -> forefoot width (NO artificial pinch-ring collar!)
      const forefootWiden = _smoothstep(0.42, 0.94, u);
      const rx = (isFemale ? 0.0385 : 0.0395) * (1 - forefootWiden) +
        (isFemale ? 0.0485 : 0.0510) * forefootWiden * (1 - 0.05 * _smoothstep(0.92, 1.0, u));
      const rp = ((isFemale ? 0.046 : 0.047) * (1 - bendT)) +
        ((isFemale ? 0.037 : 0.039) * (1 - fwdT) + (isFemale ? 0.027 : 0.0275) * fwdT) * bendT;

      const sinTilt = Math.sin(tilt);
      const cosTilt = Math.cos(tilt);

      for (let k = 0; k <= radSegs; k++) {
        const theta = (k / radSegs) * twoPi;
        const c = Math.cos(theta); // +sgn*c > 0 = lateral border (5th toe), < 0 = medial arch/hallux
        const s = Math.sin(theta); // +1 = anterior/dorsal (+Z at u=0 -> +Y at u=1), -1 = posterior/plantar (-Z -> floor!)
        const latSide = sgn * c; // +1 = lateral, -1 = medial

        const rClip = _samplePolarRadius(boundary.radii, theta);
        const clipX = boundary.cx + c * rClip;
        const clipZ = boundary.cz + s * rClip;

        // Super-ellipse base cross-section
        let localX = c * rx;
        let localS = s * rp;

        // Malleoli & Achilles tendon relief in Ankle Zone (u in 0.14..0.44)
        const malleolusZone = _smoothstep(0.12, 0.26, u) * (1 - _smoothstep(0.36, 0.50, u));
        if (malleolusZone > 0) {
          const latMal = Math.exp(-Math.pow((latSide - 0.92) / 0.34, 2)) * Math.exp(-Math.pow((u - 0.33) / 0.08, 2));
          const medMal = Math.exp(-Math.pow((latSide + 0.92) / 0.34, 2)) * Math.exp(-Math.pow((u - 0.27) / 0.08, 2));
          localX += sgn * (latMal * 0.0046 - medMal * 0.0044);
          const achilles = Math.exp(-Math.pow((s + 0.92) / 0.34, 2)) * Math.exp(-Math.pow(latSide / 0.40, 2)) * malleolusZone;
          localS -= 0.0038 * achilles;
        }

        // Convert rotated section point (localX, localS) to world (px, py, pz)
        let px = cx + localX;
        let py = sliceY + localS * sinTilt;
        let pz = sliceZ + localS * cosTilt;

        // Calcaneal Heel Cup Extension (full medial-posterior cup wrapping calcaneus, bursa & Achilles insertion)
        const heelBack = Math.max(0, -s) * _smoothstep(0.18, 0.42, u) * (1 - _smoothstep(0.56, 0.76, u));
        if (heelBack > 0) {
          const heelDome = Math.sin(_smoothstep(0.18, 0.76, u) * Math.PI);
          pz -= (isFemale ? 0.052 : 0.048) * Math.pow(-s, 1.12) * heelDome;
          py -= 0.008 * Math.pow(-s, 1.15) * heelDome;
          // Gentle medial heel wrap around calcaneal tuberosity & plantaris insertion
          if (latSide < 0.15) {
            px -= sgn * (0.011 * _smoothstep(0.15, -0.75, latSide) * heelDome);
          }
        }

        // Flatten & sculpt Plantar Sole + Medial Longitudinal Arch concavity
        if (u > 0.38 && s < -0.15) {
          const plantW = _smoothstep(0.38, 0.56, u) * _smoothstep(-0.15, -0.58, s);
          const archBand = _smoothstep(0.48, 0.64, u) * (1 - _smoothstep(0.76, 0.90, u));
          const medialMask = _smoothstep(0.35, -0.65, latSide);
          const archLift = (isFemale ? 0.0105 : 0.0088) * archBand * medialMask;
          const soleTargetY = 0.0020 + archLift + 0.0035 * (1 - Math.abs(s));
          py = py * (1 - plantW * 0.85) + soleTargetY * (plantW * 0.85);
        }

        // Full-width Dorsal Instep Arch (covers cuneiforms + 1st–4th metatarsal dorsal shafts cleanly!)
        if (u > 0.34 && s > 0.05) {
          const instepBand = _smoothstep(0.34, 0.54, u) * (1 - _smoothstep(0.86, 1.0, u));
          const dorsalSpan = _smoothstep(0.95, 0.25, Math.abs(latSide - 0.08));
          const dorsalBias = _smoothstep(0.05, 0.68, s);
          py += (isFemale ? 0.0195 : 0.0185) * instepBand * (0.55 + 0.45 * dorsalSpan) * dorsalBias;
        }

        // Sculpt Dorsal Instep Ridge & Oblique Forefoot Metatarsal Slope (longer medially -> shorter 5th lateral!)
        if (u > 0.55) {
          const fW = _smoothstep(0.55, 1.0, u);
          pz -= latSide * 0.0145 * fW;
          px += sgn * (0.0072 * fW * (1 - Math.abs(c) * 0.35));
          if (s > 0.15) {
            const tendonRip = 0.5 + 0.5 * Math.cos(latSide * Math.PI * 3.4);
            py += 0.0010 * tendonRip * _smoothstep(0.60, 0.90, u) * (1 - _smoothstep(0.92, 1.0, u));
          }
          if (py < 0.0015) py = 0.0015;
        }

        // Seamless continuous blend from exact clipped ankle loop (u=0 -> u=0.30, ZERO ankle ring seam!)
        const skinW = 1 - _smoothstep(0.0, 0.30, u);
        if (skinW > 0) {
          px = px * (1 - skinW) + clipX * skinW;
          pz = pz * (1 - skinW) + clipZ * skinW;
          if (row === 0) py = ankleY;
        }

        positions.push(px, py, pz);
        uvs.push(k / radSegs, u);

        // Foot shading hints: [archOrWebAO, soleWarmth, webAO, malleolusHighlight]
        const soleMask = (u > 0.42 && s < -0.25) ? _smoothstep(-0.25, -0.75, s) : 0;
        const archAO = soleMask * _smoothstep(0.48, 0.65, u) * (1 - _smoothstep(0.76, 0.90, u)) * _smoothstep(0.25, -0.65, latSide);
        const webAO = _smoothstep(0.86, 1.0, u) * (0.5 - 0.5 * Math.cos(latSide * Math.PI * 4.0));
        shading.push(archAO * 0.75 + webAO * 0.45, soleMask * 0.85, webAO * 0.65, 0);
      }
    }

    const fStride = radSegs + 1;
    for (let row = 0; row < uRows; row++) {
      for (let k = 0; k < radSegs; k++) {
        const a = row * fStride + k;
        const b = a + fStride;
        indices.push(a, a + 1, b);
        indices.push(b, a + 1, b + 1);
      }
    }
    // Watertight outward-facing forefoot dome closure tucked cleanly behind toe bases
    const ballTipIdx = positions.length / 3;
    positions.push(footTargetCx + xOf(0.015), 0.020, 0.076);
    uvs.push(0.5, 1.0);
    shading.push(0.5, 0.5, 0.7, 0);
    const lastFootRing = uRows * fStride;
    for (let k = 0; k < radSegs; k++) {
      indices.push(lastFootRing + k, lastFootRing + k + 1, ballTipIdx);
    }

    // 2) Five Clearly Separated Articulated 3D Toes per Foot aligned cleanly with calibrated Skeleton
    const footDigits = isFemale ? [
      {
        label: 'Big toe (Hallux)',
        isHallux: true,
        rBaseX: 0.0138, rTipX: 0.0120, rBaseD: 0.0112, rTipD: 0.0086,
        jointTs: [0.48],
        dorsalRef: new THREE.Vector3(0, 1, 0.16).normalize(),
        nailWidthFrac: 0.74, nailLengthFrac: 0.46,
        joints: [
          [xOf(0.073), 0.021, 0.076],
          [xOf(0.076), 0.018, 0.097],
          [xOf(0.079), 0.015, 0.118],
          [xOf(0.081), 0.014, 0.141]
        ]
      },
      {
        label: 'Second toe',
        isHallux: false,
        rBaseX: 0.0068, rTipX: 0.0056, rBaseD: 0.0072, rTipD: 0.0056,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(0, 1, 0.22).normalize(),
        nailWidthFrac: 0.68, nailLengthFrac: 0.44,
        joints: [
          [xOf(0.095), 0.020, 0.076],
          [xOf(0.099), 0.018, 0.097],
          [xOf(0.102), 0.015, 0.119],
          [xOf(0.104), 0.013, 0.135],
          [xOf(0.104), 0.012, 0.144]
        ]
      },
      {
        label: 'Third toe',
        isHallux: false,
        rBaseX: 0.0058, rTipX: 0.0049, rBaseD: 0.0066, rTipD: 0.0051,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(sgn * 0.06, 1, 0.22).normalize(),
        nailWidthFrac: 0.66, nailLengthFrac: 0.43,
        joints: [
          [xOf(0.108), 0.019, 0.070],
          [xOf(0.112), 0.016, 0.090],
          [xOf(0.115), 0.014, 0.111],
          [xOf(0.116), 0.012, 0.126],
          [xOf(0.117), 0.011, 0.135]
        ]
      },
      {
        label: 'Fourth toe',
        isHallux: false,
        rBaseX: 0.0056, rTipX: 0.0048, rBaseD: 0.0062, rTipD: 0.0049,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(sgn * 0.10, 1, 0.22).normalize(),
        nailWidthFrac: 0.64, nailLengthFrac: 0.42,
        joints: [
          [xOf(0.119), 0.017, 0.062],
          [xOf(0.123), 0.015, 0.081],
          [xOf(0.126), 0.013, 0.100],
          [xOf(0.128), 0.012, 0.114],
          [xOf(0.128), 0.011, 0.122]
        ]
      },
      {
        label: 'Fifth (little) toe',
        isHallux: false,
        rBaseX: 0.0064, rTipX: 0.0052, rBaseD: 0.0058, rTipD: 0.0046,
        jointTs: [0.46, 0.75],
        dorsalRef: new THREE.Vector3(sgn * 0.18, 1, 0.22).normalize(),
        nailWidthFrac: 0.60, nailLengthFrac: 0.40,
        joints: [
          [xOf(0.128), 0.015, 0.050],
          [xOf(0.134), 0.013, 0.067],
          [xOf(0.138), 0.012, 0.084],
          [xOf(0.139), 0.011, 0.095],
          [xOf(0.140), 0.010, 0.103]
        ]
      }
    ] : [
      {
        label: 'Big toe (Hallux)',
        isHallux: true,
        rBaseX: 0.0142, rTipX: 0.0124, rBaseD: 0.0118, rTipD: 0.0092,
        jointTs: [0.48],
        dorsalRef: new THREE.Vector3(0, 1, 0.16).normalize(),
        nailWidthFrac: 0.74, nailLengthFrac: 0.46,
        joints: [
          [xOf(0.073), 0.021, 0.076],
          [xOf(0.076), 0.018, 0.098],
          [xOf(0.080), 0.015, 0.119],
          [xOf(0.081), 0.014, 0.142]
        ]
      },
      {
        label: 'Second toe',
        isHallux: false,
        rBaseX: 0.0078, rTipX: 0.0064, rBaseD: 0.0078, rTipD: 0.0061,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(0, 1, 0.22).normalize(),
        nailWidthFrac: 0.68, nailLengthFrac: 0.44,
        joints: [
          [xOf(0.095), 0.020, 0.076],
          [xOf(0.099), 0.018, 0.098],
          [xOf(0.103), 0.015, 0.120],
          [xOf(0.105), 0.013, 0.135],
          [xOf(0.106), 0.012, 0.145]
        ]
      },
      {
        label: 'Third toe',
        isHallux: false,
        rBaseX: 0.0068, rTipX: 0.0056, rBaseD: 0.0072, rTipD: 0.0056,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(sgn * 0.06, 1, 0.22).normalize(),
        nailWidthFrac: 0.66, nailLengthFrac: 0.43,
        joints: [
          [xOf(0.109), 0.019, 0.070],
          [xOf(0.113), 0.017, 0.090],
          [xOf(0.118), 0.014, 0.111],
          [xOf(0.120), 0.013, 0.126],
          [xOf(0.121), 0.012, 0.136]
        ]
      },
      {
        label: 'Fourth toe',
        isHallux: false,
        rBaseX: 0.0066, rTipX: 0.0055, rBaseD: 0.0068, rTipD: 0.0053,
        jointTs: [0.44, 0.74],
        dorsalRef: new THREE.Vector3(sgn * 0.10, 1, 0.22).normalize(),
        nailWidthFrac: 0.64, nailLengthFrac: 0.42,
        joints: [
          [xOf(0.121), 0.017, 0.062],
          [xOf(0.126), 0.016, 0.081],
          [xOf(0.131), 0.014, 0.100],
          [xOf(0.134), 0.012, 0.114],
          [xOf(0.135), 0.011, 0.123]
        ]
      },
      {
        label: 'Fifth (little) toe',
        isHallux: false,
        rBaseX: 0.0074, rTipX: 0.0058, rBaseD: 0.0065, rTipD: 0.0049,
        jointTs: [0.46, 0.75],
        dorsalRef: new THREE.Vector3(sgn * 0.18, 1, 0.22).normalize(),
        nailWidthFrac: 0.60, nailLengthFrac: 0.40,
        joints: [
          [xOf(0.133), 0.015, 0.050],
          [xOf(0.139), 0.013, 0.067],
          [xOf(0.144), 0.012, 0.084],
          [xOf(0.146), 0.011, 0.095],
          [xOf(0.147), 0.010, 0.104]
        ]
      }
    ];

    for (const d of footDigits) {
      _buildArticulatedDigitGeometry({
        joints: d.joints,
        rBaseX: d.rBaseX, rTipX: d.rTipX, rBaseD: d.rBaseD, rTipD: d.rTipD,
        jointTs: d.jointTs,
        dorsalRef: d.dorsalRef,
        isThumb: false,
        isToe: true,
        isHallux: d.isHallux,
        nailWidthFrac: d.nailWidthFrac,
        nailLengthFrac: d.nailLengthFrac,
        positions, indices, uvs, shading, nailSpecs,
        sex, sgn, digitLabel: d.label
      });
    }

    _appendLimbMeshData(target, positions, indices, uvs, shading, boundary, radSegs + 1, 0, 0);
  }

  function rebuildAnatomicalHandsAndFeetForGeometry(geometry, sex) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return;
    const isFemale = sex === 'female';
    const armXMin = 0.211;
    // Dynamically detect the true narrowest anatomical wrist on BOTH sides (eliminates raw flared hand-cuff bulge!)
    const wMinY = isFemale ? 0.896 : 0.878;
    const wMaxY = isFemale ? 0.936 : 0.912;
    const wristCutYL = _detectNarrowestWristY(geometry, 1, armXMin, wMinY, wMaxY);
    const wristCutYR = _detectNarrowestWristY(geometry, -1, armXMin, wMinY, wMaxY);
    const ankleCutY = isFemale ? 0.130 : 0.112;

    const clipped = _clipAndExtractLimbBoundaries(geometry, wristCutYL, wristCutYR, armXMin, ankleCutY);
    if (!clipped) return;

    const limbShadeHints = new Map();
    const target = {
      outPos: clipped.outPos,
      outNorm: clipped.outNorm,
      outUv: clipped.outUv,
      outIdx: clipped.outIdx,
      limbShadeHints
    };
    const nailSpecs = [];

    const bLW = _analyzeLimbBoundary(clipped.boundaries.LW, wristCutYL,  0.244, isFemale ? -0.010 : 0.018, isFemale ? 0.032 : 0.036, isFemale ? 0.029 : 0.029);
    const bRW = _analyzeLimbBoundary(clipped.boundaries.RW, wristCutYR, -0.244, isFemale ? -0.010 : 0.018, isFemale ? 0.032 : 0.036, isFemale ? 0.029 : 0.029);
    const bLA = _analyzeLimbBoundary(clipped.boundaries.LA, ankleCutY,  isFemale ? 0.086 : 0.068, -0.042, 0.039, 0.052);
    const bRA = _analyzeLimbBoundary(clipped.boundaries.RA, ankleCutY, isFemale ? -0.094 : -0.072, -0.040, 0.039, 0.050);

    _buildSculptedHandMeshData(sex,  1, bLW, target, nailSpecs);
    _buildSculptedHandMeshData(sex, -1, bRW, target, nailSpecs);
    _buildSculptedFootMeshData(sex,  1, bLA, target, nailSpecs);
    _buildSculptedFootMeshData(sex, -1, bRA, target, nailSpecs);

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(target.outPos, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(target.outNorm, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(target.outUv, 2));
    geometry.setIndex(target.outIdx);
    geometry.userData = geometry.userData || {};
    geometry.userData.limbShadeHints = limbShadeHints;
    geometry.userData.limbNailSpecs = nailSpecs;
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
  }

  // Surface-integrated external anatomical skin sculpting (ZERO floating detached meshes!)
  // Sculpted directly into Skin Mesh vertices:
  // 0) High-detail sculpted 3D Hands & Feet (5 separated fingers, 5 separated toes, palms, arches, malleoli)
  // 1) Symmetric bilateral Pinna Ears (helix rim, antihelix fold, recessed concha bowl, soft lobule)
  // 2) Bilateral Nipples & Areolar mounds (sex-specific anatomical chest positions)
  // 3) Umbilicus dimple + superior crescent hood ridge
  // 4) Subtle vermilion lip fullness & philtrum groove
  // 5) Female bilateral anterior iliac-crest soft-tissue cushion (covers verified 4.7-6.0mm VH_F_ilium ASIS poke)
  function applyExternalSkinDetailsToGeometry(geometry, sex) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return;
    // Keep the 100% seamless, watertight, high-resolution hands, wrists, fingers, ankles, feet & toes
    // directly from the real female_skin.glb & male_skin.glb meshes (eliminates procedural wrist/ankle rings,
    // dorsal foot bulges, stubby fingers & horizontal thumb artifacts seen in the video!).
    if (!geometry.attributes.normal) geometry.computeVertexNormals();
    const pos = geometry.attributes.position;
    const nrm = geometry.attributes.normal;
    const isFemale = sex === 'female';

    // Ear parameters (verified from actual male_skin.glb / female_skin.glb vertex slices)
    const earCy = isFemale ? 1.596 : 1.608;
    const earCz = isFemale ? -0.015 : -0.035;
    const earRy = isFemale ? 0.028 : 0.026;
    const earRz = isFemale ? 0.018 : 0.017;
    const earXMin = isFemale ? 0.068 : 0.064;
    const earHelixAmp = isFemale ? 0.0026 : 0.0018;
    const earConchaDepth = isFemale ? 0.0040 : 0.0030;

    // Gentle under-foundation for true 3D LatheGeometry nipple/areola meshes
    const nipX = isFemale ? 0.097 : 0.092;
    const nipY = isFemale ? 1.224 : 1.258;
    const nipZMin = isFemale ? 0.115 : 0.095;
    const areolaAmp = isFemale ? 0.0013 : 0.0005;
    const areolaSig = isFemale ? 0.023 : 0.015;

    const umbY = isFemale ? 1.012 : 1.040;
    const umbZMin = isFemale ? 0.115 : 0.075;
    const umbDepth = isFemale ? 0.0052 : 0.0018;
    const hoodAmp = isFemale ? 0.0016 : 0.0008;

    // Orbital socket & parted mouth aperture parameters (verified directly from raw GLB scans)
    const eyeX = 0.031;
    const eyeY = isFemale ? 1.597 : 1.595;
    const eyeZMin = isFemale ? 0.086 : 0.056;
    const eyeRecessDepth = isFemale ? 0.0098 : 0.0046;
    const eyeRx = isFemale ? 0.0122 : 0.0115;
    const eyeRy = isFemale ? 0.0076 : 0.0070;

    // 3D sculpted nose (bridge, rounded tip, alar wings, gentle nostril recesses; Male clears nasal septal cartilage z=0.1158m)
    const noseTipY = isFemale ? 1.564 : 1.563;
    const noseZMin = isFemale ? 0.095 : 0.070;

    const lipY = isFemale ? 1.536 : 1.535;
    const lipZMin = isFemale ? 0.104 : 0.074;
    const mouthDepth = 0.0125;
    const mouthRx = isFemale ? 0.0190 : 0.0195;
    const mouthRy = isFemale ? 0.0056 : 0.0050;
    const lipAmp = isFemale ? 0.0014 : 0.0011;

    let modified = false;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      const y = pos.getY(i);
      let z = pos.getZ(i);
      const nxN = nrm.getX(i);
      const nzN = nrm.getZ(i);
      const absX = Math.abs(x);
      let dxOut = 0;
      let dz = 0;

      // 0b) Male forehead & supraorbital brow containment (clears Frontalis 0.0893m & Frontal bone 0.0871m cleanly)
      if (!isFemale && z > 0.025 && y > 1.588 && y < 1.702 && absX < 0.088) {
        const yW = _bandWeight(y, 1.608, 1.676, 0.022);
        const xW = 1 - _smoothstep(0.036, 0.086, absX);
        const zW = _smoothstep(0.025, 0.072, z);
        dz += 0.0085 * yW * xW * zW;
        // Subtle natural masculine supraorbital brow ridge definition
        const browY = Math.exp(-Math.pow((y - 1.613) / 0.0085, 2));
        const browX = _bandWeight(absX, 0.010, 0.044, 0.012);
        dz += 0.0022 * browY * browX * zW;
      }

      // 1) Subtle temporal base & recessed concha bowl beneath true 3D bilateral pinna ears
      if (absX > earXMin && Math.abs(y - earCy) < 0.038 && Math.abs(z - earCz) < 0.028) {
        const sgn = x >= 0 ? 1 : -1;
        if (nxN * sgn > 0.15) {
          const ey = (y - earCy) / earRy;
          const ez = (z - earCz) / earRz;
          const er = Math.hypot(ey, ez + 0.15 * ey);
          const helixW = Math.exp(-Math.pow((er - 0.85) / 0.28, 2));
          const cy2 = (ey + 0.04) / 0.48;
          const cz2 = (ez - 0.06) / 0.44;
          const conchaW = Math.exp(-0.5 * (cy2 * cy2 + cz2 * cz2));
          const xBlend = _smoothstep(earXMin, earXMin + 0.008, absX);
          dxOut += xBlend * (earHelixAmp * helixW - earConchaDepth * conchaW);
        }
      }

      // 2) Subtle orbital eye socket recess (gated by front Z only so thin double-wall normals don't skip vertices)
      if (z > eyeZMin && Math.abs(y - eyeY) < 0.016 && Math.abs(absX - eyeX) < 0.018) {
        const ex = (absX - eyeX) / eyeRx;
        const ey = (y - eyeY) / eyeRy;
        const eW = Math.exp(-0.5 * (ex * ex + ey * ey));
        if (eW > 0.02) {
          dz -= eyeRecessDepth * eW;
        }
      }

      // 2b) Sculpted 3D Nose (dorsal bridge, refined rounded tip, alar wings & nostril crease; encloses Male septal cartilage)
      if (z > noseZMin && y > noseTipY - 0.020 && y < noseTipY + 0.046 && absX < 0.028) {
        const nzW = _smoothstep(noseZMin, noseZMin + 0.022, z);
        const bridgeW = Math.exp(-Math.pow(x / 0.0088, 2)) * _bandWeight(y, noseTipY + 0.004, noseTipY + 0.036, 0.010);
        const tipW = Math.exp(-Math.pow(x / 0.0092, 2) - Math.pow((y - noseTipY) / 0.0088, 2));
        const alaW = Math.exp(-Math.pow((absX - 0.0122) / 0.0052, 2) - Math.pow((y - (noseTipY - 0.0042)) / 0.0054, 2));
        const alarCreaseW = Math.exp(-Math.pow((absX - 0.0165) / 0.0036, 2) - Math.pow((y - (noseTipY - 0.0035)) / 0.0072, 2));
        const nostrilDimpleW = Math.exp(-Math.pow((absX - 0.0078) / 0.0032, 2) - Math.pow((y - (noseTipY - 0.0085)) / 0.0028, 2));
        if (isFemale) {
          dz += nzW * (0.0042 * bridgeW + 0.0062 * tipW + 0.0044 * alaW - 0.0009 * alarCreaseW - 0.0010 * nostrilDimpleW);
        } else {
          // Push Male nasal bridge & tip cleanly forward (+~10mm peak) so nasal septal cartilage (0.1158m) is 100% enclosed
          dz += nzW * (0.0088 * bridgeW + 0.0112 * tipW + 0.0042 * alaW - 0.0010 * alarCreaseW - 0.0015 * nostrilDimpleW);
        }
      }

      // 2c) Subtle natural cheek/malar prominence & soft jawline contour transition
      if (z > (isFemale ? 0.048 : 0.034) && y > 1.545 && y < 1.592 && absX > 0.022 && absX < 0.064) {
        const cxW = Math.exp(-Math.pow((absX - 0.040) / 0.013, 2));
        const cyW = Math.exp(-Math.pow((y - 1.573) / 0.012, 2));
        const czW = _smoothstep(isFemale ? 0.048 : 0.034, isFemale ? 0.088 : 0.072, z);
        dz += (isFemale ? 0.0020 : 0.0013) * cxW * cyW * czW;
      }

      // 3) Natural parted oral aperture recess + surrounding soft vermilion border & philtrum groove
      if (z > lipZMin && absX < 0.030 && y > lipY - 0.016 && y < lipY + 0.024) {
        const mx = x / mouthRx;
        const my = (y - lipY) / mouthRy;
        const archLift = -0.14 * mx * mx;
        const mDist = mx * mx + Math.pow(my - archLift, 2);
        if (mDist < 2.6) {
          const openW = _smoothstep(1.35, 0.28, mDist);
          dz -= mouthDepth * openW;
        }
        if (nzN >= 0.15) {
          const upperW = Math.exp(-Math.pow(x / 0.018, 2) - Math.pow((y - (lipY + 0.0068)) / 0.0040, 2));
          const lowerW = Math.exp(-Math.pow(x / 0.016, 2) - Math.pow((y - (lipY - 0.0072)) / 0.0044, 2));
          const philW = Math.exp(-Math.pow(x / 0.0036, 2) - Math.pow((y - (lipY + 0.015)) / 0.0060, 2));
          dz += lipAmp * (upperW * 0.80 + lowerW) - 0.0007 * philW;
        }
      }

      if (nzN >= 0.22) {
        // 4) Gentle smooth breast/pectoral foundation under true 3D nipples & areolae
        if (z > nipZMin && Math.abs(y - nipY) < 0.048 && Math.abs(absX - nipX) < 0.048) {
          const dx = absX - nipX;
          const dy = y - nipY;
          const d2 = dx * dx + dy * dy;
          dz += areolaAmp * Math.exp(-d2 / (2 * areolaSig * areolaSig));
        }

        // 5) Umbilicus depression + superior crescent hood ridge
        if (z > umbZMin && absX < 0.036 && Math.abs(y - umbY) < 0.036) {
          const dx = x / 0.0085;
          const dy = (y - umbY) / 0.0098;
          dz -= umbDepth * Math.exp(-0.5 * (dx * dx + dy * dy));
          const hdy = (y - (umbY + 0.012)) / 0.0058;
          const hdx = x / 0.0135;
          dz += hoodAmp * Math.exp(-0.5 * (hdx * hdx + hdy * hdy));
        }

        // 6) Female anterior iliac-crest soft-tissue cushion (smoothly covers VH_F_ilium ASIS without creating a belly ridge)
        if (isFemale && z > 0.005 && absX > 0.088 && absX < 0.205 && y > 0.875 && y < 1.040) {
          const ax = (absX - 0.152) / 0.046;
          const ay = (y - 0.954) / 0.048;
          const azW = _smoothstep(0.005, 0.055, z);
          const edgeX = _smoothstep(0.088, 0.122, absX) * (1 - _smoothstep(0.180, 0.205, absX));
          dz += 0.0115 * azW * edgeX * Math.exp(-0.5 * (ax * ax + ay * ay));
        }
      }

      // 7) Subtle anatomical intergluteal natal cleft (Male & Female posterior midline) & smooth pudendal/anal contour
      let dyPerin = 0;
      if (z < -0.055 && absX < 0.044 && y > 0.750 && y < 0.945) {
        const cleftY = _bandWeight(y, 0.782, 0.898, 0.040);
        const cleftX = Math.exp(-Math.pow(x / 0.015, 2));
        const cleftZ = _smoothstep(-0.055, -0.118, z);
        dz += 0.0072 * cleftY * cleftX * cleftZ;
      }
      if (isFemale && absX < 0.036 && y > 0.742 && y < 0.818 && z > -0.022 && z < 0.074) {
        const vZ = _bandWeight(z, 0.008, 0.056, 0.020);
        const vY = _bandWeight(y, 0.754, 0.796, 0.018);
        const cleftCenter = Math.exp(-Math.pow(x / 0.0062, 2));
        const labiaPair = Math.exp(-Math.pow((absX - 0.0130) / 0.0080, 2));
        dyPerin += vZ * vY * (0.0028 * cleftCenter - 0.0022 * labiaPair);
      }

      if (Math.abs(dxOut) > 0.00001 || Math.abs(dyPerin) > 0.00001 || Math.abs(dz) > 0.00001) {
        x += (x >= 0 ? 1 : -1) * dxOut;
        const nyVal = y + dyPerin;
        z += dz;
        pos.setXYZ(i, x, nyVal, z);
        modified = true;
      }
    }

    if (modified) {
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
    }
  }

  // Natural multiplicative skin tonal variation across areola/nipple, lips, ear conchae, umbilicus, creases & sculpted hands/feet.
  // Multiplied with material.color so switching ANY of the 5 skin tones automatically keeps all details harmonious!
  function applySkinRegionalVertexColors(geometry, sex) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return;
    const pos = geometry.attributes.position;
    const count = pos.count;
    const isFemale = sex === 'female';
    const earCy = isFemale ? 1.598 : 1.616;
    const earCz = isFemale ? -0.017 : -0.037;
    const nipX = isFemale ? 0.097 : 0.090;
    const nipY = isFemale ? 1.224 : 1.258;
    const nipZMin = isFemale ? 0.115 : 0.092;
    const umbY = isFemale ? 1.012 : 1.040;
    const umbZMin = isFemale ? 0.110 : 0.070;
    const lipY = isFemale ? 1.536 : 1.533;
    const lipZMin = isFemale ? 0.102 : 0.078;
    const limbHints = geometry.userData && geometry.userData.limbShadeHints ? geometry.userData.limbShadeHints : null;

    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const absX = Math.abs(x);

      let r = 1.0, g = 1.0, b = 1.0;

      // Subtle facial warmth & delicate malar cheek flush
      const faceW = _smoothstep(1.48, 1.56, y);
      if (faceW > 0) {
        const frontW = _smoothstep(0.0, 0.08, z);
        r += 0.010 * faceW * frontW;
        g += 0.008 * faceW * frontW;
        b += 0.005 * faceW * frontW;
        if (z > (isFemale ? 0.055 : 0.042) && absX > 0.024 && absX < 0.062 && Math.abs(y - 1.573) < 0.022) {
          const chW = Math.exp(-Math.pow((absX - 0.041) / 0.014, 2) - Math.pow((y - 1.573) / 0.012, 2));
          r += (isFemale ? 0.026 : 0.014) * chW;
          g -= (isFemale ? 0.028 : 0.018) * chW;
          b -= (isFemale ? 0.026 : 0.016) * chW;
        }

        // Lips vermilion natural rose tint
        if (z > lipZMin && absX < 0.026 && Math.abs(y - lipY) < 0.014) {
          const lx = x / 0.017;
          const ly = (y - lipY) / 0.0068;
          const lipW = Math.exp(-0.5 * (lx * lx + ly * ly));
          r += 0.030 * lipW;
          g -= 0.140 * lipW;
          b -= 0.135 * lipW;
        }

        // Bilateral Ear concha bowl AO & gentle pinna flush
        if (absX > 0.062 && Math.abs(y - earCy) < 0.034 && Math.abs(z - earCz) < 0.024) {
          const cy2 = (y - (earCy - 0.002)) / 0.013;
          const cz2 = (z - (earCz + 0.003)) / 0.010;
          const conchaW = Math.exp(-0.5 * (cy2 * cy2 + cz2 * cz2)) * _smoothstep(0.062, 0.074, absX);
          r -= 0.095 * conchaW;
          g -= 0.115 * conchaW;
          b -= 0.120 * conchaW;
          const rimW = Math.exp(-Math.pow(Math.hypot((y - earCy) / 0.028, (z - earCz) / 0.018) - 0.85, 2) / 0.08) * _smoothstep(0.068, 0.078, absX);
          r += 0.012 * rimW;
          g -= 0.026 * rimW;
          b -= 0.028 * rimW;
        }
      }

      // Very subtle warm base cushion beneath true 3D conformal areola mesh (prevents double-dark brown rings across all 5 skin tones!)
      if (z > nipZMin && Math.abs(y - nipY) < 0.036 && Math.abs(absX - nipX) < 0.036) {
        const dx = absX - nipX;
        const dy = y - nipY;
        const d2 = dx * dx + dy * dy;
        const areolaSig = isFemale ? 0.0195 : 0.0135;
        const aW = Math.exp(-d2 / (2 * areolaSig * areolaSig));
        r -= 0.018 * aW;
        g -= 0.044 * aW;
        b -= 0.048 * aW;
      }

      // Umbilicus recessed AO shadow
      if (z > umbZMin && absX < 0.026 && Math.abs(y - umbY) < 0.026) {
        const dx = x / 0.0095;
        const dy = (y - umbY) / 0.0105;
        const uW = Math.exp(-0.5 * (dx * dx + dy * dy));
        r -= 0.145 * uW;
        g -= 0.155 * uW;
        b -= 0.155 * uW;
      }

      // Natural pure geometry lighting replaces harsh painted horizontal stripes under breasts, groin & gluteal top
      // (eliminates artificial dark horizontal bands & gluteal dot seen in the video!).

      // Sculpted Hand & Foot anatomical shading: palmar/plantar stratum warmth, joint crease AO, web shadow & nail-fold flush
      if (limbHints && limbHints.has(i)) {
        const [aoJoint, palmWarm, webShadow, nailFold] = limbHints.get(i);
        r += 0.024 * palmWarm + 0.016 * nailFold - 0.068 * aoJoint - 0.088 * webShadow;
        g += 0.012 * palmWarm - 0.014 * nailFold - 0.078 * aoJoint - 0.098 * webShadow;
        b += 0.018 * palmWarm - 0.012 * nailFold - 0.078 * aoJoint - 0.098 * webShadow;
      }

      // Clean smooth vertex color output (ZERO periodic sine-stripe ripple!)
      colors[i * 3] = Math.max(0.62, Math.min(1.04, r));
      colors[i * 3 + 1] = Math.max(0.58, Math.min(1.03, g));
      colors[i * 3 + 2] = Math.max(0.56, Math.min(1.03, b));
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }

  // ===== REAL 3D EXTERNAL ANATOMICAL SKIN DETAILS (Realistic PBR Eyes, Surface-Conforming Nipples/Areolae, Ears, Mouth/Teeth) =====
  let cachedEyeTextures = null;
  function getEyeTextures() {
    if (cachedEyeTextures) return cachedEyeTextures;
    if (typeof document === 'undefined') return { irisMap: null, irisBump: null, scleraMap: null };

    // 1) High-Resolution 1024x1024 Dedicated Iris Color + Stromal Relief Bump Map (100% pixels used for iris!)
    const size = 1024;
    const irisCanvas = document.createElement('canvas');
    irisCanvas.width = size;
    irisCanvas.height = size;
    const ictx = irisCanvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 512;
    bumpCanvas.height = 512;
    const bctx = bumpCanvas.getContext('2d');

    if (ictx && bctx) {
      const cx = size * 0.5;
      const cy = size * 0.5;
      const R = size * 0.49;

      // Base warm hazel-brown radial pigment gradient (no fake painted catchlight — real PBR clearcoat handles sparkle)
      const bg = ictx.createRadialGradient(cx, cy, R * 0.24, cx, cy, R);
      bg.addColorStop(0.0, '#1e120b');
      bg.addColorStop(0.26, '#382214');
      bg.addColorStop(0.38, '#916036'); // warm amber collarette zone
      bg.addColorStop(0.56, '#6f4828');
      bg.addColorStop(0.80, '#462c1a');
      bg.addColorStop(0.93, '#221813'); // soft dark limbal ring
      bg.addColorStop(1.0, '#1a1615');
      ictx.fillStyle = bg;
      ictx.fillRect(0, 0, size, size);

      bctx.fillStyle = '#808080';
      bctx.fillRect(0, 0, 512, 512);

      // Multi-layer organic radial iris stroma fibers & crypt depth
      const seedRand = (i) => {
        const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        return s - Math.floor(s);
      };
      ictx.save();
      ictx.translate(cx, cy);
      bctx.save();
      bctx.translate(256, 256);

      // Deep background crypts
      for (let i = 0; i < 65; i++) {
        const ang = (i / 65) * Math.PI * 2 + seedRand(i) * 0.08;
        const rIn = R * (0.37 + seedRand(i + 9) * 0.14);
        const rOut = R * (0.64 + seedRand(i + 21) * 0.22);
        const spread = 0.018 + seedRand(i + 33) * 0.03;
        ictx.beginPath();
        ictx.moveTo(Math.cos(ang - spread) * rIn, Math.sin(ang - spread) * rIn);
        ictx.quadraticCurveTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut, Math.cos(ang + spread) * rIn, Math.sin(ang + spread) * rIn);
        ictx.closePath();
        ictx.fillStyle = 'rgba(20, 11, 6, 0.26)';
        ictx.fill();
      }

      // 360 wavy radial collagen fibers
      for (let i = 0; i < 360; i++) {
        const a0 = (i / 360) * Math.PI * 2 + (seedRand(i) - 0.5) * 0.02;
        const midA = a0 + (seedRand(i + 101) - 0.5) * 0.06;
        const a1 = a0 + (seedRand(i + 202) - 0.5) * 0.05;
        const r0 = R * (0.28 + seedRand(i + 45) * 0.10);
        const rm = R * (0.58 + seedRand(i + 67) * 0.12);
        const r1 = R * (0.85 + seedRand(i + 89) * 0.11);
        const bright = seedRand(i + 131);
        ictx.beginPath();
        ictx.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
        ictx.quadraticCurveTo(Math.cos(midA) * rm, Math.sin(midA) * rm, Math.cos(a1) * r1, Math.sin(a1) * r1);
        if (bright > 0.62) {
          ictx.strokeStyle = 'rgba(204, 152, 92, 0.30)';
          ictx.lineWidth = 1.4 + seedRand(i + 150) * 1.4;
        } else if (bright > 0.28) {
          ictx.strokeStyle = 'rgba(130, 86, 48, 0.28)';
          ictx.lineWidth = 1.2 + seedRand(i + 160) * 1.2;
        } else {
          ictx.strokeStyle = 'rgba(30, 16, 8, 0.34)';
          ictx.lineWidth = 1.0 + seedRand(i + 170) * 1.4;
        }
        ictx.stroke();

        // Matching bump map ridge
        bctx.beginPath();
        bctx.moveTo(Math.cos(a0) * (r0 * 0.5), Math.sin(a0) * (r0 * 0.5));
        bctx.quadraticCurveTo(Math.cos(midA) * (rm * 0.5), Math.sin(midA) * (rm * 0.5), Math.cos(a1) * (r1 * 0.5), Math.sin(a1) * (r1 * 0.5));
        bctx.strokeStyle = bright > 0.5 ? 'rgba(225,225,225,0.28)' : 'rgba(55,55,55,0.28)';
        bctx.lineWidth = 1.3;
        bctx.stroke();
      }

      // Golden-amber wavy collarette ring
      ictx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * Math.PI * 2;
        const rr = R * (0.41 + Math.sin(a * 17) * 0.015 + Math.cos(a * 29) * 0.010);
        if (i === 0) ictx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ictx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ictx.closePath();
      ictx.strokeStyle = 'rgba(218, 162, 92, 0.38)';
      ictx.lineWidth = 8;
      ictx.stroke();

      // Subtle concentric contraction furrows
      for (let f = 0; f < 4; f++) {
        ictx.beginPath();
        ictx.arc(0, 0, R * (0.66 + f * 0.068), 0, Math.PI * 2);
        ictx.strokeStyle = 'rgba(28, 18, 11, 0.16)';
        ictx.lineWidth = 3.5;
        ictx.stroke();
      }

      // Soft dark feathered inner edge right behind pupil opening
      const pupilEdge = ictx.createRadialGradient(0, 0, R * 0.25, 0, 0, R * 0.38);
      pupilEdge.addColorStop(0.0, 'rgba(6, 4, 3, 0.96)');
      pupilEdge.addColorStop(0.65, 'rgba(24, 13, 7, 0.38)');
      pupilEdge.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
      ictx.fillStyle = pupilEdge;
      ictx.beginPath();
      ictx.arc(0, 0, R * 0.38, 0, Math.PI * 2);
      ictx.fill();

      // Soft atmospheric limbal feather blending naturally into cornea rim
      const limbus = ictx.createRadialGradient(0, 0, R * 0.80, 0, 0, R);
      limbus.addColorStop(0.0, 'rgba(0, 0, 0, 0.0)');
      limbus.addColorStop(0.65, 'rgba(22, 16, 14, 0.55)');
      limbus.addColorStop(1.0, 'rgba(34, 30, 30, 0.85)');
      ictx.fillStyle = limbus;
      ictx.beginPath();
      ictx.arc(0, 0, R, 0, Math.PI * 2);
      ictx.fill();

      ictx.restore();
      bctx.restore();
    }

    // 2) Natural Off-White Sclera Texture (soft warm ivory + delicate conjunctival capillaries + eyelid AO tint)
    const scCanvas = document.createElement('canvas');
    scCanvas.width = 512;
    scCanvas.height = 512;
    const sctx = scCanvas.getContext('2d');
    if (sctx) {
      // Polar-mapped SphereGeometry after rotateX(PI/2): v=1 is front limbus, v=0 is rear pole
      const sg = sctx.createLinearGradient(0, 0, 0, 512);
      sg.addColorStop(0.0, '#eae3da');   // limbus warm ivory
      sg.addColorStop(0.16, '#f1ece4');  // natural visible sclera (NOT stark pure white)
      sg.addColorStop(0.45, '#e6dcd4');  // softer lateral shading
      sg.addColorStop(1.0, '#d2c2ba');
      sctx.fillStyle = sg;
      sctx.fillRect(0, 0, 512, 512);

      // Subtle reddish-pink vascular glow near medial & lateral corners (u ~ 0/1 and 0.5)
      for (const ux of [0, 256, 512]) {
        const vg = sctx.createRadialGradient(ux, 110, 6, ux, 110, 96);
        vg.addColorStop(0.0, 'rgba(196, 114, 110, 0.24)');
        vg.addColorStop(1.0, 'rgba(196, 114, 110, 0.0)');
        sctx.fillStyle = vg;
        sctx.fillRect(ux - 100, 0, 200, 240);
      }

      // Delicate wispy branching scleral capillaries
      sctx.strokeStyle = 'rgba(176, 86, 84, 0.22)';
      for (let i = 0; i < 24; i++) {
        const sx = (i / 24) * 512;
        sctx.lineWidth = (i % 3 === 0) ? 1.1 : 0.7;
        sctx.beginPath();
        sctx.moveTo(sx, 205 + (i % 5) * 14);
        const mx = sx + ((i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 4));
        sctx.quadraticCurveTo(mx, 130, sx + ((i % 3) - 1) * 18, 42 + (i % 6) * 8);
        sctx.stroke();
      }
    }

    const irisMap = new THREE.CanvasTexture(irisCanvas);
    irisMap.encoding = THREE.sRGBEncoding;
    irisMap.anisotropy = 4;
    irisMap.needsUpdate = true;

    const irisBump = new THREE.CanvasTexture(bumpCanvas);
    irisBump.anisotropy = 4;
    irisBump.needsUpdate = true;

    const scleraMap = new THREE.CanvasTexture(scCanvas);
    scleraMap.encoding = THREE.sRGBEncoding;
    scleraMap.anisotropy = 4;
    scleraMap.needsUpdate = true;

    cachedEyeTextures = { irisMap, irisBump, scleraMap };
    return cachedEyeTextures;
  }

  let cachedAreolaTextures = null;
  function getAreolaTextures() {
    if (cachedAreolaTextures) return cachedAreolaTextures;
    if (typeof document === 'undefined') return { colorAlphaMap: null, bumpMap: null };

    const size = 512;
    const cCanvas = document.createElement('canvas');
    cCanvas.width = size;
    cCanvas.height = size;
    const cctx = cCanvas.getContext('2d');

    const bCanvas = document.createElement('canvas');
    bCanvas.width = size;
    bCanvas.height = size;
    const bctx = bCanvas.getContext('2d');

    const prng = (n) => {
      const s = Math.sin(n * 91.3458 + 47.153) * 47453.5453;
      return s - Math.floor(s);
    };

    if (cctx && bctx) {
      const cx = size * 0.5;
      const cy = size * 0.5;
      const R = size * 0.48;

      cctx.clearRect(0, 0, size, size);
      // Radial feathered alpha + gentle natural inner-to-outer melanin gradient (multiplied by material.color!)
      const img = cctx.createImageData(size, size);
      const data = img.data;
      const bImg = bctx.createImageData(size, size);
      const bData = bImg.data;

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = (x - cx) / R;
          const dy = (y - cy) / R;
          const r = Math.hypot(dx, dy);
          const ang = Math.atan2(dy, dx);
          // Subtle organic irregular edge wobble so border never looks like a compass circle
          const edgeWobble =
            0.038 * Math.sin(ang * 5.0 + 0.6) +
            0.024 * Math.sin(ang * 11.0 - 1.2) +
            0.015 * Math.cos(ang * 17.0 + 2.1);
          const rn = r + edgeWobble * _smoothstep(0.35, 0.90, r);

          // Ultra-soft feathered transition into surrounding chest skin (r=0.40..0.98) — zero sharp circle border
          const alpha = 1.0 - _smoothstep(0.40, 0.97, rn);
          // Smooth multi-zone inner-to-outer melanin gradient + subtle organic speckles
          const grain = (Math.sin(x * 0.43 + y * 0.29) * 0.5 + 0.5) * 0.045 + (prng(y * size + x) - 0.5) * 0.035;
          const innerRichness = 0.85 + 0.16 * _smoothstep(0.10, 0.82, rn);
          const shade = Math.max(0.78, Math.min(1.0, innerRichness + grain));

          const idx = (y * size + x) * 4;
          const colVal = Math.round(shade * 255);
          data[idx] = colVal;
          data[idx + 1] = Math.round(colVal * 0.97);
          data[idx + 2] = Math.round(colVal * 0.96);
          data[idx + 3] = Math.round(Math.max(0, Math.min(1, alpha)) * 255);

          // Organic fine pebbled dermal micro-relief & subtle Montgomery bumps in bump map
          const pores =
            0.5 +
            0.20 * Math.sin(x * 0.40 + Math.cos(y * 0.31) * 1.4) * Math.cos(y * 0.44 + Math.sin(x * 0.28) * 1.4) +
            0.13 * Math.sin(r * 24.0 + Math.sin(ang * 9.0) * 1.5) * (1.0 - _smoothstep(0.48, 0.95, r)) +
            0.09 * (prng(x * 13 + y * 29) - 0.5);
          const bv = Math.round(Math.max(0, Math.min(1, pores)) * 255);
          bData[idx] = bv;
          bData[idx + 1] = bv;
          bData[idx + 2] = bv;
          bData[idx + 3] = 255;
        }
      }
      cctx.putImageData(img, 0, 0);
      bctx.putImageData(bImg, 0, 0);
    }

    const colorAlphaMap = new THREE.CanvasTexture(cCanvas);
    colorAlphaMap.encoding = THREE.sRGBEncoding;
    colorAlphaMap.anisotropy = 4;
    colorAlphaMap.needsUpdate = true;

    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.anisotropy = 4;
    bumpMap.needsUpdate = true;

    cachedAreolaTextures = { colorAlphaMap, bumpMap };
    return cachedAreolaTextures;
  }

  let cachedHairTextures = null;
  function getHairTextures() {
    if (cachedHairTextures || typeof document === 'undefined' || typeof THREE === 'undefined') {
      return cachedHairTextures;
    }
    const w = 256;
    const h = 256;
    const cCan = document.createElement('canvas');
    cCan.width = w; cCan.height = h;
    const cctx = cCan.getContext('2d');
    const bCan = document.createElement('canvas');
    bCan.width = w; bCan.height = h;
    const bctx = bCan.getContext('2d');
    if (!cctx || !bctx) return null;

    const cImg = cctx.createImageData(w, h);
    const cd = cImg.data;
    const bImg = bctx.createImageData(w, h);
    const bd = bImg.data;

    // Deterministic fine neutral-grayscale wispy filaments (tinted cleanly by material.color × vertex colors!)
    const strandCount = 92;
    const strands = [];
    let seed = 48271;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let s = 0; s < strandCount; s++) {
      strands.push({
        u0: 0.04 + rnd() * 0.92,
        width: 0.010 + rnd() * 0.020,
        freq: 0.9 + rnd() * 1.5,
        phase: rnd() * Math.PI * 2,
        sway: (rnd() - 0.5) * 0.036,
        tone: 0.78 + rnd() * 0.34,
        tipLen: 0.66 + rnd() * 0.34
      });
    }

    for (let py = 0; py < h; py++) {
      const v = py / (h - 1); // 0 = root, 1 = tip
      for (let px = 0; px < w; px++) {
        const u = px / (w - 1);
        let alpha = 0;
        let lum = 0;
        let bump = 0;
        for (let s = 0; s < strandCount; s++) {
          const st = strands[s];
          if (v > st.tipLen) continue;
          const vt = v / st.tipLen;
          const center = st.u0 + Math.sin(vt * Math.PI * st.freq + st.phase) * st.sway;
          const wAtV = st.width * (1.0 - 0.76 * Math.pow(vt, 1.28)) * (0.42 + 0.58 * _smoothstep(0.0, 0.14, vt));
          const du = Math.abs(u - center) / Math.max(0.002, wAtV);
          if (du < 1.0) {
            const prof = 1.0 - du * du;
            const rootFade = _smoothstep(0.0, 0.08, vt);
            const tipFade = 1.0 - _smoothstep(0.64, 1.0, vt);
            const a = prof * rootFade * tipFade;
            if (a > alpha) {
              alpha = a;
              // Soft anisotropic silk sheen highlight around v=0.26..0.48
              const sheen = Math.exp(-Math.pow((vt - 0.35) / 0.17, 2)) * 0.34;
              lum = st.tone * (0.68 + 0.24 * prof + sheen) * (0.86 + 0.14 * _smoothstep(0.0, 0.22, vt));
              bump = prof;
            }
          }
        }
        // Soft natural wispy outer taper so cards blend invisibly
        const sideEnv = _smoothstep(0.0, 0.12, u) * (1.0 - _smoothstep(0.88, 1.0, u));
        alpha = Math.min(1.0, alpha * sideEnv * 1.22);
        const idx = (py * w + px) * 4;
        // Neutral grayscale luminance so EVERY hair color swatch (black..dark blonde..auburn) renders true!
        const gv = Math.round(Math.min(255, Math.max(0, 185 * lum + 50)));
        cd[idx] = gv;
        cd[idx + 1] = gv;
        cd[idx + 2] = gv;
        cd[idx + 3] = Math.round(alpha * 255);
        const bv = Math.round(Math.min(255, Math.max(0, 72 + bump * 175)));
        bd[idx] = bd[idx + 1] = bd[idx + 2] = bv;
        bd[idx + 3] = 255;
      }
    }
    cctx.putImageData(cImg, 0, 0);
    bctx.putImageData(bImg, 0, 0);

    const map = new THREE.CanvasTexture(cCan);
    if ('sRGBEncoding' in THREE && 'encoding' in map) map.encoding = THREE.sRGBEncoding;
    map.anisotropy = 4;
    const bumpMap = new THREE.CanvasTexture(bCan);
    bumpMap.anisotropy = 4;

    cachedHairTextures = { map, bumpMap };
    return cachedHairTextures;
  }

  function computeSkinDerivedPalette(baseHex) {
    const base = new THREE.Color(baseHex);
    const hsl = { h: 0, s: 0, l: 0 };
    base.getHSL(hsl);
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const blendHex = (targetHex, alpha) => {
      const c = base.clone();
      c.lerp(new THREE.Color(targetHex), alpha);
      return c.getHex();
    };
    const shiftMelanin = (hueShift, satBoost, lightScale, lightFloor, lightCeil, satCap) => {
      let h = (hsl.h + hueShift + 1.0) % 1.0;
      const s = clamp(hsl.s + satBoost, 0.14, satCap);
      const l = clamp(hsl.l * lightScale, lightFloor, lightCeil);
      const c = new THREE.Color().setHSL(h, s, l);
      return c.getHex();
    };
    // Continuous natural melanin factor (0 = very light, 1 = deep dark) — NO uniform fixed shade!
    const mel = clamp((0.80 - hsl.l) / 0.44, 0, 1);
    const hairObj = HAIR_COLORS[state.skinHairColor] || HAIR_COLORS.espresso;

    return {
      skin: baseHex,
      // Smooth continuous melanin-derived areola & nipple tones matching EVERY skin tone naturally:
      // Light skin -> muted dusty rose-taupe; Wheatish/Tan -> warm rosy-brown; Dark -> deep espresso-umber
      areola: shiftMelanin(-0.022 + mel * 0.012, 0.04 + (1 - mel) * 0.04, 0.72 - mel * 0.06, 0.21, 0.56, 0.38),
      nipple: shiftMelanin(-0.025 + mel * 0.014, 0.05 + (1 - mel) * 0.04, 0.60 - mel * 0.07, 0.15, 0.46, 0.39),
      lip: shiftMelanin(-0.038 + mel * 0.018, 0.08 + (1 - mel) * 0.05, 0.74 - mel * 0.08, 0.22, 0.58, 0.42),
      'ear-helix': blendHex(0x9a5a52, 0.12 + 0.04 * (1 - mel)),
      'ear-concha': shiftMelanin(-0.01, -0.02, 0.68, 0.16, 0.50, 0.36),
      eyelid: shiftMelanin(-0.012, 0.01, 0.85, 0.22, 0.66, 0.40),
      'eyelid-crease': shiftMelanin(-0.015, 0.02, 0.66, 0.15, 0.50, 0.38),
      waterline: blendHex(0xb8666b, 0.46 + 0.10 * (1 - mel)),
      caruncle: blendHex(0xb45e64, 0.54 + 0.12 * (1 - mel)),
      nail: blendHex(0xf3d6ce, 0.56 - 0.16 * mel),
      vulva: shiftMelanin(-0.028 + mel * 0.014, 0.05 + (1 - mel) * 0.04, 0.70 - mel * 0.06, 0.19, 0.54, 0.36),
      'labia-majora': shiftMelanin(-0.014 + mel * 0.008, 0.02 + (1 - mel) * 0.02, 0.88 - mel * 0.05, 0.28, 0.70, 0.36),
      'labia-minora': shiftMelanin(-0.032 + mel * 0.015, 0.07 + (1 - mel) * 0.06, 0.68 - mel * 0.07, 0.18, 0.53, 0.40),
      clitoris: shiftMelanin(-0.035 + mel * 0.016, 0.09 + (1 - mel) * 0.06, 0.65 - mel * 0.06, 0.18, 0.52, 0.42),
      vestibule: shiftMelanin(-0.036 + mel * 0.014, 0.08 + (1 - mel) * 0.07, 0.72 - mel * 0.08, 0.20, 0.56, 0.40),
      'urethral-opening': shiftMelanin(-0.038 + mel * 0.012, 0.06 + (1 - mel) * 0.05, 0.44 - mel * 0.05, 0.14, 0.34, 0.38),
      'vaginal-opening': shiftMelanin(-0.038 + mel * 0.012, 0.07 + (1 - mel) * 0.05, 0.40 - mel * 0.05, 0.12, 0.31, 0.38),
      anal: shiftMelanin(-0.018 + mel * 0.010, 0.02 + (1 - mel) * 0.03, 0.64 - mel * 0.07, 0.16, 0.50, 0.34),
      'anal-sphincter': shiftMelanin(-0.016 + mel * 0.010, 0.03 + (1 - mel) * 0.03, 0.68 - mel * 0.07, 0.17, 0.52, 0.35),
      'anal-opening': shiftMelanin(-0.020 + mel * 0.008, 0.02 + (1 - mel) * 0.02, 0.36 - mel * 0.04, 0.11, 0.28, 0.32),
      perineum: shiftMelanin(-0.012 + mel * 0.007, 0.01 + (1 - mel) * 0.02, 0.86 - mel * 0.05, 0.26, 0.68, 0.35),
      'ear-canal': 0x1a0e0c,
      nostril: 0x160a09,
      brow: hairObj.brow,
      lash: hairObj.lash,
      hair: hairObj.hex
    };
  }

  function syncSkinDetailColorsToTone(baseHex) {
    const skinList = layerMeshes.get('skin');
    if (!skinList) return;
    const palette = computeSkinDerivedPalette(baseHex);
    for (const m of skinList) {
      if (!m || !m.userData || m.userData.skinRole !== 'anatomical-detail') continue;
      const role = m.userData.colorRole;
      if (!role || role === 'fixed' || role === 'brow' || role === 'lash') continue;
      const nextHex = palette[role];
      if (nextHex === undefined) continue;
      m.userData.baseColor = nextHex;
      const baseMat = m.userData.baseMaterial || m.material;
      if (baseMat && baseMat.color) {
        applySRGBColorToMaterial(baseMat, nextHex);
        syncCutawayMaterialFromBase(baseMat);
      }
      if (m.material && m.material !== baseMat && m.material.color) {
        applySRGBColorToMaterial(m.material, nextHex);
      }
    }
  }

  function syncHairColor(colorKey) {
    const hairObj = HAIR_COLORS[colorKey] || HAIR_COLORS.espresso;
    const skinList = layerMeshes.get('skin');
    if (!skinList) return;
    for (const m of skinList) {
      if (!m || !m.userData) continue;
      const role = m.userData.colorRole;
      const skinRole = m.userData.skinRole;
      let nextHex;
      if (skinRole === 'hair') {
        nextHex = m.userData.hairPart === 'scalp' ? hairObj.scalp : hairObj.hex;
      } else if (role === 'brow') {
        nextHex = hairObj.brow;
      } else if (role === 'lash') {
        nextHex = hairObj.lash;
      } else {
        continue;
      }
      m.userData.baseColor = nextHex;
      const baseMat = m.userData.baseMaterial || m.material;
      if (baseMat && baseMat.color) {
        applySRGBColorToMaterial(baseMat, nextHex);
        syncCutawayMaterialFromBase(baseMat);
      }
      if (m.material && m.material !== baseMat && m.material.color) {
        applySRGBColorToMaterial(m.material, nextHex);
      }
    }
  }

  function setHairColor(nextColor) {
    if (!HAIR_COLORS[nextColor]) return;
    state.skinHairColor = nextColor;
    try {
      window.localStorage.setItem(HAIR_COLOR_STORAGE_KEY, nextColor);
    } catch (_) {}
    syncHairColor(nextColor);
    updateSkinPanelUI();
    requestRender();
  }

  function sampleOuterFrontZ(pos, tx, ty, r, zMin) {
    let bestZ = -Infinity;
    const r2 = r * r;
    const minZ = zMin === undefined ? 0.02 : zMin;
    for (let i = 0; i < pos.count; i++) {
      const dx = pos.getX(i) - tx;
      const dy = pos.getY(i) - ty;
      const z = pos.getZ(i);
      if (z > minZ && dx * dx + dy * dy <= r2 && z > bestZ) {
        bestZ = z;
      }
    }
    return bestZ === -Infinity ? null : bestZ;
  }

  function sampleOuterSideAbsX(pos, ty, tz, sgn, r) {
    let bestX = 0;
    const r2 = r * r;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      if (sgn * x <= 0.03) continue;
      const dy = pos.getY(i) - ty;
      const dz = pos.getZ(i) - tz;
      if (dy * dy + dz * dz <= r2) {
        const ax = Math.abs(x);
        if (ax > bestX) bestX = ax;
      }
    }
    return bestX > 0 ? bestX : null;
  }

  function estimateFrontSurfaceNormal(pos, tx, ty, span, zMin) {
    const zL = sampleOuterFrontZ(pos, tx - span, ty, span * 0.75, zMin);
    const zR = sampleOuterFrontZ(pos, tx + span, ty, span * 0.75, zMin);
    const zD = sampleOuterFrontZ(pos, tx, ty - span, span * 0.75, zMin);
    const zU = sampleOuterFrontZ(pos, tx, ty + span, span * 0.75, zMin);
    const dzdx = (zR !== null && zL !== null) ? (zR - zL) / (2 * span) : 0;
    const dzdy = (zU !== null && zD !== null) ? (zU - zD) / (2 * span) : 0;
    const v = new THREE.Vector3(-dzdx, -dzdy, 1).normalize();
    // Clamp extreme tilt from noisy edge vertices
    v.x = Math.max(-0.55, Math.min(0.55, v.x));
    v.y = Math.max(-0.45, Math.min(0.45, v.y));
    return v.normalize();
  }

  // Fit smooth quadratic surface z(dx,dy) = c0 + c1*dx + c2*dy + c3*dx^2 + c4*dx*dy + c5*dy^2
  // to pure outer skin vertices (1 max-Z sample per 4mm cell) so areolae hug breast/pectoral curvature seamlessly.
  function fitLocalFrontQuadSurface(pos, cx, cy, rSearch, zMin) {
    const cellSize = 0.004;
    const cells = new Map();
    const r2 = rSearch * rSearch;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      if (z <= zMin) continue;
      const dx = pos.getX(i) - cx;
      const dy = pos.getY(i) - cy;
      if (dx * dx + dy * dy > r2) continue;
      const key = Math.round(dx / cellSize) + ',' + Math.round(dy / cellSize);
      const prev = cells.get(key);
      if (!prev || z > prev.z) {
        cells.set(key, { dx, dy, z });
      }
    }
    const pts = Array.from(cells.values());
    if (pts.length < 10) return null;

    // Build 6x6 normal equations A * c = b
    const N = 6;
    const A = Array.from({ length: N }, () => new Float64Array(N));
    const b = new Float64Array(N);
    for (let k = 0; k < pts.length; k++) {
      const { dx, dy, z } = pts[k];
      const w = Math.exp(-(dx * dx + dy * dy) / (2 * (rSearch * 0.65) * (rSearch * 0.65)));
      const row = [1, dx, dy, dx * dx, dx * dy, dy * dy];
      for (let i = 0; i < N; i++) {
        b[i] += w * row[i] * z;
        for (let j = 0; j < N; j++) {
          A[i][j] += w * row[i] * row[j];
        }
      }
    }
    // Tiny ridge regularization keeps quadratic fit smooth even on sparse male chest patches
    for (let i = 3; i < N; i++) A[i][i] += 1e-6;

    // Gaussian elimination with partial pivoting
    const c = new Float64Array(N);
    for (let col = 0; col < N; col++) {
      let pivot = col;
      let maxAbs = Math.abs(A[col][col]);
      for (let r = col + 1; r < N; r++) {
        if (Math.abs(A[r][col]) > maxAbs) {
          maxAbs = Math.abs(A[r][col]);
          pivot = r;
        }
      }
      if (maxAbs < 1e-12) return null;
      if (pivot !== col) {
        const tmpRow = A[col]; A[col] = A[pivot]; A[pivot] = tmpRow;
        const tmpB = b[col]; b[col] = b[pivot]; b[pivot] = tmpB;
      }
      const diag = A[col][col];
      for (let r = col + 1; r < N; r++) {
        const f = A[r][col] / diag;
        b[r] -= f * b[col];
        for (let j = col; j < N; j++) A[r][j] -= f * A[col][j];
      }
    }
    for (let i = N - 1; i >= 0; i--) {
      let sum = b[i];
      for (let j = i + 1; j < N; j++) sum -= A[i][j] * c[j];
      c[i] = sum / A[i][i];
    }

    return {
      evalZ: (dx, dy) => c[0] + c[1] * dx + c[2] * dy + c[3] * dx * dx + c[4] * dx * dy + c[5] * dy * dy,
      evalNormal: (dx, dy) => {
        const dzdx = c[1] + 2 * c[3] * dx + c[4] * dy;
        const dzdy = c[2] + c[4] * dx + 2 * c[5] * dy;
        const v = new THREE.Vector3(-dzdx, -dzdy, 1).normalize();
        v.x = Math.max(-0.62, Math.min(0.62, v.x));
        v.y = Math.max(-0.52, Math.min(0.52, v.y));
        return v.normalize();
      }
    };
  }

  function createDetailMesh(geometry, colorHex, opts, sex, colorRole, partLabel) {
    const o = opts || {};
    const matOpts = {
      color: 0xffffff,
      roughness: o.roughness !== undefined ? o.roughness : 0.56,
      metalness: o.metalness !== undefined ? o.metalness : 0.01,
      transparent: Boolean(o.transparent),
      opacity: o.opacity !== undefined ? o.opacity : 1.0,
      depthWrite: o.depthWrite !== undefined ? o.depthWrite : !o.transparent,
      side: o.side !== undefined ? o.side : THREE.FrontSide,
      map: o.map || null,
      alphaMap: o.alphaMap || null,
      alphaTest: o.alphaTest !== undefined ? o.alphaTest : 0,
      vertexColors: Boolean(o.vertexColors),
      bumpMap: o.bumpMap || null,
      bumpScale: o.bumpScale !== undefined ? o.bumpScale : 0.0005,
      polygonOffset: Boolean(o.polygonOffset),
      polygonOffsetFactor: o.polygonOffsetFactor || 0,
      polygonOffsetUnits: o.polygonOffsetUnits || 0
    };
    if (o.physical) {
      matOpts.clearcoat = o.clearcoat !== undefined ? o.clearcoat : 1.0;
      matOpts.clearcoatRoughness = o.clearcoatRoughness !== undefined ? o.clearcoatRoughness : 0.04;
      matOpts.reflectivity = o.reflectivity !== undefined ? o.reflectivity : 0.9;
    }
    const mat = o.physical
      ? new THREE.MeshPhysicalMaterial(matOpts)
      : new THREE.MeshStandardMaterial(matOpts);
    if (o.sss) {
      attachSkinSSSShader(mat);
    }
    applySRGBColorToMaterial(mat, colorHex);
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.name = partLabel || ('skin_detail_' + colorRole);
    mesh.renderOrder = o.renderOrder !== undefined ? o.renderOrder : 3;
    mesh.frustumCulled = true;
    mesh.userData = {
      layerId: 'skin',
      rawNodeName: mesh.name,
      normName: mesh.name.toLowerCase(),
      anatomyId: null,
      sex,
      skinRole: o.skinRole || 'anatomical-detail',
      hairPart: o.hairPart || null,
      colorRole,
      baseColor: colorHex,
      baseRoughness: mat.roughness,
      baseTransparent: Boolean(o.transparent),
      baseOpacity: mat.opacity,
      baseSide: mat.side,
      baseMaterial: mat,
      nonPickableWhenGhost: true,
      isExternalDetail: true,
      logicalHidden: false
    };
    return mesh;
  }

  function createTaperedTubeGeometry(points, radiusFn, tubularSegs, radialSegs) {
    const curve = new THREE.CatmullRomCurve3(points);
    const geo = new THREE.TubeGeometry(curve, tubularSegs, 1, radialSegs, false);
    const p = geo.attributes.position;
    const frames = curve.computeFrenetFrames(tubularSegs, false);
    for (let i = 0; i <= tubularSegs; i++) {
      const t = i / tubularSegs;
      const center = curve.getPointAt(t);
      const r = radiusFn(t);
      const N = frames.normals[i];
      const B = frames.binormals[i];
      for (let j = 0; j <= radialSegs; j++) {
        const theta = (j / radialSegs) * Math.PI * 2;
        const sin = Math.sin(theta);
        const cos = -Math.cos(theta);
        const idx = i * (radialSegs + 1) + j;
        p.setXYZ(
          idx,
          center.x + r * (cos * N.x + sin * B.x),
          center.y + r * (cos * N.y + sin * B.y),
          center.z + r * (cos * N.z + sin * B.z)
        );
      }
    }
    p.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  // Build true 3D external anatomical details anchored directly to post-sculpted skin surface vertices
  function buildExternalAnatomicalSkinDetails(sex, envMesh) {
    if (!envMesh || !envMesh.geometry || !envMesh.geometry.attributes || !envMesh.geometry.attributes.position) {
      return [];
    }
    const pos = envMesh.geometry.attributes.position;
    const isFemale = sex === 'female';
    const palette = computeSkinDerivedPalette(getActiveSkinHex());
    const created = [];
    const pushDetail = (mesh) => {
      created.push(mesh);
      return mesh;
    };

    // ---------------------------------------------------------
    // 1) BILATERAL SURFACE-CONFORMING 3D NIPPLES, AREOLAE & MONTGOMERY TUBERCLES
    // ---------------------------------------------------------
    const nipX = isFemale ? 0.097 : 0.092;
    const nipY = isFemale ? 1.224 : 1.258;
    const nipZMin = isFemale ? 0.115 : 0.088;
    const areolaRx = isFemale ? 0.0220 : 0.0132;
    const areolaRy = isFemale ? 0.0212 : 0.0114; // natural soft oval on male chest, proportional on female bust
    const areolaRise = isFemale ? 0.0016 : 0.00055;
    const papR = isFemale ? 0.0046 : 0.0028;
    const papH = isFemale ? 0.0049 : 0.0022; // proportional rounded anatomical projection
    const embedPap = isFemale ? 0.0019 : 0.0012;
    const areolaTex = getAreolaTextures();

    // Balanced anatomical rounded nipple papilla (soft dome tip, subtle base contour — never a sharp cone!)
    const papPts = [
      new THREE.Vector2(0.0001, areolaRise + papH),
      new THREE.Vector2(papR * 0.34, areolaRise + papH * 0.97),
      new THREE.Vector2(papR * 0.68, areolaRise + papH * 0.86),
      new THREE.Vector2(papR * 0.92, areolaRise + papH * 0.64),
      new THREE.Vector2(papR * 1.00, areolaRise + papH * 0.34),
      new THREE.Vector2(papR * 0.94, areolaRise + papH * 0.12),
      new THREE.Vector2(papR * 1.18, areolaRise * 0.65),
      new THREE.Vector2(papR * 1.48, areolaRise * 0.18),
      new THREE.Vector2(papR * 1.48, -embedPap),
      new THREE.Vector2(0.0001, -embedPap)
    ];
    const papGeo = new THREE.LatheGeometry(papPts, 32);
    papGeo.rotateX(Math.PI / 2);

    const montGeo = isFemale ? new THREE.SphereGeometry(0.00115, 10, 8) : null;
    if (montGeo) montGeo.scale(1.0, 1.0, 0.45);

    const upZ = new THREE.Vector3(0, 0, 1);
    for (const sgn of [1, -1]) {
      const cx = sgn * nipX;
      const sideLabel = sgn > 0 ? 'right' : 'left';
      const quad = fitLocalFrontQuadSurface(pos, cx, nipY, isFemale ? 0.028 : 0.023, nipZMin);
      const czPeak = sampleOuterFrontZ(pos, cx, nipY, 0.007, nipZMin);
      const czQuad = quad ? quad.evalZ(0, 0) : null;
      if (czPeak === null && czQuad === null) continue;
      // Align quadratic curvature cleanly with actual local chest peak so center never sinks under triangles
      const quadShiftZ = (quad && czPeak !== null) ? Math.max(0, czPeak - czQuad) : 0;
      const czCenter = quad ? (czQuad + quadShiftZ) : czPeak;
      const nrmCenter = quad ? quad.evalNormal(0, 0) : estimateFrontSurfaceNormal(pos, cx, nipY, 0.014, nipZMin);
      const quat = new THREE.Quaternion().setFromUnitVectors(upZ, nrmCenter);

      // Build polar areola mesh conformed VERTEX-BY-VERTEX to actual curved chest surface patch!
      const radSegs = 40;
      const ringSegs = 14;
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let rIdx = 0; rIdx <= ringSegs; rIdx++) {
        const t = rIdx / ringSegs;
        for (let aIdx = 0; aIdx <= radSegs; aIdx++) {
          const ang = (aIdx / radSegs) * Math.PI * 2;
          const dx = Math.cos(ang) * areolaRx * t;
          const dy = Math.sin(ang) * areolaRy * t;
          const baseZ = quad ? (quad.evalZ(dx, dy) + quadShiftZ * (1.0 - 0.55 * t)) : czCenter;
          // Soft cosine dome rise that feathers cleanly onto chest skin at perimeter (alpha=0)
          const dome = areolaRise * Math.pow(Math.cos(t * Math.PI * 0.5), 1.45);
          positions.push(cx + dx, nipY + dy, baseZ + dome + 0.00028);
          uvs.push(0.5 + 0.5 * t * Math.cos(ang), 0.5 + 0.5 * t * Math.sin(ang));
        }
      }
      const stride = radSegs + 1;
      for (let rIdx = 0; rIdx < ringSegs; rIdx++) {
        for (let aIdx = 0; aIdx < radSegs; aIdx++) {
          const a = rIdx * stride + aIdx;
          const b = a + stride;
          indices.push(a, b, a + 1);
          indices.push(b, b + 1, a + 1);
        }
      }
      const areolaGeo = new THREE.BufferGeometry();
      areolaGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      areolaGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      areolaGeo.setIndex(indices);
      areolaGeo.computeVertexNormals();

      const aMesh = createDetailMesh(areolaGeo, palette.areola, {
        roughness: isFemale ? 0.64 : 0.68,
        map: areolaTex.colorAlphaMap,
        bumpMap: areolaTex.bumpMap,
        bumpScale: isFemale ? 0.00062 : 0.00040,
        transparent: true,
        opacity: 1.0,
        depthWrite: false,
        sss: true,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
        renderOrder: 2.75
      }, sex, 'areola', `Areola (${sideLabel})`);
      pushDetail(aMesh);

      const pMesh = createDetailMesh(papGeo, palette.nipple, {
        roughness: isFemale ? 0.56 : 0.62,
        bumpMap: areolaTex.bumpMap,
        bumpScale: isFemale ? 0.00055 : 0.00034,
        sss: true,
        renderOrder: 2.95
      }, sex, 'nipple', `Nipple (${sideLabel})`);
      pMesh.position.set(cx, nipY, czCenter);
      pMesh.quaternion.copy(quat);
      pushDetail(pMesh);

      if (montGeo) {
        const tubCount = 8;
        for (let t = 0; t < tubCount; t++) {
          const ang = (t / tubCount) * Math.PI * 2 + (sgn > 0 ? 0.28 : 0.66);
          const trFrac = 0.50 + (t % 2) * 0.14;
          const dx = Math.cos(ang) * areolaRx * trFrac;
          const dy = Math.sin(ang) * areolaRy * trFrac;
          const tz = quad ? (quad.evalZ(dx, dy) + quadShiftZ * (1.0 - 0.55 * trFrac)) : czCenter;
          const tn = quad ? quad.evalNormal(dx, dy) : nrmCenter;
          const domeAtT = areolaRise * Math.pow(Math.cos(trFrac * Math.PI * 0.5), 1.45);
          const mTub = createDetailMesh(montGeo, palette.areola, {
            roughness: 0.62,
            sss: true,
            renderOrder: 2.88
          }, sex, 'areola', `Montgomery tubercle (${sideLabel})`);
          mTub.position.set(cx + dx, nipY + dy, tz + domeAtT + 0.00016);
          mTub.quaternion.setFromUnitVectors(upZ, tn);
          pushDetail(mTub);
        }
      }
    }

    // ---------------------------------------------------------
    // 2) BILATERAL FULL 3D EARS (Helix, Antihelix, Concha, Tragus, Antitragus, Lobule, Auditory Canal)
    // ---------------------------------------------------------
    const earCy = isFemale ? 1.596 : 1.608;
    const earCz = isFemale ? -0.015 : -0.035;
    const earScale = isFemale ? 0.96 : 1.02;

    for (const sgn of [1, -1]) {
      const sideLabel = sgn > 0 ? 'right' : 'left';
      const rawSideX = sampleOuterSideAbsX(pos, earCy, earCz, sgn, 0.016);
      const baseAbsX = rawSideX !== null ? rawSideX - 0.0056 : (isFemale ? 0.077 : 0.070);
      const ox = sgn * baseAbsX;
      const toWorld = (lx, ly, lz) => {
        // Gentle posterior flare (~16 deg) & superior posterior tilt (~7 deg)
        const flare = lx * 0.96;
        const backZ = lz - lx * 0.28 + ly * 0.12;
        return new THREE.Vector3(ox + sgn * flare * earScale, earCy + ly * earScale, earCz + backZ * earScale);
      };

      // Concha backing bowl (anchored firmly into temporal head skin)
      const conchaGeo = new THREE.SphereGeometry(0.015 * earScale, 20, 16);
      conchaGeo.scale(0.38, 1.48, 0.92);
      const conchaMesh = createDetailMesh(conchaGeo, palette['ear-concha'], { roughness: 0.68 }, sex, 'ear-concha', `Ear concha (${sideLabel})`);
      conchaMesh.position.copy(toWorld(0.0032, 0.000, -0.001));
      conchaMesh.rotation.y = sgn * -0.26;
      conchaMesh.rotation.x = 0.08;
      pushDetail(conchaMesh);

      // Outer curled helix rim (C-curve from crus -> superior -> posterior -> lower lobule)
      const helixPts = [
        toWorld(0.0030,  0.006,  0.008),
        toWorld(0.0058,  0.020,  0.009),
        toWorld(0.0092,  0.026, -0.001),
        toWorld(0.0112,  0.021, -0.011),
        toWorld(0.0116,  0.008, -0.016),
        toWorld(0.0102, -0.006, -0.015),
        toWorld(0.0076, -0.018, -0.010),
        toWorld(0.0044, -0.024, -0.002)
      ];
      const helixGeo = createTaperedTubeGeometry(
        helixPts,
        (t) => earScale * (0.0036 + 0.0012 * Math.sin(t * Math.PI)),
        30,
        10
      );
      pushDetail(createDetailMesh(helixGeo, palette['ear-helix'], { roughness: 0.60 }, sex, 'ear-helix', `Ear helix (${sideLabel})`));

      // Inner antihelix ridge
      const antiPts = [
        toWorld(0.0068,  0.016,  0.000),
        toWorld(0.0088,  0.009, -0.007),
        toWorld(0.0086, -0.002, -0.009),
        toWorld(0.0068, -0.012, -0.006)
      ];
      const antiGeo = createTaperedTubeGeometry(antiPts, () => earScale * 0.0028, 18, 8);
      pushDetail(createDetailMesh(antiGeo, palette.skin, { roughness: 0.64 }, sex, 'skin', `Ear antihelix (${sideLabel})`));

      // Anterior tragus flap guarding external auditory meatus
      const tragusGeo = new THREE.SphereGeometry(0.0050 * earScale, 12, 10);
      tragusGeo.scale(0.62, 1.15, 0.72);
      const tragusMesh = createDetailMesh(tragusGeo, palette['ear-helix'], { roughness: 0.60 }, sex, 'ear-helix', `Ear tragus (${sideLabel})`);
      tragusMesh.position.copy(toWorld(0.0046, -0.0045, 0.0092));
      pushDetail(tragusMesh);

      // Posterior-inferior antitragus tubercle flanking the intertragic notch
      const antitragusGeo = new THREE.SphereGeometry(0.0038 * earScale, 12, 10);
      antitragusGeo.scale(0.66, 0.95, 0.78);
      const antitragusMesh = createDetailMesh(antitragusGeo, palette['ear-helix'], { roughness: 0.62 }, sex, 'ear-helix', `Ear antitragus (${sideLabel})`);
      antitragusMesh.position.copy(toWorld(0.0054, -0.0108, -0.0022));
      pushDetail(antitragusMesh);

      // Soft lower ear lobule
      const lobGeo = new THREE.SphereGeometry((isFemale ? 0.0074 : 0.0066) * earScale, 14, 12);
      lobGeo.scale(0.54, 1.18, 0.90);
      const lobMesh = createDetailMesh(lobGeo, palette.skin, { roughness: 0.64 }, sex, 'skin', `Ear lobule (${sideLabel})`);
      lobMesh.position.copy(toWorld(0.0038, -0.0225, -0.001));
      pushDetail(lobMesh);

      // Recessed dark external auditory canal opening (angled medially & slightly anteriorly)
      const canalGeo = new THREE.CylinderGeometry(0.0036 * earScale, 0.0030 * earScale, 0.012 * earScale, 14);
      canalGeo.rotateZ(Math.PI / 2);
      const canalMesh = createDetailMesh(canalGeo, palette['ear-canal'], { roughness: 0.96, metalness: 0.0 }, sex, 'ear-canal', `External auditory canal (${sideLabel})`);
      canalMesh.position.copy(toWorld(0.0012, -0.0040, 0.0032));
      canalMesh.rotation.y = sgn * -0.18;
      pushDetail(canalMesh);
    }

    // ---------------------------------------------------------
    // 3) BILATERAL REALISTIC 3D PBR EYES (Hollow Sclera, 1024px Concave Iris + Bump, Deep Pupil,
    //    Bulging Clearcoat Cornea, Lacrimal Caruncle Tear Duct, Thick 3D Eyelids + Waterlines, Individual Curved Lashes & Brows)
    // ---------------------------------------------------------
    const eyeX = 0.031;
    const eyeY = isFemale ? 1.597 : 1.595;
    const eyeZMin = isFemale ? 0.082 : 0.052;
    const eyeR = 0.0098;
    const irisR = 0.0056; // 11.2mm realistic human iris diameter
    const pupilR = 0.00192; // ~3.8mm resting pupil
    const limbusZ = Math.sqrt(eyeR * eyeR - irisR * irisR); // ~0.00804m
    const eyeTex = getEyeTextures();

    // Sclera sphere with polar limbus opening facing straight +Z (zero Z-fighting with iris!)
    const limbusTheta = Math.asin(irisR / eyeR);
    const scleraGeo = new THREE.SphereGeometry(eyeR, 38, 26, 0, Math.PI * 2, limbusTheta * 0.96, Math.PI - limbusTheta * 0.96);
    scleraGeo.rotateX(Math.PI / 2);

    // Concave 3D iris disc recessed gently for real optical parallax from side angles
    const irisGeo = new THREE.CircleGeometry(irisR * 1.03, 48);
    {
      const ip = irisGeo.attributes.position;
      for (let i = 0; i < ip.count; i++) {
        const rr = Math.hypot(ip.getX(i), ip.getY(i)) / (irisR * 1.03);
        ip.setZ(i, -0.00055 * (1.0 - rr * rr));
      }
      irisGeo.computeVertexNormals();
    }

    // Deep matte black pupil behind concave iris center
    const pupilGeo = new THREE.CircleGeometry(pupilR, 32);

    // Real bulging transparent clearcoat corneal dome overlapping sclera limbus (+1.3mm natural bulge)
    const corneaR = 0.0069;
    const corneaTheta = Math.asin((irisR * 1.03) / corneaR);
    const corneaGeo = new THREE.SphereGeometry(corneaR, 32, 18, 0, Math.PI * 2, 0, corneaTheta);
    corneaGeo.rotateX(Math.PI / 2);
    const corneaOffsetZ = limbusZ - corneaR * Math.cos(corneaTheta);

    // Outer skin-toned upper & lower eyelid shells framing a natural almond opening
    const upperLidGeo = new THREE.SphereGeometry(eyeR + 0.00105, 28, 12, Math.PI * 0.14, Math.PI * 0.72, 0.0, Math.PI * 0.375);
    const lowerLidGeo = new THREE.SphereGeometry(eyeR + 0.00095, 28, 12, Math.PI * 0.14, Math.PI * 0.72, Math.PI * 0.635, Math.PI * 0.365);

    // Moist pink lacrimal caruncle nodule (inner medial tear duct)
    const caruncleGeo = new THREE.SphereGeometry(0.0016, 14, 12);
    caruncleGeo.scale(0.86, 0.72, 0.68);

    // Helper: merge multiple curved 3D eyelash tapered tubes into a single draw call per eye
    const buildLashFanGeometry = (strands) => {
      const allPos = [];
      const allNrm = [];
      const allIdx = [];
      let vOffset = 0;
      for (const pts of strands) {
        const g = createTaperedTubeGeometry(pts, (t) => 0.00018 * (1.0 - 0.82 * t), 6, 4);
        const p = g.attributes.position.array;
        const n = g.attributes.normal.array;
        const idx = g.index.array;
        for (let i = 0; i < p.length; i++) allPos.push(p[i]);
        for (let i = 0; i < n.length; i++) allNrm.push(n[i]);
        for (let i = 0; i < idx.length; i++) allIdx.push(idx[i] + vOffset);
        vOffset += g.attributes.position.count;
        g.dispose();
      }
      const merged = new THREE.BufferGeometry();
      merged.setAttribute('position', new THREE.Float32BufferAttribute(allPos, 3));
      merged.setAttribute('normal', new THREE.Float32BufferAttribute(allNrm, 3));
      merged.setIndex(allIdx);
      return merged;
    };

    for (const sgn of [1, -1]) {
      const sideLabel = sgn > 0 ? 'right' : 'left';
      const ex = sgn * eyeX;
      // Sample around rim (cheek/brow perimeter) so eye sits INSIDE socket with natural recess
      const zBrow = sampleOuterFrontZ(pos, ex, eyeY + 0.015, 0.006, eyeZMin);
      const zCheek = sampleOuterFrontZ(pos, ex, eyeY - 0.013, 0.006, eyeZMin);
      const zPit = sampleOuterFrontZ(pos, ex, eyeY, 0.004, eyeZMin);
      const rimZ = (zBrow !== null && zCheek !== null) ? (zBrow * 0.48 + zCheek * 0.52) : (zPit !== null ? zPit + 0.008 : 0.08);
      // Cornea apex is eyeCenterZ + corneaOffsetZ + corneaR (~eyeCenterZ + 0.0111m)
      const eyeCenterZ = Math.min(rimZ - 0.0128, (zPit !== null ? zPit : rimZ - 0.010) + (isFemale ? 0.0012 : 0.0018));

      // 1) Warm natural off-white Sclera shell
      const scleraMesh = createDetailMesh(scleraGeo, 0xffffff, {
        roughness: 0.24,
        metalness: 0.0,
        map: eyeTex.scleraMap,
        renderOrder: 3.0
      }, sex, 'fixed', `Sclera (${sideLabel})`);
      scleraMesh.position.set(ex, eyeY, eyeCenterZ);
      pushDetail(scleraMesh);

      // 2) High-resolution recessed concave Iris disc (facing +Z straight forward)
      const irisMesh = createDetailMesh(irisGeo, 0xffffff, {
        roughness: 0.36,
        metalness: 0.0,
        map: eyeTex.irisMap,
        bumpMap: eyeTex.irisBump,
        bumpScale: 0.00028,
        renderOrder: 3.05
      }, sex, 'fixed', `Iris (${sideLabel})`);
      irisMesh.position.set(ex, eyeY, eyeCenterZ + limbusZ);
      pushDetail(irisMesh);

      // 3) Deep black matte Pupil centered behind iris
      const pupilMesh = createDetailMesh(pupilGeo, 0x050404, {
        roughness: 0.96,
        metalness: 0.0,
        renderOrder: 3.08
      }, sex, 'fixed', `Pupil (${sideLabel})`);
      pupilMesh.position.set(ex, eyeY, eyeCenterZ + limbusZ - 0.00042);
      pushDetail(pupilMesh);

      // 4) Bulging glossy physical clearcoat Cornea dome (wet tear-film reflections, never opaque/black!)
      const corneaMesh = createDetailMesh(corneaGeo, 0xf2f7ff, {
        physical: true,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        reflectivity: 0.95,
        roughness: 0.05,
        metalness: 0.0,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        renderOrder: 3.45
      }, sex, 'fixed', `Cornea (${sideLabel})`);
      corneaMesh.position.set(ex, eyeY, eyeCenterZ + corneaOffsetZ);
      pushDetail(corneaMesh);

      // 5) Lacrimal caruncle / inner medial tear duct
      const caruncleMesh = createDetailMesh(caruncleGeo, palette.caruncle, {
        roughness: 0.28,
        metalness: 0.0,
        renderOrder: 3.16
      }, sex, 'caruncle', `Lacrimal caruncle (${sideLabel})`);
      caruncleMesh.position.set(ex - sgn * 0.0087, eyeY - 0.0005, eyeCenterZ + 0.0049);
      pushDetail(caruncleMesh);

      // 6) Upper & lower outer skin-toned eyelid shells
      const uLid = createDetailMesh(upperLidGeo, palette.eyelid, {
        roughness: 0.62,
        side: THREE.DoubleSide,
        renderOrder: 3.18
      }, sex, 'eyelid', `Upper eyelid (${sideLabel})`);
      uLid.position.set(ex, eyeY + 0.0002, eyeCenterZ + 0.00025);
      pushDetail(uLid);

      const lLid = createDetailMesh(lowerLidGeo, palette.eyelid, {
        roughness: 0.64,
        side: THREE.DoubleSide,
        renderOrder: 3.18
      }, sex, 'eyelid', `Lower eyelid (${sideLabel})`);
      lLid.position.set(ex, eyeY - 0.0002, eyeCenterZ + 0.0002);
      pushDetail(lLid);

      // 7) Sculpted 3D fleshy eyelid margins + delicate moist inner pink waterlines + upper tarsal crease
      const uRimPts = [];
      const uWaterPts = [];
      const uCreasePts = [];
      const lRimPts = [];
      const lWaterPts = [];
      const upperMarginY = (eyeR + 0.00105) * Math.cos(Math.PI * 0.375) + 0.0002;
      const upperMarginR = (eyeR + 0.00115) * Math.sin(Math.PI * 0.375);
      const lowerMarginY = (eyeR + 0.00095) * Math.cos(Math.PI * 0.635) - 0.0002;
      const lowerMarginR = (eyeR + 0.00105) * Math.sin(Math.PI * 0.635);

      for (let k = 0; k <= 10; k++) {
        const f = k / 10;
        const phi = Math.PI * (0.16 + f * 0.68);
        const cornerTaper = Math.sin(f * Math.PI);
        const uX = ex - Math.cos(phi) * upperMarginR;
        const uZ = eyeCenterZ + 0.0003 + Math.sin(phi) * upperMarginR;
        uRimPts.push(new THREE.Vector3(uX, eyeY + upperMarginY * (0.25 + 0.75 * cornerTaper), uZ));
        uWaterPts.push(new THREE.Vector3(uX, eyeY + upperMarginY * (0.22 + 0.72 * cornerTaper) - 0.00035, uZ - 0.00045));
        uCreasePts.push(new THREE.Vector3(uX, eyeY + upperMarginY * 1.48 + 0.0014 * cornerTaper, uZ - 0.00035));

        const lX = ex - Math.cos(phi) * lowerMarginR;
        const lZ = eyeCenterZ + 0.0002 + Math.sin(phi) * lowerMarginR;
        lRimPts.push(new THREE.Vector3(lX, eyeY + lowerMarginY * (0.25 + 0.75 * cornerTaper), lZ));
        lWaterPts.push(new THREE.Vector3(lX, eyeY + lowerMarginY * (0.20 + 0.72 * cornerTaper) + 0.00035, lZ - 0.00040));
      }

      pushDetail(createDetailMesh(
        createTaperedTubeGeometry(uRimPts, (t) => 0.00062 + 0.00038 * Math.sin(t * Math.PI), 16, 8),
        palette.eyelid, { roughness: 0.58, renderOrder: 3.22 }, sex, 'eyelid', `Upper eyelid margin (${sideLabel})`
      ));
      pushDetail(createDetailMesh(
        createTaperedTubeGeometry(lRimPts, (t) => 0.00050 + 0.00026 * Math.sin(t * Math.PI), 16, 8),
        palette.eyelid, { roughness: 0.60, renderOrder: 3.22 }, sex, 'eyelid', `Lower eyelid margin (${sideLabel})`
      ));
      pushDetail(createDetailMesh(
        createTaperedTubeGeometry(uWaterPts, (t) => 0.00028 + 0.00014 * Math.sin(t * Math.PI), 14, 6),
        palette.waterline, { roughness: 0.24, renderOrder: 3.20 }, sex, 'waterline', `Upper waterline (${sideLabel})`
      ));
      pushDetail(createDetailMesh(
        createTaperedTubeGeometry(lWaterPts, (t) => 0.00032 + 0.00016 * Math.sin(t * Math.PI), 14, 6),
        palette.waterline, { roughness: 0.22, renderOrder: 3.20 }, sex, 'waterline', `Lower waterline (${sideLabel})`
      ));
      pushDetail(createDetailMesh(
        createTaperedTubeGeometry(uCreasePts, (t) => 0.00038 * Math.sin(t * Math.PI) + 0.00010, 14, 6),
        palette['eyelid-crease'], { roughness: 0.72, renderOrder: 3.19 }, sex, 'eyelid-crease', `Upper eyelid crease (${sideLabel})`
      ));

      // Subtle dark lash-root liner along upper margin
      pushDetail(createDetailMesh(
        createTaperedTubeGeometry(uRimPts.map((pt) => new THREE.Vector3(pt.x, pt.y + 0.00012, pt.z + 0.00026)), (t) => 0.00032 + 0.00022 * Math.sin(t * Math.PI), 14, 6),
        palette.lash, { roughness: 0.85, renderOrder: 3.28 }, sex, 'lash', `Lash root line (${sideLabel})`
      ));

      // 8) Individual Curved 3D Upper & Lower Eyelashes (merged into 1 fast draw call per eye)
      const lashStrands = [];
      const upperCount = isFemale ? 22 : 16;
      for (let i = 0; i < upperCount; i++) {
        const f = 0.06 + (i / (upperCount - 1)) * 0.88;
        const phi = Math.PI * (0.14 + f * 0.72);
        const cornerTaper = Math.sin(f * Math.PI);
        const rootX = ex - Math.cos(phi) * (upperMarginR + 0.0001);
        const rootY = eyeY + upperMarginY * (0.24 + 0.76 * cornerTaper);
        const rootZ = eyeCenterZ + 0.00055 + Math.sin(phi) * upperMarginR;
        const len = (isFemale ? 0.0026 : 0.0017) + (isFemale ? 0.0017 : 0.0010) * Math.sin(f * Math.PI * 0.90);
        const fanDir = (f - 0.5) * 0.0022;
        lashStrands.push([
          new THREE.Vector3(rootX, rootY, rootZ),
          new THREE.Vector3(rootX + fanDir * 0.45, rootY + len * 0.36, rootZ + len * 0.62),
          new THREE.Vector3(rootX + fanDir, rootY + len * 0.92, rootZ + len * 0.82)
        ]);
      }
      const lowerCount = isFemale ? 12 : 9;
      for (let i = 0; i < lowerCount; i++) {
        const f = 0.14 + (i / (lowerCount - 1)) * 0.76;
        const phi = Math.PI * (0.16 + f * 0.68);
        const cornerTaper = Math.sin(f * Math.PI);
        const rootX = ex - Math.cos(phi) * (lowerMarginR + 0.0001);
        const rootY = eyeY + lowerMarginY * (0.25 + 0.75 * cornerTaper);
        const rootZ = eyeCenterZ + 0.00045 + Math.sin(phi) * lowerMarginR;
        const len = (isFemale ? 0.0014 : 0.00095) * (0.7 + 0.5 * cornerTaper);
        const fanDir = (f - 0.5) * 0.0012;
        lashStrands.push([
          new THREE.Vector3(rootX, rootY, rootZ),
          new THREE.Vector3(rootX + fanDir * 0.5, rootY - len * 0.40, rootZ + len * 0.55),
          new THREE.Vector3(rootX + fanDir, rootY - len * 0.86, rootZ + len * 0.68)
        ]);
      }
      pushDetail(createDetailMesh(
        buildLashFanGeometry(lashStrands),
        palette.lash,
        { roughness: 0.78, renderOrder: 3.35 },
        sex, 'lash', `Eyelashes (${sideLabel})`
      ));

      // 9) Feathered multi-strand 3D eyebrow hairs anchored along sampled supraorbital brow ridge (1 draw call per side)
      const browStrands = [];
      const bCount = isFemale ? 54 : 64;
      for (let i = 0; i < bCount; i++) {
        const f = i / (bCount - 1); // 0 = medial head, 1 = lateral tail
        const rowShift = ((i % 3) - 1) * (isFemale ? 0.0011 : 0.0016) * (0.45 + 0.65 * Math.sin(f * Math.PI));
        const bx = ex + sgn * (-0.015 + f * 0.031);
        const archY = Math.sin(f * Math.PI * 0.88) * (isFemale ? 0.0054 : 0.0034);
        const by = eyeY + (isFemale ? 0.0156 : 0.0140) + archY + rowShift;
        const bz = sampleOuterFrontZ(pos, bx, by, 0.0035, eyeZMin);
        const rootZ = (bz !== null ? bz : rimZ) + 0.00025;
        // Natural directional flow: medial rises steeply upward, arch fans outward/slightly up, tail sweeps laterally downward
        const hairLen = (isFemale ? 0.0044 : 0.0050) * (0.72 + 0.36 * Math.sin(f * Math.PI));
        const dirX = sgn * (0.28 + 0.70 * f) * hairLen;
        const dirY = (0.85 - 1.25 * f) * hairLen * 0.65;
        const midX = bx + dirX * 0.52;
        const midY = by + dirY * 0.55;
        const midZ = sampleOuterFrontZ(pos, midX, midY, 0.0035, eyeZMin);
        const tipX = bx + dirX;
        const tipY = by + dirY;
        const tipZ = sampleOuterFrontZ(pos, tipX, tipY, 0.0035, eyeZMin);
        browStrands.push([
          new THREE.Vector3(bx, by, rootZ),
          new THREE.Vector3(midX, midY, (midZ !== null ? midZ : rootZ) + 0.00065),
          new THREE.Vector3(tipX, tipY, (tipZ !== null ? tipZ : rootZ) + 0.00035)
        ]);
      }
      pushDetail(createDetailMesh(
        buildLashFanGeometry(browStrands),
        palette.brow,
        { roughness: 0.84, renderOrder: 3.16 },
        sex, 'brow', `Eyebrow (${sideLabel})`
      ));
    }

    // ---------------------------------------------------------
    // 4) PARTED MOUTH, SCULPTED LIPS, ORAL CAVITY, GUMS, TONGUE & 28 TOOTH CROWNS
    // ---------------------------------------------------------
    const lipY = isFemale ? 1.536 : 1.535;
    const lipZMin = isFemale ? 0.100 : 0.072;
    const zUpperRef = sampleOuterFrontZ(pos, 0, lipY + 0.0085, 0.004, lipZMin);
    const zLowerRef = sampleOuterFrontZ(pos, 0, lipY - 0.0095, 0.004, lipZMin);
    const mouthFrontZ = (zUpperRef !== null && zLowerRef !== null)
      ? Math.max(zUpperRef, zLowerRef)
      : (isFemale ? 0.121 : 0.095);
    const lipHalfW = isFemale ? 0.0205 : 0.0215;

    // Dark recessed oral cavity shell so looking inside the parted mouth shows realistic depth (zero see-through!)
    const cavityGeo = new THREE.SphereGeometry(0.0185, 16, 12);
    cavityGeo.scale(1.08, 0.56, 0.95);
    const cavityMesh = createDetailMesh(cavityGeo, 0x240c0f, {
      roughness: 0.95,
      side: THREE.DoubleSide,
      renderOrder: 2.6
    }, sex, 'fixed', 'Oral cavity backdrop');
    cavityMesh.position.set(0, lipY, mouthFrontZ - 0.0175);
    pushDetail(cavityMesh);

    // Horseshoe parabolic dental arch curve tucked cleanly BEHIND lips (never poking outside!)
    const archHalfW = 0.0162;
    const archDepth = 0.0185;
    const archFrontZ = mouthFrontZ - 0.0074;
    const archPoint = (u, yPos) => {
      // u in [-1..1]; 0 = central incisors, ±1 = posterior molars
      const x = u * archHalfW;
      const z = archFrontZ - archDepth * u * u;
      return new THREE.Vector3(x, yPos, z);
    };

    // Upper & Lower Gingiva (Gums)
    const upperGumPts = [];
    const lowerGumPts = [];
    for (let k = -8; k <= 8; k++) {
      const u = k / 8;
      upperGumPts.push(archPoint(u, lipY + 0.0042));
      lowerGumPts.push(archPoint(u, lipY - 0.0046));
    }
    pushDetail(createDetailMesh(
      createTaperedTubeGeometry(upperGumPts, () => 0.0026, 20, 8),
      0xc46b72,
      { roughness: 0.42, renderOrder: 2.8 },
      sex, 'fixed', 'Upper gingiva (gums)'
    ));
    pushDetail(createDetailMesh(
      createTaperedTubeGeometry(lowerGumPts, () => 0.0025, 20, 8),
      0xc0666e,
      { roughness: 0.44, renderOrder: 2.8 },
      sex, 'fixed', 'Lower gingiva (gums)'
    ));

    // Rounded muscular tongue resting inside lower dental arch
    const tongueGeo = new THREE.SphereGeometry(0.012, 16, 12);
    tongueGeo.scale(0.95, 0.38, 1.35);
    const tongueMesh = createDetailMesh(tongueGeo, 0xb55962, { roughness: 0.46, renderOrder: 2.85 }, sex, 'fixed', 'Tongue');
    tongueMesh.position.set(0, lipY - 0.0038, archFrontZ - 0.012);
    pushDetail(tongueMesh);

    // 28 Individually Shaped Tooth Crowns (14 upper + 14 lower: 4 incisors, 2 canines, 4 premolars, 4 molars per arch)
    const enamelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.02
    });
    applySRGBColorToMaterial(enamelMat, 0xeee8d9);

    const buildToothArch = (isUpper) => {
      const archY = isUpper ? lipY + 0.0018 : lipY - 0.0022;
      const toothCount = 14;
      for (let idx = 0; idx < toothCount; idx++) {
        const q = idx - (toothCount - 1) / 2; // -6.5 .. +6.5
        const absQ = Math.abs(q);
        const u = q / 6.9; // [-0.94..+0.94] along arch
        const p = archPoint(u, archY);
        // Tangent orientation around dental arch
        const pNext = archPoint(u + 0.02, archY);
        const yaw = Math.atan2(pNext.z - p.z, pNext.x - p.x);

        let tw, th, td;
        if (absQ < 1.0) { tw = isUpper ? 0.0027 : 0.0021; th = isUpper ? 0.0034 : 0.0028; td = 0.0018; }       // Central incisor
        else if (absQ < 2.0) { tw = isUpper ? 0.0023 : 0.0022; th = isUpper ? 0.0031 : 0.0027; td = 0.0018; }  // Lateral incisor
        else if (absQ < 3.0) { tw = 0.0025; th = 0.0036; td = 0.0021; }                                        // Canine
        else if (absQ < 5.0) { tw = 0.0028; th = 0.0028; td = 0.0027; }                                        // Premolars
        else { tw = 0.0035; th = 0.0026; td = 0.0033; }                                                        // Molars

        const tGeo = new THREE.BoxGeometry(tw, th, td, 2, 2, 2);
        // Softly round corners into organic anatomical tooth crown silhouette
        const tp = tGeo.attributes.position;
        for (let v = 0; v < tp.count; v++) {
          const vx = tp.getX(v), vy = tp.getY(v), vz = tp.getZ(v);
          const dist = Math.hypot(vx / (tw * 0.5), vy / (th * 0.5), vz / (td * 0.5));
          const k = dist > 1 ? 0.88 + 0.12 / dist : 1.0;
          tp.setXYZ(v, vx * k, vy * k, vz * k);
        }
        tGeo.computeVertexNormals();
        const tMesh = new THREE.Mesh(tGeo, enamelMat.clone());
        tMesh.position.copy(p);
        tMesh.rotation.y = -yaw;
        tMesh.renderOrder = 2.9;
        tMesh.name = (isUpper ? 'Upper' : 'Lower') + ' tooth ' + (idx + 1);
        tMesh.userData = {
          layerId: 'skin',
          rawNodeName: tMesh.name,
          normName: tMesh.name.toLowerCase(),
          anatomyId: null,
          sex,
          skinRole: 'anatomical-detail',
          colorRole: 'fixed',
          baseColor: 0xeee8d9,
          baseRoughness: 0.22,
          baseTransparent: false,
          baseOpacity: 1.0,
          baseSide: THREE.FrontSide,
          nonPickableWhenGhost: true,
          isExternalDetail: true,
          logicalHidden: false
        };
        pushDetail(tMesh);
      }
    };
    buildToothArch(true);
    buildToothArch(false);
    enamelMat.dispose();

    // Sculpted parted Upper Lip (with Cupid's bow) & Lower Lip synced dynamically to selected skin tone
    const upperLipPts = [];
    const lowerLipPts = [];
    for (let k = -8; k <= 8; k++) {
      const u = k / 8;
      const lx = u * lipHalfW;
      const zCurve = mouthFrontZ - 0.0115 * u * u;
      // Gentle Cupid's-bow dip at midline on upper lip
      const bow = 0.0007 * Math.cos(u * Math.PI * 2.0) * (1 - u * u) - 0.0010 * u * u;
      const upperY = lipY + (isFemale ? 0.0044 : 0.0040) + bow;
      const lowerY = lipY - (isFemale ? 0.0048 : 0.0045) + 0.0012 * u * u;
      const cornerPinch = (1 - Math.pow(Math.abs(u), 2.2));
      upperLipPts.push(new THREE.Vector3(lx, upperY * cornerPinch + lipY * (1 - cornerPinch), zCurve));
      lowerLipPts.push(new THREE.Vector3(lx, lowerY * cornerPinch + lipY * (1 - cornerPinch), zCurve - 0.0006));
    }
    pushDetail(createDetailMesh(
      createTaperedTubeGeometry(upperLipPts, (t) => (isFemale ? 0.0029 : 0.0025) * (0.35 + 0.72 * Math.sin(t * Math.PI)), 22, 10),
      palette.lip,
      { roughness: isFemale ? 0.36 : 0.44, renderOrder: 3.15 },
      sex, 'lip', 'Upper lip'
    ));
    pushDetail(createDetailMesh(
      createTaperedTubeGeometry(lowerLipPts, (t) => (isFemale ? 0.0033 : 0.0029) * (0.35 + 0.76 * Math.sin(t * Math.PI)), 22, 10),
      palette.lip,
      { roughness: isFemale ? 0.35 : 0.44, renderOrder: 3.15 },
      sex, 'lip', 'Lower lip'
    ));

    // ---------------------------------------------------------
    // 5) 20 REAL 3D CURVED FINGERNAILS & TOENAILS (Keratin Plates, Lunulae, Cuticle & Free Edge)
    // ---------------------------------------------------------
    const nailSpecs = envMesh.geometry && envMesh.geometry.userData && envMesh.geometry.userData.limbNailSpecs;
    if (Array.isArray(nailSpecs) && nailSpecs.length > 0) {
      if (typeof document !== 'undefined' && !envMesh.geometry.userData._nailTexInit) {
        envMesh.geometry.userData._nailTexInit = true;
      }
      if (!buildExternalAnatomicalSkinDetails._nailTextures && typeof document !== 'undefined') {
        const size = 256;
        const cCan = document.createElement('canvas');
        cCan.width = size; cCan.height = size;
        const cctx = cCan.getContext('2d');
        const bCan = document.createElement('canvas');
        bCan.width = size; bCan.height = size;
        const bctx = bCan.getContext('2d');
        if (cctx && bctx) {
          const img = cctx.createImageData(size, size);
          const d = img.data;
          const bImg = bctx.createImageData(size, size);
          const bd = bImg.data;
          for (let py = 0; py < size; py++) {
            const v = 1.0 - py / (size - 1); // 0 = proximal cuticle, 1 = distal free edge
            for (let px = 0; px < size; px++) {
              const u = (px / (size - 1)) * 2.0 - 1.0; // -1..+1 lateral
              const absU = Math.abs(u);

              // Rounded nail plate silhouette mask
              const smileCurve = 0.80 - 0.08 * u * u;
              const topRound = v > 0.72 ? Math.hypot(absU * 0.92, (v - 0.72) / 0.28) : absU * 0.96;
              const baseRound = v < 0.16 ? Math.hypot(absU * 0.92, (0.16 - v) / 0.16) : 0;
              const edgeDist = Math.max(topRound, baseRound);
              const alpha = (1.0 - _smoothstep(0.84, 0.98, edgeDist)) * _smoothstep(0.02, 0.12, v);

              // Natural Lunula half-moon crescent at proximal base
              const lunulaDist = Math.hypot(u * 0.95, (v - 0.04) / 0.26);
              const lunulaW = (1.0 - _smoothstep(0.68, 0.92, lunulaDist)) * _smoothstep(0.04, 0.14, v);

              // Translucent pink keratin nailbed -> creamy ivory distal free edge
              const freeW = _smoothstep(smileCurve - 0.05, smileCurve + 0.05, v);
              const striae = Math.sin(u * 38.0) * 0.014 + Math.sin(u * 83.0) * 0.008;

              let r = 0.95 + 0.04 * lunulaW + 0.05 * freeW + striae;
              let g = 0.84 + 0.12 * lunulaW + 0.12 * freeW + striae;
              let b = 0.82 + 0.12 * lunulaW + 0.11 * freeW + striae;
              // Subtle lateral nail-groove shading
              const edgeAO = 1.0 - 0.10 * _smoothstep(0.65, 0.95, absU);
              r = Math.min(1, r * edgeAO);
              g = Math.min(1, g * edgeAO);
              b = Math.min(1, b * edgeAO);

              const idx = (py * size + px) * 4;
              d[idx] = Math.round(r * 255);
              d[idx + 1] = Math.round(g * 255);
              d[idx + 2] = Math.round(b * 255);
              d[idx + 3] = Math.round(Math.max(0, Math.min(1, alpha)) * 255);

              const bv = Math.round(Math.max(0, Math.min(1, 0.5 + striae * 6.5)) * 255);
              bd[idx] = bv; bd[idx + 1] = bv; bd[idx + 2] = bv; bd[idx + 3] = 255;
            }
          }
          cctx.putImageData(img, 0, 0);
          bctx.putImageData(bImg, 0, 0);
        }
        const nailMap = new THREE.CanvasTexture(cCan);
        nailMap.encoding = THREE.sRGBEncoding;
        nailMap.anisotropy = 4;
        nailMap.needsUpdate = true;
        const nailBump = new THREE.CanvasTexture(bCan);
        nailBump.anisotropy = 4;
        nailBump.needsUpdate = true;
        buildExternalAnatomicalSkinDetails._nailTextures = { map: nailMap, bumpMap: nailBump };
      }

      const nailTex = buildExternalAnatomicalSkinDetails._nailTextures || { map: null, bumpMap: null };

      const buildBatchNailPlatesGeometry = (specsList) => {
        const allPos = [];
        const allUv = [];
        const allIdx = [];
        const uSegs = 8;
        const vSegs = 8;
        const thick = 0.00042;

        for (const sp of specsList) {
          const baseV = allPos.length / 3;
          const orig = new THREE.Vector3(sp.origin[0], sp.origin[1], sp.origin[2]);
          const tan = new THREE.Vector3(sp.tangent[0], sp.tangent[1], sp.tangent[2]);
          const dor = new THREE.Vector3(sp.dorsal[0], sp.dorsal[1], sp.dorsal[2]);
          const lat = new THREE.Vector3(sp.lateral[0], sp.lateral[1], sp.lateral[2]);
          const halfW = sp.width * 0.5;
          const len = sp.length;

          // Build subtle double-curved upper plate + solid beveled underside edge
          for (let layer = 0; layer < 2; layer++) {
            const zThick = layer === 0 ? thick : -0.00018;
            for (let iv = 0; iv <= vSegs; iv++) {
              const v = iv / vSegs; // 0 = proximal cuticle, 1 = distal free edge
              const vShift = (v - 0.42) * len;
              // Gently taper lateral edges proximally and softly round distally
              const widthScale = 1.0 - 0.14 * Math.pow(1 - v, 2) - 0.12 * Math.pow(Math.max(0, v - 0.72) / 0.28, 2);
              const longDome = 0.00048 * Math.sin(v * Math.PI) + 0.00022 * _smoothstep(0.75, 1.0, v);

              for (let iu = 0; iu <= uSegs; iu++) {
                const u = iu / uSegs;
                const uCentered = (u - 0.5) * 2.0; // -1..+1
                const latOff = uCentered * halfW * widthScale;
                const transArch = -sp.archDepth * (uCentered * uCentered);
                const dorOff = longDome + transArch + zThick;

                const px = orig.x + tan.x * vShift + lat.x * latOff + dor.x * dorOff;
                const py = orig.y + tan.y * vShift + lat.y * latOff + dor.y * dorOff;
                const pz = orig.z + tan.z * vShift + lat.z * latOff + dor.z * dorOff;
                allPos.push(px, py, pz);
                allUv.push(u, v);
              }
            }
          }

          const stride = uSegs + 1;
          const layerVerts = (vSegs + 1) * stride;
          // Top plate triangles (outward along +dorsal)
          for (let iv = 0; iv < vSegs; iv++) {
            for (let iu = 0; iu < uSegs; iu++) {
              const a = baseV + iv * stride + iu;
              const b = a + stride;
              allIdx.push(a, b, a + 1);
              allIdx.push(b, b + 1, a + 1);
            }
          }
          // Bottom plate triangles (reverse winding, outward along -dorsal)
          for (let iv = 0; iv < vSegs; iv++) {
            for (let iu = 0; iu < uSegs; iu++) {
              const a = baseV + layerVerts + iv * stride + iu;
              const b = a + stride;
              allIdx.push(a, a + 1, b);
              allIdx.push(b, a + 1, b + 1);
            }
          }
          // Sidewall perimeter thickness (distal free edge + left/right bevel rims)
          for (let iu = 0; iu < uSegs; iu++) {
            const topA = baseV + vSegs * stride + iu;
            const topB = topA + 1;
            const botA = topA + layerVerts;
            const botB = topB + layerVerts;
            allIdx.push(topA, topB, botA);
            allIdx.push(botA, topB, botB);
          }
          for (let iv = 0; iv < vSegs; iv++) {
            // Left rim (iu=0)
            const tlA = baseV + iv * stride;
            const tlB = tlA + stride;
            const blA = tlA + layerVerts;
            const blB = tlB + layerVerts;
            allIdx.push(tlA, tlB, blA);
            allIdx.push(blA, tlB, blB);
            // Right rim (iu=uSegs)
            const trA = baseV + iv * stride + uSegs;
            const trB = trA + stride;
            const brA = trA + layerVerts;
            const brB = trB + layerVerts;
            allIdx.push(trA, brA, trB);
            allIdx.push(brA, brB, trB);
          }
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(allPos, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(allUv, 2));
        geo.setIndex(allIdx);
        geo.computeVertexNormals();
        return geo;
      };

      const nailGroups = [
        { list: nailSpecs.filter((n) => !n.isToe && n.side === 'left'), label: 'Fingernails (left)' },
        { list: nailSpecs.filter((n) => !n.isToe && n.side === 'right'), label: 'Fingernails (right)' },
        { list: nailSpecs.filter((n) => n.isToe && n.side === 'left'), label: 'Toenails (left)' },
        { list: nailSpecs.filter((n) => n.isToe && n.side === 'right'), label: 'Toenails (right)' }
      ];
      for (const ng of nailGroups) {
        if (!ng.list.length) continue;
        const nGeo = buildBatchNailPlatesGeometry(ng.list);
        pushDetail(createDetailMesh(nGeo, palette.nail, {
          physical: true,
          clearcoat: 0.74,
          clearcoatRoughness: 0.14,
          reflectivity: 0.76,
          roughness: 0.24,
          metalness: 0.0,
          map: nailTex.map,
          bumpMap: nailTex.bumpMap,
          bumpScale: 0.00016,
          transparent: true,
          opacity: 0.90,
          depthWrite: true,
          renderOrder: 3.1
        }, sex, 'nail', ng.label));
      }
    }

    // ---------------------------------------------------------
    // 6) BILATERAL DARK RECESSED 3D NOSTRIL CAVITIES
    // ---------------------------------------------------------
    {
      const noseTipY = isFemale ? 1.564 : 1.563;
      const noseZMin = isFemale ? 0.095 : 0.070;
      const tipSampleZ = sampleOuterFrontZ(pos, 0, noseTipY, 0.006, noseZMin);
      const baseNoseZ = tipSampleZ !== null ? tipSampleZ : (isFemale ? 0.132 : 0.119);
      const nostGeo = new THREE.SphereGeometry(isFemale ? 0.0030 : 0.0033, 12, 10);
      nostGeo.scale(0.84, 0.56, 1.38);
      for (const sgn of [1, -1]) {
        const sideLabel = sgn > 0 ? 'right' : 'left';
        const nx = sgn * (isFemale ? 0.0074 : 0.0080);
        const ny = noseTipY - (isFemale ? 0.0082 : 0.0088);
        const locZ = sampleOuterFrontZ(pos, nx, ny + 0.001, 0.004, noseZMin);
        const nz = (locZ !== null ? locZ : baseNoseZ - 0.007) - 0.0046;
        const nMesh = createDetailMesh(nostGeo, palette.nostril, {
          roughness: 0.98,
          metalness: 0.0,
          renderOrder: 3.04
        }, sex, 'nostril', `Nostril cavity (${sideLabel})`);
        nMesh.position.set(nx, ny, nz);
        nMesh.rotation.set(0.52, sgn * -0.22, sgn * 0.28);
        pushDetail(nMesh);
      }
    }

    // ---------------------------------------------------------
    // 7) PROCEDURAL LAYERED 3D HAIR (Conformal Scalp Base + Tapered Strand Cards,
    //    Clearing Visible Ears & Strictly Clamped Clear of Neck/Shoulder/Back Skin!)
    // ---------------------------------------------------------
    const hairTex = getHairTextures();
    if (hairTex) {
      const headCx = 0;
      const headCy = isFemale ? 1.630 : 1.635;
      const headCz = isFemale ? 0.006 : -0.017;
      const skullYMin = isFemale ? 1.545 : 1.540;

      // Sample radial outer head surface distance from skull center for snug zero-gap fitting
      const headPts = [];
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        if (y < skullYMin || Math.abs(x) > 0.115) continue;
        headPts.push(x, y, z);
      }
      const sampleHeadDirR = (dx, dy, dz) => {
        const len = Math.hypot(dx, dy, dz) || 1;
        const ux = dx / len, uy = dy / len, uz = dz / len;
        let maxR = 0.0;
        let found = false;
        for (let i = 0; i < headPts.length; i += 3) {
          const vx = headPts[i] - headCx;
          const vy = headPts[i + 1] - headCy;
          const vz = headPts[i + 2] - headCz;
          const r = Math.hypot(vx, vy, vz);
          if (r < 0.040 || r > 0.135) continue;
          const dot = (vx * ux + vy * uy + vz * uz) / r;
          if (dot > 0.968 && r > maxR) {
            maxR = r;
            found = true;
          }
        }
        return found ? maxR : (Math.hypot(ux * 0.080, uy * 0.088, uz * 0.100));
      };

      // Posterior skin Z lookup so Female flowing back locks NEVER clip into neck/shoulders/upper back
      const sampleBackSkinZ = (tx, ty) => {
        let minZ = Infinity;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const z = pos.getZ(i);
          if (Math.abs(x - tx) < 0.022 && Math.abs(y - ty) < 0.022 && z < 0.02 && z < minZ) {
            minZ = z;
          }
        }
        return minZ === Infinity ? null : minZ;
      };

      // Smooth ear avoidance window so hair clears BOTH ears cleanly (Male tapered, Female swept behind ears)
      const isOverEar = (phi, y) => {
        const side = Math.abs(Math.sin(phi));
        if (side < 0.72) return false;
        const zDir = Math.cos(phi);
        const yLo = isFemale ? 1.560 : 1.576;
        const yHi = isFemale ? 1.622 : 1.638;
        const zLo = isFemale ? -0.35 : -0.45;
        const zHi = isFemale ? 0.42 : 0.35;
        return y > yLo && y < yHi && zDir > zLo && zDir < zHi;
      };

      // 7a) Conformal Scalp Under-Base (eliminates gaps between hair cards while clearing forehead, face & ears)
      const scalpU = 36;
      const scalpV = 18;
      const sPos = [];
      const sUv = [];
      const sIdx = [];
      for (let iv = 0; iv <= scalpV; iv++) {
        const tv = iv / scalpV; // 0 = crown pole, 1 = hairline border
        for (let iu = 0; iu <= scalpU; iu++) {
          const tu = iu / scalpU;
          const phi = tu * Math.PI * 2; // 0 = +Z front, PI = -Z back, ±PI/2 = sides
          const frontness = Math.max(0, Math.cos(phi));
          const sideAbs = Math.abs(Math.sin(phi));
          const backness = Math.max(0, -Math.cos(phi));

          // Natural hairline elevation contour (gentle feathered hairline clearing forehead, temples & ears)
          const foreheadCut = isFemale ? 0.68 : 0.73;
          const templeDip = 0.07 * Math.exp(-Math.pow((sideAbs - 0.80) / 0.18, 2)) * (Math.cos(phi) > -0.1 ? 1 : 0);
          const earLift = (isFemale ? 0.14 : 0.21) * Math.exp(-Math.pow((sideAbs - 0.96) / 0.16, 2)) * (Math.cos(phi) > -0.55 && Math.cos(phi) < 0.45 ? 1 : 0);
          const napeDrop = (isFemale ? 0.40 : 0.34) * Math.pow(backness, 1.35);
          const maxTheta = (foreheadCut * frontness + 0.98 * (1 - frontness)) * Math.PI * 0.56 + templeDip - earLift + napeDrop;
          const theta = tv * Math.min(Math.PI * 0.76, Math.max(0.55, maxTheta));

          const dx = Math.sin(theta) * Math.sin(phi);
          const dy = Math.cos(theta);
          const dz = Math.sin(theta) * Math.cos(phi);
          const baseR = sampleHeadDirR(dx, dy, dz);
          const offset = (isFemale ? 0.0022 : 0.0020) * (1 - 0.55 * Math.pow(tv, 3));
          sPos.push(headCx + dx * (baseR + offset), headCy + dy * (baseR + offset), headCz + dz * (baseR + offset));
          sUv.push(tu, tv);
        }
      }
      const sStride = scalpU + 1;
      for (let iv = 0; iv < scalpV; iv++) {
        for (let iu = 0; iu < scalpU; iu++) {
          const a = iv * sStride + iu;
          const b = a + sStride;
          sIdx.push(a, b, a + 1);
          sIdx.push(b, b + 1, a + 1);
        }
      }
      const scalpGeo = new THREE.BufferGeometry();
      scalpGeo.setAttribute('position', new THREE.Float32BufferAttribute(sPos, 3));
      scalpGeo.setAttribute('uv', new THREE.Float32BufferAttribute(sUv, 2));
      scalpGeo.setIndex(sIdx);
      scalpGeo.computeVertexNormals();
      // Feathered hairline alpha texture so scalp base dissolves naturally at forehead/temples/nape (never a hard cap!)
      if (!buildExternalAnatomicalSkinDetails._scalpAlphaTex && typeof document !== 'undefined') {
        const sw = 128, sh = 128;
        const scCan = document.createElement('canvas');
        scCan.width = sw; scCan.height = sh;
        const sctx = scCan.getContext('2d');
        if (sctx) {
          const sImg = sctx.createImageData(sw, sh);
          const sd = sImg.data;
          for (let py = 0; py < sh; py++) {
            const v = py / (sh - 1); // 0 = crown, 1 = hairline border
            for (let px = 0; px < sw; px++) {
              const u = px / (sw - 1);
              const wisp = _valueNoisePeriodic(u, v * 0.5, 48, 21.4) * 0.6 + _valueNoisePeriodic(u, v, 96, 33.1) * 0.4;
              const edgeFade = 1.0 - _smoothstep(0.76 + (wisp - 0.5) * 0.18, 0.99, v);
              const av = Math.round(Math.max(0, Math.min(1, edgeFade)) * 255);
              const idx = (py * sw + px) * 4;
              sd[idx] = sd[idx + 1] = sd[idx + 2] = 255;
              sd[idx + 3] = av;
            }
          }
          sctx.putImageData(sImg, 0, 0);
        }
        const saTex = new THREE.CanvasTexture(scCan);
        saTex.wrapS = THREE.RepeatWrapping;
        saTex.wrapT = THREE.ClampToEdgeWrapping;
        buildExternalAnatomicalSkinDetails._scalpAlphaTex = saTex;
      }
      const activeHairObj = HAIR_COLORS[state.skinHairColor] || HAIR_COLORS.espresso;
      pushDetail(createDetailMesh(scalpGeo, activeHairObj.scalp, {
        roughness: 0.94,
        metalness: 0.0,
        map: buildExternalAnatomicalSkinDetails._scalpAlphaTex || null,
        bumpMap: hairTex.bumpMap,
        bumpScale: 0.00040,
        alphaTest: 0.42,
        side: THREE.DoubleSide,
        skinRole: 'hair',
        hairPart: 'scalp',
        renderOrder: 3.12
      }, sex, 'hair', 'Scalp hair base'));

      // 7b) Layered Procedural 3D Hair Cards (merged into 1 fast draw call with natural strand variation)
      const cPos = [];
      const cUv = [];
      const cCol = [];
      const cIdx = [];
      let vOff = 0;

      const addHairCard = (pts, widthFn, shadeTint) => {
        const segs = pts.length - 1;
        const curve = new THREE.CatmullRomCurve3(pts);
        const samples = segs * 2;
        const sampled = curve.getPoints(samples);
        const tangs = [];
        for (let i = 0; i <= samples; i++) {
          const prev = sampled[Math.max(0, i - 1)];
          const next = sampled[Math.min(samples, i + 1)];
          tangs.push(next.clone().sub(prev).normalize());
        }
        const col = new THREE.Color(shadeTint);
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          const p = sampled[i];
          const rad = new THREE.Vector3(p.x - headCx, (p.y - headCy) * 0.25, p.z - headCz).normalize();
          let side = new THREE.Vector3().crossVectors(tangs[i], rad);
          if (side.lengthSq() < 1e-5) side.set(1, 0, 0);
          side.normalize();
          const hw = widthFn(t) * 0.5;
          const archOut = Math.max(0, hw * 0.14);
          // 3 vertices across card width (left edge, slightly raised curved spine, right edge) for lush 3D volume
          const pL = p.clone().addScaledVector(side, -hw);
          const pM = p.clone().addScaledVector(rad, archOut);
          const pR = p.clone().addScaledVector(side, hw);
          cPos.push(pL.x, pL.y, pL.z, pM.x, pM.y, pM.z, pR.x, pR.y, pR.z);
          cUv.push(0, t, 0.5, t, 1, t);
          const darken = 0.80 + 0.28 * t;
          for (let k = 0; k < 3; k++) {
            cCol.push(Math.min(1, col.r * darken), Math.min(1, col.g * darken), Math.min(1, col.b * darken));
          }
        }
        for (let i = 0; i < samples; i++) {
          const r0 = vOff + i * 3;
          const r1 = r0 + 3;
          cIdx.push(r0, r1, r0 + 1, r1, r1 + 1, r0 + 1);
          cIdx.push(r0 + 1, r1 + 1, r0 + 2, r1 + 1, r1 + 2, r0 + 2);
        }
        vOff += (samples + 1) * 3;
      };

      // Neutral subtle luminance variation multipliers so material.color sets EXACT swatch hue (black..blonde..auburn)!
      const toneShades = isFemale
        ? [0xd8d3cd, 0xeee9e2, 0xc3bdb6, 0xf7f2ec, 0xb6b0a8]
        : [0xd2cdc7, 0xe8e3dc, 0xbdb7b0, 0xf0ebe5, 0xafa9a2];

      let hSeed = isFemale ? 9137 : 4519;
      const hrnd = () => { hSeed = (hSeed * 16807) % 2147483647; return (hSeed - 1) / 2147483646; };

      if (!isFemale) {
        // MALE: Layered short natural textured crop clearing ears & tapered at nape
        const rings = [
          { theta0: 0.14, n: 24, len: 0.058, w: 0.032, loft: 0.012 },
          { theta0: 0.36, n: 32, len: 0.056, w: 0.034, loft: 0.011 },
          { theta0: 0.62, n: 38, len: 0.050, w: 0.031, loft: 0.009 },
          { theta0: 0.90, n: 40, len: 0.042, w: 0.027, loft: 0.007 },
          { theta0: 1.18, n: 38, len: 0.034, w: 0.025, loft: 0.005 }
        ];
        let cardIdx = 0;
        for (const rg of rings) {
          for (let i = 0; i < rg.n; i++) {
            const phi = (i / rg.n) * Math.PI * 2 + (hrnd() - 0.5) * 0.10;
            const cosP = Math.cos(phi);
            const sinP = Math.sin(phi);
            const isFront = cosP > 0.25;
            const rootY = headCy + Math.cos(rg.theta0) * 0.090;
            // Skip lower front face & ears cleanly
            if (isFront && rg.theta0 > 0.88) continue;
            if (isOverEar(phi, rootY - 0.015) && rg.theta0 > 0.95) continue;

            const pts = [];
            const steps = 4;
            const sideBias = isFront ? 0.18 : (sinP >= 0 ? 0.06 : -0.06);
            const cardLen = rg.len * (0.86 + hrnd() * 0.28) * (isFront && rg.theta0 > 0.55 ? 0.78 : 1.0);
            for (let s = 0; s <= steps; s++) {
              const t = s / steps;
              const dTheta = isFront && rg.theta0 < 0.52 ? (t * 0.26) : (t * cardLen / 0.092);
              const th = Math.min(1.62, rg.theta0 + dTheta);
              const ph = phi + sideBias * t + (isFront ? 0.12 * t : 0);
              const dx = Math.sin(th) * Math.sin(ph);
              const dy = Math.cos(th);
              const dz = Math.sin(th) * Math.cos(ph);
              const sr = sampleHeadDirR(dx, dy, dz);
              const lift = rg.loft * (0.45 + 0.75 * Math.sin(t * Math.PI * 0.75));
              pts.push(new THREE.Vector3(headCx + dx * (sr + lift), headCy + dy * (sr + lift), headCz + dz * (sr + lift)));
            }
            addHairCard(pts, (t) => rg.w * (0.78 + 0.26 * Math.sin(t * Math.PI * 0.85)) * (1 - 0.35 * Math.pow(t, 2)), toneShades[cardIdx++ % toneShades.length]);
          }
        }
      } else {
        // FEMALE: Natural center-part layered hair sweeping cleanly behind visible ears & draping behind upper back/shoulders
        let cardIdx = 0;
        // 1) Richer crown & mid-layer framing strands parting cleanly around the midline
        const crownRows = [
          { partOff: 0.04, n: 30, len: 0.24, w: 0.038, loft: 0.012 },
          { partOff: 0.16, n: 36, len: 0.28, w: 0.042, loft: 0.011 },
          { partOff: 0.30, n: 36, len: 0.31, w: 0.044, loft: 0.009 }
        ];
        for (const cr of crownRows) {
          for (let i = 0; i < cr.n; i++) {
            const u = (i / cr.n) * Math.PI * 2;
            const phi = u + (hrnd() - 0.5) * 0.08;
            const cosP = Math.cos(phi);
            const sinP = Math.sin(phi);
            // Parting split keeps face, forehead & eyes 100% clear
            if (cosP > 0.62 && cr.partOff > 0.12) continue;
            const sgn = sinP >= 0 ? 1 : -1;
            const isFrontSweep = cosP > 0.15;
            const targetLen = (isFrontSweep ? 0.175 : cr.len) * (0.90 + hrnd() * 0.22);
            const pts = [];
            const steps = 6;
            for (let s = 0; s <= steps; s++) {
              const t = s / steps;
              // Sweep front strands laterally & posteriorly BEHIND visible ears
              const sweepPhi = isFrontSweep
                ? phi + sgn * (0.58 * _smoothstep(0.08, 0.72, t) + 0.18 * t)
                : phi + sgn * (0.10 * Math.sin(t * Math.PI));
              const dropY = t * targetLen;
              if (t < 0.36) {
                const th = cr.partOff + (t / 0.36) * 1.18;
                const dx = Math.sin(th) * Math.sin(sweepPhi);
                const dy = Math.cos(th);
                const dz = Math.sin(th) * Math.cos(sweepPhi);
                const sr = sampleHeadDirR(dx, dy, dz);
                const lift = cr.loft * (0.5 + 0.65 * Math.sin(t * Math.PI));
                let px = headCx + dx * (sr + lift);
                let py = headCy + dy * (sr + lift);
                let pz = headCz + dz * (sr + lift);
                // Pull slightly posterior around ear height so ears remain clearly visible
                if (Math.abs(px) > 0.068 && py > 1.56 && py < 1.63 && pz > -0.025) {
                  pz = -0.028 - (Math.abs(px) - 0.068) * 0.35;
                }
                pts.push(new THREE.Vector3(px, py, pz));
              } else {
                // Drape down over nape & upper back behind shoulder/back skin (NEVER clipping body!)
                const dFrac = (t - 0.36) / 0.64;
                const thEnd = 1.18 + cr.partOff;
                const baseDx = Math.sin(Math.min(1.55, thEnd)) * Math.sin(sweepPhi);
                const baseDz = Math.sin(Math.min(1.55, thEnd)) * Math.cos(sweepPhi);
                const sr0 = sampleHeadDirR(baseDx, 0, baseDz);
                // Spread smoothly across back width (-0.115..+0.115) & sweep behind neck
                const spreadX = baseDx * (sr0 + 0.008) * (1 + 0.42 * dFrac) + Math.sin(dFrac * Math.PI + i) * 0.006;
                const py = (headCy - 0.022) - dFrac * Math.max(0.11, dropY * 0.88);
                let pz = Math.min(-0.048, headCz + baseDz * (sr0 + 0.008) - 0.032 * dFrac);
                const backZ = sampleBackSkinZ(spreadX, py);
                if (backZ !== null && pz > backZ - 0.011) {
                  pz = backZ - 0.011;
                }
                pts.push(new THREE.Vector3(spreadX, py, pz));
              }
            }
            addHairCard(pts, (t) => cr.w * (0.82 + 0.25 * Math.sin(t * Math.PI)) * (1 - 0.28 * Math.pow(t, 2)), toneShades[cardIdx++ % toneShades.length]);
          }
        }

        // 2) Full posterior flowing nape & mid-back veil layers for lush natural volume from behind
        const backLayers = [
          { y0: 1.592, count: 26, len: 0.27, w: 0.046 },
          { y0: 1.558, count: 28, len: 0.25, w: 0.048 },
          { y0: 1.525, count: 22, len: 0.21, w: 0.044 }
        ];
        for (const bl of backLayers) {
          for (let i = 0; i < bl.count; i++) {
            const u = (i / (bl.count - 1)) * 2 - 1; // [-1..1] across back of head
            const x0 = u * 0.072;
            const pts = [];
            const steps = 5;
            for (let s = 0; s <= steps; s++) {
              const t = s / steps;
              const px = x0 * (1 + 0.55 * t) + Math.sin(t * Math.PI * 1.4 + i) * 0.005;
              const py = bl.y0 - t * bl.len * (0.90 + hrnd() * 0.20);
              const curveArch = 0.018 * (1 - u * u);
              let pz = headCz - 0.072 - curveArch - 0.036 * t;
              const backZ = sampleBackSkinZ(px, py);
              if (backZ !== null && pz > backZ - 0.010) {
                pz = backZ - 0.010;
              }
              pts.push(new THREE.Vector3(px, py, pz));
            }
            addHairCard(pts, (t) => bl.w * (0.85 + 0.20 * Math.sin(t * Math.PI)) * (1 - 0.30 * Math.pow(t, 2)), toneShades[cardIdx++ % toneShades.length]);
          }
        }
      }

      const hairCardsGeo = new THREE.BufferGeometry();
      hairCardsGeo.setAttribute('position', new THREE.Float32BufferAttribute(cPos, 3));
      hairCardsGeo.setAttribute('uv', new THREE.Float32BufferAttribute(cUv, 2));
      hairCardsGeo.setAttribute('color', new THREE.Float32BufferAttribute(cCol, 3));
      hairCardsGeo.setIndex(cIdx);
      hairCardsGeo.computeVertexNormals();
      pushDetail(createDetailMesh(hairCardsGeo, activeHairObj.hex, {
        roughness: isFemale ? 0.78 : 0.82,
        metalness: 0.0,
        map: hairTex.map,
        bumpMap: hairTex.bumpMap,
        bumpScale: 0.00055,
        alphaTest: 0.30,
        vertexColors: true,
        side: THREE.DoubleSide,
        depthWrite: true,
        skinRole: 'hair',
        hairPart: 'cards',
        renderOrder: 3.30
      }, sex, 'hair', isFemale ? 'Layered hair (female)' : 'Layered hair (male)'));
    }

    // ---------------------------------------------------------
    // 7) ANATOMICALLY COMPLETE 3D PERINEAL, ANAL & FEMALE EXTERNAL GENITALIA
    //    Samples the real inverted-U perineal arch roof from envMesh so every
    //    structure hugs the pelvic floor tightly with ZERO floating or gaps.
    //    Separate distinct meshes for:
    //      Female: Labia Majora (L/R), Labia Minora (L/R), Clitoral Hood,
    //              Clitoris, Vestibule, External Urethral Opening,
    //              Vaginal Opening (NOT merged!), Perineal Body,
    //              External Anal Sphincter & Anal Opening
    //      Male:   Perineal Body, External Anal Sphincter & Anal Opening
    // ---------------------------------------------------------
    const samplePerinealFloorY = (tx, tz, rad, yMinLim, yMaxLim) => {
      const r2 = rad * rad;
      const hits = [];
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y < yMinLim || y > yMaxLim) continue;
        const dx = pos.getX(i) - tx;
        const dz = pos.getZ(i) - tz;
        if (dx * dx + dz * dz <= r2) {
          hits.push(y);
        }
      }
      if (!hits.length) return null;
      // Upper quantile traces the true external perineal arch roof (ignores lower inner thigh walls!)
      hits.sort((a, b) => b - a);
      const skip = hits.length >= 12 ? 1 : 0;
      const take = Math.min(hits.length - skip, 4);
      let ySum = 0;
      for (let k = skip; k < skip + take; k++) ySum += hits[k];
      return ySum / take;
    };

    const yMinP = 0.73;
    const yMaxP = isFemale ? 0.818 : 0.855;
    const analZ = isFemale ? -0.060 : -0.056;
    const anchorAnalY = samplePerinealFloorY(0, analZ, 0.0085, yMinP, yMaxP);
    const anchorMidY = isFemale ? samplePerinealFloorY(0, 0.018, 0.0085, yMinP, yMaxP) : anchorAnalY;

    // Smooth roof query with safe fallback to measured midline anchor
    const roofAt = (wx, wz, fallbackY) => {
      const s = samplePerinealFloorY(wx, wz, 0.0075, yMinP, yMaxP);
      if (s === null) return fallbackY;
      return Math.max(fallbackY - 0.024, Math.min(fallbackY + 0.026, s));
    };

    // Build feathered perianal / vestibule / opening canvas textures once
    if (!buildExternalAnatomicalSkinDetails._perinealTex && typeof document !== 'undefined') {
      const sz = 256;
      const clamp01 = (val) => Math.max(0, Math.min(1, val));
      const mkCanvas = () => {
        const c = document.createElement('canvas');
        c.width = sz; c.height = sz;
        return c;
      };

      // 1) Anal sphincter feathered radial rugae skin skirt + bump
      const aC = mkCanvas(), abC = mkCanvas();
      const aCtx = aC.getContext('2d'), abCtx = abC.getContext('2d');
      const aImg = aCtx.createImageData(sz, sz), abImg = abCtx.createImageData(sz, sz);

      // 2) Smooth feathered vestibule mucosal base + soft fold bump
      const vC = mkCanvas(), vbC = mkCanvas();
      const vCtx = vC.getContext('2d'), vbCtx = vbC.getContext('2d');
      const vImg = vCtx.createImageData(sz, sz), vbImg = vbCtx.createImageData(sz, sz);

      // 3) Soft radial feathered oval opening (used independently for urethra, vagina & anus)
      const oC = mkCanvas();
      const oCtx = oC.getContext('2d');
      const oImg = oCtx.createImageData(sz, sz);

      for (let py = 0; py < sz; py++) {
        const v = (py / (sz - 1)) * 2 - 1;
        for (let px = 0; px < sz; px++) {
          const u = (px / (sz - 1)) * 2 - 1;
          const idx = (py * sz + px) * 4;

          // Anal rugae skirt
          const ra = Math.hypot(u, v * 0.90);
          const ang = Math.atan2(v, u);
          const rugae = 0.5 + 0.5 * Math.cos(ang * 16.0 + Math.sin(ang * 5.0) * 0.35);
          const rugaeBand = Math.exp(-Math.pow((ra - 0.40) / 0.24, 2));
          const fadeA = Math.pow(clamp01(1 - (ra - 0.28) / 0.68), 1.65);
          const lumA = Math.round(255 * clamp01(0.95 - Math.exp(-ra * ra * 2.8) * 0.22 + rugaeBand * (rugae - 0.5) * 0.14));
          aImg.data[idx] = lumA;
          aImg.data[idx + 1] = Math.round(lumA * 0.94);
          aImg.data[idx + 2] = Math.round(lumA * 0.93);
          aImg.data[idx + 3] = Math.round(255 * clamp01(fadeA * 0.88));
          const bA = Math.round(255 * clamp01(0.50 + rugaeBand * (rugae - 0.5) * 0.52));
          abImg.data[idx] = abImg.data[idx + 1] = abImg.data[idx + 2] = bA;
          abImg.data[idx + 3] = 255;

          // Vestibule mucosal lining
          const rv = Math.hypot(u * 1.15, v * 0.95);
          const fadeV = Math.pow(clamp01(1 - (rv - 0.22) / 0.72), 1.75);
          const seam = Math.exp(-Math.pow(u / 0.28, 2)) * Math.exp(-Math.pow(v / 0.78, 2.2));
          const lumV = Math.round(255 * clamp01(0.96 - seam * 0.18));
          vImg.data[idx] = lumV;
          vImg.data[idx + 1] = Math.round(lumV * 0.93);
          vImg.data[idx + 2] = Math.round(lumV * 0.94);
          vImg.data[idx + 3] = Math.round(255 * clamp01(fadeV * 0.86));
          const bV = Math.round(255 * clamp01(0.54 - seam * 0.18));
          vbImg.data[idx] = vbImg.data[idx + 1] = vbImg.data[idx + 2] = bV;
          vbImg.data[idx + 3] = 255;

          // Soft feathered mucosal opening
          const ro = Math.hypot(u, v);
          const fadeO = Math.pow(clamp01(1 - (ro - 0.12) / 0.82), 1.85);
          const lumO = Math.round(255 * clamp01(0.42 + 0.58 * ro * ro));
          oImg.data[idx] = lumO;
          oImg.data[idx + 1] = Math.round(lumO * 0.88);
          oImg.data[idx + 2] = Math.round(lumO * 0.89);
          oImg.data[idx + 3] = Math.round(255 * clamp01(fadeO * 0.94));
        }
      }

      aCtx.putImageData(aImg, 0, 0); abCtx.putImageData(abImg, 0, 0);
      vCtx.putImageData(vImg, 0, 0); vbCtx.putImageData(vbImg, 0, 0);
      oCtx.putImageData(oImg, 0, 0);

      const analMap = new THREE.CanvasTexture(aC); analMap.encoding = THREE.sRGBEncoding;
      const analBump = new THREE.CanvasTexture(abC);
      const vestMap = new THREE.CanvasTexture(vC); vestMap.encoding = THREE.sRGBEncoding;
      const vestBump = new THREE.CanvasTexture(vbC);
      const openMap = new THREE.CanvasTexture(oC); openMap.encoding = THREE.sRGBEncoding;
      buildExternalAnatomicalSkinDetails._perinealTex = { analMap, analBump, vestMap, vestBump, openMap };
    }
    const pTex = buildExternalAnatomicalSkinDetails._perinealTex || {};

    // Helper: conformal downward-facing (-Y) elliptical patch hugging the curved perineal arch
    const makeConformalPatch = (cx, cz, rx, rz, segX, segZ, baseFallbackY, offsetOut) => {
      if (baseFallbackY === null) return null;
      const verts = [], uvs = [], indices = [];
      const cols = segX + 1;
      for (let iz = 0; iz <= segZ; iz++) {
        const v = iz / segZ;
        const vn = v * 2 - 1;
        const wz = cz + vn * rz;
        for (let ix = 0; ix <= segX; ix++) {
          const u = ix / segX;
          const un = u * 2 - 1;
          const wx = cx + un * rx;
          const fb = baseFallbackY - 0.008 * (un * un) + 0.005 * Math.max(0, vn) * vn;
          const wy = roofAt(wx, wz, fb) - offsetOut;
          verts.push(wx, wy, wz);
          uvs.push(u, v);
        }
      }
      for (let iz = 0; iz < segZ; iz++) {
        for (let ix = 0; ix < segX; ix++) {
          const a = iz * cols + ix, b = a + 1, c = (iz + 1) * cols + ix, d = c + 1;
          indices.push(a, b, d, a, d, c);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Helper: watertight sculpted 3D anatomical fold tube flattened gently against the pelvic roof
    // (labia majora, labia minora, clitoral hood) with guaranteed outward winding & rounded closed end caps.
    const makeFoldTubeGeo = (ctrlPts, rxFn, ryFn, tubSegs, radSegs) => {
      const curve = new THREE.CatmullRomCurve3(ctrlPts);
      const verts = [], uvs = [], indices = [];
      const up = new THREE.Vector3(0, 1, 0);
      const ringCenters = [];
      let prevRight = null;

      // Helper to push one cross-section ring
      const pushRing = (p, right, norm, rx, ry, vCoord) => {
        ringCenters.push([p.x, p.y, p.z]);
        for (let j = 0; j <= radSegs; j++) {
          const th = (j / radSegs) * Math.PI * 2;
          const cx = Math.cos(th) * rx;
          const cy = Math.sin(th) * ry;
          verts.push(
            p.x + right.x * cx + norm.x * cy,
            p.y + right.y * cx + norm.y * cy,
            p.z + right.z * cx + norm.z * cy
          );
          uvs.push(j / radSegs, vCoord);
        }
      };

      // Build continuous right-handed orthonormal frame along curve (NEVER negate norm alone — preserves handedness!)
      const frames = [];
      for (let i = 0; i <= tubSegs; i++) {
        const t = i / tubSegs;
        const p = curve.getPoint(t);
        const tan = curve.getTangent(t).normalize();
        let right = new THREE.Vector3().crossVectors(up, tan);
        if (right.lengthSq() < 1e-6) {
          right = prevRight ? prevRight.clone() : new THREE.Vector3(1, 0, 0);
        } else {
          right.normalize();
        }
        if (prevRight && right.dot(prevRight) < 0) right.negate();
        prevRight = right.clone();
        // Right-handed triad: (right, norm, tan) with cross(right, norm) = +tan => norm = cross(tan, right)
        const norm = new THREE.Vector3().crossVectors(tan, right).normalize();
        frames.push({ p, tan, right, norm, rx: rxFn(t), ry: ryFn(t), t });
      }

      // Start rounded cap pole (pulled smoothly back along -tan)
      const f0 = frames[0];
      const capLen0 = Math.min(f0.rx, f0.ry) * 0.85;
      const startPoleIdx = verts.length / 3;
      verts.push(
        f0.p.x - f0.tan.x * capLen0,
        f0.p.y - f0.tan.y * capLen0,
        f0.p.z - f0.tan.z * capLen0
      );
      uvs.push(0.5, 0);

      const firstRingStart = verts.length / 3;
      const startMidP = f0.p.clone().addScaledVector(f0.tan, -capLen0 * 0.42);
      pushRing(startMidP, f0.right, f0.norm, f0.rx * 0.72, f0.ry * 0.72, 0.02);
      for (let i = 0; i <= tubSegs; i++) {
        const fr = frames[i];
        pushRing(fr.p, fr.right, fr.norm, fr.rx, fr.ry, fr.t);
      }
      const fL = frames[frames.length - 1];
      const capLenL = Math.min(fL.rx, fL.ry) * 0.85;
      const endMidP = fL.p.clone().addScaledVector(fL.tan, capLenL * 0.42);
      pushRing(endMidP, fL.right, fL.norm, fL.rx * 0.72, fL.ry * 0.72, 0.98);
      const endPoleIdx = verts.length / 3;
      verts.push(
        fL.p.x + fL.tan.x * capLenL,
        fL.p.y + fL.tan.y * capLenL,
        fL.p.z + fL.tan.z * capLenL
      );
      uvs.push(0.5, 1);

      const stride = radSegs + 1;
      const totalRings = ringCenters.length;

      // Guaranteed outward triangle emitter against local curve centerline
      const emitOut = (ia, ib, ic, cx, cy, cz) => {
        const ax = verts[ia * 3], ay = verts[ia * 3 + 1], az = verts[ia * 3 + 2];
        const bx = verts[ib * 3], by = verts[ib * 3 + 1], bz = verts[ib * 3 + 2];
        const ccx = verts[ic * 3], ccy = verts[ic * 3 + 1], ccz = verts[ic * 3 + 2];
        const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
        const e2x = ccx - ax, e2y = ccy - ay, e2z = ccz - az;
        const nx = e1y * e2z - e1z * e2y;
        const ny = e1z * e2x - e1x * e2z;
        const nz = e1x * e2y - e1y * e2x;
        const mx = (ax + bx + ccx) / 3 - cx;
        const my = (ay + by + ccy) / 3 - cy;
        const mz = (az + bz + ccz) / 3 - cz;
        if (nx * mx + ny * my + nz * mz >= 0) indices.push(ia, ib, ic);
        else indices.push(ia, ic, ib);
      };

      // Body tube rings
      for (let i = 0; i < totalRings - 1; i++) {
        const rA = ringCenters[i], rB = ringCenters[i + 1];
        const mcx = (rA[0] + rB[0]) * 0.5;
        const mcy = (rA[1] + rB[1]) * 0.5;
        const mcz = (rA[2] + rB[2]) * 0.5;
        for (let j = 0; j < radSegs; j++) {
          const a = firstRingStart + i * stride + j;
          const b = a + 1;
          const c = firstRingStart + (i + 1) * stride + j;
          const d = c + 1;
          emitOut(a, c, b, mcx, mcy, mcz);
          emitOut(b, c, d, mcx, mcy, mcz);
        }
      }

      // Watertight rounded start cap fan
      for (let j = 0; j < radSegs; j++) {
        const a = firstRingStart + j;
        const b = a + 1;
        emitOut(startPoleIdx, b, a, f0.p.x, f0.p.y, f0.p.z);
      }
      // Watertight rounded end cap fan
      const lastRingStart = firstRingStart + (totalRings - 1) * stride;
      for (let j = 0; j < radSegs; j++) {
        const a = lastRingStart + j;
        const b = a + 1;
        emitOut(endPoleIdx, a, b, fL.p.x, fL.p.y, fL.p.z);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Helper: sculpted 3D External Anal Sphincter collar with organic radial rugae folds
    const makeSphincterCollarGeo = (cx, cz, baseY, rxRing, rzRing, tubeR, segU, segV, rugaeAmp) => {
      const verts = [], uvs = [], indices = [];
      for (let i = 0; i <= segU; i++) {
        const u = i / segU;
        const phi = u * Math.PI * 2;
        const cP = Math.cos(phi), sP = Math.sin(phi);
        const rugae = Math.cos(phi * 16.0 + Math.sin(phi * 5.0) * 0.35);
        const localR = tubeR * (1 + rugaeAmp * rugae);
        const ringX = cx + cP * rxRing;
        const ringZ = cz + sP * rzRing;
        const ringY = roofAt(ringX, ringZ, baseY) - 0.0005;
        for (let j = 0; j <= segV; j++) {
          const v = j / segV;
          const th = v * Math.PI * 2;
          const cT = Math.cos(th), sT = Math.sin(th);
          const wx = ringX + cP * cT * localR;
          const wz = ringZ + sP * cT * (localR * 1.12);
          // Compress upper half gently into skin roof so collar emerges organically without floating
          const wy = ringY + (sT < 0 ? sT * localR * 0.85 : sT * localR * 0.45);
          verts.push(wx, wy, wz);
          uvs.push(u, v);
        }
      }
      const stride = segV + 1;
      for (let i = 0; i < segU; i++) {
        for (let j = 0; j < segV; j++) {
          const a = i * stride + j, b = a + 1, c = (i + 1) * stride + j, d = c + 1;
          indices.push(a, b, c, b, d, c);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // --- A) EXTERNAL ANAL SPHINCTER, SKIRT & ANAL OPENING (Male & Female independently) ---
    if (anchorAnalY !== null) {
      const analSkirtGeo = makeConformalPatch(0, analZ, 0.0138, 0.0175, 16, 18, anchorAnalY, 0.00055);
      if (analSkirtGeo) {
        pushDetail(createDetailMesh(analSkirtGeo, palette.anal, {
          roughness: isFemale ? 0.58 : 0.60,
          metalness: 0.01,
          map: pTex.analMap || null,
          bumpMap: pTex.analBump || null,
          bumpScale: 0.0008,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
          sss: true,
          renderOrder: 2.74
        }, sex, 'anal', isFemale ? 'Perianal skin (female)' : 'Perianal skin (male)'));
      }
      const sphGeo = makeSphincterCollarGeo(
        0, analZ, anchorAnalY,
        isFemale ? 0.0052 : 0.0050,
        isFemale ? 0.0064 : 0.0061,
        isFemale ? 0.0022 : 0.0021,
        36, 14, 0.22
      );
      pushDetail(createDetailMesh(sphGeo, palette['anal-sphincter'], {
        roughness: 0.55,
        metalness: 0.01,
        bumpMap: pTex.analBump || null,
        bumpScale: 0.0005,
        side: THREE.DoubleSide,
        sss: true,
        renderOrder: 2.76
      }, sex, 'anal-sphincter', isFemale ? 'External anal sphincter (female)' : 'External anal sphincter (male)'));

      const analOpenGeo = makeConformalPatch(0, analZ, 0.0034, 0.0044, 14, 14, anchorAnalY, 0.00062);
      if (analOpenGeo) {
        pushDetail(createDetailMesh(analOpenGeo, palette['anal-opening'], {
          roughness: 0.78,
          metalness: 0.0,
          map: pTex.openMap || null,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
          renderOrder: 2.78
        }, sex, 'anal-opening', isFemale ? 'Anal opening (female)' : 'Anal opening (male)'));
      }

      // Smooth perineal body skin bridge connecting posterior fourchette/scrotum base to anal verge
      const perinZ = isFemale ? -0.030 : -0.032;
      const perinGeo = makeConformalPatch(0, perinZ, 0.0125, isFemale ? 0.022 : 0.018, 12, 14, anchorAnalY, 0.00042);
      if (perinGeo) {
        pushDetail(createDetailMesh(perinGeo, palette.perineum, {
          roughness: 0.62,
          metalness: 0.0,
          map: pTex.vestMap || null,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
          sss: true,
          renderOrder: 2.73
        }, sex, 'perineum', isFemale ? 'Perineal body (female)' : 'Perineal body (male)'));
      }
    }

    // --- B) ANATOMICALLY ACCURATE MULTI-PART FEMALE EXTERNAL GENITALIA ---
    if (isFemale && anchorMidY !== null) {
      // 1) Vestibule mucosal lining
      const vestGeo = makeConformalPatch(0, 0.019, 0.0095, 0.0265, 16, 22, anchorMidY, 0.00055);
      if (vestGeo) {
        pushDetail(createDetailMesh(vestGeo, palette.vestibule, {
          roughness: 0.44,
          metalness: 0.02,
          map: pTex.vestMap || null,
          bumpMap: pTex.vestBump || null,
          bumpScale: 0.0006,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
          sss: true,
          renderOrder: 2.74
        }, sex, 'vestibule', 'Vulvar vestibule'));
      }

      // 2) Bilateral Labia Majora (subtle natural organic asymmetry, blending seamlessly into mons & fourchette)
      for (const sgn of [-1, 1]) {
        const isL = sgn > 0;
        const ptsMaj = [
          new THREE.Vector3(sgn * 0.0045, roofAt(sgn * 0.0045, 0.056, anchorMidY + 0.018) - 0.0008, 0.056),
          new THREE.Vector3(sgn * (isL ? 0.0112 : 0.0116), roofAt(sgn * 0.0114, 0.040, anchorMidY + 0.008) - 0.0012, 0.040),
          new THREE.Vector3(sgn * (isL ? 0.0132 : 0.0135), roofAt(sgn * 0.0133, 0.020, anchorMidY) - 0.0014, 0.020),
          new THREE.Vector3(sgn * 0.0108, roofAt(sgn * 0.0108, 0.000, anchorMidY - 0.005) - 0.0012, 0.000),
          new THREE.Vector3(sgn * 0.0038, roofAt(sgn * 0.0038, isL ? -0.0125 : -0.0118, anchorMidY - 0.007) - 0.0006, isL ? -0.0125 : -0.0118)
        ];
        const majGeo = makeFoldTubeGeo(
          ptsMaj,
          (t) => 0.0042 + 0.0036 * Math.sin(Math.pow(t, 0.92) * Math.PI),
          (t) => 0.0024 + 0.0022 * Math.sin(t * Math.PI),
          28, 16
        );
        pushDetail(createDetailMesh(majGeo, palette['labia-majora'], {
          roughness: 0.58,
          metalness: 0.01,
          sss: true,
          renderOrder: 2.75
        }, sex, 'labia-majora', isL ? 'Labium majus (left)' : 'Labium majus (right)'));
      }

      // 3) Bilateral Labia Minora (thinner delicate mucosal folds converging into clitoral hood & fourchette)
      for (const sgn of [-1, 1]) {
        const isL = sgn > 0;
        const ptsMin = [
          new THREE.Vector3(sgn * 0.0022, roofAt(sgn * 0.0022, 0.041, anchorMidY + 0.009) - 0.0014, 0.041),
          new THREE.Vector3(sgn * (isL ? 0.0062 : 0.0059), roofAt(sgn * 0.0060, 0.030, anchorMidY + 0.004) - 0.0018, 0.030),
          new THREE.Vector3(sgn * (isL ? 0.0074 : 0.0070), roofAt(sgn * 0.0072, 0.016, anchorMidY - 0.002) - 0.0019, 0.016),
          new THREE.Vector3(sgn * 0.0055, roofAt(sgn * 0.0055, 0.002, anchorMidY - 0.006) - 0.0015, 0.002),
          new THREE.Vector3(sgn * 0.0016, roofAt(sgn * 0.0016, -0.0065, anchorMidY - 0.007) - 0.0009, -0.0065)
        ];
        const minGeo = makeFoldTubeGeo(
          ptsMin,
          (t) => 0.0013 + 0.0012 * Math.sin(t * Math.PI),
          (t) => 0.0018 + 0.0018 * Math.sin(Math.pow(t, 0.85) * Math.PI),
          24, 12
        );
        pushDetail(createDetailMesh(minGeo, palette['labia-minora'], {
          roughness: 0.44,
          metalness: 0.02,
          sss: true,
          renderOrder: 2.77
        }, sex, 'labia-minora', isL ? 'Labium minus (left)' : 'Labium minus (right)'));
      }

      // 4) Clitoral Hood (Prepuce) — soft horseshoe arch framing the anterior clitoris
      const hoodPts = [
        new THREE.Vector3(-0.0048, roofAt(-0.0048, 0.035, anchorMidY + 0.006) - 0.0016, 0.035),
        new THREE.Vector3(-0.0036, roofAt(-0.0036, 0.041, anchorMidY + 0.009) - 0.0021, 0.041),
        new THREE.Vector3(0.0, roofAt(0.0, 0.0445, anchorMidY + 0.011) - 0.0024, 0.0445),
        new THREE.Vector3(0.0036, roofAt(0.0036, 0.041, anchorMidY + 0.009) - 0.0021, 0.041),
        new THREE.Vector3(0.0048, roofAt(0.0048, 0.035, anchorMidY + 0.006) - 0.0016, 0.035)
      ];
      const hoodGeo = makeFoldTubeGeo(
        hoodPts,
        (t) => 0.0013 + 0.0010 * Math.sin(t * Math.PI),
        (t) => 0.0014 + 0.0011 * Math.sin(t * Math.PI),
        18, 12
      );
      pushDetail(createDetailMesh(hoodGeo, palette['labia-minora'], {
        roughness: 0.46,
        metalness: 0.02,
        sss: true,
        renderOrder: 2.78
      }, sex, 'labia-minora', 'Clitoral hood (prepuce)'));

      // 5) Clitoris (Glans clitoridis) — small rounded tubercle nestled neatly beneath hood
      const clitZ = 0.0385;
      const clitY = roofAt(0, clitZ, anchorMidY + 0.007) - 0.0018;
      const clitGeo = new THREE.SphereGeometry(0.0024, 16, 12);
      clitGeo.scale(0.90, 0.80, 1.15);
      const clitMesh = createDetailMesh(clitGeo, palette.clitoris, {
        roughness: 0.38,
        metalness: 0.02,
        sss: true,
        renderOrder: 2.79
      }, sex, 'clitoris', 'Clitoris (glans clitoridis)');
      clitMesh.position.set(0, clitY, clitZ);
      pushDetail(clitMesh);

      // 6) External Urethral Opening — DISTINCT anterior elliptical orifice (z=+0.025)
      //    Separated from vaginal opening (z=+0.007) by a real visible ~6mm tissue bridge!
      const urethraGeo = makeConformalPatch(0, 0.025, 0.0017, 0.0024, 12, 12, anchorMidY + 0.001, 0.00068);
      if (urethraGeo) {
        pushDetail(createDetailMesh(urethraGeo, palette['urethral-opening'], {
          roughness: 0.72,
          metalness: 0.0,
          map: pTex.openMap || null,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -3,
          renderOrder: 2.80
        }, sex, 'urethral-opening', 'External urethral opening'));
      }

      // 7) Vaginal Opening (Introitus) — DISTINCT posterior oval orifice (z=+0.0065),
      //    tucked neatly up against the vestibule roof so no dark slit peeks between front thighs
      const vaginaOpenGeo = makeConformalPatch(0, 0.0065, 0.0044, 0.0078, 16, 16, anchorMidY - 0.003, 0.00072);
      if (vaginaOpenGeo) {
        pushDetail(createDetailMesh(vaginaOpenGeo, palette['vaginal-opening'], {
          roughness: 0.76,
          metalness: 0.0,
          map: pTex.openMap || null,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -3,
          renderOrder: 2.80
        }, sex, 'vaginal-opening', 'Vaginal opening (introitus)'));
      }
    }

    return created;
  }

  // Ultra-smooth, C2-continuous whole-body slender feminine sculpt for NIH VH_F skin & hypodermis.
  // Designed as ONE flowing anatomical curve (NO stacked box bands with gap ledges!) eliminating:
  // - the horizontal shelf above the outer thighs/hips (y=0.84..0.92)
  // - the pointy cone breasts & lower-breast horizontal ledge
  // - cryosection scan ripples & uneven abdominal contour
  function applyFemaleSkinContour(geometry, skinRole) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return;
    const pos = geometry.attributes.position;
    const count = pos.count;
    const isEnvelope = skinRole === 'envelope';
    const smoothMask = isEnvelope ? new Float32Array(count) : null;
    let modified = false;

    for (let i = 0; i < count; i++) {
      let x = pos.getX(i);
      const y = pos.getY(i);
      let z = pos.getZ(i);
      const absX = Math.abs(x);
      let changed = false;
      let sW = 0;

      // 1) Continuous flat-natural anterior abdominal reduction (smooth wide bell spanning y=0.80..1.20 — zero belly ridge!)
      if (z > 0.025 && absX < 0.185 && y > 0.78 && y < 1.24) {
        const yW = _bandWeight(y, 0.90, 1.11, 0.115);
        const xW = 1 - _smoothstep(0.068, 0.180, absX);
        const zW = _smoothstep(0.025, 0.135, z);
        const w = yW * xW * zW;
        const shift = 0.030 * w;
        if (shift > 0.0001) {
          z -= shift;
          sW = Math.max(sW, w * 0.9);
          changed = true;
        }
      }

      // 2) SINGLE continuous graceful lateral silhouette (shoulder -> waist -> hip -> outer thigh -> calf!)
      //    Uses C2-continuous armGuard (NO binary cutoff!) so ZERO edges tear near hanging hands/wrists/thighs!
      if (y > 0.20 && y < 1.44 && absX > 0.050 && absX < 0.228) {
        const armMinX = 0.184 - Math.max(0, y - 0.94) * 0.16;
        const armGuard = 1 - (
          _smoothstep(armMinX, armMinX + 0.020, absX) *
          _bandWeight(y, 0.69, 1.18, 0.055) *
          _smoothstep(-0.048, -0.020, z)
        );
        if (armGuard > 0.001) {
          // Smooth overlapping C2 profiles along Y
          const shW = _bandWeight(y, 1.33, 1.41, 0.055) * _smoothstep(0.160, 0.215, absX);
          const waistW = _bandWeight(y, 0.97, 1.13, 0.095) * _smoothstep(0.055, 0.132, absX) * (1 - _smoothstep(0.172, 0.196, absX));
          // Continuous outer-hip-to-mid-thigh taper spanning y=0.46..0.98 smoothly!
          const hipThighW = _bandWeight(y, 0.56, 0.88, 0.115) * _smoothstep(0.090, 0.155, absX) * (1 - _smoothstep(0.198, 0.222, absX));
          const inPull = (0.009 * shW + 0.0155 * waistW + 0.0175 * hipThighW) * armGuard;
          if (inPull > 0.0001) {
            x -= Math.sign(x) * inPull;
            sW = Math.max(sW, Math.min(1, (shW + waistW + hipThighW) * armGuard));
            changed = true;
          }
        }
      }

      // 3) Smooth proportional anterior thigh & calf refinement (no hard absX jumps!)
      if (absX < 0.205 && y > 0.15 && y < 0.86) {
        const thighBand = _bandWeight(y, 0.54, 0.80, 0.095);
        const calfBand = _bandWeight(y, 0.20, 0.42, 0.075);
        const fZ = _smoothstep(0.024, 0.092, z);
        if (thighBand > 0 && fZ > 0) {
          const w = thighBand * fZ;
          z -= 0.0105 * w;
          sW = Math.max(sW, w * 0.85);
          changed = true;
        }
        if (calfBand > 0) {
          const calfX = _smoothstep(0.028, 0.072, absX);
          if (calfX > 0.001) {
            const cxL = Math.sign(x) * 0.082;
            const w = calfBand * calfX;
            x += (cxL - x) * (0.085 * w);
            sW = Math.max(sW, w * 0.85);
            changed = true;
          }
        }
      }

      // 4) Smooth slender upper arm refinement strictly inside hanging arm
      if (y > 0.94 && y < 1.24) {
        const armMinX = 0.206 - (y - 0.94) * 0.15;
        const armX = _smoothstep(armMinX, armMinX + 0.028, absX);
        const armY = _bandWeight(y, 0.98, 1.18, 0.055);
        const w = armX * armY;
        if (w > 0.001) {
          const cxA = Math.sign(x) * 0.244;
          const czA = -0.012;
          x = cxA + (x - cxA) * (1 - 0.075 * w);
          z = czA + (z - czA) * (1 - 0.060 * w);
          sW = Math.max(sW, w * 0.85);
          changed = true;
        }
      }

      // 5) Soft, broad, naturally rounded teardrop breasts (ZERO pointy cone profile or lower crease ledge!)
      if (isEnvelope && z > 0.060 && y > 1.125 && y < 1.360 && absX > 0.010 && absX < 0.195) {
        const bx = (absX - 0.094) / 0.070;
        const by = (y - 1.224) / 0.076;
        const slopeMod = y < 1.224 ? 1.02 : 0.84;
        const r2 = bx * bx + (by * slopeMod) * (by * slopeMod);
        if (r2 < 2.6) {
          const zFade = _smoothstep(0.060, 0.125, z);
          // Broad super-smooth cosine-bell dome reads naturally rounded from front AND side views!
          const bell = Math.exp(-r2 * 0.88);
          const dome = 0.0155 * zFade * bell * bell;
          z += dome;
          // Gently soften lower transition into ribcage (no harsh shelf!)
          const nearNip = Math.exp(-Math.pow((absX - 0.097) / 0.026, 2) - Math.pow((y - 1.224) / 0.026, 2));
          sW = Math.max(sW, zFade * 0.85 * (1 - nearNip * 0.72));
          changed = true;
        }
      }

      // Broad ambient cryosection ripple smoothing across torso/back/glutes/hips/thighs/calves/arms
      // (strictly protects face, hands, feet & perineal arch roof via smooth transitions!)
      if (isEnvelope && y > 0.17 && y < 1.44) {
        const notPerin = (y > 0.83 || y < 0.73 || absX > 0.038) ? 1.0 : 0.0;
        const notNip = (Math.abs(y - 1.224) > 0.032 || Math.abs(absX - 0.097) > 0.032) ? 1.0 : 0.25;
        const notHand = 1 - (_bandWeight(y, 0.68, 0.90, 0.030) * _smoothstep(0.188, 0.212, absX) * _smoothstep(-0.044, -0.020, z));
        const baseW = 0.62 * _bandWeight(y, 0.22, 1.38, 0.06) * notPerin * notNip * notHand;
        if (baseW > sW) sW = baseW;
      }

      if (smoothMask) smoothMask[i] = sW;
      if (changed) {
        pos.setXYZ(i, x, y, z);
        modified = true;
      }
    }

    // 5-pass volume-preserving Taubin smoothing (lambda=+0.42, mu=-0.44)
    // Erases fine cryosection scan wrinkles & subtle hip/breast steps with ZERO shrinkage!
    if (isEnvelope && geometry.index) {
      const idx = geometry.index;
      const triCount = Math.floor(idx.count / 3);
      const activeList = [];
      const activeFlag = new Uint8Array(count);
      for (let i = 0; i < count; i++) {
        if (smoothMask[i] > 0.02) { activeFlag[i] = 1; activeList.push(i); }
      }
      if (activeList.length > 0) {
        const nbrSumX = new Float32Array(count);
        const nbrSumY = new Float32Array(count);
        const nbrSumZ = new Float32Array(count);
        const nbrCnt = new Uint16Array(count);
        const taubinStep = (alpha) => {
          for (let k = 0; k < activeList.length; k++) {
            const v = activeList[k];
            nbrSumX[v] = 0; nbrSumY[v] = 0; nbrSumZ[v] = 0; nbrCnt[v] = 0;
          }
          for (let t = 0; t < triCount; t++) {
            const a = idx.getX(t * 3), b = idx.getX(t * 3 + 1), c = idx.getX(t * 3 + 2);
            const ax = pos.getX(a), ay = pos.getY(a), az = pos.getZ(a);
            const bx = pos.getX(b), by = pos.getY(b), bz = pos.getZ(b);
            const cx = pos.getX(c), cy = pos.getY(c), cz = pos.getZ(c);
            if (activeFlag[a]) { nbrSumX[a] += bx + cx; nbrSumY[a] += by + cy; nbrSumZ[a] += bz + cz; nbrCnt[a] += 2; }
            if (activeFlag[b]) { nbrSumX[b] += ax + cx; nbrSumY[b] += ay + cy; nbrSumZ[b] += az + cz; nbrCnt[b] += 2; }
            if (activeFlag[c]) { nbrSumX[c] += ax + bx; nbrSumY[c] += ay + by; nbrSumZ[c] += az + bz; nbrCnt[c] += 2; }
          }
          for (let k = 0; k < activeList.length; k++) {
            const v = activeList[k];
            const cnt = nbrCnt[v];
            if (!cnt) continue;
            const px = pos.getX(v), py = pos.getY(v), pz = pos.getZ(v);
            const inv = 1 / cnt;
            const w = alpha * smoothMask[v];
            pos.setXYZ(v,
              px + (nbrSumX[v] * inv - px) * w,
              py + (nbrSumY[v] * inv - py) * w,
              pz + (nbrSumZ[v] * inv - pz) * w
            );
          }
        };
        for (let iter = 0; iter < 5; iter++) {
          taubinStep(0.42);
          taubinStep(-0.44);
        }
        modified = true;
      }
    }

    if (modified) {
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
    }
  }

  // Deterministic subtle per-part shade variation so neighboring bones, muscles, nerves & organs read clearly apart
  function applyPartShadeVariance(baseHex, normName, layerId) {
    if (!normName || layerId === 'skin') return baseHex;
    let h = 2166136261;
    for (let i = 0; i < normName.length; i++) {
      h ^= normName.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const n = ((h >>> 0) % 1000) / 1000; // [0..1]
    const span =
      layerId === 'skeletal' ? 0.11 :
      layerId === 'muscular' ? 0.14 :
      layerId === 'nervous' ? 0.12 :
      layerId === 'cardiovascular' ? 0.12 :
      layerId === 'vessels' ? 0.12 :
      layerId === 'ligaments' ? 0.09 :
      0.10;
    const factor = 1 + (n - 0.5) * span;
    const r = Math.min(255, Math.max(0, Math.round(((baseHex >> 16) & 255) * factor)));
    const g = Math.min(255, Math.max(0, Math.round(((baseHex >> 8) & 255) * (factor + (n - 0.5) * 0.025))));
    const b = Math.min(255, Math.max(0, Math.round((baseHex & 255) * (factor - (n - 0.5) * 0.02))));
    return (r << 16) | (g << 8) | b;
  }

  function getMuscleBumpTexture() {
    if (cachedMuscleBumpTex || typeof THREE === 'undefined') return cachedMuscleBumpTex;
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(size, size);
    const d = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const fiber = Math.sin(x * 1.15 + Math.sin(y * 0.14) * 1.4) * 0.65 + Math.sin(x * 2.6) * 0.35;
        const v = Math.max(0, Math.min(255, Math.round(128 + fiber * 58)));
        const idx = (y * size + x) * 4;
        d[idx] = d[idx + 1] = d[idx + 2] = v;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    cachedMuscleBumpTex = new THREE.CanvasTexture(canvas);
    cachedMuscleBumpTex.wrapS = cachedMuscleBumpTex.wrapT = THREE.RepeatWrapping;
    cachedMuscleBumpTex.repeat.set(3, 6);
    return cachedMuscleBumpTex;
  }

  // Verified Anthropometric Female Calibration Field (0 violations vs female_skin.glb)
  function _smoothstep(e0, e1, x) {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }
  function _bandWeight(y, lo, hi, margin) {
    return _smoothstep(lo - margin, lo, y) * (1 - _smoothstep(hi, hi + margin, y));
  }
  function applyFemaleCalibrationToGeometry(geometry, layerId) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return geometry;
    const pos = geometry.attributes.position;
    const count = pos.count;
    for (let i = 0; i < count; i++) {
      let nx = pos.getX(i);
      const ny = pos.getY(i);
      let nz = pos.getZ(i);
      const absX = Math.abs(nx);

      // 1) Shoulders, Upper Ribcage & Thorax — female biacromial breadth & ribcage profile
      const shoulderW = _bandWeight(ny, 1.24, 1.41, 0.11);
      const ribW = _bandWeight(ny, 1.06, 1.36, 0.10);
      if (layerId === 'organs' || layerId === 'cardiovascular' || layerId === 'vessels' || layerId === 'endocrine') {
        nx *= (1 - 0.035 * ribW);
        nz *= (1 - 0.022 * ribW);
      } else {
        nx *= (1 - 0.030 * ribW - 0.014 * shoulderW);
        nz *= (1 - 0.022 * ribW);
      }

      // 1b) Upper sternum / manubrium anterior clearance inside HuBMAP HRA v1.5 female_skin.glb (clears -5mm raw poke by +3.8mm)
      const sternumMask = (1 - _smoothstep(0.035, 0.075, absX)) * _bandWeight(ny, 1.24, 1.41, 0.05) * _smoothstep(0.03, 0.065, nz);
      if (sternumMask > 0 && layerId !== 'organs') {
        nz -= 0.013 * sternumMask;
      }

      // 2) Forearms / Wrists / Hands — clean female slender proportion aligned to HuBMAP HRA v1.5 female_skin.glb
      const armRegion = _smoothstep(0.155, 0.205, absX);
      if (armRegion > 0 && layerId !== 'organs' && layerId !== 'endocrine') {
        const sgn = Math.sign(nx);
        const forearmBand = _bandWeight(ny, 0.88, 1.16, 0.06);
        if (forearmBand > 0) {
          const cxF = sgn * 0.240;
          const czF = -0.015;
          nx = cxF + (nx - cxF) * (1 - 0.14 * armRegion * forearmBand);
          nz = czF + (nz - czF) * (1 - 0.12 * armRegion * forearmBand);
        }
        const deltoidBand = _bandWeight(ny, 1.30, 1.43, 0.06);
        if (deltoidBand > 0) nx -= sgn * (0.004 * armRegion * deltoidBand);

        // Exact measured female hand/finger alignment to HuBMAP HRA v1.5 palm slope & narrower breadth
        const handW = (1 - _smoothstep(0.84, 0.92, ny)) * _smoothstep(0.19, 0.22, absX);
        if (handW > 0) {
          const wx = sgn * 0.258;
          const wy = 0.858;
          const wz = 0.036;
          const distT = _smoothstep(0.82, 0.74, ny);
          const zSlopeShift = (-0.010 * (1 - distT) + 0.008 * distT) * handW;
          nx = wx + (nx - wx) * (1 - 0.28 * handW) - sgn * 0.008 * handW;
          nz = wz + (nz - wz) * (1 - 0.26 * handW) + zSlopeShift;
          const handLenY = wy + (ny - wy) * (1 - 0.12 * handW);
          pos.setY(i, handLenY);
        }
      }

      // 3) Subtle Female Lumbar Lordosis (peaking L3-L4)
      const lordosisBand = _bandWeight(ny, 1.00, 1.15, 0.08);
      const trunkMask = 1 - _smoothstep(0.08, 0.16, absX);
      if (lordosisBand > 0 && trunkMask > 0) nz += 0.0045 * lordosisBand * trunkMask;

      // 4) True Female Hip / Femur Q-Angle aligning proximal femurs to wider NIH VH_F acetabula
      const legMask = 1 - _smoothstep(0.15, 0.22, absX);
      const qBand = _smoothstep(0.46, 0.85, ny) * (1 - _smoothstep(0.89, 0.98, ny));
      if (legMask > 0 && qBand > 0 && absX > 0.02 && layerId !== 'organs' && layerId !== 'reproductive') {
        nx += Math.sign(nx) * (0.011 * legMask * qBand);
      }

      // 4b) Anterior thigh, posterior knee/calf & asymmetric right-leg safety clearance inside female_skin.glb
      if (legMask > 0 && layerId !== 'organs' && layerId !== 'reproductive') {
        const thighFrontW = _bandWeight(ny, 0.68, 0.82, 0.05) * _smoothstep(0.03, 0.08, nz);
        if (thighFrontW > 0) nz -= 0.008 * legMask * thighFrontW;
        // Bilateral posterior calf / medial gastrocnemius & hamstring clearance
        const postLegW = _bandWeight(ny, 0.22, 0.56, 0.06) * _smoothstep(0.032, 0.082, -nz);
        if (postLegW > 0) nz += 0.016 * legMask * postLegW;
        // Bilateral lateral foot clearance matching sculpted slim Female toes (x=0.073..0.135)
        const absFootX = Math.abs(nx);
        if (absFootX > 0.095 && ny < 0.065) {
          const toeW = _smoothstep(0.095, 0.135, absFootX) * (1 - _smoothstep(0.035, 0.065, ny));
          nx -= Math.sign(nx) * 0.007 * toeW;
        }
        // Right knee/shin lateral stance alignment to female_skin medial edge (clears Gracilis.r @ x=-0.019, y=0.554)
        if (nx < -0.005 && ny > 0.06 && ny < 0.62) {
          const rLatW = _bandWeight(ny, 0.10, 0.56, 0.065) * _smoothstep(0.005, 0.035, -nx);
          nx -= 0.018 * rLatW;
        }
        // Right posterior knee/ankle & heel (Calcaneus.r -3.5mm) clearance
        if (nx < -0.015 && ny > 0.05 && ny < 0.58 && nz < -0.022) {
          const rLegW = _bandWeight(ny, 0.09, 0.52, 0.06) * _smoothstep(0.022, 0.075, -nz);
          nz += 0.012 * rLegW;
        }
        if (nx < -0.02 && ny < 0.065 && nz < -0.045) {
          const rHeelW = (1 - _smoothstep(0.035, 0.065, ny)) * _smoothstep(0.045, 0.085, -nz);
          nz += 0.010 * rHeelW;
        }
      }

      // 5) Cranium / Jaw gracile female softening + exact +14mm anterior shift (clears verified 7.7mm occipital/parietal back poke)
      const skullBand = _smoothstep(1.49, 1.55, ny);
      if (skullBand > 0) {
        nx *= (1 - 0.025 * skullBand);
        nz = nz * (1 - 0.020 * skullBand) + 0.014 * skullBand;
      }

      pos.setX(i, nx);
      pos.setZ(i, nz);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  }

  // Male hand/finger length & palm alignment inside BodyParts3D male_skin.glb (male_skin ends at y=0.725 vs Z-Anatomy y=0.699)
  function applyMaleHandConformityToGeometry(geometry, layerId) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return geometry;
    if (layerId === 'skin' || layerId === 'organs' || layerId === 'endocrine' || layerId === 'reproductive') return geometry;
    const pos = geometry.attributes.position;
    let modified = false;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const absX = Math.abs(x);
      if (absX < 0.205 || y > 0.885 || y < 0.68) continue;
      const sideW = _smoothstep(0.205, 0.230, absX);
      const wristW = 1 - _smoothstep(0.840, 0.885, y);
      const w = sideW * wristW;
      if (w <= 0) continue;
      const wy = 0.858;
      const targetY = wy + (y - wy) * 0.82;
      const ny = y + (targetY - y) * w;
      const sgn = Math.sign(x);
      const wx = sgn * 0.270;
      const targetX = wx + (x - wx) * 0.90;
      const nx = x + (targetX - x) * w;
      const targetZ = 0.052 + (z - 0.052) * 0.88;
      const nz = z + (targetZ - z) * w;
      pos.setXYZ(i, nx, ny, nz);
      modified = true;
    }
    if (modified) {
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
    }
    return geometry;
  }

  // Male anterior lower-abdominal / pelvic muscle clearance inside BodyParts3D male_skin.glb
  // (Resolves verified -2.2mm anterior muscle poke at y=0.88..1.00, z=0.1075 vs male_skin z=0.1053)
  function applyMalePelvicMuscleConformityToGeometry(geometry, layerId) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return geometry;
    if (layerId !== 'muscular' && layerId !== 'ligaments') return geometry;
    const pos = geometry.attributes.position;
    let modified = false;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const absX = Math.abs(x);
      if (y < 0.84 || y > 1.04 || absX > 0.145 || z < 0.055) continue;
      const yW = _bandWeight(y, 0.88, 0.99, 0.045);
      const xW = 1 - _smoothstep(0.095, 0.145, absX);
      const zW = _smoothstep(0.055, 0.098, z);
      const shift = 0.008 * yW * xW * zW;
      if (shift > 0.0001) {
        pos.setZ(i, z - shift);
        modified = true;
      }
    }
    if (modified) {
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
    }
    return geometry;
  }

  // Male external reproductive alignment inside BodyParts3D male_skin.glb penis & scrotum pouch
  // (Z-Anatomy external genitalia sit ~38-42mm lower & +10-21mm anterior than male_skin.glb cavity)
  function applyMaleReproConformityToGeometry(geometry, meshName) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position || !meshName) return geometry;
    const isTestisOrEpi = /testis|epididymis/i.test(meshName);
    const isGlans = /glans penis/i.test(meshName);
    const isShaft = /corpus (cavernosum|spongiosum) of penis|(deep|dorsal) artery of penis/i.test(meshName);
    const isDuctus = /ductus deferens/i.test(meshName);
    if (!isTestisOrEpi && !isGlans && !isShaft && !isDuctus) return geometry;

    const pos = geometry.attributes.position;
    const count = pos.count;
    for (let i = 0; i < count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      if (isTestisOrEpi) {
        const s = x >= 0 ? 1 : -1;
        x = s * 0.014 + (x - s * 0.020) * 0.58;
        y = 0.800 + (y - 0.742) * 0.68;
        z = 0.048 + (z - 0.056) * 0.62;
      } else if (isGlans) {
        x = x * 0.66;
        y = 0.805 + (y - 0.760) * 0.66;
        z = 0.091 + (z - 0.094) * 0.62;
      } else if (isShaft) {
        const t = Math.max(0, Math.min(1, (z - 0.015) / 0.075));
        const st = t * t * (3 - 2 * t);
        x = x * (1 - 0.34 * st);
        y = y + 0.044 * st;
        z = z - 0.006 * st;
      } else if (isDuctus) {
        const t = Math.max(0, Math.min(1, (0.835 - y) / 0.085));
        const st = t * t * (3 - 2 * t);
        x = x * (1 - 0.28 * st);
        y = y + 0.052 * st;
        z = z - 0.007 * st;
      }

      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  }

  // Exact per-sex anterior skin surface Z-heightmap cache (used ONLY to keep subcutaneous breast/adipose layers strictly inside outer skin)
  const skinFrontZCache = new Map();

  function getSkinFrontZSampler(sex) {
    if (skinFrontZCache.has(sex)) return skinFrontZCache.get(sex);
    const skinMeshes = layerMeshes.get('skin') || [];
    const env = skinMeshes.find((m) => m.userData && m.userData.skinRole === 'envelope' && (m.userData.sex || 'both') === sex);
    if (!env || !env.geometry || !env.geometry.attributes || !env.geometry.attributes.position) return null;

    const pos = env.geometry.attributes.position;
    const count = pos.count;
    const X0 = -0.22;
    const X1 = 0.22;
    const Y0 = 0.72;
    const Y1 = 1.48;
    const NX = 88;
    const NY = 152;
    const grid = new Float32Array(NX * NY);
    grid.fill(-99);

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (x < X0 || x > X1 || y < Y0 || y > Y1 || z < -0.02) continue;
      const gx = Math.floor(((x - X0) / (X1 - X0)) * (NX - 1));
      const gy = Math.floor(((y - Y0) / (Y1 - Y0)) * (NY - 1));
      const k = gy * NX + gx;
      if (z > grid[k]) grid[k] = z;
    }

    // Fill sparse interior holes from 3x3 neighbors
    const filled = new Float32Array(grid);
    for (let gy = 0; gy < NY; gy++) {
      for (let gx = 0; gx < NX; gx++) {
        const k = gy * NX + gx;
        if (grid[k] > -10) continue;
        let sum = 0;
        let cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const xx = gx + dx;
            const yy = gy + dy;
            if (xx < 0 || xx >= NX || yy < 0 || yy >= NY) continue;
            const v = grid[yy * NX + xx];
            if (v > -10) {
              sum += v;
              cnt++;
            }
          }
        }
        if (cnt > 0) filled[k] = sum / cnt;
      }
    }

    const sampleZ = function (x, y) {
      const fx = ((x - X0) / (X1 - X0)) * (NX - 1);
      const fy = ((y - Y0) / (Y1 - Y0)) * (NY - 1);
      if (fx < 0 || fx > NX - 1 || fy < 0 || fy > NY - 1) return null;
      const x0 = Math.max(0, Math.min(NX - 2, Math.floor(fx)));
      const y0 = Math.max(0, Math.min(NY - 2, Math.floor(fy)));
      const tx = Math.max(0, Math.min(1, fx - x0));
      const ty = Math.max(0, Math.min(1, fy - y0));
      const v00 = filled[y0 * NX + x0];
      const v10 = filled[y0 * NX + x0 + 1];
      const v01 = filled[(y0 + 1) * NX + x0];
      const v11 = filled[(y0 + 1) * NX + x0 + 1];
      let valid = 0;
      let minV = 99;
      if (v00 > -10) { valid++; if (v00 < minV) minV = v00; }
      if (v10 > -10) { valid++; if (v10 < minV) minV = v10; }
      if (v01 > -10) { valid++; if (v01 < minV) minV = v01; }
      if (v11 > -10) { valid++; if (v11 < minV) minV = v11; }
      if (valid === 0) return null;
      if (valid < 4) return minV;
      return (v00 * (1 - tx) + v10 * tx) * (1 - ty) + (v01 * (1 - tx) + v11 * tx) * ty;
    };

    skinFrontZCache.set(sex, sampleZ);
    return sampleZ;
  }

  function conformSubcutaneousMeshesToSkin(sex) {
    const sampleZ = getSkinFrontZSampler(sex);
    if (!sampleZ) return;

    const targetLayers = ['skin', 'reproductive'];
    for (const lid of targetLayers) {
      const meshes = layerMeshes.get(lid) || [];
      for (const m of meshes) {
        if (!m || !m.geometry || !m.userData) continue;
        if (m.userData.isSkinDepthPrePass || m.userData.skinRole === 'envelope') continue;
        if ((m.userData.sex || 'both') !== sex && m.userData.sex !== 'both') continue;
        if (m.userData.conformedToSkinSex === sex) continue;

        const name = m.userData.rawNodeName || m.name || '';
        const isHypo = m.userData.skinRole === 'hypodermis' || /subcutaneous_abdominal_adipose/i.test(name);
        const isBreastPad = /vh_f_.*(fat_|mammary_lobes|main_lactiferous|suspensory_ligaments)/i.test(name);
        const isNipple = /vh_f_.*(nipple|areola)/i.test(name);
        if (!isHypo && !isBreastPad && !isNipple) continue;

        const inset = isNipple ? 0.004 : (isHypo ? 0.009 : 0.008);
        const pos = m.geometry.attributes.position;
        if (!pos) continue;
        let modified = false;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const z = pos.getZ(i);
          const sz = sampleZ(x, y);
          if (sz !== null && z > sz - inset) {
            pos.setZ(i, sz - inset);
            modified = true;
          }
        }
        m.userData.conformedToSkinSex = sex;
        if (modified) {
          pos.needsUpdate = true;
          m.geometry.computeVertexNormals();
          m.geometry.computeBoundingBox();
          m.geometry.computeBoundingSphere();
        }
      }
    }
  }

  function getActiveSkinHex() {
    const tone = SKIN_TONES[state.skinTone] || SKIN_TONES.wheatish;
    return tone.hex;
  }

  // Photorealistic Medical Tissue Style Mapper
  function getTissueStyleForNode(layerId, meshName, defaultCfg, extraOpts) {
    const opts = extraOpts || {};

    if (layerId === 'skeletal') {
      if (/cartilage|costal/i.test(meshName)) return { color: 0xcbd5e1, roughness: 0.36, metalness: 0.04 };
      if (/teeth|tooth|incisor|canine|premolar|molar/i.test(meshName)) return { color: 0xf3eee2, roughness: 0.28, metalness: 0.05 };
      return { color: 0xded4b8, roughness: 0.56, metalness: 0.02 };
    }

    if (layerId === 'muscular') {
      return { color: 0x9e2b31, roughness: 0.54, metalness: 0.03 };
    }

    if (layerId === 'ligaments') {
      if (/tendon|aponeurosis|retinaculum/i.test(meshName)) return { color: 0xe0d8c4, roughness: 0.40 };
      if (/fascia|membrane|capsule/i.test(meshName)) return { color: 0xd9dce0, roughness: 0.46, transparent: true, opacity: 0.80 };
      return { color: 0xd9cfb4, roughness: 0.44 };
    }

    if (layerId === 'nervous') {
      if (/brain|cerebrum|cerebellum|pons|medulla|spinal cord|hypothalamus/i.test(meshName)) {
        return { color: 0xdab0b8, roughness: 0.44, metalness: 0.02 };
      }
      return { color: 0xd9c282, roughness: 0.42, metalness: 0.02 };
    }

    if (layerId === 'organs' || layerId === 'endocrine' || layerId === 'reproductive') {
      for (const rule of ORGAN_COLOR_RULES) {
        if (rule.match.test(meshName)) {
          return {
            color: rule.color,
            roughness: rule.roughness,
            transparent: Boolean(rule.transparent),
            opacity: rule.opacity !== undefined ? rule.opacity : 1.0
          };
        }
      }
      return { color: 0xc97b6d, roughness: 0.46 };
    }

    if (layerId === 'cardiovascular') {
      if (/(valve|leaflet)/i.test(meshName)) return { color: 0xe5dfd3, roughness: 0.28 };
      if (/(atrium|ventricle|papillary muscle)/i.test(meshName) && !/vein|artery/i.test(meshName)) {
        return { color: 0x8e1f2a, roughness: 0.34 };
      }
      if (/pulmonary trunk|pulmonary artery|(lobar|segmental|apical|basal|lingular|posterior|anterior|lateral|medial) artery of (right|left) lung/i.test(meshName)) {
        return { color: 0x324b9e, roughness: 0.34 };
      }
      if (/pulmonary vein|vein of (right|left) lung/i.test(meshName)) {
        return { color: 0xb02226, roughness: 0.32 };
      }
      if (/(vein|vena cava|sinus|venous)/i.test(meshName)) {
        return { color: 0x324b9e, roughness: 0.36 };
      }
      return { color: 0xb02226, roughness: 0.32 };
    }

    if (layerId === 'vessels') {
      if (/^Spleen$/i.test(meshName)) return { color: 0x5c2438, roughness: 0.38 };
      if (/thymus/i.test(meshName)) return { color: 0xc99c8c, roughness: 0.48 };
      if (/tonsil/i.test(meshName)) return { color: 0xc4606d, roughness: 0.44 };
      if (/node/i.test(meshName)) return { color: 0xc9a098, roughness: 0.42 };
      return { color: 0x7eb08a, roughness: 0.40, transparent: true, opacity: 0.80 };
    }

    if (layerId === 'skin') {
      if (opts.skinRole === 'hypodermis') {
        return { color: 0xfff6e0, roughness: 0.62 };
      }
      return { color: getActiveSkinHex(), roughness: 0.68, metalness: 0.01 };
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

  function mergeMeshesToSingleGeometry(entries) {
    if (window.AnatomySharedCore && window.AnatomySharedCore.mergeMeshesToSingleGeometry) {
      return window.AnatomySharedCore.mergeMeshesToSingleGeometry(entries);
    }
    if (!entries || !entries.length) return new THREE.BufferGeometry();

    // Fast path for single-mesh buckets (e.g., skin envelopes) with mirrored winding correction
    if (entries.length === 1) {
      const single = entries[0].srcMesh;
      const cloned = single.geometry.clone();
      const isMirrored = single.matrixWorld.determinant() < 0;
      cloned.applyMatrix4(single.matrixWorld);
      if (isMirrored) {
        if (cloned.index) {
          const idx = cloned.index.array;
          for (let k = 0; k + 2 < idx.length; k += 3) {
            const tmp = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = tmp;
          }
          cloned.index.needsUpdate = true;
        } else if (cloned.attributes && cloned.attributes.position) {
          for (const attr of Object.values(cloned.attributes)) {
            if (!attr || !attr.array || !attr.itemSize) continue;
            const arr = attr.array; const s = attr.itemSize;
            for (let t = 0; t + 2 < attr.count; t += 3) {
              const b1 = (t + 1) * s; const b2 = (t + 2) * s;
              for (let c = 0; c < s; c++) { const tp = arr[b1 + c]; arr[b1 + c] = arr[b2 + c]; arr[b2 + c] = tp; }
            }
            attr.needsUpdate = true;
          }
        }
      }
      if (!cloned.attributes.normal) cloned.computeVertexNormals();
      cloned.computeBoundingBox();
      cloned.computeBoundingSphere();
      return cloned;
    }

    // Bakes world matrix per entry, flips winding for negative-determinant mirrors, and merges cleanly
    const allIndexed = entries.every((e) => e.srcMesh.geometry && e.srcMesh.geometry.index);
    let totalVerts = 0;
    let totalIndices = 0;

    const prepared = entries.map((e) => {
      const geo = e.srcMesh.geometry;
      const g = allIndexed ? geo : (geo.index ? geo.toNonIndexed() : geo);
      const pos = g.attributes.position;
      const norm = g.attributes.normal;
      const isMirrored = e.srcMesh.matrixWorld.determinant() < 0;
      totalVerts += pos.count;
      if (allIndexed && g.index) totalIndices += g.index.count;
      return { g, pos, norm, isMirrored, matWorld: e.srcMesh.matrixWorld, tempConverted: !allIndexed && geo.index };
    });

    const mergedPos = new Float32Array(totalVerts * 3);
    const mergedNorm = new Float32Array(totalVerts * 3);
    const mergedIdx = allIndexed ? (totalVerts > 65535 ? new Uint32Array(totalIndices) : new Uint16Array(totalIndices)) : null;

    const v = _tmpVecA || new THREE.Vector3();
    const n = _tmpNormA || new THREE.Vector3();
    const nMat = _tmpNormalMat || new THREE.Matrix3();

    let vCursor = 0;
    let iCursor = 0;

    for (const p of prepared) {
      const count = p.pos.count;
      nMat.getNormalMatrix(p.matWorld);
      const posAttr = p.pos;
      const normAttr = p.norm;

      for (let i = 0; i < count; i++) {
        v.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)).applyMatrix4(p.matWorld);
        const dst3 = (vCursor + i) * 3;
        mergedPos[dst3] = v.x;
        mergedPos[dst3 + 1] = v.y;
        mergedPos[dst3 + 2] = v.z;

        if (normAttr) {
          n.set(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i)).applyMatrix3(nMat).normalize();
          mergedNorm[dst3] = n.x;
          mergedNorm[dst3 + 1] = n.y;
          mergedNorm[dst3 + 2] = n.z;
        }
      }

      if (allIndexed && p.g.index) {
        const idxAttr = p.g.index;
        const idxLen = idxAttr.count;
        if (p.isMirrored) {
          for (let k = 0; k + 2 < idxLen; k += 3) {
            mergedIdx[iCursor + k] = idxAttr.getX(k) + vCursor;
            mergedIdx[iCursor + k + 1] = idxAttr.getX(k + 2) + vCursor;
            mergedIdx[iCursor + k + 2] = idxAttr.getX(k + 1) + vCursor;
          }
          for (let k = Math.floor(idxLen / 3) * 3; k < idxLen; k++) {
            mergedIdx[iCursor + k] = idxAttr.getX(k) + vCursor;
          }
        } else {
          for (let k = 0; k < idxLen; k++) {
            mergedIdx[iCursor + k] = idxAttr.getX(k) + vCursor;
          }
        }
        iCursor += idxLen;
      } else if (p.isMirrored) {
        for (let t = 0; t + 2 < count; t += 3) {
          const a = (vCursor + t + 1) * 3;
          const b = (vCursor + t + 2) * 3;
          for (let c = 0; c < 3; c++) {
            const tp = mergedPos[a + c]; mergedPos[a + c] = mergedPos[b + c]; mergedPos[b + c] = tp;
            const tn = mergedNorm[a + c]; mergedNorm[a + c] = mergedNorm[b + c]; mergedNorm[b + c] = tn;
          }
        }
      }

      if (p.tempConverted) p.g.dispose();
      vCursor += count;
    }

    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3));
    if (prepared.every((p) => Boolean(p.norm))) {
      merged.setAttribute('normal', new THREE.BufferAttribute(mergedNorm, 3));
    } else {
      merged.computeVertexNormals();
    }
    if (mergedIdx) {
      merged.setIndex(new THREE.BufferAttribute(mergedIdx, 1));
    }
    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    return merged;
  }

  const bumpedMaterialPool = new Map();

  function ensureCylindricalUVs(geometry) {
    if (!geometry || !geometry.attributes || !geometry.attributes.position) return;
    if (geometry.attributes.uv) return;
    const pos = geometry.attributes.position;
    const count = pos.count;
    const uvs = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      uvs[i * 2] = Math.atan2(x, z) / (Math.PI * 2) + 0.5;
      uvs[i * 2 + 1] = y * 0.65;
    }
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  }

  function getBumpedMaterial(opts, bumpMap, bumpScale) {
    const color = opts.color !== undefined ? opts.color : 0x9e2b31;
    const roughness = opts.roughness !== undefined ? opts.roughness : 0.54;
    const metalness = opts.metalness !== undefined ? opts.metalness : 0.03;
    const transparent = Boolean(opts.transparent);
    const opacity = opts.opacity !== undefined ? opts.opacity : 1.0;
    const side = opts.side !== undefined ? opts.side : THREE.FrontSide;
    const scale = bumpScale !== undefined ? bumpScale : 0.003;
    const key = [color, roughness.toFixed(2), metalness.toFixed(2), transparent ? 1 : 0, opacity.toFixed(2), side, scale.toFixed(4)].join('_');
    if (bumpedMaterialPool.has(key)) return bumpedMaterialPool.get(key);
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      transparent,
      opacity,
      depthWrite: !transparent,
      side,
      bumpMap: bumpMap || null,
      bumpScale: scale
    });
    bumpedMaterialPool.set(key, mat);
    return mat;
  }

  function isExcludedForCurrentSex(layerId, name) {
    if (state.bodySex === 'female') {
      if (layerId === 'skeletal' && MALE_PELVIS_REGEX.test(name)) return true;
      if (MALE_ONLY_ALL_LAYERS_REGEX.test(name)) return true;
    }
    return false;
  }

  function buildOptimizedMeshesForLayer(layerId, items, cfg, resolveExtraFn) {
    const buckets = new Map();

    for (const item of items) {
      const extra = resolveExtraFn ? resolveExtraFn(item) : {};
      const style = getTissueStyleForNode(layerId, item.nodeName, cfg, extra);
      const organ = window.HumanAnatomyDB
        ? window.HumanAnatomyDB.findOrganByMeshName(item.nodeName, layerId, state.bodySex)
        : null;
      const anatomyId = organ ? organ.id : null;
      const normName = window.HumanAnatomyDB
        ? window.HumanAnatomyDB.normalizeMeshName(item.nodeName)
        : item.nodeName.toLowerCase();
      const sexTag = extra.sex || 'both';
      const skinRole = extra.skinRole || '';
      const skipCal = extra.skipFemaleCal ? 1 : 0;
      const styleKey = [style.color, style.roughness, style.transparent ? 1 : 0, style.opacity ?? 1].join('_');

      // Group by anatomical unit + sex + skinRole + calibration flag + tissue style to cut draw calls 65-80% without losing organ picking
      const bucketKey = anatomyId
        ? `org|${anatomyId}|${sexTag}|${skinRole}|${skipCal}|${styleKey}`
        : `raw|${normName}|${sexTag}|${skinRole}|${skipCal}|${styleKey}`;

      if (!buckets.has(bucketKey)) {
        buckets.set(bucketKey, {
          items: [],
          repName: item.nodeName,
          normName,
          anatomyId,
          style,
          extra,
          sexTag,
          skinRole: extra.skinRole || null
        });
      }
      buckets.get(bucketKey).items.push(item);
    }

    const resultMeshes = [];
    for (const bucket of buckets.values()) {
      const style = bucket.style;
      const isSkin = layerId === 'skin';
      const isMuscular = layerId === 'muscular';
      const geometry = mergeMeshesToSingleGeometry(bucket.items);
      const hasOpenShell = Boolean(geometry && geometry.userData && geometry.userData.hasOpenShell);

      // Render thin/open anatomical sheets, membranes, open skeletal bones/cartilages, spongy pelvis & reproductive organs DoubleSide
      const isThinSheetOrMembrane =
        (layerId === 'ligaments') ||
        (layerId === 'skeletal' && (hasOpenShell || /(sinus|mandible|frontal|occipital|sphenoid|ethmoid|sacrum|vertebra t8|xiphoid|costal cartilage|arytenoid|cricoid|nasal septal|humerus|spongy_bone|vh_f_.*(ilium|ischium|pubis))/i.test(bucket.repName))) ||
        (layerId === 'muscular' && hasOpenShell) ||
        (layerId === 'organs' && (hasOpenShell || /(omentum|mesocolon|pleura|peritoneum|duct|bronchus|urethra|ureter|mucosa)/i.test(bucket.repName))) ||
        (layerId === 'reproductive' && (hasOpenShell || /(broad|round|uterosacral|ovarian|suspensory|labia|vulva|vestibule|duct|uterus|cervix|vagina|clitoris|fibria|fimbria|ostium|infundibulum|ampulla|isthmus|cornua|nipple|areola|ovary|testis|epididymis)/i.test(bucket.repName))) ||
        (layerId === 'nervous' && (hasOpenShell || /(membrane|meninges|dura|arachnoid|pia|plexus)/i.test(bucket.repName)));
      const useDoubleSide = !isSkin && Boolean(isThinSheetOrMembrane || style.transparent);
      const side = useDoubleSide ? THREE.DoubleSide : THREE.FrontSide;
      const partColor = isSkin ? style.color : applyPartShadeVariance(style.color, bucket.normName, layerId);

      // Apply verified anthropometric Female calibration only to shared Z-Anatomy geometries (never to native VH_F models or skin)
      if (state.bodySex === 'female' && !bucket.extra.skipFemaleCal && !isSkin) {
        applyFemaleCalibrationToGeometry(geometry, layerId);
      }

      // Align male hand/finger envelope & anterior pelvic muscles cleanly inside BodyParts3D male_skin.glb
      if (state.bodySex === 'male' && !isSkin) {
        applyMaleHandConformityToGeometry(geometry, layerId);
        applyMalePelvicMuscleConformityToGeometry(geometry, layerId);
      }

      // Seat male external reproductive structures cleanly inside BodyParts3D male_skin.glb pouch
      if (state.bodySex === 'male' && (layerId === 'reproductive' || layerId === 'endocrine' || layerId === 'organs' || layerId === 'cardiovascular')) {
        applyMaleReproConformityToGeometry(geometry, bucket.repName);
      }

      // Refine female body & natural bust contour BEFORE surface sculpting & hand/foot stitching
      if (isSkin && state.bodySex === 'female' && (bucket.skinRole === 'envelope' || bucket.skinRole === 'hypodermis')) {
        applyFemaleSkinContour(geometry, bucket.skinRole);
      }

      // Surface-integrated ear/nose/forehead/nipple/umbilicus/lip sculpting + hand/foot rebuild + female iliac cushion
      if (isSkin && bucket.skinRole === 'envelope') {
        applyExternalSkinDetailsToGeometry(geometry, state.bodySex);
      }

      let mat;
      if (isSkin) {
        const hadAuthoredUV = Boolean(geometry.attributes && geometry.attributes.uv);
        ensureCylindricalUVs(geometry);
        if (bucket.skinRole === 'envelope') {
          applySkinRegionalVertexColors(geometry, state.bodySex);
        }
        const skinBump = hadAuthoredUV ? getSkinBumpTexture() : null;
        const skinRough = hadAuthoredUV ? getSkinRoughnessTexture() : null;
        // Physically-based human skin material: zero UV stretching on non-UV male mesh,
        // seamless periodic roughness/pores on authored-UV female mesh + UV-free 3D SSS grain!
        const hypoTex = bucket.skinRole === 'hypodermis' ? getHypodermisTextures() : null;
        mat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          roughness: bucket.skinRole === 'hypodermis' ? 0.64 : (hadAuthoredUV ? 1.0 : 0.66),
          roughnessMap: bucket.skinRole === 'hypodermis' ? null : (skinRough || null),
          map: hypoTex ? hypoTex.map : null,
          metalness: 0.0,
          clearcoat: 0.0,
          reflectivity: 0.28,
          vertexColors: bucket.skinRole === 'envelope',
          transparent: Boolean(style.transparent),
          opacity: style.opacity !== undefined ? style.opacity : 1.0,
          side: THREE.FrontSide,
          bumpMap: hypoTex ? hypoTex.bumpMap : skinBump,
          bumpScale: hypoTex ? 0.0022 : 0.00038,
          polygonOffset: bucket.skinRole === 'hypodermis',
          polygonOffsetFactor: bucket.skinRole === 'hypodermis' ? -1 : 0,
          polygonOffsetUnits: bucket.skinRole === 'hypodermis' ? -1 : 0
        });
        if (bucket.skinRole === 'envelope') {
          attachSkinSSSShader(mat);
        }
        applySRGBColorToMaterial(mat, partColor);
      } else if (isMuscular) {
        ensureCylindricalUVs(geometry);
        const muscleBump = getMuscleBumpTexture();
        mat = getBumpedMaterial({
          color: partColor,
          roughness: style.roughness,
          metalness: style.metalness !== undefined ? style.metalness : 0.03,
          transparent: Boolean(style.transparent),
          opacity: style.opacity !== undefined ? style.opacity : 1.0,
          side
        }, muscleBump, 0.0042);
      } else if (layerId === 'reproductive' || layerId === 'organs' || layerId === 'endocrine') {
        // Proper sRGB-to-linear conversion avoids double-gamma blowout (white breast fat, white testes/glans)
        const srgbKey = 'srgb_' + [partColor, style.roughness.toFixed(2), Boolean(style.transparent) ? 1 : 0, (style.opacity !== undefined ? style.opacity : 1.0).toFixed(2), side, layerId === 'endocrine' ? 1 : 0].join('_');
        if (materialPool.has(srgbKey)) {
          mat = materialPool.get(srgbKey);
        } else {
          mat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: Math.max(0.46, style.roughness || 0.46),
            metalness: style.metalness !== undefined ? style.metalness : 0.02,
            transparent: Boolean(style.transparent),
            opacity: style.opacity !== undefined ? style.opacity : 1.0,
            depthWrite: !Boolean(style.transparent),
            side,
            polygonOffset: layerId === 'endocrine',
            polygonOffsetFactor: layerId === 'endocrine' ? -1 : 0,
            polygonOffsetUnits: layerId === 'endocrine' ? -1 : 0
          });
          applySRGBColorToMaterial(mat, partColor);
          materialPool.set(srgbKey, mat);
        }
      } else {
        mat = getPooledMaterial({
          color: partColor,
          roughness: style.roughness,
          metalness: style.metalness !== undefined ? style.metalness : 0.03,
          transparent: Boolean(style.transparent),
          opacity: style.opacity !== undefined ? style.opacity : 1.0,
          side,
          polygonOffset: false
        });
      }

      const mesh = new THREE.Mesh(geometry, mat);
      mesh.name = bucket.repName;
      mesh.frustumCulled = true;

      const vertexCount = geometry.attributes && geometry.attributes.position ? geometry.attributes.position.count : 0;
      const isDenseMammaryDetail =
        vertexCount > 25000 &&
        /vh_f_.*(areola|tubercle|lactiferous|mammary_lobes|suspensory_ligaments)/i.test(bucket.repName);
      // Never hide small bones, muscles, nerves, arteries, veins or ligaments during camera rotation!
      const isMicroDetail = isDenseMammaryDetail;

      mesh.userData = Object.assign({
        layerId,
        rawNodeName: bucket.repName,
        normName: bucket.normName,
        anatomyId: bucket.anatomyId,
        baseColor: partColor,
        baseRoughness: style.roughness,
        baseTransparent: Boolean(style.transparent),
        baseOpacity: style.opacity !== undefined ? style.opacity : 1.0,
        baseSide: side,
        baseMaterial: mat,
        sex: bucket.sexTag,
        skinRole: bucket.skinRole,
        isMicroDetail,
        logicalHidden: false
      }, bucket.extra);

      resultMeshes.push(mesh);
    }

    return resultMeshes;
  }

  async function appendFemalePelvisIfNeeded(seqAtStart) {
    const key = 'skeletal_female';
    if (state.loadedSexExtras.has(key) || !layerGroups.has('skeletal')) return;
    state.loadedSexExtras.add(key);
    try {
      const pelvisScene = await loadRawGLB('/models/female_pelvis.glb', copy().layers.skeletal);
      if (seqAtStart !== undefined && seqAtStart !== bodySexRequestSeq) {
        state.loadedSexExtras.delete(key);
        return;
      }
      if (state.bodySex !== 'female' || !layerGroups.has('skeletal')) {
        state.loadedSexExtras.delete(key);
        return;
      }
      const cfg = LAYER_CONFIGS.find((l) => l.id === 'skeletal');
      const grp = layerGroups.get('skeletal');
      const list = layerMeshes.get('skeletal') || [];
      const items = collectMeshesFromSource(pelvisScene);
      const built = buildOptimizedMeshesForLayer('skeletal', items, cfg, () => ({ sex: 'female', skipFemaleCal: true }));
      for (const m of built) {
        grp.add(m);
        list.push(m);
      }
      requestRender();
    } catch (err) {
      state.loadedSexExtras.delete(key);
      console.error('[HumanAnatomyAtlas] Female pelvis load failed:', err);
    }
  }

  async function ensureSkinSexModelsLoaded(sex, seqAtStart) {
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
      const skinScene = await loadRawGLB(skinUrl, label);
      if ((seqAtStart !== undefined && seqAtStart !== bodySexRequestSeq) || state.bodySex !== sex || !layerGroups.has('skin')) {
        state.loadedSexExtras.delete(key);
        return;
      }
      const skinBuilt = buildOptimizedMeshesForLayer('skin', collectMeshesFromSource(skinScene), cfg, () => ({ sex, skinRole: 'envelope', skipFemaleCal: true }));
      for (const m of skinBuilt) {
        m.renderOrder = 2;
        if (m.userData && m.userData.skinRole === 'envelope') {
          // Depth pre-pass eliminates triangle overdraw stripes when skin is translucent (op < 0.99)
          const prePassMat = new THREE.MeshBasicMaterial({
            colorWrite: false,
            depthWrite: true,
            side: THREE.FrontSide
          });
          const prePassMesh = new THREE.Mesh(m.geometry, prePassMat);
          prePassMesh.renderOrder = 1.5;
          prePassMesh.visible = false;
          prePassMesh.frustumCulled = true;
          prePassMesh.userData = {
            layerId: 'skin',
            skinRole: 'depth-prepass',
            isSkinDepthPrePass: true,
            sex,
            nonPickableWhenGhost: true
          };
          m.userData.depthPrePassMesh = prePassMesh;
          grp.add(prePassMesh);
          list.push(prePassMesh);
        }
        grp.add(m);
        list.push(m);
      }
      skinFrontZCache.delete(sex);
      const envMesh = skinBuilt.find((m) => m.userData && m.userData.skinRole === 'envelope');
      if (envMesh) {
        // Build REAL full-body anatomical Dermis & Hypodermis tissue shells inset cleanly inside envMesh
        // (eliminates translucent gray muscle bleed-through in Dermis mode AND white ghost silhouette + glowing belly blobs in Hypodermis mode!)
        const dermisTex = getDermisTextures();
        const hypoTex = getHypodermisTextures();
        const dermisGeo = buildSubsurfaceShellGeometry(envMesh.geometry, 0.0020, sex);
        if (dermisGeo) {
          const dermisMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            map: dermisTex.map || null,
            bumpMap: dermisTex.bumpMap || null,
            bumpScale: 0.0014,
            roughness: 0.56,
            metalness: 0.0,
            clearcoat: 0.0,
            reflectivity: 0.25,
            side: THREE.FrontSide
          });
          applySRGBColorToMaterial(dermisMat, 0xfbf0ec);
          const dermisMesh = new THREE.Mesh(dermisGeo, dermisMat);
          dermisMesh.renderOrder = 1.8;
          dermisMesh.visible = false;
          dermisMesh.userData = {
            layerId: 'skin',
            skinRole: 'dermis-shell',
            baseMaterial: dermisMat,
            baseColor: 0xfbf0ec,
            sex,
            normName: 'dermis_layer_' + sex,
            displayName: getLang() === 'en' ? 'Dermis Layer' : 'طبقة الأدمة'
          };
          grp.add(dermisMesh);
          list.push(dermisMesh);
        }
        const hypoShellGeo = buildSubsurfaceShellGeometry(envMesh.geometry, 0.0040, sex);
        if (hypoShellGeo) {
          const hypoShellMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            map: hypoTex.map || null,
            bumpMap: hypoTex.bumpMap || null,
            bumpScale: 0.0024,
            roughness: 0.62,
            metalness: 0.0,
            clearcoat: 0.0,
            reflectivity: 0.22,
            side: THREE.FrontSide
          });
          applySRGBColorToMaterial(hypoShellMat, 0xfff6e0);
          const hypoShellMesh = new THREE.Mesh(hypoShellGeo, hypoShellMat);
          hypoShellMesh.renderOrder = 1.6;
          hypoShellMesh.visible = false;
          hypoShellMesh.userData = {
            layerId: 'skin',
            skinRole: 'hypodermis-shell',
            baseMaterial: hypoShellMat,
            baseColor: 0xfff6e0,
            sex,
            normName: 'hypodermis_layer_' + sex,
            displayName: getLang() === 'en' ? 'Hypodermis (Subcutaneous Fat)' : 'النسيج الدهني تحت الجلد'
          };
          grp.add(hypoShellMesh);
          list.push(hypoShellMesh);
        }

        const detailMeshes = buildExternalAnatomicalSkinDetails(sex, envMesh);
        for (const dm of detailMeshes) {
          grp.add(dm);
          list.push(dm);
        }
        syncSkinDetailColorsToTone(getActiveSkinHex());
        syncHairColor(state.skinHairColor);
      }
      conformSubcutaneousMeshesToSkin(sex);
      requestRender();

      // Load anterior hypodermis pad independently so a transient error never hides the main skin mesh
      try {
        const hypoScene = await loadRawGLB(hypoUrl, label);
        if ((seqAtStart === undefined || seqAtStart === bodySexRequestSeq) && state.bodySex === sex && layerGroups.has('skin')) {
          const hypoBuilt = buildOptimizedMeshesForLayer('skin', collectMeshesFromSource(hypoScene), cfg, () => ({ sex, skinRole: 'hypodermis', skipFemaleCal: true }));
          for (const m of hypoBuilt) {
            m.renderOrder = 1;
            grp.add(m);
            list.push(m);
          }
          conformSubcutaneousMeshesToSkin(sex);
          requestRender();
        }
      } catch (hypoErr) {
        console.warn('[HumanAnatomyAtlas] Hypodermis layer skipped:', hypoErr);
      }
    } catch (err) {
      state.loadedSexExtras.delete(key);
      throw err;
    }
  }

  async function ensureLayerLoaded(layerId) {
    const cfg = LAYER_CONFIGS.find((l) => l.id === layerId);
    if (!cfg) return;

    if (layerLoadLocks.has(layerId)) {
      await layerLoadLocks.get(layerId);
      if (layerGroups.has(layerId)) {
        layerGroups.get(layerId).visible = Boolean(state.layerVisibility[layerId]);
        applyXrayAndIsolationVisuals();
        requestRender();
      }
      return;
    }

    if (layerGroups.has(layerId)) {
      const grp = layerGroups.get(layerId);
      grp.visible = Boolean(state.layerVisibility[layerId]);
      if (state.bodySex === 'female' && layerId === 'skeletal') {
        await appendFemalePelvisIfNeeded(bodySexRequestSeq);
      } else if (layerId === 'skin') {
        await ensureSkinSexModelsLoaded(state.bodySex, bodySexRequestSeq);
      }
      applyXrayAndIsolationVisuals();
      requestRender();
      return;
    }

    const seqAtStart = bodySexRequestSeq;
    const sexAtStart = state.bodySex;

    const loadTask = (async () => {
      state.layerStatus[layerId] = 'loading';
      renderLayerButtons();

      const layerLabel = copy().layers[layerId] || layerId;
      setStatusPill(copy().statusLoadingLayer.replace('{layer}', layerLabel).replace('{pct}', '10'), false);

      try {
        if (!sharedTransform) {
          const skelScene = await loadRawGLB('/models/skeleton.glb', copy().layers.skeletal);
          computeSharedReferenceTransform(skelScene);
        }

        if (seqAtStart !== bodySexRequestSeq) return;

        const grp = new THREE.Group();
        grp.name = 'layer_' + layerId;
        grp.position.copy(sharedTransform.offset);
        grp.scale.setScalar(sharedTransform.scale);

        if (!rootGroup) {
          initThreeEngine();
        }
        if (!rootGroup) {
          throw new Error('WebGL scene rootGroup is not initialized');
        }
        const meshesForLayer = [];
        grp.visible = Boolean(state.layerVisibility[layerId]);
        rootGroup.add(grp);
        layerGroups.set(layerId, grp);
        layerMeshes.set(layerId, meshesForLayer);

        if (layerId === 'skin') {
          await ensureSkinSexModelsLoaded(sexAtStart, seqAtStart);
          if (seqAtStart !== bodySexRequestSeq) return;
          state.layerStatus[layerId] = 'ready';
          applyXrayAndIsolationVisuals();
          renderLayerButtons();
          setStatusPill(copy().statusReady, false);
          requestRender();
          return;
        }

        let builtMeshes = [];

        if (layerId === 'reproductive') {
          if (sexAtStart === 'female') {
            const [reproScene, extraScene] = await Promise.all([
              loadRawGLB(cfg.femaleReproGlb, layerLabel),
              loadRawGLB(cfg.femaleReproExtraGlb, layerLabel)
            ]);
            if (seqAtStart !== bodySexRequestSeq) return;
            const femItems = [
              ...collectMeshesFromSource(reproScene),
              ...collectMeshesFromSource(extraScene)
            ];
            builtMeshes = buildOptimizedMeshesForLayer('reproductive', femItems, cfg, (item) => ({
              sex: 'female',
              skipFemaleCal: true,
              reproGroup: classifyReproGroup(item.nodeName, 'female')
            }));
          } else {
            const organsScene = await loadRawGLB(cfg.glb, layerLabel);
            if (seqAtStart !== bodySexRequestSeq) return;
            const maleItems = collectMeshesFromSource(organsScene, (name) => MALE_REPRO_NODE_REGEX.test(name));
            builtMeshes = buildOptimizedMeshesForLayer('reproductive', maleItems, cfg, (item) => ({
              sex: 'male',
              reproGroup: classifyReproGroup(item.nodeName, 'male')
            }));
          }
          builtMeshes = builtMeshes.concat(buildSupplementaryReproductiveMeshes(sexAtStart));
        } else if (layerId === 'endocrine') {
          const [organsScene, nervesScene, lymphScene] = await Promise.all([
            loadRawGLB('/models/organs.glb', layerLabel),
            loadRawGLB('/models/nerves.glb', layerLabel),
            loadRawGLB('/models/lymphatic.glb', layerLabel)
          ]);
          if (seqAtStart !== bodySexRequestSeq) return;
          const glandItems = [
            ...collectMeshesFromSource(organsScene, (name) => ENDOCRINE_NODE_REGEX.test(name) && !isExcludedForCurrentSex('endocrine', name)),
            ...collectMeshesFromSource(nervesScene, (name) => /hypothalamus/i.test(name)),
            ...collectMeshesFromSource(lymphScene, (name) => /thymus/i.test(name))
          ];
          builtMeshes = buildOptimizedMeshesForLayer('endocrine', glandItems, cfg, (item) => ({
            sex: /testis/i.test(item.nodeName) ? 'male' : 'both'
          }));

          if (sexAtStart === 'female') {
            const reproScene = await loadRawGLB('/models/female_reproductive.glb', layerLabel);
            if (seqAtStart !== bodySexRequestSeq) return;
            const ovaryItems = collectMeshesFromSource(reproScene, (name) => /vh_f_.*ovary/i.test(name));
            const ovaryMeshes = buildOptimizedMeshesForLayer('endocrine', ovaryItems, cfg, () => ({ sex: 'female', skipFemaleCal: true }));
            builtMeshes = builtMeshes.concat(ovaryMeshes);
          }
        } else {
          const rawScene = await loadRawGLB(cfg.glb, layerLabel);
          if (seqAtStart !== bodySexRequestSeq) return;
          let items = [];

          if (layerId === 'skeletal') {
            items = collectMeshesFromSource(rawScene, (name) => !isExcludedForCurrentSex('skeletal', name));
          } else if (layerId === 'muscular') {
            items = collectMeshesFromSource(rawScene, (name) => {
              return !LIGAMENT_NODE_REGEX.test(name) && !EXCLUDE_FASCIA_REGEX.test(name) && !isExcludedForCurrentSex('muscular', name);
            });
          } else if (layerId === 'ligaments') {
            items = collectMeshesFromSource(rawScene, (name) => {
              return LIGAMENT_NODE_REGEX.test(name) && !EXCLUDE_FASCIA_REGEX.test(name) && !isExcludedForCurrentSex('ligaments', name);
            });
            try {
              const nsScene = await loadRawGLB('/models/nervous_system.glb', layerLabel);
              const extraLig = collectMeshesFromSource(nsScene, (name) => LIGAMENT_NODE_REGEX.test(name) && !isExcludedForCurrentSex('ligaments', name));
              items = items.concat(extraLig);
            } catch (_) {}
          } else if (layerId === 'organs') {
            items = collectMeshesFromSource(rawScene, (name) => {
              return !MALE_REPRO_NODE_REGEX.test(name) && !ENDOCRINE_NODE_REGEX.test(name) && !isExcludedForCurrentSex('organs', name);
            });
          } else {
            items = collectMeshesFromSource(rawScene, (name) => !isExcludedForCurrentSex(layerId, name));
          }

          builtMeshes = buildOptimizedMeshesForLayer(layerId, items, cfg, (item) => {
            let sexTag = 'both';
            if (layerId === 'skeletal' && MALE_PELVIS_REGEX.test(item.nodeName)) sexTag = 'male';
            if (MALE_ONLY_ALL_LAYERS_REGEX.test(item.nodeName)) sexTag = 'male';
            return { sex: sexTag };
          });
        }

        if (seqAtStart !== bodySexRequestSeq) return;

        for (const m of builtMeshes) {
          grp.add(m);
          meshesForLayer.push(m);
        }

        if (sexAtStart === 'female' && layerId === 'skeletal') {
          await appendFemalePelvisIfNeeded(seqAtStart);
        }

        if (seqAtStart !== bodySexRequestSeq) return;

        if (layerId === 'reproductive' || layerId === 'skin') {
          conformSubcutaneousMeshesToSkin(sexAtStart);
        }

        state.layerStatus[layerId] = 'ready';
        applyXrayAndIsolationVisuals();
        renderLayerButtons();
        updateReproPanelUI();
        setStatusPill(copy().statusReady, false);
        requestRender();
      } catch (err) {
        if (seqAtStart !== bodySexRequestSeq) return;
        if (layerGroups.has(layerId)) {
          const g = layerGroups.get(layerId);
          if (g.parent) g.parent.remove(g);
        }
        layerGroups.delete(layerId);
        layerMeshes.delete(layerId);
        console.error('[HumanAnatomyAtlas] Layer load failed:', layerId, err);
        state.layerStatus[layerId] = 'error';
        renderLayerButtons();
        setStatusPill(copy().statusErrorLayer.replace('{layer}', layerLabel), true);
      }
    })();

    layerLoadLocks.set(layerId, loadTask);
    try {
      await loadTask;
    } finally {
      if (layerLoadLocks.get(layerId) === loadTask) {
        layerLoadLocks.delete(layerId);
      }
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

  function classifyReproGroup(nodeName, sex) {
    const n = String(nodeName || '');
    if (sex === 'female') {
      return /(vulva|labia|clitoris|vestibule|urethral_orifice|vaginal_orifice|nipple|areola|mammary|fat_|lactiferous|suspensory_ligaments)/i.test(n)
        ? 'external'
        : 'internal';
    }
    return /(penis|glans|prepuce|scrotum|urethral orifice|testis|epididymis)/i.test(n) ? 'external' : 'internal';
  }

  function makeSupplementaryReproMesh(name, geometry, colorHex, opts) {
    const o = opts || {};
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: o.roughness !== undefined ? o.roughness : 0.48,
      metalness: 0.02,
      transparent: Boolean(o.transparent),
      opacity: o.opacity !== undefined ? o.opacity : 1.0,
      depthWrite: !Boolean(o.transparent),
      side: o.doubleSide ? THREE.DoubleSide : THREE.FrontSide
    });
    applySRGBColorToMaterial(mat, colorHex);
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.name = name;
    mesh.frustumCulled = true;
    mesh.renderOrder = o.renderOrder || 0;
    mesh.userData = {
      layerId: 'reproductive',
      rawNodeName: name,
      normName: window.HumanAnatomyDB ? window.HumanAnatomyDB.normalizeMeshName(name) : name.toLowerCase(),
      anatomyId: o.anatomyId || null,
      reproGroup: o.reproGroup || 'internal',
      baseColor: colorHex,
      baseRoughness: mat.roughness,
      baseTransparent: mat.transparent,
      baseOpacity: mat.opacity,
      baseSide: mat.side,
      baseMaterial: mat,
      sex: o.sex,
      skipFemaleCal: true,
      isSupplementaryRepro: true,
      logicalHidden: false
    };
    return mesh;
  }

  function buildSupplementaryReproductiveMeshes(sex) {
    if (typeof THREE === 'undefined') return [];
    const list = [];
    if (sex === 'male') {
      const bgGeoL = new THREE.SphereGeometry(0.0034, 16, 12);
      bgGeoL.translate(0.0085, 0.806, -0.017);
      list.push(makeSupplementaryReproMesh('Bulbourethral gland.l', bgGeoL, 0xc98b5b, {
        sex: 'male', anatomyId: 'reproductive_007', reproGroup: 'internal', roughness: 0.44
      }));
      const bgGeoR = new THREE.SphereGeometry(0.0034, 16, 12);
      bgGeoR.translate(-0.0085, 0.806, -0.017);
      list.push(makeSupplementaryReproMesh('Bulbourethral gland.r', bgGeoR, 0xc98b5b, {
        sex: 'male', anatomyId: 'reproductive_007', reproGroup: 'internal', roughness: 0.44
      }));

      const scrotGeo = new THREE.SphereGeometry(1, 24, 18);
      const sPos = scrotGeo.attributes.position;
      for (let i = 0; i < sPos.count; i++) {
        const sx = sPos.getX(i), sy = sPos.getY(i), sz = sPos.getZ(i);
        const raphe = sy < 0.15 ? 0.08 * Math.exp(-Math.pow(sx / 0.18, 2)) : 0;
        sPos.setXYZ(i, sx * 0.0255, sy * 0.0205 * (sy < 0 ? 1.08 : 0.92) + raphe * 0.002 + 0.799, sz * 0.0175 + 0.048);
      }
      scrotGeo.computeVertexNormals();
      scrotGeo.computeBoundingBox();
      scrotGeo.computeBoundingSphere();
      list.push(makeSupplementaryReproMesh('Scrotum', scrotGeo, 0xbc8c74, {
        sex: 'male', anatomyId: 'reproductive_008', reproGroup: 'external',
        roughness: 0.62, transparent: true, opacity: 0.40, doubleSide: true, renderOrder: 3
      }));

      const prepGeo = new THREE.CylinderGeometry(0.0102, 0.0106, 0.011, 24, 2, true);
      prepGeo.rotateX(Math.PI / 2);
      prepGeo.translate(0, 0.805, 0.0845);
      list.push(makeSupplementaryReproMesh('Prepuce of penis', prepGeo, 0xb8746e, {
        sex: 'male', anatomyId: 'reproductive_008', reproGroup: 'external',
        roughness: 0.56, transparent: true, opacity: 0.72, doubleSide: true, renderOrder: 2
      }));

      const meatusGeo = new THREE.SphereGeometry(1, 12, 10);
      meatusGeo.scale(0.0010, 0.0026, 0.0009);
      meatusGeo.translate(0, 0.8045, 0.0985);
      list.push(makeSupplementaryReproMesh('External urethral orifice', meatusGeo, 0x6e2c35, {
        sex: 'male', anatomyId: 'reproductive_008', reproGroup: 'external', roughness: 0.42
      }));
    } else if (sex === 'female') {
      const urGeo = new THREE.TorusGeometry(0.0017, 0.0006, 10, 18);
      urGeo.rotateX(Math.PI / 2.2);
      urGeo.translate(0.0, 0.784, 0.015);
      list.push(makeSupplementaryReproMesh('VH_F_urethral_orifice', urGeo, 0x8d3b4d, {
        sex: 'female', anatomyId: 'reproductive_015', reproGroup: 'external', roughness: 0.40, doubleSide: true
      }));
      const vgGeo = new THREE.TorusGeometry(0.0046, 0.0013, 12, 24);
      vgGeo.scale(0.76, 1.0, 1.25);
      vgGeo.rotateX(Math.PI / 2.1);
      vgGeo.translate(-0.002, 0.781, 0.004);
      list.push(makeSupplementaryReproMesh('VH_F_vaginal_orifice', vgGeo, 0x7c2d3e, {
        sex: 'female', anatomyId: 'reproductive_015', reproGroup: 'external', roughness: 0.44, doubleSide: true
      }));
    }
    return list;
  }

  function updateReproPanelUI() {
    const panel = el('ha-repro-panel');
    if (!panel) return;
    const show = Boolean(state.layerVisibility.reproductive);
    panel.classList.toggle('hidden', !show);

    const c = copy();
    const titleNode = el('ha-repro-panel-title');
    if (titleNode) {
      titleNode.textContent = state.bodySex === 'female' ? c.reproPanelTitleFemale : c.reproPanelTitleMale;
    }

    document.querySelectorAll('[data-ha-repro-scope]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-repro-scope') === state.reproScope);
    });

    const list = el('ha-repro-sublist');
    if (!list || !show) return;
    const isEn = getLang() === 'en';
    const parts = state.bodySex === 'female' ? FEMALE_REPRO_SUBPARTS : MALE_REPRO_SUBPARTS;
    const renderGroup = (groupKey, heading) => {
      if (state.reproScope !== 'all' && state.reproScope !== groupKey) return '';
      const groupParts = parts.filter((p) => p.group === groupKey);
      if (!groupParts.length) return '';
      const buttons = groupParts.map((p) => {
        const visible = !state.hiddenOrganIds.has(p.organId);
        const label = isEn ? p.label_en : p.label_ar;
        return `<button type="button" data-ha-repro-toggle="${p.organId}" title="${label}" class="ha-icon-btn py-1 px-1.5 rounded-lg text-[10px] font-bold text-center truncate ${visible ? 'is-active' : 'opacity-45 line-through'}">${label}</button>`;
      }).join('');
      return `<div class="space-y-1"><div class="text-[9px] font-extrabold text-rose-200/80 uppercase tracking-wide">${heading}</div><div class="grid grid-cols-2 gap-1">${buttons}</div></div>`;
    };
    list.innerHTML = renderGroup('external', c.reproExternalHeader) + renderGroup('internal', c.reproInternalHeader);
  }

  function updateSkinPanelUI() {
    const panel = el('ha-skin-panel');
    if (!panel) return;
    panel.classList.toggle('hidden', !state.layerVisibility.skin);

    document.querySelectorAll('[data-ha-skin-layer]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-skin-layer') === state.skinSubLayer);
    });

    document.querySelectorAll('[data-ha-skin-tone]').forEach((btn) => {
      const active = btn.getAttribute('data-ha-skin-tone') === state.skinTone;
      btn.classList.toggle('border-amber-400', active);
      btn.classList.toggle('scale-110', active);
      btn.classList.toggle('border-slate-500/40', !active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const toneObj = SKIN_TONES[state.skinTone] || SKIN_TONES.wheatish;
    const toneNameNode = el('ha-skin-tone-name');
    if (toneNameNode) toneNameNode.textContent = getLang() === 'ar' ? toneObj.ar : toneObj.en;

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

    document.querySelectorAll('[data-ha-hair-color]').forEach((btn) => {
      const active = btn.getAttribute('data-ha-hair-color') === state.skinHairColor;
      btn.classList.toggle('border-amber-400', active);
      btn.classList.toggle('scale-110', active);
      btn.classList.toggle('border-slate-500/40', !active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const hairColorObj = HAIR_COLORS[state.skinHairColor] || HAIR_COLORS.espresso;
    const hairColorNameNode = el('ha-skin-hair-color-name');
    if (hairColorNameNode) hairColorNameNode.textContent = getLang() === 'ar' ? hairColorObj.ar : hairColorObj.en;

    const hairBtn = el('ha-skin-hair-toggle');
    const hairLabel = el('ha-skin-hair-label');
    if (hairBtn) {
      hairBtn.classList.toggle('is-active', Boolean(state.skinHairVisible));
      hairBtn.setAttribute('aria-pressed', state.skinHairVisible ? 'true' : 'false');
    }
    if (hairLabel) {
      const c = copy();
      hairLabel.textContent = state.skinHairVisible ? c.skinHairHideLabel : c.skinHairShowLabel;
    }

    const otherLayersVisible = LAYER_CONFIGS.some((cfg) => cfg.id !== 'skin' && state.layerVisibility[cfg.id]);
    const onlyMusclesVisible = state.layerVisibility.muscular && !LAYER_CONFIGS.some((cfg) => cfg.id !== 'skin' && cfg.id !== 'muscular' && state.layerVisibility[cfg.id]);
    document.querySelectorAll('[data-ha-skin-preset]').forEach((btn) => {
      const p = btn.getAttribute('data-ha-skin-preset');
      const isSkinOnlyActive = p === 'skin-only' && state.layerVisibility.skin && !otherLayersVisible && state.skinSubLayer === 'epidermis' && state.skinOpacity >= 0.99;
      const isSkinMusclesActive = p === 'skin-muscles' && state.layerVisibility.skin && onlyMusclesVisible && state.skinSubLayer === 'epidermis';
      btn.classList.toggle('is-active', Boolean(isSkinOnlyActive || isSkinMusclesActive));
    });
  }

  function setSkinTone(nextTone) {
    if (!SKIN_TONES[nextTone]) return;
    state.skinTone = nextTone;
    try {
      window.localStorage.setItem(SKIN_TONE_STORAGE_KEY, nextTone);
    } catch (_) {}
    const hex = getActiveSkinHex();
    const skinList = layerMeshes.get('skin');
    if (skinList) {
      for (const m of skinList) {
        if (m.userData && m.userData.skinRole === 'envelope') {
          m.userData.baseColor = hex;
          const baseMat = m.userData.baseMaterial || m.material;
          if (state.skinSubLayer !== 'dermis' && baseMat && baseMat.color) {
            applySRGBColorToMaterial(baseMat, hex);
            syncCutawayMaterialFromBase(baseMat);
          }
          if (state.skinSubLayer !== 'dermis' && m.material && m.material !== baseMat && m.material.color) {
            applySRGBColorToMaterial(m.material, hex);
          }
        }
      }
      syncSkinDetailColorsToTone(hex);
    }
    updateSkinPanelUI();
    requestRender();
  }

  // Hardware-accelerated 3D Anatomical Cross-Section Plane + Isolated Material Cache
  const cutawayPlane = typeof THREE !== 'undefined' ? new THREE.Plane(new THREE.Vector3(0, 0, -1), 0) : null;

  function getNormalizedCutawayAxis(rawAxis) {
    const a = rawAxis || state.cutawayAxis || 'coronal';
    if (a === 'sagittal-r' || a === 'sagittal-l' || a === 'sagittal') return 'sagittal';
    if (a === 'transverse') return 'transverse';
    return 'coronal';
  }

  function isCutawayActiveNow() {
    return Boolean(state.cutawayEnabled && cutawayPlane);
  }

  function shouldClipLayerInCutaway(layerId) {
    if (!isCutawayActiveNow()) return false;
    if (state.cutawayScope === 'skin-muscles') {
      return layerId === 'skin' || layerId === 'muscular';
    }
    if (state.cutawayScope === 'keep-bones') {
      return layerId !== 'skeletal' && layerId !== 'ligaments';
    }
    return true;
  }

  function isMeshClippedByCutaway(mesh) {
    if (!mesh || !mesh.material) return false;
    const mat = mesh.material;
    return Boolean(mat.clippingPlanes && mat.clippingPlanes.length > 0);
  }

  function syncCutawayMaterialFromBase(baseMat) {
    if (!baseMat) return;
    const cMat = cutawayMaterialCache.get(baseMat.uuid);
    if (!cMat) return;
    if (cMat.color && baseMat.color && !cMat.color.equals(baseMat.color)) {
      cMat.color.copy(baseMat.color);
    }
    if (cMat.transparent !== baseMat.transparent) {
      cMat.transparent = baseMat.transparent;
      cMat.needsUpdate = true;
    }
    cMat.opacity = baseMat.opacity;
    cMat.depthWrite = baseMat.depthWrite;
  }

  function getCutawayMaterial(baseMat) {
    if (!baseMat || !cutawayPlane) return baseMat;
    let cMat = cutawayMaterialCache.get(baseMat.uuid);
    if (!cMat) {
      cMat = baseMat.clone();
      if (typeof baseMat.onBeforeCompile === 'function') {
        cMat.onBeforeCompile = baseMat.onBeforeCompile;
      }
      if (typeof baseMat.customProgramCacheKey === 'function') {
        cMat.customProgramCacheKey = baseMat.customProgramCacheKey;
      }
      cMat.clippingPlanes = [cutawayPlane];
      cMat.clipShadows = false;
      cMat.side = THREE.DoubleSide;
      cMat.needsUpdate = true;
      cutawayMaterialCache.set(baseMat.uuid, cMat);
    } else {
      syncCutawayMaterialFromBase(baseMat);
    }
    return cMat;
  }

  function ensureSectionPlaneGuide() {
    if (sectionPlaneGuide || !scene || typeof THREE === 'undefined') return sectionPlaneGuide;
    const group = new THREE.Group();
    group.name = 'anatomical_section_plane_guide';
    group.visible = false;

    const fillGeo = new THREE.PlaneGeometry(1, 1);
    const fillMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const fillMesh = new THREE.Mesh(fillGeo, fillMat);
    fillMesh.raycast = () => {};
    fillMesh.renderOrder = 11;
    group.add(fillMesh);

    const borderPts = [
      new THREE.Vector3(-0.5, -0.5, 0),
      new THREE.Vector3(0.5, -0.5, 0),
      new THREE.Vector3(0.5, 0.5, 0),
      new THREE.Vector3(-0.5, 0.5, 0)
    ];
    const borderGeo = new THREE.BufferGeometry().setFromPoints(borderPts);
    const borderMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72
    });
    const borderLoop = new THREE.LineLoop(borderGeo, borderMat);
    borderLoop.raycast = () => {};
    borderLoop.renderOrder = 12;
    group.add(borderLoop);

    scene.add(group);
    sectionPlaneGuide = group;
    return sectionPlaneGuide;
  }

  function getCutawayLandmarkLabel(axis, t, isEn) {
    if (axis === 'coronal') {
      if (t < 0.22) return isEn ? 'Anterior Surface Wall' : 'السطح الأمامي للجسم';
      if (t < 0.42) return isEn ? 'Anterior Thorax / Sternum' : 'مقطع صدري أمامي (القص والأضلاع)';
      if (t < 0.62) return isEn ? 'Mid-Coronal (Heart, Lungs, Viscera)' : 'المقطع الإكليلي الأوسط (القلب والرئتان والأحشاء)';
      if (t < 0.80) return isEn ? 'Posterior Cavity (Spine & Kidneys)' : 'مقطع ظهري عميق (العمود الفقري والكليتان)';
      return isEn ? 'Posterior Surface Wall' : 'السطح الخلفي للظهر';
    }
    if (axis === 'sagittal') {
      const d = Math.abs(t - 0.5);
      if (d <= 0.05) return isEn ? 'Median Sagittal Plane (Midline)' : 'المستوى السهمي الناصف (خط المنتصف)';
      if (d <= 0.16) return isEn ? 'Paramedian Section' : 'مقطع سهمي مجاور للناصف';
      if (t < 0.5) return isEn ? 'Right Lateral Section' : 'مقطع جانبي أيمن';
      return isEn ? 'Left Lateral Section' : 'مقطع جانبي أيسر';
    }
    const rawY = 1.73 - t * 1.73;
    if (rawY >= 1.54) return isEn ? 'Cranial / Brain Level' : 'مقطع الرأس والدماغ';
    if (rawY >= 1.40) return isEn ? 'Cervical / Neck Level' : 'مقطع الرقبة والبلعوم';
    if (rawY >= 1.15) return isEn ? 'Thoracic (Heart & Lungs)' : 'مقطع الصدر (القلب والرئتان)';
    if (rawY >= 0.94) return isEn ? 'Abdominal (Liver & GI)' : 'مقطع البطن (الكبد والمعدة)';
    if (rawY >= 0.74) return isEn ? 'Pelvic & Reproductive Level' : 'مقطع الحوض والجهاز التناسلي';
    if (rawY >= 0.42) return isEn ? 'Thigh / Femoral Level' : 'مقطع الفخذين';
    return isEn ? 'Lower Limb / Foot Level' : 'مقطع الساقين والقدمين';
  }

  function updateCutawayPlane() {
    if (!cutawayPlane) return;
    const axis = getNormalizedCutawayAxis();
    const t = Math.max(0, Math.min(1, state.cutawayPct / 100));
    const scale = sharedTransform ? sharedTransform.scale : 1.2;
    const offX = sharedTransform ? sharedTransform.offset.x : 0;
    const offY = sharedTransform ? sharedTransform.offset.y : -1.03;
    const offZ = sharedTransform ? sharedTransform.offset.z : 0;
    const flipped = Boolean(state.cutawayFlipped);
    const bodyMidY = 0.86 * scale + offY;

    if (axis === 'coronal') {
      // Raw anterior (+0.18m female/male bust) to posterior (-0.18m gluteal/scapular)
      const rawZ = 0.18 - t * 0.36;
      const cutWorldZ = rawZ * scale + offZ;
      if (flipped) {
        cutawayPlane.set(new THREE.Vector3(0, 0, 1), -cutWorldZ);
      } else {
        cutawayPlane.set(new THREE.Vector3(0, 0, -1), cutWorldZ);
      }
      if (sectionPlaneGuide) {
        sectionPlaneGuide.position.set(offX, bodyMidY, cutWorldZ);
        sectionPlaneGuide.rotation.set(0, 0, 0);
        sectionPlaneGuide.scale.set(0.88 * scale, 1.84 * scale, 1);
      }
    } else if (axis === 'sagittal') {
      // Anatomical Right (-0.35m) to Anatomical Left (+0.35m), 50% = exact Median Plane
      const rawX = -0.35 + t * 0.70;
      const cutWorldX = rawX * scale + offX;
      if (flipped) {
        cutawayPlane.set(new THREE.Vector3(-1, 0, 0), cutWorldX);
      } else {
        cutawayPlane.set(new THREE.Vector3(1, 0, 0), -cutWorldX);
      }
      if (sectionPlaneGuide) {
        sectionPlaneGuide.position.set(cutWorldX, bodyMidY, offZ);
        sectionPlaneGuide.rotation.set(0, Math.PI / 2, 0);
        sectionPlaneGuide.scale.set(0.48 * scale, 1.84 * scale, 1);
      }
    } else {
      // Transverse axial: Crown (+1.73m) downward to Soles (0.0m)
      const rawY = 1.73 - t * 1.73;
      const cutWorldY = rawY * scale + offY;
      if (flipped) {
        cutawayPlane.set(new THREE.Vector3(0, 1, 0), -cutWorldY);
      } else {
        cutawayPlane.set(new THREE.Vector3(0, -1, 0), cutWorldY);
      }
      if (sectionPlaneGuide) {
        sectionPlaneGuide.position.set(offX, cutWorldY, offZ);
        sectionPlaneGuide.rotation.set(Math.PI / 2, 0, 0);
        sectionPlaneGuide.scale.set(0.88 * scale, 0.48 * scale, 1);
      }
    }

    if (sectionPlaneGuide) {
      sectionPlaneGuide.visible = Boolean(isCutawayActiveNow() && state.cutawayShowGuide);
    }

    const landmarkEl = el('ha-cutaway-landmark');
    if (landmarkEl) {
      landmarkEl.textContent = getCutawayLandmarkLabel(axis, t, getLang() === 'en');
    }
  }

  function orientCameraForCutaway(axis, flipped) {
    if (!camera || !controls) return;
    const normAxis = getNormalizedCutawayAxis(axis);
    if (normAxis === 'coronal') {
      tweenCameraTo(
        new THREE.Vector3(0, 0.08, flipped ? -2.75 : 2.75),
        new THREE.Vector3(0, 0.04, 0),
        520
      );
    } else if (normAxis === 'sagittal') {
      tweenCameraTo(
        new THREE.Vector3(flipped ? -2.15 : 2.15, 0.14, 1.75),
        new THREE.Vector3(0, 0.04, 0),
        520
      );
    } else {
      tweenCameraTo(
        new THREE.Vector3(0.45, flipped ? -1.15 : 1.55, 2.25),
        new THREE.Vector3(0, 0.04, 0),
        520
      );
    }
  }

  function updateCutawayControlsUI() {
    const wrap = el('ha-cutaway-controls');
    if (wrap) wrap.classList.toggle('hidden', !state.cutawayEnabled);
    const valNode = el('ha-cutaway-val');
    if (valNode) valNode.textContent = Math.round(state.cutawayPct) + '%';
    const slider = el('ha-cutaway-slider');
    if (slider && Number(slider.value) !== Math.round(state.cutawayPct)) {
      slider.value = String(Math.round(state.cutawayPct));
    }
    const normAxis = getNormalizedCutawayAxis();
    document.querySelectorAll('[data-ha-cutaway-axis]').forEach((btn) => {
      const btnAxis = getNormalizedCutawayAxis(btn.getAttribute('data-ha-cutaway-axis'));
      btn.classList.toggle('is-active', btnAxis === normAxis);
    });
    document.querySelectorAll('[data-ha-cutaway-scope]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-cutaway-scope') === state.cutawayScope);
    });
    const flipBtn = el('ha-cutaway-flip');
    if (flipBtn) flipBtn.classList.toggle('is-active', Boolean(state.cutawayFlipped));
    const guideBtn = el('ha-cutaway-guide');
    if (guideBtn) guideBtn.classList.toggle('is-active', Boolean(state.cutawayShowGuide));

    const landmarkEl = el('ha-cutaway-landmark');
    if (landmarkEl) {
      const t = Math.max(0, Math.min(1, state.cutawayPct / 100));
      landmarkEl.textContent = getCutawayLandmarkLabel(normAxis, t, getLang() === 'en');
    }
  }

  async function resetCutawaySection() {
    state.cutawayAxis = 'coronal';
    state.cutawayFlipped = false;
    state.cutawayScope = 'all';
    state.cutawayShowGuide = true;
    state.cutawayPct = 52;
    state.isIsolated = false;
    state.isXray = false;
    state.hiddenOrganIds.clear();
    if (!state.cutawayEnabled) {
      await setDisplayMode('cutaway');
    } else {
      updateCutawayControlsUI();
      updateCutawayPlane();
      applyXrayAndIsolationVisuals();
      renderLayerButtons();
      renderQuickCard();
      orientCameraForCutaway('coronal', false);
      requestRender();
    }
    setStatusPill(copy().statusCutawayReset, false);
  }

  function updateDisplayModeButtonsUI() {
    document.querySelectorAll('[data-ha-view-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ha-view-mode') === state.activeViewMode);
    });
  }

  async function setDisplayMode(mode) {
    const wasCutaway = Boolean(state.cutawayEnabled);
    const modeDefs = {
      'skin-only': {
        layers: ['skin'],
        skinOpacity: 1.0,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: false
      },
      'full-anatomy': {
        layers: ['skin', 'skeletal', 'muscular', 'organs', 'reproductive'],
        skinOpacity: 1.0,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: false
      },
      'skeleton-only': {
        layers: ['skeletal'],
        skinOpacity: state.skinOpacity,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: false
      },
      'muscles-only': {
        layers: ['muscular'],
        skinOpacity: state.skinOpacity,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: false
      },
      'internal-anatomy': {
        layers: ['organs', 'cardiovascular', 'endocrine', 'reproductive'],
        skinOpacity: state.skinOpacity,
        skinSubLayer: 'epidermis',
        reproScope: 'internal',
        cutaway: false
      },
      'cutaway': {
        layers: ['skin', 'muscular', 'skeletal', 'organs', 'cardiovascular', 'nervous', 'reproductive'],
        skinOpacity: 1.0,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: true
      },
      'skin-skeleton': {
        layers: ['skin', 'skeletal'],
        skinOpacity: 0.48,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: false
      },
      'reproductive-only': {
        layers: ['reproductive'],
        skinOpacity: state.skinOpacity,
        skinSubLayer: 'epidermis',
        reproScope: 'all',
        cutaway: false
      }
    };
    const def = modeDefs[mode];
    if (!def) return;
    state.activeViewMode = mode;
    state.selectedOrganId = null;
    state.selectedNodeCard = null;
    selectedNodeMeshRef = null;
    state.isIsolated = false;
    state.isXray = false;
    state.skinSubLayer = def.skinSubLayer;
    state.skinOpacity = def.skinOpacity;
    state.reproScope = def.reproScope;
    state.cutawayEnabled = Boolean(def.cutaway);

    const targetSet = new Set(def.layers);
    for (const cfg of LAYER_CONFIGS) {
      state.layerVisibility[cfg.id] = targetSet.has(cfg.id);
    }

    updateDisplayModeButtonsUI();
    updateCutawayControlsUI();
    renderLayerButtons();
    updateSkinPanelUI();
    updateReproPanelUI();

    if (targetSet.has('skeletal')) {
      await ensureLayerLoaded('skeletal');
    }
    const rest = def.layers.filter((lid) => lid !== 'skeletal');
    if (rest.length) {
      await Promise.allSettled(rest.map((lid) => ensureLayerLoaded(lid)));
    }
    for (const [lid, grp] of layerGroups.entries()) {
      grp.visible = targetSet.has(lid);
    }
    updateCutawayPlane();
    applyXrayAndIsolationVisuals();
    renderQuickCard();
    updateControlButtonsState();
    if (state.cutawayEnabled) {
      setStatusPill(copy().statusCutawayReady, false);
      if (!wasCutaway) orientCameraForCutaway(state.cutawayAxis, state.cutawayFlipped);
    }
    requestRender();
  }

  async function setSkinPreset(preset) {
    if (preset === 'skin-only') {
      await setDisplayMode('skin-only');
      return;
    }
    if (preset === 'skin-muscles') {
      state.activeViewMode = 'custom';
      state.cutawayEnabled = false;
      state.selectedOrganId = null;
      state.selectedNodeCard = null;
      selectedNodeMeshRef = null;
      state.isIsolated = false;
      state.isXray = false;
      state.skinSubLayer = 'epidermis';
      state.skinOpacity = 0.55;
      for (const cfg of LAYER_CONFIGS) {
        state.layerVisibility[cfg.id] = cfg.id === 'skin' || cfg.id === 'muscular';
      }
      updateDisplayModeButtonsUI();
      updateCutawayControlsUI();
      renderLayerButtons();
      updateSkinPanelUI();
      updateReproPanelUI();
      await Promise.all([ensureLayerLoaded('skin'), ensureLayerLoaded('muscular')]);
      for (const [lid, grp] of layerGroups.entries()) {
        grp.visible = lid === 'skin' || lid === 'muscular';
      }
      applyXrayAndIsolationVisuals();
      renderQuickCard();
      updateControlButtonsState();
      requestRender();
    }
  }

  function disposeAndClearAllBuiltLayers() {
    clearMeshHighlights();
    selectedNodeMeshRef = null;
    for (const cMat of cutawayMaterialCache.values()) {
      if (cMat && cMat.dispose) cMat.dispose();
    }
    cutawayMaterialCache.clear();
    for (const [layerId, grp] of layerGroups.entries()) {
      const meshes = layerMeshes.get(layerId) || [];
      for (const m of meshes) {
        if (m.parent) m.parent.remove(m);
        if (!m.userData || !m.userData.isSkinDepthPrePass) {
          if (m.geometry) m.geometry.dispose();
        }
        if (layerId === 'skin') {
          if (m.userData && m.userData.baseMaterial && m.userData.baseMaterial.dispose) {
            m.userData.baseMaterial.dispose();
          } else if (m.material && m.material.dispose) {
            m.material.dispose();
          }
        }
      }
      if (grp.parent) grp.parent.remove(grp);
      state.layerStatus[layerId] = 'idle';
    }
    layerGroups.clear();
    layerMeshes.clear();
    layerLoadLocks.clear();
    state.loadedSexExtras.clear();
    skinFrontZCache.clear();
  }

  async function setBodySex(nextSex, opts) {
    const options = opts || {};
    if (nextSex !== 'male' && nextSex !== 'female') return;
    if (state.bodySex === nextSex) return;

    const mySeq = ++bodySexRequestSeq;
    state.bodySex = nextSex;
    updateBodySexUI();

    // Clear selected organ if it strictly belongs to the opposite sex
    if (state.selectedOrganId && window.HumanAnatomyDB) {
      const selOrgan = window.HumanAnatomyDB.getOrganById(state.selectedOrganId);
      if (selOrgan && (selOrgan.sex === 'male' || selOrgan.sex === 'female') && selOrgan.sex !== nextSex) {
        state.selectedOrganId = null;
        state.isIsolated = false;
      }
    }

    // Dispose and rebuild ALL loaded layers for the chosen sex (raw GLBs remain cached — zero re-download!)
    state.selectedNodeCard = null;
    selectedNodeMeshRef = null;
    disposeAndClearAllBuiltLayers();
    updateReproPanelUI();
    updateSkinPanelUI();
    renderLayerButtons();

    const visibleLayers = LAYER_CONFIGS
      .filter((cfg) => cfg.available && state.layerVisibility[cfg.id])
      .map((cfg) => cfg.id);

    // Load skeletal base first when active so sharedTransform is guaranteed before parallel layer builds
    if (visibleLayers.includes('skeletal')) {
      await ensureLayerLoaded('skeletal');
    }
    const otherVisible = visibleLayers.filter((lid) => lid !== 'skeletal');
    if (otherVisible.length) {
      await Promise.allSettled(otherVisible.map((lid) => ensureLayerLoaded(lid)));
    }

    if (mySeq !== bodySexRequestSeq) return;

    updateCutawayPlane();
    applyXrayAndIsolationVisuals();
    renderLayerButtons();
    renderQuickCard();
    updateReproPanelUI();
    updateSkinPanelUI();
    if (!options.silentStatus) {
      setStatusPill(nextSex === 'female' ? copy().statusSwitchedFemale : copy().statusSwitchedMale, false);
    }
    requestRender();
  }

  // =========================================================================
  // Highlighting, Visibility, Isolation & Camera Focusing
  // =========================================================================
  let sharedOutlineMaterial = null;
  let sharedOutlineClippedMaterial = null;
  function ensureOutlineMaterial() {
    if (!sharedOutlineMaterial && typeof THREE !== 'undefined') {
      sharedOutlineMaterial = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.90,
        depthTest: true,
        depthWrite: false
      });
    }
    return sharedOutlineMaterial;
  }

  function ensureOutlineClippedMaterial() {
    if (!sharedOutlineClippedMaterial && typeof THREE !== 'undefined') {
      sharedOutlineClippedMaterial = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.90,
        depthTest: true,
        depthWrite: false,
        clippingPlanes: cutawayPlane ? [cutawayPlane] : []
      });
    }
    return sharedOutlineClippedMaterial;
  }

  function attachHighlightToMesh(m) {
    if (!m || !m.userData) return;
    const baseMat = m.userData.baseMaterial || m.material;
    if (!baseMat) return;
    const clipMesh = shouldClipLayerInCutaway(m.userData.layerId);
    // Preserve the organ's authentic tissue color & texture, adding only a subtle luminous boost
    const cloned = baseMat.clone();
    if (cloned.emissive && cloned.emissive.setHex) {
      cloned.emissive.setHex(0x0ea5e9);
      cloned.emissiveIntensity = 0.36;
    }
    if (clipMesh && cutawayPlane) {
      cloned.clippingPlanes = [cutawayPlane];
      cloned.side = THREE.DoubleSide;
      cloned.needsUpdate = true;
    }
    m.material = cloned;
    highlightTempMaterials.push(cloned);
    highlightedMeshes.push(m);

    // Lightweight inverted-hull Outline Shell (clipped along active section plane when in cutaway mode)
    const outMat = clipMesh ? ensureOutlineClippedMaterial() : ensureOutlineMaterial();
    if (outMat && m.geometry && m.geometry.attributes && m.geometry.attributes.position && m.geometry.attributes.normal && m.parent) {
      const pos = m.geometry.attributes.position;
      const nrm = m.geometry.attributes.normal;
      if (pos.count <= 95000) {
        const outGeo = new THREE.BufferGeometry();
        const expanded = new Float32Array(pos.count * 3);
        const radius = m.geometry.boundingSphere ? m.geometry.boundingSphere.radius : 0.1;
        const thickness = Math.min(0.0042, Math.max(0.0014, radius * 0.032));
        for (let i = 0; i < pos.count; i++) {
          expanded[i * 3] = pos.getX(i) + nrm.getX(i) * thickness;
          expanded[i * 3 + 1] = pos.getY(i) + nrm.getY(i) * thickness;
          expanded[i * 3 + 2] = pos.getZ(i) + nrm.getZ(i) * thickness;
        }
        outGeo.setAttribute('position', new THREE.BufferAttribute(expanded, 3));
        if (m.geometry.index) outGeo.setIndex(m.geometry.index);
        outGeo.computeBoundingBox();
        outGeo.computeBoundingSphere();
        const shell = new THREE.Mesh(outGeo, outMat);
        shell.position.copy(m.position);
        shell.rotation.copy(m.rotation);
        shell.scale.copy(m.scale);
        shell.raycast = () => {};
        shell.renderOrder = 10;
        m.parent.add(shell);
        highlightOutlineMeshes.push(shell);
      }
    }
  }

  function clearMeshHighlights() {
    for (const m of highlightedMeshes) {
      if (!m || !m.userData) continue;
      if (m.userData.baseMaterial) {
        m.material = m.userData.baseMaterial;
      }
    }
    for (const mat of highlightTempMaterials) {
      if (mat && mat.dispose) mat.dispose();
    }
    for (const shell of highlightOutlineMeshes) {
      if (shell.parent) shell.parent.remove(shell);
      if (shell.geometry) shell.geometry.dispose();
    }
    highlightedMeshes = [];
    highlightTempMaterials = [];
    highlightOutlineMeshes = [];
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
    ensureSharedEffectMaterials();
    const selectedId = state.selectedOrganId;
    const targetOrgan = selectedId && window.HumanAnatomyDB ? window.HumanAnatomyDB.getOrganById(selectedId) : null;
    const targetRawNames = targetOrgan && targetOrgan.model_3d
      ? [...(Array.isArray(targetOrgan.model_3d.mesh_names) ? targetOrgan.model_3d.mesh_names : []), ...(Array.isArray(targetOrgan.model_3d.verified_mesh_names) ? targetOrgan.model_3d.verified_mesh_names : [])]
      : [];
    const targetMeshesSet = new Set(
      targetRawNames.map((n) => window.HumanAnatomyDB.normalizeMeshName(n)).filter(Boolean)
    );
    const isoMode = state.viewIsolationMode || (state.isIsolated ? 'isolated' : 'full');
    const isIsolatedActive = isoMode === 'isolated' && Boolean(selectedId || selectedNodeMeshRef);
    const isContextActive = isoMode === 'context' && Boolean(selectedId || selectedNodeMeshRef);
    const hiddenMeshesSet = buildHiddenMeshesSet();

    const skinVisible = Boolean(state.layerVisibility.skin);
    const cutawayActive = isCutawayActiveNow();
    if (cutawayActive) updateCutawayPlane();
    else if (sectionPlaneGuide) sectionPlaneGuide.visible = false;

    // Brighten interior cavity illumination when viewing cross-sections so sliced walls never turn dark
    if (hemiLightRef && hemiLightRef.groundColor) {
      hemiLightRef.groundColor.setHex(cutawayActive ? 0x5c6f85 : 0x2d3748);
    }
    if (rimLightRef) {
      rimLightRef.visible = cutawayActive || qualityTier === 'high';
      rimLightRef.intensity = cutawayActive ? 0.48 : 0.32;
    }

    // Keep internal X-Ray materials synced with section plane clipping
    const clipSkel = cutawayActive && shouldClipLayerInCutaway('skeletal');
    const clipMusc = cutawayActive && shouldClipLayerInCutaway('muscular');
    if (sharedXraySkeletalMaterial) {
      const had = sharedXraySkeletalMaterial.clippingPlanes && sharedXraySkeletalMaterial.clippingPlanes.length > 0;
      if (had !== clipSkel) {
        sharedXraySkeletalMaterial.clippingPlanes = clipSkel ? [cutawayPlane] : [];
        sharedXraySkeletalMaterial.needsUpdate = true;
      }
    }
    if (sharedXrayMuscularMaterial) {
      const had = sharedXrayMuscularMaterial.clippingPlanes && sharedXrayMuscularMaterial.clippingPlanes.length > 0;
      if (had !== clipMusc) {
        sharedXrayMuscularMaterial.clippingPlanes = clipMusc ? [cutawayPlane] : [];
        sharedXrayMuscularMaterial.needsUpdate = true;
      }
    }

    const skinSolidOpaque =
      skinVisible &&
      !cutawayActive &&
      state.skinSubLayer === 'epidermis' &&
      state.skinOpacity >= 0.99 &&
      !selectedId &&
      !state.isXray;

    // Disable opaque skin depth pre-pass when Cutaway, X-ray or transparent internal layers are active
    const disableSkinPrePass = Boolean(
      cutawayActive ||
      state.isXray ||
      selectedId ||
      state.layerVisibility.vessels ||
      state.layerVisibility.ligaments ||
      state.layerVisibility.organs ||
      state.layerVisibility.reproductive
    );

    clearMeshHighlights();

    let visibleMeshCount = 0;

    for (const [layerId, meshes] of layerMeshes.entries()) {
      const layerVis = Boolean(state.layerVisibility[layerId]);
      const clipThisLayer = cutawayActive && shouldClipLayerInCutaway(layerId);
      for (const m of meshes) {
        const meshSex = m.userData.sex || 'both';
        if (meshSex !== 'both' && meshSex !== state.bodySex) {
          m.visible = false;
          m.userData.logicalHidden = true;
          continue;
        }

        if (layerId === 'reproductive' && state.reproScope !== 'all') {
          const mg = m.userData.reproGroup || classifyReproGroup(m.userData.rawNodeName || m.name, state.bodySex);
          if (mg !== state.reproScope) {
            m.visible = false;
            m.userData.logicalHidden = true;
            continue;
          }
        }

        const isHiddenByUser =
          (m.userData.anatomyId && state.hiddenOrganIds.has(m.userData.anatomyId)) ||
          (hiddenMeshesSet.size > 0 && hiddenMeshesSet.has(m.userData.normName));

        if (isHiddenByUser) {
          m.visible = false;
          m.userData.logicalHidden = true;
          continue;
        }

        if (layerId === 'skin') {
          const role = m.userData.skinRole;
          if (role === 'depth-prepass') {
            if (cutawayActive) m.visible = false;
            continue;
          }
          const baseMat = m.userData.baseMaterial || m.material;
          if (!m.userData.baseMaterial && m.material) m.userData.baseMaterial = m.material;

          if (role === 'anatomical-detail' || role === 'hair') {
            const isHair = role === 'hair';
            const showDetail = (!isHair || state.skinHairVisible) && state.skinSubLayer === 'epidermis' && state.skinOpacity >= 0.45 && !(state.isIsolated && selectedId);
            if (!showDetail) {
              m.visible = false;
              m.userData.logicalHidden = true;
              continue;
            }
            m.visible = true;
            m.userData.logicalHidden = false;
            const isBaseTransparent = Boolean(m.userData.baseTransparent);
            const effOp = isBaseTransparent ? m.userData.baseOpacity * state.skinOpacity : state.skinOpacity;
            const isOpaque = !isBaseTransparent && effOp >= 0.99;
            if (baseMat) {
              if (baseMat.transparent !== !isOpaque) {
                baseMat.transparent = !isOpaque;
                baseMat.needsUpdate = true;
              }
              baseMat.opacity = effOp;
              baseMat.depthWrite = isOpaque || (isHair && baseMat.alphaTest > 0);
              if (m.userData.baseSide !== undefined && baseMat.side !== m.userData.baseSide) {
                baseMat.side = m.userData.baseSide;
                baseMat.needsUpdate = true;
              }
            }
            m.material = clipThisLayer ? getCutawayMaterial(baseMat) : baseMat;
            if (layerVis && m.visible) visibleMeshCount++;
            continue;
          }
          if (role === 'dermis-shell') {
            if (state.skinSubLayer === 'dermis') {
              m.visible = true;
              m.userData.logicalHidden = false;
              baseMat.transparent = false;
              baseMat.opacity = 1.0;
              baseMat.depthWrite = true;
            } else {
              m.visible = false;
              m.userData.logicalHidden = true;
              continue;
            }
          } else if (role === 'hypodermis-shell') {
            if (state.skinSubLayer === 'hypodermis') {
              m.visible = true;
              m.userData.logicalHidden = false;
              baseMat.transparent = false;
              baseMat.opacity = 1.0;
              baseMat.depthWrite = true;
            } else {
              m.visible = false;
              m.userData.logicalHidden = true;
              continue;
            }
          } else if (role === 'hypodermis') {
            if (state.skinSubLayer === 'hypodermis') {
              m.visible = true;
              m.userData.logicalHidden = false;
              applySRGBColorToMaterial(baseMat, 0xfff6e0);
              baseMat.transparent = false;
              baseMat.opacity = 1.0;
              baseMat.depthWrite = true;
            } else {
              m.visible = false;
              m.userData.logicalHidden = true;
              continue;
            }
          } else {
            m.visible = true;
            m.userData.logicalHidden = false;
            const prePass = m.userData.depthPrePassMesh;
            if (state.skinSubLayer === 'dermis') {
              // Subtle whisper-light epidermis outline halo over solid fibrous Dermis shell (zero gray muscle bleed-through!)
              applySRGBColorToMaterial(baseMat, m.userData.baseColor);
              baseMat.transparent = true;
              baseMat.opacity = 0.08;
              baseMat.depthWrite = false;
              if (prePass) prePass.visible = false;
              m.userData.nonPickableWhenGhost = true;
            } else if (state.skinSubLayer === 'hypodermis') {
              // Subtle whisper-light epidermis outline halo over solid golden adipose Hypodermis shell (zero white ghost!)
              applySRGBColorToMaterial(baseMat, m.userData.baseColor);
              baseMat.transparent = true;
              baseMat.opacity = 0.08;
              baseMat.depthWrite = false;
              if (prePass) prePass.visible = false;
              m.userData.nonPickableWhenGhost = true;
            } else {
              applySRGBColorToMaterial(baseMat, m.userData.baseColor);
              const op = state.skinOpacity;
              const isOpaque = op >= 0.99;
              baseMat.transparent = !isOpaque;
              baseMat.opacity = op;
              baseMat.depthWrite = isOpaque;
              if (prePass) prePass.visible = layerVis && m.visible && !isOpaque && !disableSkinPrePass;
              m.userData.nonPickableWhenGhost = op < 0.75;
            }
          }

          m.material = clipThisLayer ? getCutawayMaterial(baseMat) : baseMat;

          const skinIsMatch =
            (selectedId && m.userData.anatomyId === selectedId) ||
            (targetMeshesSet.size > 0 && targetMeshesSet.has(m.userData.normName)) ||
            (!selectedId && selectedNodeMeshRef && m === selectedNodeMeshRef);

          if (isIsolatedActive && !skinIsMatch) {
            m.visible = false;
            m.userData.logicalHidden = true;
            if (m.userData.depthPrePassMesh) m.userData.depthPrePassMesh.visible = false;
          } else if (isContextActive && !skinIsMatch) {
            m.material = getContextGhostMaterial(baseMat);
            if (m.userData.depthPrePassMesh) m.userData.depthPrePassMesh.visible = false;
            m.userData.nonPickableWhenGhost = true;
            if (layerVis && m.visible) visibleMeshCount++;
          } else if (layerVis && m.visible) {
            visibleMeshCount++;
          }
          continue;
        }

        if (skinSolidOpaque) {
          m.visible = false;
          m.userData.logicalHidden = true;
          continue;
        }

        const isMatch =
          (selectedId && m.userData.anatomyId === selectedId) ||
          (targetMeshesSet.size > 0 && targetMeshesSet.has(m.userData.normName)) ||
          (!selectedId && selectedNodeMeshRef && m === selectedNodeMeshRef);

        if (isMatch) {
          m.visible = true;
          m.userData.logicalHidden = false;
          if (m.userData.baseMaterial) {
            m.material = clipThisLayer ? getCutawayMaterial(m.userData.baseMaterial) : m.userData.baseMaterial;
          }
          attachHighlightToMesh(m);
        } else if (isIsolatedActive) {
          m.visible = false;
          m.userData.logicalHidden = true;
        } else if (isContextActive) {
          m.visible = true;
          m.userData.logicalHidden = false;
          if (m.userData.baseMaterial) {
            m.material = getContextGhostMaterial(m.userData.baseMaterial);
          }
        } else if (state.isXray && (layerId === 'skeletal' || layerId === 'muscular')) {
          m.visible = true;
          m.userData.logicalHidden = false;
          m.material = layerId === 'muscular' ? sharedXrayMuscularMaterial : sharedXraySkeletalMaterial;
        } else {
          // Keep surrounding organs 100% natural, realistic & visible during selection & cross-section cuts
          m.visible = true;
          m.userData.logicalHidden = false;
          if (m.userData.baseMaterial) {
            m.material = clipThisLayer
              ? getCutawayMaterial(m.userData.baseMaterial)
              : m.userData.baseMaterial;
          }
        }

        if (layerVis && m.visible) visibleMeshCount++;
      }
    }

    if (!selectedId && state.selectedNodeCard && selectedNodeMeshRef && selectedNodeMeshRef.visible && state.layerVisibility[selectedNodeMeshRef.userData.layerId]) {
      attachHighlightToMesh(selectedNodeMeshRef);
    }

    perfMetrics.activeMeshes = visibleMeshCount;
    updateHudDom();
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
    updateReproPanelUI();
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
    updateReproPanelUI();
    renderQuickCard();
    if (state.detailModalOrganId) {
      renderDetailModal(state.detailModalOrganId);
    }
  }

  function tweenCameraTo(endPos, endTarget, durationMs) {
    if (!camera || !controls) return;
    controls.stopInertia();
    cameraTween = {
      startTime: performance.now(),
      duration: durationMs || 600,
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
      state.viewIsolationMode = 'full';
      state.isXray = false;
      state.autoRotate = false;
      state.hiddenOrganIds.clear();
      updateControlButtonsState();
      updateIsolationBarUI();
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
    tweenCameraTo(center.clone().addScaledVector(dir, dist), center, 650);
  }

  function handleMeshClick(mesh, opts) {
    if (!mesh || !mesh.userData) return;
    let organ = null;
    if (mesh.userData.anatomyId && window.HumanAnatomyDB) {
      organ = window.HumanAnatomyDB.getOrganById(mesh.userData.anatomyId);
    }
    if (!organ && window.HumanAnatomyDB) {
      organ = window.HumanAnatomyDB.findOrganByMeshName(mesh.userData.rawNodeName, mesh.userData.layerId, state.bodySex);
    }
    if (organ) {
      state.selectedNodeCard = null;
      selectOrgan(organ.id, { openDetail: false, focusCamera: false });
      return;
    }

    // Full synthesized scientific card for specific unmapped Z-Anatomy muscles, nerves, bronchi, cartilages & ligaments
    const synthesized = window.HumanAnatomyDB && window.HumanAnatomyDB.resolveMeshScientificCard
      ? window.HumanAnatomyDB.resolveMeshScientificCard(mesh.userData.rawNodeName, mesh.userData.layerId, state.bodySex)
      : null;

    state.selectedOrganId = null;
    state.selectedNodeCard = synthesized;
    selectedNodeMeshRef = mesh;
    if (state.viewIsolationMode !== 'isolated' && state.viewIsolationMode !== 'context') {
      state.viewIsolationMode = 'full';
      state.isIsolated = false;
    }
    updateIsolationBarUI();
    applyXrayAndIsolationVisuals();
    renderQuickCard();
    const displayName = synthesized
      ? (getLang() === 'en' ? synthesized.name_en : synthesized.name_ar)
      : (mesh.userData.rawNodeName || 'Anatomical Structure');
    setStatusPill((getLang() === 'en' ? 'Selected part: ' : 'الجزء المحدد: ') + displayName, false);
    requestRender();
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
    state.selectedNodeCard = null;
    selectedNodeMeshRef = null;
    if (options.isolationMode) {
      state.viewIsolationMode = options.isolationMode;
      state.isIsolated = options.isolationMode === 'isolated';
    } else if (state.viewIsolationMode === 'isolated' || state.viewIsolationMode === 'context') {
      // Keep user's chosen isolation/context mode when jumping between organs
      state.isIsolated = state.viewIsolationMode === 'isolated';
    } else {
      state.viewIsolationMode = 'full';
      state.isIsolated = false;
    }
    state.hiddenOrganIds.delete(organ.id);
    updateIsolationBarUI();

    if (options.switchToExplorer !== false) {
      setView('explorer');
    }

    if (organ.model_3d && organ.model_3d.available && organ.model_3d.layer) {
      const targetLayer = organ.model_3d.layer;
      if (targetLayer === 'skin' && organ.id === 'integumentary_008') {
        state.skinSubLayer = 'hypodermis';
      } else if (!state.cutawayEnabled && targetLayer === 'skin' && state.skinOpacity >= 0.90) {
        state.skinOpacity = 0.62;
      }
      state.layerVisibility[targetLayer] = true;
      await ensureLayerLoaded(targetLayer);
      updateSkinPanelUI();
      updateReproPanelUI();
      applyXrayAndIsolationVisuals();
      if (options.focusCamera !== false) {
        focusHighlightedMeshes();
      }
    } else {
      applyXrayAndIsolationVisuals();
    }

    renderLayerButtons();
    updateReproPanelUI();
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
      const latin = o.latin_name ? ` • ${o.latin_name}` : '';
      const has3D = o.model_3d && o.model_3d.available;
      return `
        <button
          type="button"
          data-ha-select-organ="${escapeHtml(o.id)}"
          class="w-full px-3 py-2 text-start ha-search-item flex items-center justify-between gap-2 border-b last:border-b-0"
        >
          <div class="min-w-0">
            <div class="text-xs font-bold truncate">${escapeHtml(name)}</div>
            <div class="text-[10px] ha-text-muted truncate">${escapeHtml(sysName)}${escapeHtml(latin)}</div>
          </div>
          <span class="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${has3D ? 'bg-sky-500/20 text-sky-400' : 'bg-amber-500/15 text-amber-400'}">
            ${has3D ? '3D' : (getLang() === 'en' ? 'Ref' : 'مرجع')}
          </span>
        </button>
      `;
    }).join('');
  }

  function renderQuickCard() {
    const card = el('ha-quick-card');
    if (!card) return;
    const o = state.selectedOrganId && window.HumanAnatomyDB
      ? window.HumanAnatomyDB.getOrganById(state.selectedOrganId)
      : state.selectedNodeCard;
    if (!o || !window.HumanAnatomyDB) {
      card.classList.add('hidden');
      return;
    }

    const c = copy();
    const isEn = getLang() === 'en';
    const sys = window.HumanAnatomyDB.getSystemById(o.system_id);
    const has3D = o.model_3d && o.model_3d.available;
    const isSynthesized = Boolean(o.isSynthesizedNode);
    const isHidden = !isSynthesized && state.hiddenOrganIds.has(o.id);
    const descText = localizeField(o, 'description');
    const structText = localizeField(o, 'structure');
    const originText = localizeField(o, 'origin');
    const insertionText = localizeField(o, 'insertion');
    const pathwayText = localizeField(o, 'pathway');
    const subs = Array.isArray(o.substructures) ? o.substructures : [];
    const rels = !isSynthesized ? window.HumanAnatomyDB.getRelationshipsForOrgan(o.id) : [];
    const sources = Array.isArray(o.sources) ? o.sources : [];

    const subsHtml = subs.length
      ? `<div class="pt-1 border-t ha-border-b space-y-1">
          <div class="text-[10px] font-extrabold ha-accent-text">${isEn ? 'Substructures' : 'الأجزاء الفرعية'}</div>
          <div class="flex flex-wrap gap-1">${subs.slice(0, 10).map((s) => `<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-500/15 ha-text-muted">${escapeHtml(isEn ? (s.en || s.ar) : (s.ar || s.en))}</span>`).join('')}</div>
        </div>`
      : '';

    const relsHtml = rels.length
      ? `<div class="pt-1 border-t ha-border-b space-y-1">
          <div class="text-[10px] font-extrabold ha-accent-text">${isEn ? 'Anatomical Relationships' : 'العلاقات بالتراكيب المحيطة'}</div>
          <div class="flex flex-wrap gap-1">${rels.slice(0, 6).map((r) => {
            const peer = window.HumanAnatomyDB.getOrganById(r.peerId);
            if (!peer) return '';
            return `<button type="button" data-ha-select-organ="${escapeHtml(peer.id)}" class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 font-bold cursor-pointer">${escapeHtml(localizeField(peer, 'name'))}</button>`;
          }).join('')}</div>
        </div>`
      : '';

    const srcHtml = sources.length
      ? `<div class="pt-1 border-t ha-border-b text-[10px] ha-text-muted truncate">
          <strong>${isEn ? 'Source:' : 'المصدر:'}</strong> ${escapeHtml(sources[0].title || sources[0].name || sources[0])}
        </div>`
      : '';

    const parentObj = !isSynthesized && window.HumanAnatomyDB.getParent ? window.HumanAnatomyDB.getParent(o.id) : null;
    const childrenList = !isSynthesized && window.HumanAnatomyDB.getChildren ? window.HumanAnatomyDB.getChildren(o.id) : [];
    const srcRef = o.source_reference || null;
    const currentIsoMode = state.viewIsolationMode || (state.isIsolated ? 'isolated' : 'full');

    const parentHtml = parentObj
      ? `<div class="pt-1 border-t ha-border-b flex items-center gap-1.5 text-[10px]">
          <span class="ha-text-muted font-bold shrink-0">${escapeHtml(c.parentLabel)}:</span>
          <button type="button" data-ha-select-organ="${escapeHtml(parentObj.id)}" class="px-2 py-0.5 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 font-bold truncate">↑ ${escapeHtml(localizeField(parentObj, 'name'))}</button>
        </div>`
      : '';

    const childrenHtml = childrenList.length
      ? `<div class="pt-1 border-t ha-border-b space-y-1">
          <div class="text-[10px] font-extrabold ha-accent-text">${escapeHtml(c.childrenLabel)} (${childrenList.length})</div>
          <div class="flex flex-wrap gap-1">${childrenList.slice(0, 12).map((ch) => {
            const ch3D = ch.model_3d && ch.model_3d.available;
            return `<button type="button" data-ha-select-organ="${escapeHtml(ch.id)}" class="text-[10px] px-1.5 py-0.5 rounded font-bold cursor-pointer ${ch3D ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25' : 'bg-slate-500/15 ha-text-muted hover:bg-slate-500/25'}">${escapeHtml(localizeField(ch, 'name'))}</button>`;
          }).join('')}</div>
        </div>`
      : '';

    const pdfRefHtml = srcRef
      ? `<div class="pt-1 border-t ha-border-b text-[10px] ha-text-muted">
          <strong>${escapeHtml(c.pdfSourceLabel)}:</strong> ${escapeHtml(srcRef.document)} — ${escapeHtml(isEn ? ('Part ' + srcRef.part + ': ' + srcRef.part_title_en) : ('الجزء ' + srcRef.part + ': ' + srcRef.part_title_ar))} (p. ${escapeHtml(srcRef.pdf_pages)})
        </div>`
      : '';

    card.classList.remove('hidden');
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5 mb-1">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md" style="background:${escapeHtml(sys ? sys.accent : '#38bdf8')}22;color:${escapeHtml(sys ? sys.accent : '#38bdf8')}">${escapeHtml(sys ? localizeField(sys, 'name') : o.system_id)}</span>
            <span class="text-[10px] font-mono ha-text-muted">${escapeHtml(o.id)}</span>
          </div>
          <h3 class="text-sm sm:text-base font-extrabold leading-snug">${escapeHtml(localizeField(o, 'name'))}</h3>
          <p class="text-[11px] font-mono ha-text-muted truncate">${escapeHtml(isEn ? o.name_ar : o.name_en)}</p>
          ${o.latin_name ? `<p class="text-[10px] italic text-sky-400/90 truncate">${escapeHtml(c.latinLabel)}: ${escapeHtml(o.latin_name)}</p>` : ''}
        </div>
        <button type="button" data-ha-clear-selection="1" class="w-7 h-7 rounded-lg ha-icon-btn flex items-center justify-center shrink-0" aria-label="${escapeHtml(c.quickClear)}">✕</button>
      </div>
      <div class="space-y-1.5 text-xs">
        ${descText ? `<p class="leading-relaxed ha-text-muted">${escapeHtml(descText)}</p>` : ''}
        <p class="leading-relaxed"><strong class="ha-accent-text">${escapeHtml(c.detailLocation)}:</strong> ${escapeHtml(localizeField(o, 'location'))}</p>
        <p class="leading-relaxed"><strong class="ha-accent-text">${escapeHtml(c.detailFunction)}:</strong> ${escapeHtml(localizeField(o, 'function'))}</p>
        ${structText ? `<p class="leading-relaxed"><strong class="ha-accent-text">${escapeHtml(c.detailStructure)}:</strong> ${escapeHtml(structText)}</p>` : ''}
        ${originText ? `<p class="leading-relaxed"><strong class="text-rose-400">${escapeHtml(c.detailOrigin)}:</strong> ${escapeHtml(originText)}</p>` : ''}
        ${insertionText ? `<p class="leading-relaxed"><strong class="text-rose-400">${escapeHtml(c.detailInsertion)}:</strong> ${escapeHtml(insertionText)}</p>` : ''}
        ${pathwayText ? `<p class="leading-relaxed"><strong class="text-amber-400">${isEn ? 'Pathway' : 'المسار'}:</strong> ${escapeHtml(pathwayText)}</p>` : ''}
        ${parentHtml}
        ${childrenHtml}
        ${subsHtml}
        ${relsHtml}
        ${pdfRefHtml}
        ${srcHtml}
      </div>
      ${!has3D ? `<div class="text-[11px] px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-400">⚠ ${escapeHtml(c.missingMeshBadge)} — ${escapeHtml(localizeField(o.model_3d, 'missing_reason') || localizeField(o.model_3d, 'note') || c.no3DAvailableBadge)}</div>` : ''}
      ${has3D ? `
        <div class="grid grid-cols-3 gap-1 pt-1">
          <button type="button" data-ha-iso-mode="isolated" class="ha-icon-btn py-1.5 px-1.5 rounded-lg text-[10px] font-extrabold text-center ${currentIsoMode === 'isolated' ? 'is-active' : ''}">${escapeHtml(c.viewModeIsolated)}</button>
          <button type="button" data-ha-iso-mode="context" class="ha-icon-btn py-1.5 px-1.5 rounded-lg text-[10px] font-extrabold text-center ${currentIsoMode === 'context' ? 'is-active' : ''}">${escapeHtml(c.viewModeContext)}</button>
          <button type="button" data-ha-iso-mode="full" class="ha-icon-btn py-1.5 px-1.5 rounded-lg text-[10px] font-extrabold text-center ${currentIsoMode === 'full' ? 'is-active' : ''}">${escapeHtml(c.viewModeFull)}</button>
        </div>
      ` : ''}
      <div class="flex flex-wrap items-center gap-1.5 pt-1">
        ${!isSynthesized ? `
          <button type="button" data-ha-open-detail="${escapeHtml(o.id)}" class="flex-1 py-2 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs text-center transition-colors">
            ${escapeHtml(c.quickOpenDetail)}
          </button>
        ` : ''}
        ${has3D ? `
          ${!isSynthesized ? `
            <button type="button" data-ha-toggle-hide-part="${escapeHtml(o.id)}" class="py-2 px-2.5 rounded-xl ha-icon-btn text-xs font-bold ${isHidden ? 'is-active' : ''}">
              ${escapeHtml(isHidden ? c.quickShowPart : c.quickHidePart)}
            </button>
          ` : ''}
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

    const c = copy();
    const lang = getLang();
    const notes = lang === 'en' ? db.notes_en : db.notes_ar;

    const refParts = window.HumanAnatomyDB.getReferenceParts ? window.HumanAnatomyDB.getReferenceParts() : [];
    const activePartNum = Number(state.expandedPdfPart) || 1;
    const pdfIndexesHtml = refParts.length ? `
      <section class="ha-surface rounded-3xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b ha-border-b pb-3">
          <div>
            <h2 class="text-base sm:text-lg font-black ha-accent-text">${escapeHtml(c.refIndexesTitle)}</h2>
            <p class="text-[11px] sm:text-xs ha-text-muted mt-0.5">${escapeHtml(lang === 'en' ? 'Click any part or structure to open details or jump & isolate directly in 3D.' : 'انقر على أي جزء أو تركيب لفتح التفاصيل أو الانتقال والعزل المباشر داخل المجسم 3D.')}</p>
          </div>
          <span class="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-400">266 pp • 10 Parts</span>
        </div>
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          ${refParts.map((rp) => `
            <button type="button" data-ha-pdf-part="${rp.part}" class="ha-pill-btn shrink-0 text-[11px] ${activePartNum === rp.part ? 'is-active' : ''}">
              <span class="font-mono font-black">${rp.part}.</span>
              <span>${escapeHtml(lang === 'en' ? rp.title_en : rp.title_ar)}</span>
            </button>
          `).join('')}
        </div>
        ${refParts.filter((rp) => rp.part === activePartNum).map((rp) => `
          <div class="space-y-3 pt-1">
            <div class="ha-organ-card rounded-2xl p-3.5 space-y-1">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-sm sm:text-base font-black">${rp.part}. ${escapeHtml(lang === 'en' ? rp.title_en : rp.title_ar)}</h3>
                <span class="text-[10px] font-mono ha-badge-muted px-2 py-0.5 rounded">PDF pp. ${escapeHtml(rp.pdf_pages)}</span>
              </div>
              <p class="text-xs ha-text-muted leading-relaxed">${escapeHtml(lang === 'en' ? rp.summary_en : rp.summary_ar)}</p>
            </div>
            ${(rp.sections || []).map((sec) => {
              const items = (sec.organ_ids || [])
                .map((id) => window.HumanAnatomyDB.getOrganById(id))
                .filter(Boolean);
              return `
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 px-1">
                    <h4 class="text-xs sm:text-sm font-extrabold">${escapeHtml(lang === 'en' ? sec.title_en : sec.title_ar)}</h4>
                    <span class="text-[10px] font-mono ha-text-muted">p. ${escapeHtml(sec.pdf_pages)} • ${items.length}</span>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    ${items.map((o) => {
                      const has3D = o.model_3d && o.model_3d.available;
                      const wrongSex = o.sex && o.sex !== 'both' && o.sex !== state.bodySex;
                      return `
                        <div class="ha-organ-card rounded-xl p-2.5 flex items-center justify-between gap-2">
                          <button type="button" data-ha-open-detail="${escapeHtml(o.id)}" class="min-w-0 text-start flex-1">
                            <div class="text-xs font-bold truncate">${escapeHtml(localizeField(o, 'name'))}</div>
                            <div class="text-[10px] ha-text-muted truncate font-mono">${escapeHtml(o.latin_name || (lang === 'en' ? o.name_ar : o.name_en))}</div>
                          </button>
                          <div class="flex items-center gap-1 shrink-0">
                            ${has3D ? `
                              <button type="button" data-ha-isolate-3d="${escapeHtml(o.id)}" class="px-2 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 text-sky-400 font-bold text-[10px]" title="${escapeHtml(wrongSex ? (lang === 'en' ? 'Switches body model' : 'يبدّل نموذج الجسم تلقائياً') : '')}">${escapeHtml(c.isolate3DBtn)}</button>
                            ` : `<span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 font-bold">${escapeHtml(lang === 'en' ? 'No 3D' : 'بلا مجسم')}</span>`}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `).join('')}
      </section>
    ` : '';

    view.innerHTML = `
      <div class="max-w-6xl mx-auto p-4 sm:p-6 space-y-5 pb-12">
        ${pdfIndexesHtml}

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
          ${o.latin_name ? `<p class="text-xs italic text-sky-400">${escapeHtml(c.latinLabel)}: ${escapeHtml(o.latin_name)}</p>` : ''}
          ${o.source_reference ? `<p class="text-[11px] ha-text-muted">${escapeHtml(c.pdfSourceLabel)}: <strong>${escapeHtml(o.source_reference.document)}</strong> — ${escapeHtml(lang === 'en' ? ('Part ' + o.source_reference.part + ': ' + o.source_reference.part_title_en) : ('الجزء ' + o.source_reference.part + ': ' + o.source_reference.part_title_ar))} (p. ${escapeHtml(o.source_reference.pdf_pages)})</p>` : ''}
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

      ${(function () {
        const pChain = window.HumanAnatomyDB.getParentChain ? window.HumanAnatomyDB.getParentChain(o.id) : [];
        const kids = window.HumanAnatomyDB.getChildren ? window.HumanAnatomyDB.getChildren(o.id) : [];
        if (!pChain.length && !kids.length) return '';
        return `
          <div class="ha-organ-card rounded-2xl p-4 space-y-2.5 mb-4">
            ${pChain.length ? `
              <div class="flex flex-wrap items-center gap-1.5 text-xs">
                <span class="font-extrabold ha-text-muted">${escapeHtml(c.parentLabel)}:</span>
                ${pChain.map((p) => `<button type="button" data-ha-open-detail="${escapeHtml(p.id)}" class="px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 font-bold">${escapeHtml(localizeField(p, 'name'))}</button>`).join('<span class="ha-text-muted">→</span>')}
              </div>
            ` : ''}
            ${kids.length ? `
              <div class="space-y-1.5">
                <div class="text-xs font-extrabold ha-accent-text">${escapeHtml(c.childrenLabel)} (${kids.length})</div>
                <div class="flex flex-wrap gap-1.5">
                  ${kids.map((ch) => `<button type="button" data-ha-open-detail="${escapeHtml(ch.id)}" class="text-xs font-bold px-2.5 py-1 rounded-lg ${ch.model_3d && ch.model_3d.available ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25' : 'ha-badge-muted'}">${escapeHtml(localizeField(ch, 'name'))}</button>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      })()}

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
              ? escapeHtml((o.model_3d.attribution || 'Z-Anatomy / BodyParts3D') + ' • ' + (c.layers[o.model_3d.layer] || o.model_3d.layer) + (o.model_3d.verified_mesh_count ? (' • ' + o.model_3d.verified_mesh_count + ' mesh') : ''))
              : escapeHtml('⚠ ' + c.missingMeshBadge + ' — ' + (localizeField(o.model_3d, 'missing_reason') || localizeField(o.model_3d, 'note') || c.no3DAvailableBadge))}
          </div>
          ${has3D && o.model_3d.id ? `<div class="text-[11px] font-mono ha-accent-text">${escapeHtml(c.detailModelIdLabel)}: ${escapeHtml(o.model_3d.id)}</div>` : ''}
        </div>
        ${has3D ? `
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-ha-toggle-hide-part="${escapeHtml(o.id)}" class="py-2 px-3 rounded-xl ha-icon-btn text-xs font-extrabold ${isHidden ? 'is-active' : ''}">
              ${escapeHtml(isHidden ? c.quickShowPart : c.quickHidePart)}
            </button>
            <button type="button" data-ha-isolate-3d="${escapeHtml(o.id)}" class="py-2 px-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-300 font-extrabold text-xs shrink-0">
              ${escapeHtml(c.isolate3DBtn)}
            </button>
            <button type="button" data-ha-jump-3d="${escapeHtml(o.id)}" class="py-2 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs shrink-0">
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

    // Pause background main atlas WebGL loop so 3D Human Atlas has 100% GPU priority
    if (typeof window.__pauseMainAtlasEngine === 'function') {
      window.__pauseMainAtlasEngine();
    }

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

    // If all layers were previously hidden, restore the base skeletal body so the scene is never empty on open
    const anyVisible = LAYER_CONFIGS.some((cfg) => cfg.available && state.layerVisibility[cfg.id]);
    if (!anyVisible) {
      state.layerVisibility.skeletal = true;
    }

    // Retry any layers left in error status from earlier attempts
    for (const cfg of LAYER_CONFIGS) {
      if (state.layerStatus[cfg.id] === 'error') {
        state.layerStatus[cfg.id] = 'idle';
      }
    }

    const toLoad = LAYER_CONFIGS.filter((cfg) => cfg.available && state.layerVisibility[cfg.id]).map((cfg) => cfg.id);
    if (toLoad.includes('skeletal')) {
      await ensureLayerLoaded('skeletal');
    }
    const remaining = toLoad.filter((lid) => lid !== 'skeletal');
    if (remaining.length) {
      await Promise.allSettled(remaining.map((lid) => ensureLayerLoaded(lid)));
    }

    renderLayerButtons();
    updateSkinPanelUI();
    updateReproPanelUI();
    applyXrayAndIsolationVisuals();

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
    if (typeof window.__resumeMainAtlasEngine === 'function') {
      window.__resumeMainAtlasEngine();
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
      if (target.id === 'ha-fullscreen-toggle') {
        toggleFullscreen();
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
        const isDesktop = window.innerWidth >= 768;
        if (isDesktop) {
          state.desktopLayersOpen = !state.desktopLayersOpen;
        } else {
          state.mobileLayersOpen = !state.mobileLayersOpen;
        }
        syncSidePanelUI();
        return;
      }
      if (target.id === 'ha-side-panel-close') {
        state.desktopLayersOpen = false;
        state.mobileLayersOpen = false;
        syncSidePanelUI();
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
      if (target.hasAttribute('data-ha-view-mode')) {
        await setDisplayMode(target.getAttribute('data-ha-view-mode'));
        return;
      }
      if (target.hasAttribute('data-ha-cutaway-axis')) {
        const rawAxis = target.getAttribute('data-ha-cutaway-axis');
        if (rawAxis === 'sagittal-r') {
          state.cutawayAxis = 'sagittal';
          state.cutawayFlipped = false;
        } else if (rawAxis === 'sagittal-l') {
          state.cutawayAxis = 'sagittal';
          state.cutawayFlipped = true;
        } else {
          state.cutawayAxis = getNormalizedCutawayAxis(rawAxis);
        }
        updateCutawayControlsUI();
        updateCutawayPlane();
        orientCameraForCutaway(state.cutawayAxis, state.cutawayFlipped);
        requestRender();
        return;
      }
      if (target.id === 'ha-cutaway-flip') {
        state.cutawayFlipped = !state.cutawayFlipped;
        updateCutawayControlsUI();
        updateCutawayPlane();
        orientCameraForCutaway(state.cutawayAxis, state.cutawayFlipped);
        requestRender();
        return;
      }
      if (target.id === 'ha-cutaway-guide') {
        state.cutawayShowGuide = !state.cutawayShowGuide;
        updateCutawayControlsUI();
        updateCutawayPlane();
        requestRender();
        return;
      }
      if (target.id === 'ha-cutaway-reset') {
        await resetCutawaySection();
        return;
      }
      if (target.hasAttribute('data-ha-cutaway-scope')) {
        const nextScope = target.getAttribute('data-ha-cutaway-scope');
        if (nextScope === 'all' || nextScope === 'keep-bones' || nextScope === 'skin-muscles') {
          state.cutawayScope = nextScope;
          updateCutawayControlsUI();
          applyXrayAndIsolationVisuals();
          requestRender();
        }
        return;
      }
      if (target.hasAttribute('data-ha-repro-scope')) {
        state.reproScope = target.getAttribute('data-ha-repro-scope');
        updateReproPanelUI();
        applyXrayAndIsolationVisuals();
        return;
      }
      if (target.hasAttribute('data-ha-skin-tone')) {
        setSkinTone(target.getAttribute('data-ha-skin-tone'));
        return;
      }
      if (target.hasAttribute('data-ha-hair-color')) {
        setHairColor(target.getAttribute('data-ha-hair-color'));
        return;
      }
      if (target.hasAttribute('data-ha-skin-preset')) {
        await setSkinPreset(target.getAttribute('data-ha-skin-preset'));
        return;
      }
      if (target.hasAttribute('data-ha-repro-toggle')) {
        toggleHideOrgan(target.getAttribute('data-ha-repro-toggle'));
        return;
      }
      if (target.id === 'ha-skin-solid-toggle') {
        state.skinSubLayer = 'epidermis';
        state.skinOpacity = state.skinOpacity >= 0.95 ? 0.62 : 1.0;
        updateSkinPanelUI();
        applyXrayAndIsolationVisuals();
        return;
      }
      if (target.id === 'ha-skin-hair-toggle') {
        state.skinHairVisible = !state.skinHairVisible;
        updateSkinPanelUI();
        applyXrayAndIsolationVisuals();
        requestRender();
        return;
      }
      if (target.hasAttribute('data-ha-layer')) {
        const lid = target.getAttribute('data-ha-layer');
        state.layerVisibility[lid] = !state.layerVisibility[lid];
        // Prevent Skin Only (100% opaque epidermis) from silently hiding newly enabled internal layers outside Cutaway mode
        if (!state.cutawayEnabled && lid !== 'skin' && state.layerVisibility[lid] && state.layerVisibility.skin && state.skinSubLayer === 'epidermis' && state.skinOpacity >= 0.99) {
          state.skinOpacity = 0.62;
        }
        renderLayerButtons();
        updateSkinPanelUI();
        updateReproPanelUI();
        if (state.layerVisibility[lid]) {
          await ensureLayerLoaded(lid);
        } else if (layerGroups.has(lid)) {
          layerGroups.get(lid).visible = false;
        }
        applyXrayAndIsolationVisuals();
        requestRender();
        return;
      }
      if (target.id === 'ha-btn-show-all') {
        if (!state.cutawayEnabled && state.skinSubLayer === 'epidermis' && state.skinOpacity >= 0.99) {
          state.skinOpacity = 0.62;
        }
        for (const cfg of LAYER_CONFIGS) {
          if (!cfg.available) continue;
          state.layerVisibility[cfg.id] = true;
        }
        renderLayerButtons();
        updateSkinPanelUI();
        updateReproPanelUI();
        await Promise.allSettled(LAYER_CONFIGS.filter((c) => c.available).map((c) => ensureLayerLoaded(c.id)));
        applyXrayAndIsolationVisuals();
        requestRender();
        return;
      }
      if (target.id === 'ha-btn-hide-all') {
        for (const cfg of LAYER_CONFIGS) {
          state.layerVisibility[cfg.id] = false;
          if (layerGroups.has(cfg.id)) layerGroups.get(cfg.id).visible = false;
        }
        renderLayerButtons();
        updateSkinPanelUI();
        updateReproPanelUI();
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
        if (!rootGroup) initThreeEngine();
        const retryIds = [];
        for (const [lid, st] of Object.entries(state.layerStatus)) {
          if (st === 'error') {
            state.layerStatus[lid] = 'idle';
            retryIds.push(lid);
          }
        }
        if (retryIds.length) {
          await Promise.allSettled(retryIds.map((lid) => ensureLayerLoaded(lid)));
        } else if (!layerGroups.size) {
          state.layerVisibility.skeletal = true;
          await ensureLayerLoaded('skeletal');
        }
        applyXrayAndIsolationVisuals();
        renderLayerButtons();
        requestRender();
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
        state.selectedNodeCard = null;
        selectedNodeMeshRef = null;
        state.isIsolated = false;
        state.viewIsolationMode = 'full';
        updateIsolationBarUI();
        applyXrayAndIsolationVisuals();
        renderQuickCard();
        return;
      }
      if (target.hasAttribute('data-ha-iso-mode')) {
        setViewIsolationMode(target.getAttribute('data-ha-iso-mode'));
        return;
      }
      if (target.id === 'ha-restore-full-btn' || target.hasAttribute('data-ha-restore-full')) {
        setViewIsolationMode('full');
        return;
      }
      if (target.hasAttribute('data-ha-pdf-part')) {
        state.expandedPdfPart = Number(target.getAttribute('data-ha-pdf-part')) || 1;
        renderReferenceView();
        return;
      }
      if (target.hasAttribute('data-ha-isolate-3d')) {
        const oid = target.getAttribute('data-ha-isolate-3d');
        closeDetailModal();
        await selectOrgan(oid, { openDetail: false, focusCamera: true, switchToExplorer: true, isolationMode: 'isolated' });
        return;
      }
      if (target.hasAttribute('data-ha-toggle-isolate')) {
        setViewIsolationMode(state.isIsolated ? 'full' : 'isolated');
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

    const cutawaySlider = el('ha-cutaway-slider');
    if (cutawaySlider) {
      cutawaySlider.addEventListener('input', (e) => {
        state.cutawayPct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
        updateCutawayControlsUI();
        updateCutawayPlane();
        requestRender();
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

  document.addEventListener('fullscreenchange', updateFullscreenButtonUI);
  document.addEventListener('webkitfullscreenchange', updateFullscreenButtonUI);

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
    setViewIsolationMode,
    setDisplayMode,
    setBodySex,
    setSkinTone,
    setHairColor,
    setSkinPreset,
    setHairVisible: (visible) => {
      state.skinHairVisible = Boolean(visible);
      updateSkinPanelUI();
      applyXrayAndIsolationVisuals();
      requestRender();
    },
    setCutawayAxis: (axis) => {
      state.cutawayAxis = getNormalizedCutawayAxis(axis);
      updateCutawayControlsUI();
      updateCutawayPlane();
      requestRender();
    },
    setCutawayPct: (pct) => {
      state.cutawayPct = Math.max(0, Math.min(100, Number(pct) || 0));
      updateCutawayControlsUI();
      updateCutawayPlane();
      requestRender();
    },
    flipCutawayDirection: () => {
      state.cutawayFlipped = !state.cutawayFlipped;
      updateCutawayControlsUI();
      updateCutawayPlane();
      requestRender();
    },
    resetCutawaySection,
    toggleTheme,
    isOpen: () => state.isOpen,
    getState: () => ({
      bodySex: state.bodySex,
      skinTone: state.skinTone,
      skinHairColor: state.skinHairColor,
      skinSubLayer: state.skinSubLayer,
      skinOpacity: state.skinOpacity,
      skinHairVisible: state.skinHairVisible,
      cutawayEnabled: state.cutawayEnabled,
      cutawayAxis: state.cutawayAxis,
      cutawayFlipped: state.cutawayFlipped,
      cutawayScope: state.cutawayScope,
      cutawayPct: state.cutawayPct,
      layerVisibility: Object.assign({}, state.layerVisibility)
    }),
    getPerformanceMetrics: () => Object.assign({}, perfMetrics)
  };

  window.openHumanAnatomyAtlas = function (opts) {
    open(opts);
  };
})();
