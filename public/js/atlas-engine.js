// =========================================================================
// المحرك الرئيسي ثلاثي الأبعاد والواجهة التفاعلية (3D Anatomy Atlas Engine)
// =========================================================================
(function () {
  const ACADEMIC_CURRICULUM = window.ACADEMIC_CURRICULUM || {};
  const QUIZ_QUESTIONS = window.QUIZ_QUESTIONS || [];

  function getLang() {
    return window.i18n && typeof window.i18n.getLang === "function" ? window.i18n.getLang() : "ar";
  }

  function tAtlas(path, vars, fallback) {
    if (window.i18n && typeof window.i18n.t === "function") {
      const val = window.i18n.t(path, vars);
      if (val !== undefined && val !== path) return val;
    }
    return fallback !== undefined ? fallback : path;
  }

  function fmtNum(n) {
    if (window.i18n && typeof window.i18n.formatNumber === "function") {
      return window.i18n.formatNumber(n);
    }
    return String(n);
  }

  function getSystemLabel(sysKey) {
    if (sysKey === "skeletal") return tAtlas("layers.skeletal", null, getLang() === "en" ? "Skeletal System" : "الهيكل العظمي");
    if (sysKey === "muscular") return tAtlas("layers.muscular", null, getLang() === "en" ? "Muscular System" : "الجهاز العضلي");
    if (sysKey === "nervous") return tAtlas("layers.nervous", null, getLang() === "en" ? "Nervous System" : "الجهاز العصبي");
    return tAtlas("header.sysBadgeIntegrated", null, getLang() === "en" ? "Integrated View" : "العرض المتكامل");
  }

  function getUnitLabel(sysKey) {
    if (sysKey === "muscular") return tAtlas("sidebar.unitMuscle", null, getLang() === "en" ? "muscles" : "عضلة");
    if (sysKey === "nervous") return tAtlas("sidebar.unitNerve", null, getLang() === "en" ? "nerves" : "عصب");
    return tAtlas("sidebar.unitBone", null, getLang() === "en" ? "bones" : "عظمة");
  }

  function getLocalizedSystemObj(sysKey) {
    const raw = ACADEMIC_CURRICULUM[sysKey];
    if (!raw) return null;
    if (window.i18n && typeof window.i18n.getLocalizedCurriculumSystem === "function") {
      return window.i18n.getLocalizedCurriculumSystem(sysKey, raw);
    }
    return raw;
  }

  function getLocalizedQuizQuestions() {
    if (window.i18n && typeof window.i18n.getQuizQuestions === "function") {
      return window.i18n.getQuizQuestions(QUIZ_QUESTIONS);
    }
    return QUIZ_QUESTIONS;
  }

  // --- 1. تهيئة المشهد والكاميرا والإضاءة الاحترافية عبر المحرك المشترك ---
  const SharedCore = window.AnatomySharedCore || null;
  const canvasContainer = document.getElementById("canvas-container");
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.015, 500);
  const DEFAULT_CAM_POS = new THREE.Vector3(0, 0.12, 2.55);
  const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 0.05, 0);
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: !((Math.min(window.innerWidth, window.innerHeight) <= 1024) || ("ontouchstart" in window) || ((navigator.maxTouchPoints || 0) > 0)),
    alpha: true,
    powerPreference: "high-performance"
  });

  const deviceProfile = SharedCore
    ? SharedCore.detectDeviceProfile(renderer)
    : {
        isTouchOrSmall: Math.min(window.innerWidth, window.innerHeight) <= 1024 || ("ontouchstart" in window),
        isSoftwareGl: false,
        tier: "balanced",
        dpr: Math.min(window.devicePixelRatio || 1, 1.35),
        enableShadows: false
      };

  const isTouchOrSmall = deviceProfile.isTouchOrSmall;
  const isSoftwareMainGl = deviceProfile.isSoftwareGl;
  const enableMainShadows = deviceProfile.enableShadows;

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(deviceProfile.dpr);
  renderer.shadowMap.enabled = enableMainShadows;
  if (enableMainShadows) {
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  if (canvasContainer) {
    renderer.domElement.style.touchAction = "none";
    canvasContainer.appendChild(renderer.domElement);
  }

  let mainCameraTween = null;
  let mainQualityTier = deviceProfile.tier; // 'high' | 'balanced' | 'fast'
  let mainMotionLodActive = false;
  let mainSlowFrameStreak = 0;
  let mainFastFrameStreak = 0;

  const mainPerfMetrics = {
    frameCount: 0,
    lastFpsUpdate: 0,
    currentFps: 60,
    lastFrameDuration: 1.2,
    avgFrameDuration: 1.2,
    loadTimeMs: 0,
    interactionLatencyMs: 2,
    activeMeshes: 0,
    rawMeshesBySystem: { skeletal: 0, muscular: 0, nervous: 0 },
    mergedMeshesBySystem: { skeletal: 0, muscular: 0, nervous: 0 },
    qualityTier: String(mainQualityTier).toUpperCase(),
    dpr: deviceProfile.dpr
  };

  // معالجة فقدان واستعادة سياق WebGL على الهواتف والأجهزة اللوحية
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    setInteractionStatus(tAtlas("status.webglLost", null, "تم إيقاف WebGL مؤقتاً لتوفير الذاكرة..."), "warn");
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    setInteractionStatus(tAtlas("status.webglRestored", null, "تمت استعادة محرك العرض ثلاثي الأبعاد"), "ready");
    if (typeof requestMainRender === "function") requestMainRender(false);
  });

  const controls = SharedCore
    ? new SharedCore.DirectOrbitController(camera, renderer.domElement, {
        target: DEFAULT_CAM_TARGET,
        minDistance: 0.32,
        maxDistance: 6.5,
        targetBounds: { x: 0.65, y: 1.15, z: 0.55 },
        rotScaleMultiplier: 2.35,
        onInteractStart: () => {
          mainCameraTween = null;
          if (typeof hideFloatingTooltip === "function") hideFloatingTooltip();
          if (typeof requestMainRender === "function") requestMainRender(true);
        },
        onChange: () => {
          if (typeof requestMainRender === "function") requestMainRender(true);
        },
        onTap: (e) => {
          if (typeof handle3DClick === "function") handle3DClick(e);
        },
        onLatencySample: (ms) => {
          mainPerfMetrics.interactionLatencyMs = ms;
        }
      })
    : new THREE.OrbitControls(camera, renderer.domElement);

  if (!SharedCore) {
    controls.enableDamping = !isSoftwareMainGl;
    controls.dampingFactor = 0.16;
    controls.maxDistance = 6.5;
    controls.minDistance = 0.32;
    controls.target.copy(DEFAULT_CAM_TARGET);
  }

  // إضاءة طبية استوديو ثلاثية النقاط + إضاءة حواف سماوية متدرجة حسب مستوى الجهاز
  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x091326, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.05);
  keyLight.position.set(3.5, 5.5, 4.5);
  keyLight.castShadow = enableMainShadows;
  if (enableMainShadows) {
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
  }
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, mainQualityTier === "fast" ? 0.72 : 1.15);
  fillLight.position.set(-4.5, 2.2, 2.5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.35);
  rimLight.position.set(0, 3.2, -4.8);
  rimLight.visible = mainQualityTier === "high";
  scene.add(rimLight);

  // منصة أرضية طبية هادئة لتعزيز الإحساس بالعمق الفراغي
  const stageGroup = new THREE.Group();
  stageGroup.position.y = -1.03;
  const ringInner = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.475, 48),
    new THREE.MeshBasicMaterial({ color: 0x0ea5e9, side: THREE.DoubleSide, transparent: true, opacity: 0.32 })
  );
  ringInner.rotation.x = -Math.PI / 2;
  const ringOuter = new THREE.Mesh(
    new THREE.RingGeometry(0.76, 0.77, 48),
    new THREE.MeshBasicMaterial({ color: 0x06b6d4, side: THREE.DoubleSide, transparent: true, opacity: 0.16 })
  );
  ringOuter.rotation.x = -Math.PI / 2;
  const stageDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.76, 48),
    new THREE.MeshBasicMaterial({ color: 0x082f49, transparent: true, opacity: 0.14 })
  );
  stageDisc.rotation.x = -Math.PI / 2;
  stageDisc.position.y = -0.002;
  stageGroup.add(stageDisc, ringInner, ringOuter);
  scene.add(stageGroup);

  // --- 2. المواد الفيزيائية الواقعية (Medical PBR Materials - Pooled per System) ---
  const boneMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4efe4,
    roughness: 0.42,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  const muscleMaterial = new THREE.MeshStandardMaterial({
    color: 0xb93838,
    roughness: 0.52,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  const nerveMaterial = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xca8a04,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.12,
    side: THREE.DoubleSide
  });

  const highlightMaterial = SharedCore
    ? SharedCore.getPooledMaterial({ color: 0x38bdf8, roughness: 0.45, metalness: 0.05, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45, metalness: 0.05, side: THREE.DoubleSide });

  const dimmedMaterial = SharedCore
    ? SharedCore.getPooledMaterial({
        color: 0x1e293b,
        roughness: 0.8,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    : new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.8,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        side: THREE.DoubleSide
      });

  // --- 3. نظام الجزيئات ثلاثي الأبعاد (3D Particle Aura System) ---
  const selectionParticlesGroup = new THREE.Group();
  selectionParticlesGroup.visible = false;
  scene.add(selectionParticlesGroup);

  function createGlowingParticleTexture() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(56, 189, 248, 0.92)");
    grad.addColorStop(0.65, "rgba(14, 165, 233, 0.32)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  const particleTexture = createGlowingParticleTexture();
  const CLOUD_COUNT = 150;
  const cloudGeo = new THREE.BufferGeometry();
  const cloudPositions = new Float32Array(CLOUD_COUNT * 3);
  const cloudBaseOffsets = [];
  const cloudSpeeds = [];
  const cloudPhases = [];

  for (let i = 0; i < CLOUD_COUNT; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 0.22 + Math.random() * 0.4;
    const sinPhi = Math.sin(phi);
    const x = r * sinPhi * Math.cos(theta);
    const y = r * Math.cos(phi);
    const z = r * sinPhi * Math.sin(theta);

    cloudPositions[i * 3] = x;
    cloudPositions[i * 3 + 1] = y;
    cloudPositions[i * 3 + 2] = z;

    cloudBaseOffsets.push(new THREE.Vector3(x, y, z));
    cloudSpeeds.push(0.5 + Math.random() * 0.85);
    cloudPhases.push(Math.random() * Math.PI * 2);
  }
  cloudGeo.setAttribute("position", new THREE.BufferAttribute(cloudPositions, 3));

  const cloudMaterial = new THREE.PointsMaterial({
    size: 0.05,
    map: particleTexture,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    color: 0x38bdf8
  });
  selectionParticlesGroup.add(new THREE.Points(cloudGeo, cloudMaterial));

  const RING_COUNT = 52;
  function createOrbitalRing(tiltX, tiltZ) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(RING_COUNT * 3);
    for (let i = 0; i < RING_COUNT; i++) {
      const angle = (i / RING_COUNT) * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * 0.38;
      pos[i * 3 + 1] = Math.sin(angle * 3) * 0.02;
      pos[i * 3 + 2] = Math.sin(angle) * 0.38;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.044,
      map: particleTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0x38bdf8
    });
    const ring = new THREE.Points(geo, mat);
    ring.rotation.x = tiltX;
    ring.rotation.z = tiltZ;
    return ring;
  }

  const orbitalRing1 = createOrbitalRing(0.55, 0.35);
  const orbitalRing2 = createOrbitalRing(-0.45, -0.5);
  selectionParticlesGroup.add(orbitalRing1, orbitalRing2);

  const focalAuraLight = new THREE.PointLight(0x0ea5e9, 0, 2.0);
  selectionParticlesGroup.add(focalAuraLight);

  function activateSelectionParticles(center, size, sysKey, isIsolated) {
    // تم إلغاء الهالة والتوهج الضوئي تماماً بناءً على طلب المستخدم للمحافظة على نظافة المجسم
    selectionParticlesGroup.visible = false;
  }

  function hideSelectionParticles() {
    gsap.killTweensOf([cloudMaterial, orbitalRing1.material, orbitalRing2.material, focalAuraLight]);
    gsap.to([cloudMaterial, orbitalRing1.material, orbitalRing2.material], {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        selectionParticlesGroup.visible = false;
      }
    });
    gsap.to(focalAuraLight, { intensity: 0, duration: 0.3, ease: "power2.in" });
  }

  function updateSelectionParticlesAnimation(elapsedTime) {
    if (!selectionParticlesGroup.visible || cloudMaterial.opacity <= 0.001) return;
    orbitalRing1.rotation.y += 0.02;
    orbitalRing2.rotation.y -= 0.016;
    focalAuraLight.intensity = (isIsolatedMode ? 2.1 : 1.3) + Math.sin(elapsedTime * 3.8) * 0.24;

    const positions = cloudGeo.attributes.position.array;
    for (let i = 0; i < CLOUD_COUNT; i++) {
      const base = cloudBaseOffsets[i];
      const spd = cloudSpeeds[i];
      const phase = cloudPhases[i];
      const pulse = 1.0 + Math.sin(elapsedTime * 2.4 * spd + phase) * 0.16;
      const swirl = elapsedTime * 0.75 * spd + phase;
      const cosS = Math.cos(swirl);
      const sinS = Math.sin(swirl);

      positions[i * 3] = (base.x * cosS - base.z * sinS) * pulse;
      positions[i * 3 + 1] = base.y * pulse + Math.sin(elapsedTime * 2.8 + phase) * 0.035;
      positions[i * 3 + 2] = (base.x * sinS + base.z * cosS) * pulse;
    }
    cloudGeo.attributes.position.needsUpdate = true;
  }

  // --- 4. إدارة المجموعات وتحميل المجسمات الذكي (Caching & Lazy Preloading) ---
  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  const systemGroups = {
    skeletal: new THREE.Group(),
    muscular: new THREE.Group(),
    nervous: new THREE.Group()
  };
  systemGroups.skeletal.visible = true;
  systemGroups.muscular.visible = false;
  systemGroups.nervous.visible = false;
  masterGroup.add(systemGroups.skeletal, systemGroups.muscular, systemGroups.nervous);

  const allMeshesBySystem = {
    skeletal: [],
    muscular: [],
    nervous: []
  };

  const modelLoadState = {
    skeletal: { status: "idle", progress: 0, callbacks: [] },
    muscular: { status: "idle", progress: 0, callbacks: [] },
    nervous: { status: "idle", progress: 0, callbacks: [] }
  };

  // المسارات المحلية السريعة أولاً مع الاحتفاظ بجميع المسارات البديلة والسحابية
  const MODEL_URLS = {
    skeletal: [
      "/models/skeleton.glb",
      "./models/skeleton.glb",
      "/models/skeletal_system.glb",
      "https://cdn.jsdelivr.net/gh/Z-Anatomy/Z-Anatomy@main/files/Skeleton.glb"
    ],
    muscular: [
      "/models/muscles.glb",
      "./models/muscles.glb",
      "/models/muscular_system.glb",
      "https://cdn.jsdelivr.net/gh/Z-Anatomy/Z-Anatomy@main/files/Muscles.glb"
    ],
    nervous: [
      "/models/nerves.glb",
      "./models/nerves.glb",
      "/models/nervous_system.glb",
      "./models/nervous_system.glb",
      "/models/brain.glb",
      "https://cdn.jsdelivr.net/gh/Z-Anatomy/Z-Anatomy@main/files/Nervous_system.glb"
    ]
  };

  let activeSystem = "skeletal";
  let currentSelectedItem = null;
  let currentSelectedMeta = { sectionName: "", systemName: "" };
  let currentHighlightedMeshes = [];
  let isAutoRotating = false;
  let isMainWireframe = false;
  let isIsolatedMode = false;
  let currentSubFilter = "all";
  let sidebarSystemFilter = "active";
  let sideToggleRight = true;
  let isMobileSheetMinimized = false;
  let activeCardTab = "overview";
  let isQuizShowingSummary = false;

  window.getCurrentSelectedItem = () => currentSelectedItem;

  // تحديث مؤشرات حالة التحميل في الهيدر والصفحة الرئيسية
  function updateModelStatusUI() {
    const keys = ["skeletal", "muscular", "nervous"];
    let loadedCount = 0;
    let totalPct = 0;

    keys.forEach((k) => {
      const st = modelLoadState[k];
      if (st.status === "loaded") loadedCount++;
      totalPct += st.status === "loaded" ? 100 : st.progress;

      const dotEl = document.getElementById(`status-dot-${k}`);
      const textEl = document.getElementById(`status-text-${k}`);
      const barEl = document.getElementById(`status-bar-${k}`);

      if (barEl) {
        barEl.style.width = `${st.status === "loaded" ? 100 : st.progress}%`;
      }
      if (dotEl) {
        dotEl.className =
          st.status === "loaded"
            ? "w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
            : st.status === "loading"
            ? "w-2 h-2 rounded-full bg-sky-400"
            : st.status === "error"
            ? "w-2 h-2 rounded-full bg-rose-500"
            : "w-2 h-2 rounded-full bg-slate-600";
      }
      if (textEl) {
        textEl.innerText =
          st.status === "loaded"
            ? tAtlas("status.modelStatusReady", null, "جاهز 100%")
            : st.status === "loading"
            ? tAtlas("status.modelStatusLoading", { pct: fmtNum(st.progress) }, `جارِ التحميل ${st.progress}%`)
            : st.status === "error"
            ? tAtlas("status.modelStatusRetry", null, "إعادة المحاولة")
            : tAtlas("status.modelStatusWaiting", null, "في الانتظار");
      }
    });

    const globalBadge = document.getElementById("header-models-status");
    if (globalBadge) {
      if (loadedCount === 3) {
        globalBadge.innerText = tAtlas("status.modelsReadyAll", null, "المجسمات الثلاثية جاهزة (3/3)");
        globalBadge.dataset.ready = "true";
      } else {
        const avg = Math.round(totalPct / 3);
        globalBadge.innerText = tAtlas(
          "status.modelsLoadingProgress",
          { loaded: fmtNum(loadedCount), avg: fmtNum(avg) },
          `تحميل النماذج (${loadedCount}/3 • ${avg}%)`
        );
        globalBadge.dataset.ready = "false";
      }
    }
  }

  function setInteractionStatus(message, tone) {
    const el = document.getElementById("interaction-status-text");
    const dot = document.getElementById("interaction-status-dot");
    if (el) el.innerText = message;
    if (dot) {
      dot.className =
        tone === "active"
          ? "w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
          : tone === "warn"
          ? "w-2 h-2 rounded-full bg-amber-400"
          : "w-2 h-2 rounded-full bg-emerald-400";
    }
  }

  function normalizeMeshLookupKey(str) {
    return (str || "")
      .toLowerCase()
      .replace(/\.l$|\.r$|_l$|_r$/g, "")
      .replace(/[_\-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // تجميع تشريحي ذكي دون فقدان أي عنصر قابل للنقر أو ميزات التفكيك (Draw Call Reduction 55-73%)
  function getAnatomicalBucketName(sysKey, rawName) {
    const n = (rawName || "").toLowerCase();
    const norm = normalizeMeshLookupKey(rawName || "");

    if (sysKey === "skeletal") {
      const side = /(\.l|_l)$/i.test(rawName || "") ? ".l" : /(\.r|_r)$/i.test(rawName || "") ? ".r" : "";
      if (/(incus|malleus|stapes)/i.test(n)) return "Ear ossicles";
      if (/(incisor|canine|premolar|molar|tooth)/i.test(n)) {
        return n.includes("mandib") || n.includes("lower") || n.includes("inferior") ? "Lower teeth" : "Upper teeth";
      }
      if (/carpal|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate/i.test(n)) return "Carpal bones" + side;
      if (/metacarpal/i.test(n)) return "Metacarpal bones" + side;
      if (/phalanx.*hand|phalanx.*finger/i.test(n) && !/foot/i.test(n)) return "Hand phalanx bones" + side;
      if (/tarsal|talus|calcaneus|navicular|cuboid|cuneiform/i.test(n)) return "Tarsal bones" + side;
      if (/metatarsal/i.test(n)) return "Metatarsal bones of foot" + side;
      if (/(phalanx|sesamoid).*foot|toe/i.test(n)) return "Foot phalanx bones" + side;
      if (/costal cartilage/i.test(n)) return "Costal cartilages" + side;
      if (/thyroid cartilage|cricoid|arytenoid|epiglottic|tracheal cartilage|corniculate|cuneiform cartilage/i.test(n)) return "Laryngeal cartilages";
      if (/intervertebral|disc/i.test(n)) return "Intervertebral discs";
      if (/hyoid/i.test(n)) return "Hyoid bone";
      return norm + side;
    }

    if (sysKey === "muscular") {
      if (/(bursa|synovial sheath|tendinous sheath)/i.test(norm)) return "Bursae & synovial sheaths";
      if (/(ligament|retinaculum|aponeurosis|fascia|membrane|linea alba|raphe|band)/i.test(norm)) {
        return "Connective fascia, ligaments & retinacula";
      }
      if (/(intercostal|subcostal|transversus thoracis|levatores costarum)/i.test(norm)) return "Intercostal & thoracic wall muscles";
      if (/(rotatores|multifidus|interspinales|intertransversarii|semispinalis)/i.test(norm)) return "Deep intrinsic back muscles";
      if (/(crico-?arytenoid|thyro-?arytenoid|ary-?epiglottic|vocalis|arytenoid|cricothyroid)/i.test(norm)) return "Intrinsic laryngeal muscles";
      if (/(palatopharyngeus|stylopharyngeus|salpingopharyngeus|constrictor.*pharynx|tensor veli|levator veli|uvulae)/i.test(norm)) {
        return "Pharyngeal & palatal muscles";
      }
      if (/(rectus|oblique).*(eye|bulbi)|levator palpebrae|stapedius|tensor tympani|auricular/i.test(norm)) {
        return "Extraocular & middle ear muscles";
      }
      if (
        (/(lumbrical|interosseous|palmaris brevis|abductor digiti minimi|flexor digiti minimi|opponens digiti|flexor pollicis brevis|abductor pollicis brevis|opponens pollicis|adductor pollicis)/i.test(norm) ||
          /(lumbrical|dorsal interosseous|palmar interosseous|pollicis brevis|opponens|palmaris brevis)/i.test(norm)) &&
        !/foot|halluc|longus/i.test(norm)
      ) {
        return "Intrinsic hand muscles";
      }
      if (
        /(lumbrical|plantar interosseous|dorsal interosseous.*foot|hallucis brevis|quadratus plantae|flexor digitorum brevis|abductor hallucis|adductor hallucis|abductor digiti minimi.*foot|flexor digiti minimi.*foot)/i.test(
          norm
        )
      ) {
        return "Intrinsic foot muscles";
      }
      const tendonM = norm.match(/^tendon of (.+)$/);
      if (tendonM) return tendonM[1];
      return norm;
    }

    if (sysKey === "nervous") {
      if (
        /cerebell|floccul|nodulus|uvula.*cerebell|pyramid|tuber|folium|declive|culmen|central lobule|lingula|fastig|dentate|emboliform|globose|peduncle.*cerebell/i.test(
          norm
        )
      ) {
        return "Cerebellum";
      }
      if (
        /medulla|olivary|olive|gracile|cuneate|hypoglossal nucleus|solitary|ambiguous|vestibular nucle|cochlear nucle|reticular formation.*medulla|pyramid.*medulla/i.test(
          norm
        )
      ) {
        return "Medulla oblongata";
      }
      if (/^pons$|pontine|pontis|abducens nucle|facial nucle|trigeminal nucle|locus coeruleus|superior olivary|trapezoid body/i.test(norm)) {
        return "Pons";
      }
      if (/midbrain|mesencephal|substantia nigra|red nucleus|tectum|tegmentum|collicul|cerebral peduncle|aqueduct|trochlear nucle|oculomotor nucle/i.test(norm)) {
        return "Midbrain";
      }
      if (/thalam|hypothalam|epithalam|subthalam|pineal|pituitary|mamillary|geniculate|infundibul/i.test(norm)) {
        return "Diencephalon (Thalamus & Hypothalamus)";
      }
      if (/corpus callosum|fornix|commissure|septum pellucidum|internal capsule|corona radiata|fasciculus|stria|cingulum/i.test(norm)) {
        return "Cerebral white matter & commissures";
      }
      if (/hippocamp|amygdala|caudate|putamen|globus pallidus|claustrum|basal|striatum|accumbens|dentate gyrus|subiculum/i.test(norm)) {
        return "Basal ganglia & limbic system";
      }
      if (/gyrus|sulcus|lobe|cortex|cerebrum|cerebral|operculum|insula|precuneus|cuneus|paracentral/i.test(norm) && !/cerebell/i.test(norm)) {
        return "Cerebral cortex (Cerebrum)";
      }
      if (/ventricle|choroid|interventricular|central canal/i.test(norm)) {
        return "Brainstem & ventricular system";
      }
      if (/cutaneous/i.test(norm)) return "Cutaneous sensory nerve branches";
      if (/brachial plexus|trunk.*brachial|cord.*brachial|division.*brachial/i.test(norm)) return "Brachial plexus";
      if (/lumbar plexus/i.test(norm)) return "Lumbar plexus";
      if (/sacral plexus/i.test(norm)) return "Sacral plexus";
      if (/cervical plexus|ansa cervicalis/i.test(norm)) return "Cervical plexus";
      if (/dorsal root|ventral root|spinal ganglion|anterior root|posterior root|sympathetic ganglion|ramus communicans|rami communicantes/i.test(norm)) {
        return "Spinal nerve roots & autonomic ganglia";
      }
      if (/intercostal|subcostal/i.test(norm)) return "Intercostal nerves";
      return norm;
    }

    return norm;
  }

  let sharedMainRefTransform = null;

  function optimizeSystemMeshes(sysKey, rawScene, defaultMat) {
    // توحيد الإحداثيات والمقياس والمركز بين الهيكل والعضلات والأعصاب عبر مرجع موحد واحد
    rawScene.updateMatrixWorld(true);
    if (!sharedMainRefTransform || sysKey === "skeletal") {
      const box = new THREE.Box3().setFromObject(rawScene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.0 / maxDim;
      sharedMainRefTransform = {
        scale,
        offset: new THREE.Vector3(-center.x * scale, -center.y * scale, -center.z * scale)
      };
    }
    const { scale, offset } = sharedMainRefTransform;
    rawScene.scale.set(scale, scale, scale);
    rawScene.position.copy(offset);
    rawScene.updateMatrixWorld(true);

    const rawEntries = [];
    rawScene.traverse((child) => {
      if (child.isMesh && child.geometry) {
        const rawName = child.name || (child.parent && child.parent.name) || "Structure";
        rawEntries.push({ srcMesh: child, rawName });
      }
    });

    mainPerfMetrics.rawMeshesBySystem[sysKey] = rawEntries.length;

    const buckets = new Map();
    for (const entry of rawEntries) {
      const bucketName = getAnatomicalBucketName(sysKey, entry.rawName) || normalizeMeshLookupKey(entry.rawName) || entry.rawName;
      const bucketKey = sysKey + "|" + bucketName.toLowerCase();
      if (!buckets.has(bucketKey)) {
        buckets.set(bucketKey, {
          repName: bucketName,
          rawRepName: entry.rawName,
          entries: [],
          allNormNamesSet: new Set()
        });
      }
      const b = buckets.get(bucketKey);
      b.entries.push(entry);
      const nn = normalizeMeshLookupKey(entry.rawName);
      if (nn) b.allNormNamesSet.add(nn);
      b.allNormNamesSet.add(normalizeMeshLookupKey(bucketName));
    }

    const optimizedRoot = new THREE.Group();
    optimizedRoot.name = "optimized_" + sysKey;
    const builtMeshes = [];

    defaultMat.wireframe = isMainWireframe;

    for (const b of buckets.values()) {
      const displayName = b.entries.length === 1 ? b.rawRepName : b.repName;
      const mergedGeo = SharedCore
        ? SharedCore.mergeMeshesToSingleGeometry(b.entries)
        : b.entries[0].srcMesh.geometry.clone();

      if (!SharedCore && b.entries[0]) {
        mergedGeo.applyMatrix4(b.entries[0].srcMesh.matrixWorld);
        if (!mergedGeo.attributes.normal) mergedGeo.computeVertexNormals();
        mergedGeo.computeBoundingBox();
        mergedGeo.computeBoundingSphere();
      }

      const mesh = new THREE.Mesh(mergedGeo, defaultMat);
      mesh.name = displayName;
      mesh.castShadow = enableMainShadows;
      mesh.receiveShadow = enableMainShadows;
      mesh.frustumCulled = true;
      if (mergedGeo.computeBoundingBox && !mergedGeo.boundingBox) mergedGeo.computeBoundingBox();
      if (mergedGeo.computeBoundingSphere && !mergedGeo.boundingSphere) mergedGeo.computeBoundingSphere();

      // عدم إخفاء أي عظمة أو تفصيل تشريحي صغير (الرسغ/الأصابع/المشط/الرضفة/اللامي/العصعص/الأسنان/الغضاريف) أثناء التدوير
      const isMicroDetail = false;

      mesh.userData = {
        originalMaterial: defaultMat,
        meshName: displayName,
        normName: normalizeMeshLookupKey(displayName),
        allNormNames: Array.from(b.allNormNamesSet),
        system: sysKey,
        isMicroDetail,
        logicalHidden: false
      };

      optimizedRoot.add(mesh);
      builtMeshes.push(mesh);
    }

    // تحرير هندسيات المشهد الخام المؤقتة لمنع تسرب الذاكرة (إلا إذا كان مشتركاً في الكاش)
    mainPerfMetrics.mergedMeshesBySystem[sysKey] = builtMeshes.length;
    return { optimizedRoot, builtMeshes };
  }

  function loadSystemModel(sysKey, urlIndex, onComplete) {
    const st = modelLoadState[sysKey];
    if (st.status === "loaded") {
      if (onComplete) onComplete(true);
      return;
    }
    if (onComplete && !st.callbacks.includes(onComplete)) {
      st.callbacks.push(onComplete);
    }
    if (st.status === "loading" && urlIndex === 0) {
      return;
    }

    const urls = MODEL_URLS[sysKey] || [];
    if (urlIndex >= urls.length) {
      st.status = "error";
      updateModelStatusUI();
      showModelErrorBanner(sysKey);
      const cbs = st.callbacks.splice(0);
      cbs.forEach((cb) => cb(false));
      return;
    }

    st.status = "loading";
    updateModelStatusUI();

    const loadingStatus = document.getElementById("loading-status");
    if (loadingStatus && sysKey === "skeletal") {
      loadingStatus.innerText = tAtlas(
        "status.preparingSkeleton",
        { system: getSystemLabel(sysKey) },
        `جاري تجهيز مجسم ${getSystemLabel(sysKey)} الواقعي...`
      );
    }

    const tLoadStart = performance.now();
    const loaderFn = SharedCore
      ? SharedCore.loadGLBCached
      : (url, onProg) =>
          new Promise((resolve, reject) => {
            const l = new THREE.GLTFLoader();
            l.load(url, (gltf) => resolve(gltf.scene), onProg, reject);
          });

    loaderFn(urls[urlIndex], function (xhr) {
      if (xhr && xhr.lengthComputable && xhr.total > 0) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        st.progress = pct;
        updateModelStatusUI();

        if (sysKey === "skeletal") {
          const pctEl = document.getElementById("loading-percentage");
          const barEl = document.getElementById("loading-bar");
          if (pctEl) pctEl.innerText = `${pct}%`;
          if (barEl) barEl.style.width = `${pct}%`;
        }
      }
    })
      .then((cachedScene) => {
        const root = cachedScene.clone();
        const defaultMat =
          sysKey === "skeletal" ? boneMaterial : sysKey === "muscular" ? muscleMaterial : nerveMaterial;

        const { optimizedRoot, builtMeshes } = optimizeSystemMeshes(sysKey, root, defaultMat);
        systemGroups[sysKey].add(optimizedRoot);
        allMeshesBySystem[sysKey] = builtMeshes;
        mainPerfMetrics.loadTimeMs = Math.round(performance.now() - tLoadStart);

        if (sysKey === "skeletal") {
          prepareSkeletalExplodeVectors();
        }

        st.status = "loaded";
        st.progress = 100;
        updateModelStatusUI();
        hideModelErrorBanner();
        if (typeof updateMainActiveMeshesCount === "function") updateMainActiveMeshesCount();
        if (typeof requestMainRender === "function") requestMainRender(false);

        // تشغيل نظام الفحص والتدقيق التلقائي الشامل
        if (window.ANATOMICAL_REGISTRY && window.ANATOMICAL_REGISTRY.runAnatomicalMappingAudit) {
          setTimeout(() => {
            window.ANATOMICAL_REGISTRY.runAnatomicalMappingAudit();
          }, 350);
        }

        const cbs = st.callbacks.splice(0);
        cbs.forEach((cb) => cb(true));
      })
      .catch(() => {
        loadSystemModel(sysKey, urlIndex + 1);
      });
  }

  function showModelErrorBanner(sysKey) {
    const errBox = document.getElementById("model-error-toast");
    const errText = document.getElementById("model-error-text");
    if (errText) {
      errText.innerText = tAtlas(
        "status.modelLoadError",
        { system: getSystemLabel(sysKey) },
        `تعذر تحميل مجسم ${getSystemLabel(sysKey)}. تحقق من الاتصال ثم أعد المحاولة.`
      );
    }
    if (errBox) errBox.classList.remove("hidden");
  }

  function hideModelErrorBanner() {
    const errBox = document.getElementById("model-error-toast");
    if (errBox) errBox.classList.add("hidden");
  }

  function retryFailedModels() {
    hideModelErrorBanner();
    ["skeletal", "muscular", "nervous"].forEach((k) => {
      if (modelLoadState[k].status === "error" || modelLoadState[k].status === "idle") {
        modelLoadState[k].status = "idle";
        loadSystemModel(k, 0);
      }
    });
  }
  window.retryFailedModels = retryFailedModels;

  // التحميل التدريجي السريع: الهيكل العظمي أولاً لفتح الواجهة فوراً، ثم العضلي والعصبي في الخلفية دون تجميد
  function initProgressiveModels() {
    const loadingOverlay = document.getElementById("loading-overlay");
    const loadingPercentage = document.getElementById("loading-percentage");
    const loadingBar = document.getElementById("loading-bar");
    const loadingStatus = document.getElementById("loading-status");

    if (loadingPercentage) loadingPercentage.innerText = "12%";
    if (loadingBar) loadingBar.style.width = "12%";

    loadSystemModel("skeletal", 0, () => {
      if (loadingPercentage) loadingPercentage.innerText = "100%";
      if (loadingBar) loadingBar.style.width = "100%";
      if (loadingStatus) loadingStatus.innerText = tAtlas("status.skeletonReady", null, "اكتمل تجهيز الهيكل العظمي التفاعلي!");

      if (loadingOverlay) {
        setTimeout(() => {
          loadingOverlay.classList.add("opacity-0", "pointer-events-none");
          setTimeout(() => {
            loadingOverlay.style.display = "none";
          }, 420);
        }, 180);
      }

      switchSystem("skeletal");
      setInteractionStatus(tAtlas("status.freeExplore", null, "وضع الاستكشاف الحر • اسحب للتدوير أو انقر على أي عنصر تشريحي"), "ready");

      // تحميل كسول في الخلفية فقط عند عدم فتح قسم التشريح البشري الكامل لمنع التنافس على المعالج
      const scheduleBg = window.requestIdleCallback || ((fn) => setTimeout(fn, 800));
      scheduleBg(() => {
        if (window.HumanAnatomyAtlas && window.HumanAnatomyAtlas.isOpen()) return;
        loadSystemModel("muscular", 0, () => {
          if (window.HumanAnatomyAtlas && window.HumanAnatomyAtlas.isOpen()) return;
          loadSystemModel("nervous", 0);
        });
      });
    });
  }

  // --- 5. الصفحة الرئيسية والانتقال السلس للعارض ---
  let isHeroOpen = false;

  function enterAtlasWorkspace(targetSystem) {
    const hero = document.getElementById("hero-overview-panel");
    const reopenBtn = document.getElementById("btn-reopen-hero");
    isHeroOpen = false;
    if (hero) {
      hero.classList.add("opacity-0", "pointer-events-none", "scale-[0.98]");
      setTimeout(() => hero.classList.add("hidden"), 320);
    }
    if (reopenBtn) reopenBtn.classList.remove("hidden");
    if (targetSystem) {
      switchSystem(targetSystem);
    }
  }

  function openHeroOverview() {
    const hero = document.getElementById("hero-overview-panel");
    isHeroOpen = true;
    if (hero) {
      hero.classList.remove("hidden");
      requestAnimationFrame(() => {
        hero.classList.remove("opacity-0", "pointer-events-none", "scale-[0.98]");
      });
    }
  }

  function toggleHeroOverview() {
    if (isHeroOpen) enterAtlasWorkspace();
    else openHeroOverview();
  }

  window.enterAtlasWorkspace = enterAtlasWorkspace;
  window.openHeroOverview = openHeroOverview;
  window.toggleHeroOverview = toggleHeroOverview;

  // --- 6. التبديل بين الأجهزة والطبقات المدمجة ---
  function ensureSystemLoaded(sysKey, afterLoad) {
    if (sysKey === "integrated") {
      ["skeletal", "muscular", "nervous"].forEach((k) => {
        if (modelLoadState[k].status !== "loaded") loadSystemModel(k, 0, afterLoad);
      });
      if (afterLoad) afterLoad();
      return;
    }
    if (modelLoadState[sysKey].status === "loaded") {
      if (afterLoad) afterLoad();
    } else {
      setInteractionStatus(tAtlas("status.preparingModel", { system: getSystemLabel(sysKey) }, `جاري تجهيز مجسم ${getSystemLabel(sysKey)}...`), "active");
      loadSystemModel(sysKey, 0, () => {
        if (afterLoad) afterLoad();
        setInteractionStatus(tAtlas("status.displayedSystem", { system: getSystemLabel(sysKey) }, `تم عرض ${getSystemLabel(sysKey)} بنجاح`), "ready");
      });
    }
  }

  function updateActiveSystemBadge() {
    const badge = document.getElementById("current-system-badge");
    if (!badge) return;
    if (activeSystem === "skeletal") {
      badge.innerText = tAtlas("header.sysBadgeSkeletal", null, "الهيكل العظمي • 206 عظمة");
    } else if (activeSystem === "muscular") {
      badge.innerText = tAtlas("header.sysBadgeMuscular", null, "الجهاز العضلي • 600+ عضلة");
    } else if (activeSystem === "nervous") {
      badge.innerText = tAtlas("header.sysBadgeNervous", null, "الجهاز العصبي • 43 زوجاً");
    } else {
      badge.innerText = tAtlas("header.sysBadgeIntegrated", null, "العرض المتكامل • 3 أجهزة");
    }
  }

  function switchSystem(systemKey) {
    activeSystem = systemKey;
    currentSubFilter = "all";
    resetSceneAndIsolation(false);

    // تحديث جميع أزرار التبديل (الهيدر والموبايل)
    document.querySelectorAll("[data-sys-btn]").forEach((btn) => {
      const key = btn.getAttribute("data-sys-btn");
      const isActive = key === systemKey;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.classList.toggle("is-active", isActive);
    });

    updateActiveSystemBadge();

    // إظهار شريط تفكيك العظام فقط مع الهيكل العظمي أو المتكامل
    const explodeTrigger = document.getElementById("btn-open-explode");
    const explodeBar = document.getElementById("exploded-view-bar");
    if (systemKey !== "skeletal" && systemKey !== "integrated") {
      if (explodeBar) explodeBar.classList.add("hidden");
      if (explodeTrigger) explodeTrigger.classList.add("opacity-50");
    } else if (explodeTrigger) {
      explodeTrigger.classList.remove("opacity-50");
    }

    const integratedControls = document.getElementById("integrated-layers-control");
    ensureSystemLoaded(systemKey, () => {
      if (activeSystem === "integrated") {
        systemGroups.skeletal.visible = true;
        systemGroups.muscular.visible = true;
        systemGroups.nervous.visible = true;
        if (integratedControls) integratedControls.classList.remove("hidden");
      } else {
        systemGroups.skeletal.visible = activeSystem === "skeletal";
        systemGroups.muscular.visible = activeSystem === "muscular";
        systemGroups.nervous.visible = activeSystem === "nervous";
        if (integratedControls) integratedControls.classList.add("hidden");
      }
      if (typeof updateMainActiveMeshesCount === "function") updateMainActiveMeshesCount();
      if (typeof requestMainRender === "function") requestMainRender(false);
    });

    renderCurriculumSidebar(getSearchInputValue());
  }
  window.switchSystem = switchSystem;

  function toggleLayerVisibility(sysKey, visible) {
    if (systemGroups[sysKey]) {
      systemGroups[sysKey].visible = visible;
      if (typeof updateMainActiveMeshesCount === "function") updateMainActiveMeshesCount();
      if (typeof requestMainRender === "function") requestMainRender(false);
    }
  }
  window.toggleLayerVisibility = toggleLayerVisibility;

  function setLayerOpacity(sysKey, val) {
    const opacity = parseFloat(val);
    const pctEl = document.getElementById(`layer-opacity-val-${sysKey}`);
    if (pctEl) pctEl.innerText = `${Math.round(opacity * 100)}%`;

    (allMeshesBySystem[sysKey] || []).forEach((mesh) => {
      if (mesh.material) {
        mesh.material.transparent = opacity < 0.99;
        mesh.material.opacity = opacity;
        mesh.material.depthWrite = opacity >= 0.85;
      }
    });
    if (typeof requestMainRender === "function") requestMainRender(false);
  }
  window.setLayerOpacity = setLayerOpacity;

  // --- 7. محرك تفكيك الهيكل العظمي السلس المحافظ على الترتيب التشريحي ---
  const originalMeshPositions = new Map();
  let currentExplodeRatio = 0;
  let explodeTweenObj = { ratio: 0 };

  function prepareSkeletalExplodeVectors() {
    if (!allMeshesBySystem.skeletal.length) return;
    const prevMasterRot = masterGroup.rotation.y;
    masterGroup.rotation.y = 0;
    systemGroups.skeletal.updateMatrixWorld(true);

    const meshWorldBox = new THREE.Box3();
    const worldCenter = new THREE.Vector3();
    const meshWorldOrigin = new THREE.Vector3();
    const targetWorldOrigin = new THREE.Vector3();

    allMeshesBySystem.skeletal.forEach((mesh) => {
      meshWorldBox.setFromObject(mesh);
      meshWorldBox.getCenter(worldCenter);
      mesh.getWorldPosition(meshWorldOrigin);

      const n = (mesh.name || "").toLowerCase();
      const wx = worldCenter.x;
      const wy = worldCenter.y;
      const wz = worldCenter.z;
      const side = Math.abs(wx) < 0.018 ? 0 : wx > 0 ? 1 : -1;

      // إزاحة رتيبة (Monotonic) متناسبة مع الإحداثيات الأصلية لمنع أي تقاطع أو تغير في ترتيب الفقرات والضلوع
      const worldDelta = new THREE.Vector3(0, 0, 0);

      if (
        n.includes("vertebra") ||
        n.includes("atlas") ||
        n.includes("axis") ||
        n.includes("sacrum") ||
        n.includes("coccyx") ||
        n.includes("intervertebral") ||
        n.includes("disc")
      ) {
        // تباعد رأسي رتيب يحافظ بدقة على ترتيب C1..C7 -> T1..T12 -> L1..L5 -> العجز -> العصعص
        worldDelta.set(wx * 0.12, wy * 0.52, -0.16);
      } else if (n.includes("sternum") || n.includes("manubrium") || n.includes("xiphoid")) {
        worldDelta.set(0, wy * 0.46, 0.34);
      } else if (n.includes("rib") || n.includes("costa")) {
        // الضلوع تتفتح جانبياً مع الحفاظ على ترتيب الأزواج 1..12 رأسياً
        worldDelta.set(side * 0.22 + wx * 0.55, wy * 0.48, 0.12 + wz * 0.35);
      } else if (
        n.includes("frontal") ||
        n.includes("parietal") ||
        n.includes("occipital") ||
        n.includes("temporal") ||
        n.includes("sphenoid") ||
        n.includes("ethmoid") ||
        n.includes("maxilla") ||
        n.includes("mandible") ||
        n.includes("zygomatic") ||
        n.includes("nasal") ||
        n.includes("lacrimal") ||
        n.includes("vomer") ||
        n.includes("palatine") ||
        n.includes("hyoid") ||
        wy > 0.72
      ) {
        worldDelta.set(wx * 0.45, wy * 0.52 + 0.08, wz * 0.42);
      } else if (n.includes("clavicle") || n.includes("scapula")) {
        worldDelta.set(side * 0.2 + wx * 0.45, wy * 0.46, wz * 0.35);
      } else {
        // الحوض والأطراف العلوية والسفلية: تباعد شعاعي وطولي يحافظ على تسلسل المفاصل
        worldDelta.set(side * 0.14 + wx * 0.62, wy * 0.42, wz * 0.32);
      }

      targetWorldOrigin.copy(meshWorldOrigin).add(worldDelta);
      const localTarget = mesh.parent
        ? mesh.parent.worldToLocal(targetWorldOrigin.clone())
        : targetWorldOrigin.clone();
      const localDelta = localTarget.sub(mesh.position);

      originalMeshPositions.set(mesh.uuid, {
        pos: mesh.position.clone(),
        localDelta: localDelta
      });
    });

    masterGroup.rotation.y = prevMasterRot;
    systemGroups.skeletal.updateMatrixWorld(true);
  }

  function updateExplodeUI(ratio) {
    const pct = Math.round(ratio * 100);
    const pctLabel = document.getElementById("exploded-pct-label");
    if (pctLabel) pctLabel.innerText = `${pct}%`;

    const fillTrack = document.getElementById("exploded-progress-fill");
    if (fillTrack) fillTrack.style.width = `${pct}%`;

    const slider = document.getElementById("exploded-slider");
    if (slider && Math.abs(parseFloat(slider.value) - pct) >= 1) {
      slider.value = pct;
    }

    // تمييز زر المستوى النشط (مجمع / تباعد الفقرات / تفكيك كامل)
    document.querySelectorAll("[data-explode-preset]").forEach((btn) => {
      const p = parseInt(btn.getAttribute("data-explode-preset"), 10);
      const isMatch =
        (p === 0 && pct <= 5) ||
        (p === 45 && pct >= 35 && pct <= 60) ||
        (p === 100 && pct >= 92);
      btn.classList.toggle("is-active", isMatch);
    });

    if (pct > 0) {
      setInteractionStatus(
        tAtlas("status.explodeActive", { pct: fmtNum(pct) }, `وضع تفكيك الهيكل العظمي نشط (${pct}%) • الترتيب التشريحي محفوظ`),
        "active"
      );
    }
  }

  function applyExplodeRatio(ratio) {
    const clamped = Math.max(0, Math.min(1, ratio));
    currentExplodeRatio = clamped;
    explodeTweenObj.ratio = clamped;
    updateExplodeUI(clamped);

    if (!originalMeshPositions.size && allMeshesBySystem.skeletal.length) {
      prepareSkeletalExplodeVectors();
    }

    allMeshesBySystem.skeletal.forEach((mesh) => {
      const orig = originalMeshPositions.get(mesh.uuid);
      if (!orig) return;
      mesh.position.copy(orig.pos).addScaledVector(orig.localDelta, clamped);
    });
    if (typeof requestMainRender === "function") requestMainRender(false);
  }

  function handleExplodeSlider(ratioVal) {
    if (activeSystem !== "skeletal" && activeSystem !== "integrated") {
      switchSystem("skeletal");
    }
    gsap.killTweensOf(explodeTweenObj);
    const numVal = parseFloat(ratioVal) || 0;
    const ratio = numVal > 1 ? numVal / 100 : numVal;
    applyExplodeRatio(ratio);
  }
  window.handleExplodeSlider = handleExplodeSlider;

  function setExplodePreset(targetPercent) {
    if (activeSystem !== "skeletal" && activeSystem !== "integrated") {
      switchSystem("skeletal");
    }
    const targetRatio = targetPercent > 1 ? targetPercent / 100 : targetPercent;
    gsap.killTweensOf(explodeTweenObj);
    gsap.to(explodeTweenObj, {
      ratio: targetRatio,
      duration: 0.78,
      ease: "power2.inOut",
      onUpdate: () => applyExplodeRatio(explodeTweenObj.ratio),
      onComplete: () => {
        if (targetRatio === 0) {
          setInteractionStatus(tAtlas("status.explodeReset", null, "تمت إعادة تجميع الهيكل العظمي بالكامل"), "ready");
        }
      }
    });
  }
  window.setExplodePreset = setExplodePreset;

  function toggleExplodedBar(forceState) {
    const bar = document.getElementById("exploded-view-bar");
    if (!bar) return;
    if (activeSystem !== "skeletal" && activeSystem !== "integrated") {
      switchSystem("skeletal");
    }
    const shouldShow = typeof forceState === "boolean" ? forceState : bar.classList.contains("hidden");
    bar.classList.toggle("hidden", !shouldShow);
    const btn = document.getElementById("btn-open-explode");
    if (btn) btn.classList.toggle("is-active", shouldShow);
  }
  window.toggleExplodedBar = toggleExplodedBar;

  // --- 8. نظام حفظ العناصر المفضلة (Bookmarks) والفهرس التشريحي المتقدم ---
  const BOOKMARKS_STORAGE_KEY = "ms_nada_atlas_bookmarks_v1";
  let bookmarksMemoryFallback = [];
  let confirmClearBookmarksPending = false;
  let confirmClearTimer = null;

  function loadBookmarksFromStorage() {
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (!raw) return bookmarksMemoryFallback.slice();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        bookmarksMemoryFallback = parsed.filter((entry) => entry && entry.id && entry.name);
        return bookmarksMemoryFallback.slice();
      }
    } catch (e) {
      // المتابعة بالنسخة المحفوظة في الذاكرة عند تقييد التخزين المحلي داخل الإطارات
    }
    return bookmarksMemoryFallback.slice();
  }

  let bookmarksList = loadBookmarksFromStorage();

  function saveBookmarksToStorage() {
    bookmarksMemoryFallback = bookmarksList.slice();
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarksList));
    } catch (e) {
      // الاعتماد على النسخة الذاكرية خلال الجلسة عند تقييد التخزين
    }
  }

  function findCurriculumEntryById(itemId) {
    if (!itemId) return null;
    const sysKeys = ["skeletal", "muscular", "nervous"];
    for (const sk of sysKeys) {
      const sys = getLocalizedSystemObj(sk);
      if (!sys || !Array.isArray(sys.sections)) continue;
      for (const sec of sys.sections) {
        if (!Array.isArray(sec.items)) continue;
        for (const it of sec.items) {
          if (it.id === itemId) {
            return {
              item: it,
              sectionName: sec.name,
              systemName: sys.name,
              sysAccent: sys.accent || "#38bdf8"
            };
          }
        }
      }
    }
    return null;
  }

  function isItemBookmarked(itemId) {
    if (!itemId) return false;
    return bookmarksList.some((entry) => entry.id === itemId);
  }

  function serializeBookmarkEntry(item, meta) {
    const sysKey = item.system || (activeSystem === "integrated" ? "skeletal" : activeSystem);
    const exactMeshNames =
      Array.isArray(item.exactNames) && item.exactNames.length > 0
        ? item.exactNames.slice()
        : item.isDynamicMesh && Array.isArray(item.exactMeshes)
        ? item.exactMeshes.map((m) => m && m.name).filter(Boolean)
        : [];
    const rawMeshName =
      exactMeshNames[0] ||
      (item._meshRef && item._meshRef.name) ||
      item.englishName ||
      "";

    return {
      id: item.id,
      name: item.name,
      englishName: item.englishName || "",
      rawMeshName: rawMeshName,
      count: item.count || 1,
      system: sysKey,
      keys: Array.isArray(item.keys) ? item.keys.slice() : [],
      exactNames: exactMeshNames,
      boneId: item.boneId || null,
      isHandPhalanx: Boolean(item.isHandPhalanx),
      isFootPhalanx: Boolean(item.isFootPhalanx),
      isDynamicMesh: Boolean(item.isDynamicMesh),
      isRegistryResolved: Boolean(item.isRegistryResolved),
      functionDesc: item.functionDesc || "",
      examNote: item.examNote || "",
      sectionName: (meta && meta.sectionName) || tAtlas("card.defaultSection", null, "القسم المنهجي"),
      systemName: (meta && meta.systemName) || getSystemLabel(sysKey),
      savedAt: Date.now()
    };
  }

  function resolveBookmarkEntry(savedEntry) {
    const found = findCurriculumEntryById(savedEntry.id);
    if (found) {
      return {
        item: found.item,
        sectionName: found.sectionName,
        systemName: found.systemName,
        sysAccent: found.sysAccent,
        savedAt: savedEntry.savedAt || 0
      };
    }

    const sysKey = savedEntry.system || "skeletal";
    const sysObj = getLocalizedSystemObj(sysKey) || ACADEMIC_CURRICULUM[sysKey];

    // Re-resolve dynamic / registry mesh entries cleanly in active language
    if (window.ANATOMICAL_REGISTRY && typeof window.ANATOMICAL_REGISTRY.synthesizeArabicTerm === "function") {
      const lookupName =
        savedEntry.rawMeshName ||
        (Array.isArray(savedEntry.exactNames) && savedEntry.exactNames[0]) ||
        savedEntry.englishName ||
        savedEntry.id.replace(/^mesh_[a-z]+_/, "").replace(/_/g, " ");

      if (lookupName) {
        const hit = window.ANATOMICAL_REGISTRY.synthesizeArabicTerm(lookupName);
        if (hit && (hit.name || hit.arabicName)) {
          return {
            item: {
              id: savedEntry.id,
              name: hit.name || hit.arabicName || savedEntry.name,
              englishName: hit.englishName || savedEntry.englishName || lookupName,
              count: savedEntry.count || 1,
              system: sysKey,
              keys: Array.isArray(savedEntry.keys) ? savedEntry.keys : [],
              exactNames: Array.isArray(savedEntry.exactNames) ? savedEntry.exactNames : [],
              boneId: savedEntry.boneId || null,
              isHandPhalanx: Boolean(savedEntry.isHandPhalanx),
              isFootPhalanx: Boolean(savedEntry.isFootPhalanx),
              isDynamicMesh: Boolean(savedEntry.isDynamicMesh),
              isRegistryResolved: true,
              classification: hit.classification || "",
              location: hit.location || "",
              landmarks: hit.landmarks || "",
              functionDesc: hit.functionDesc || savedEntry.functionDesc || "",
              examNote: hit.examNote || savedEntry.examNote || ""
            },
            sectionName: tAtlas("registryData.specializedSection", null, tAtlas("card.bookmarkDirect", null, "تحديد تشريحي مباشر")),
            systemName: (sysObj && sysObj.name) || getSystemLabel(sysKey),
            sysAccent: (sysObj && sysObj.accent) || "#38bdf8",
            savedAt: savedEntry.savedAt || 0
          };
        }
      }
    }

    return {
      item: {
        id: savedEntry.id,
        name: getLang() === "en" && savedEntry.englishName ? savedEntry.englishName : savedEntry.name,
        englishName: savedEntry.englishName || "",
        count: savedEntry.count || 1,
        system: sysKey,
        keys: Array.isArray(savedEntry.keys) ? savedEntry.keys : [],
        exactNames: Array.isArray(savedEntry.exactNames) ? savedEntry.exactNames : [],
        boneId: savedEntry.boneId || null,
        isHandPhalanx: Boolean(savedEntry.isHandPhalanx),
        isFootPhalanx: Boolean(savedEntry.isFootPhalanx),
        isDynamicMesh: Boolean(savedEntry.isDynamicMesh),
        functionDesc: savedEntry.functionDesc || "",
        examNote: savedEntry.examNote || ""
      },
      sectionName: tAtlas("card.bookmarkDirect", null, "تحديد تشريحي مباشر"),
      systemName: (sysObj && sysObj.name) || getSystemLabel(sysKey),
      sysAccent: (sysObj && sysObj.accent) || "#38bdf8",
      savedAt: savedEntry.savedAt || 0
    };
  }

  function createHeartSvgMarkup(filled, sizeCls) {
    return `<svg class="${sizeCls || "w-3.5 h-3.5"} transition-transform duration-200 pointer-events-none" fill="${
      filled ? "currentColor" : "none"
    }" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>`;
  }

  function updateFavoritesBadgesUI() {
    const count = bookmarksList.length;
    const countEl = document.getElementById("sidebar-favorites-count");
    const tabIcon = document.getElementById("sidebar-fav-tab-icon");
    if (countEl) {
      countEl.innerText = tAtlas("sidebar.countItem", { count: fmtNum(count) }, `${count} عنصر`);
    }
    if (tabIcon) {
      const shouldFill = count > 0 || sidebarSystemFilter === "favorites";
      tabIcon.setAttribute("fill", shouldFill ? "currentColor" : "none");
    }
  }

  function updateCardBookmarkButtonUI(animatePop) {
    const btn = document.getElementById("btn-card-bookmark");
    const icon = document.getElementById("card-bookmark-icon");
    if (!btn || !icon) return;

    const bookmarked = Boolean(currentSelectedItem && isItemBookmarked(currentSelectedItem.id));
    btn.classList.toggle("is-bookmarked", bookmarked);
    btn.setAttribute("aria-pressed", bookmarked ? "true" : "false");
    btn.setAttribute(
      "data-tip",
      bookmarked ? tAtlas("sidebar.removeFavTip", null, "إزالة من المفضلة") : tAtlas("sidebar.saveFavTip", null, "حفظ في المفضلة")
    );
    btn.setAttribute(
      "aria-label",
      bookmarked ? tAtlas("card.removeFavAriaCard", null, "إزالة العنصر التشريحي من المفضلة") : tAtlas("card.saveFavAriaCard", null, "حفظ العنصر التشريحي في المفضلة")
    );
    icon.setAttribute("fill", bookmarked ? "currentColor" : "none");

    if (animatePop && typeof gsap !== "undefined") {
      gsap.fromTo(icon, { scale: 0.65 }, { scale: 1, duration: 0.34, ease: "back.out(2.4)" });
    }
  }

  function toggleItemBookmarkByData(item, meta, animateCardBtn) {
    if (!item || !item.id) return;
    confirmClearBookmarksPending = false;

    const existingIdx = bookmarksList.findIndex((entry) => entry.id === item.id);
    let added = false;

    if (existingIdx >= 0) {
      bookmarksList.splice(existingIdx, 1);
    } else {
      bookmarksList.unshift(serializeBookmarkEntry(item, meta));
      added = true;
    }

    saveBookmarksToStorage();
    updateFavoritesBadgesUI();
    updateCardBookmarkButtonUI(Boolean(animateCardBtn));
    renderCurriculumSidebar(getSearchInputValue());

    setInteractionStatus(
      added
        ? tAtlas("status.bookmarked", { name: item.name }, `تم حفظ «${item.name}» في قائمة المفضلة`)
        : tAtlas("status.removedBookmark", { name: item.name }, `تمت إزالة «${item.name}» من المفضلة`),
      added ? "active" : "ready"
    );
  }

  function toggleCurrentItemBookmark() {
    if (!currentSelectedItem) return;
    toggleItemBookmarkByData(currentSelectedItem, currentSelectedMeta, true);
  }
  window.toggleCurrentItemBookmark = toggleCurrentItemBookmark;

  function removeBookmarkById(itemId) {
    const target = bookmarksList.find((entry) => entry.id === itemId);
    if (!target) return;
    const resolvedTarget = resolveBookmarkEntry(target);
    const displayName = (resolvedTarget && resolvedTarget.item && resolvedTarget.item.name) || target.name;
    bookmarksList = bookmarksList.filter((entry) => entry.id !== itemId);
    saveBookmarksToStorage();
    updateFavoritesBadgesUI();
    updateCardBookmarkButtonUI(false);
    renderCurriculumSidebar(getSearchInputValue());
    setInteractionStatus(tAtlas("status.removedBookmark", { name: displayName }, `تمت إزالة «${displayName}» من المفضلة`), "ready");
  }
  window.removeBookmarkById = removeBookmarkById;

  function toggleFavoritesSidebarView() {
    if (sidebarSystemFilter === "favorites") {
      setSidebarSystemFilter("active");
    } else {
      setSidebarSystemFilter("favorites");
    }
  }
  window.toggleFavoritesSidebarView = toggleFavoritesSidebarView;

  function clearAllBookmarks() {
    if (!bookmarksList.length) return;
    if (!confirmClearBookmarksPending) {
      confirmClearBookmarksPending = true;
      clearTimeout(confirmClearTimer);
      confirmClearTimer = setTimeout(() => {
        confirmClearBookmarksPending = false;
        if (sidebarSystemFilter === "favorites") {
          renderCurriculumSidebar(getSearchInputValue());
        }
      }, 3200);
      renderCurriculumSidebar(getSearchInputValue());
      return;
    }
    confirmClearBookmarksPending = false;
    clearTimeout(confirmClearTimer);
    bookmarksList = [];
    currentSubFilter = "all";
    saveBookmarksToStorage();
    updateFavoritesBadgesUI();
    updateCardBookmarkButtonUI(false);
    renderCurriculumSidebar(getSearchInputValue());
    setInteractionStatus(tAtlas("status.clearedBookmarks", null, "تم إفراغ قائمة العناصر المفضلة"), "ready");
  }
  window.clearAllBookmarks = clearAllBookmarks;

  let flatRenderedItems = [];

  function getSearchInputValue() {
    const el = document.getElementById("curriculum-search");
    return el ? el.value : "";
  }

  function setSidebarSystemFilter(filterVal) {
    sidebarSystemFilter = filterVal;
    currentSubFilter = "all";
    confirmClearBookmarksPending = false;
    document.querySelectorAll("[data-index-sys]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-index-sys") === filterVal);
    });
    updateFavoritesBadgesUI();
    renderCurriculumSidebar(getSearchInputValue());
  }
  window.setSidebarSystemFilter = setSidebarSystemFilter;

  function clearCurriculumSearch() {
    const input = document.getElementById("curriculum-search");
    if (input) {
      input.value = "";
      input.focus();
    }
    renderCurriculumSidebar("");
  }
  window.clearCurriculumSearch = clearCurriculumSearch;

  function renderFavoritesListInSidebar(q, treeContainer, subFilterContainer, sidebarTitle, sidebarDot, countLabel) {
    if (sidebarTitle) sidebarTitle.innerText = tAtlas("sidebar.favoritesTitle", null, "العناصر التشريحية المفضلة");
    if (sidebarDot) sidebarDot.style.backgroundColor = "#fb7185";

    const resolvedAll = bookmarksList.map((entry) => resolveBookmarkEntry(entry));

    const sysCounts = {
      all: resolvedAll.length,
      skeletal: resolvedAll.filter((r) => r.item.system === "skeletal").length,
      muscular: resolvedAll.filter((r) => r.item.system === "muscular").length,
      nervous: resolvedAll.filter((r) => r.item.system === "nervous").length
    };

    if (subFilterContainer) {
      if (resolvedAll.length === 0) {
        subFilterContainer.innerHTML = "";
      } else {
        const subFilters = [
          { key: "all", label: tAtlas("sidebar.allChipCount", { n: fmtNum(sysCounts.all) }, `الكل (${sysCounts.all})`) },
          { key: "skeletal", label: tAtlas("sidebar.skeletalChipCount", { n: fmtNum(sysCounts.skeletal) }, `العظمي (${sysCounts.skeletal})`) },
          { key: "muscular", label: tAtlas("sidebar.muscularChipCount", { n: fmtNum(sysCounts.muscular) }, `العضلي (${sysCounts.muscular})`) },
          { key: "nervous", label: tAtlas("sidebar.nervousChipCount", { n: fmtNum(sysCounts.nervous) }, `العصبي (${sysCounts.nervous})`) }
        ];
        let chipsHtml = subFilters
          .filter((sf) => sf.key === "all" || sysCounts[sf.key] > 0)
          .map(
            (sf) =>
              `<button type="button" onclick="filterBySubGroup('${sf.key}')" class="chip-btn tabular-nums ${
                currentSubFilter === sf.key ? "is-active" : ""
              }">${sf.label}</button>`
          )
          .join("");

        chipsHtml += `<button type="button" onclick="clearAllBookmarks()" class="chip-btn shrink-0 ${
          confirmClearBookmarksPending
            ? "!text-rose-100 !bg-rose-600/40 !border-rose-400"
            : "!text-rose-300/90 !border-rose-500/35 hover:!bg-rose-500/20"
        }">${confirmClearBookmarksPending ? tAtlas("sidebar.confirmClearAll", null, "تأكيد مسح الكل؟") : tAtlas("sidebar.clearAll", null, "مسح الكل")}</button>`;

        subFilterContainer.innerHTML = chipsHtml;
      }
    }

    const filteredFavorites = resolvedAll.filter((entry) => {
      if (currentSubFilter !== "all" && entry.item.system !== currentSubFilter) {
        return false;
      }
      if (!q) return true;
      const it = entry.item;
      return (
        it.name.toLowerCase().includes(q) ||
        (it.englishName && it.englishName.toLowerCase().includes(q)) ||
        (entry.sectionName && entry.sectionName.toLowerCase().includes(q)) ||
        (it.functionDesc && it.functionDesc.toLowerCase().includes(q)) ||
        (it.examNote && it.examNote.toLowerCase().includes(q))
      );
    });

    if (countLabel) {
      countLabel.innerText = tAtlas("sidebar.countItemFav", { count: fmtNum(filteredFavorites.length) }, `${filteredFavorites.length} في المفضلة`);
    }

    if (resolvedAll.length === 0) {
      treeContainer.innerHTML = `
        <div class="p-6 rounded-2xl bg-slate-900/65 border border-slate-800/90 text-center space-y-3 my-2">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-rose-500/10 border border-rose-400/30 flex items-center justify-center text-rose-400">
            ${createHeartSvgMarkup(false, "w-6 h-6")}
          </div>
          <div class="space-y-1">
            <p class="text-xs font-extrabold text-slate-200">${tAtlas("sidebar.favEmptyTitle", null, "قائمة المفضلة فارغة حالياً")}</p>
            <p class="text-[11px] text-slate-400 leading-relaxed">
              ${tAtlas("sidebar.favEmptyDesc", null, "انقر على زر القلب داخل بطاقة المعلومات التشريحية أو بجوار أي عنصر لحفظ العظام والعضلات والأعصاب المهمة للمراجعة السريعة.")}
            </p>
          </div>
          <button type="button" onclick="setSidebarSystemFilter('active')" class="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 text-xs font-bold border border-sky-400/40 transition-colors">
            ${tAtlas("sidebar.exploreIndexBtn", null, "استكشاف الفهرس المنهجي")}
          </button>
        </div>
      `;
      return;
    }

    if (filteredFavorites.length === 0) {
      treeContainer.innerHTML = `
        <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
          <p class="text-xs font-bold text-slate-300">${tAtlas("sidebar.favNoMatch", null, "لا توجد عناصر مفضلة مطابقة للبحث أو التصفية")}</p>
          <button type="button" onclick="filterBySubGroup('all'); clearCurriculumSearch();" class="mt-2 px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 text-xs font-bold border border-rose-400/40">
            ${tAtlas("sidebar.showAllFavBtn", null, "إظهار كل المفضلة")}
          </button>
        </div>
      `;
      return;
    }

    const listCard = document.createElement("div");
    listCard.className = "idx-group-card rounded-2xl bg-slate-900/75 border border-slate-800/90 overflow-hidden divide-y divide-slate-800/60";

    filteredFavorites.forEach((entry) => {
      const { item, sectionName, systemName, sysAccent } = entry;
      flatRenderedItems.push({ item, sectionName, systemName });

      const isSelected = Boolean(currentSelectedItem && currentSelectedItem.id === item.id);
      const unitLabel = getUnitLabel(item.system);
      const sysShortLabel = getSystemLabel(item.system) || systemName;
      const iconPath = getSystemIconSvgPath(item.system);

      const row = document.createElement("div");
      row.id = `tree-item-${item.id}`;
      row.className = `index-item-card w-full flex items-center justify-between gap-1.5 transition-all ${
        isSelected ? "is-selected" : ""
      }`;

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "flex-1 min-w-0 py-2.5 ps-3 pe-1 text-start flex items-center justify-between gap-2";
      selectBtn.onclick = () => {
        if (item.system && activeSystem !== "integrated" && item.system !== activeSystem) {
          switchSystem(item.system);
        }
        selectItem(item, sectionName, systemName, true);
        if (window.innerWidth < 768) {
          toggleSidebar(false);
        }
      };

      selectBtn.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="idx-item-icon w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style="background: ${sysAccent}1c; color: ${sysAccent};">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="${iconPath}" />
            </svg>
          </span>
          <div class="min-w-0">
            <div class="idx-item-title font-bold text-xs text-slate-100 leading-snug truncate">${item.name}</div>
            <div class="idx-item-meta text-[10.5px] text-slate-400 truncate mt-0.5">${sysShortLabel} · ${sectionName.split("(")[0].trim()}</div>
          </div>
        </div>
        <span class="idx-item-count font-mono text-[10px] font-semibold text-sky-300/90 shrink-0 tabular-nums">
          ${fmtNum(item.count || 1)} ${unitLabel}
        </span>
      `;

      const removeFavBtn = document.createElement("button");
      removeFavBtn.type = "button";
      removeFavBtn.className =
        "bookmark-heart-btn is-bookmarked w-8 h-8 me-2 rounded-lg viewer-ctrl-btn flex items-center justify-center shrink-0";
      removeFavBtn.setAttribute("data-tip", tAtlas("sidebar.removeFavTip", null, "إزالة من المفضلة"));
      removeFavBtn.setAttribute("aria-label", tAtlas("sidebar.removeFavAria", { name: item.name }, `إزالة ${item.name} من المفضلة`));
      removeFavBtn.innerHTML = createHeartSvgMarkup(true, "w-3.5 h-3.5");
      removeFavBtn.onclick = (e) => {
        e.stopPropagation();
        removeBookmarkById(item.id);
      };

      row.appendChild(selectBtn);
      row.appendChild(removeFavBtn);
      listCard.appendChild(row);
    });

    const collapseRow = document.getElementById("sidebar-collapse-controls");
    if (collapseRow) collapseRow.classList.add("hidden");
    treeContainer.appendChild(listCard);
  }

  const collapsedSidebarSections = new Set();

  function getSystemIconSvgPath(sysKey) {
    if (sysKey === "muscular") {
      return "M13 10V3L4 14h7v7l9-11h-7z";
    }
    if (sysKey === "nervous") {
      return "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z";
    }
    return "M8.5 5.5a2.5 2.5 0 113.5 3.5l-3 3a2.5 2.5 0 11-3.5-3.5m10 7a2.5 2.5 0 11-3.5-3.5l3-3a2.5 2.5 0 113.5 3.5";
  }

  function setAllSidebarSectionsCollapsed(collapse) {
    const treeContainer = document.getElementById("tree-container");
    if (!treeContainer) return;
    const isAr = getLang() === "ar";
    treeContainer.querySelectorAll("[data-idx-sec-key]").forEach((card) => {
      const key = card.getAttribute("data-idx-sec-key");
      const list = card.querySelector("[data-idx-sec-list]");
      const btn = card.querySelector("[data-idx-sec-toggle]");
      const icon = btn ? btn.querySelector("svg.idx-chevron") : null;
      if (collapse) {
        collapsedSidebarSections.add(key);
        if (list) list.classList.add("hidden");
        if (btn) btn.setAttribute("aria-expanded", "false");
        if (icon) icon.style.transform = isAr ? "rotate(90deg)" : "rotate(-90deg)";
      } else {
        collapsedSidebarSections.delete(key);
        if (list) list.classList.remove("hidden");
        if (btn) btn.setAttribute("aria-expanded", "true");
        if (icon) icon.style.transform = "rotate(0deg)";
      }
    });
  }
  window.setAllSidebarSectionsCollapsed = setAllSidebarSectionsCollapsed;

  function renderCurriculumSidebar(searchQuery) {
    const treeContainer = document.getElementById("tree-container");
    const subFilterContainer = document.getElementById("sub-filter-buttons");
    const sidebarTitle = document.getElementById("sidebar-system-title");
    const sidebarDot = document.getElementById("sidebar-system-dot");
    const clearBtn = document.getElementById("btn-clear-search");
    const countLabel = document.getElementById("search-results-count");
    const collapseRow = document.getElementById("sidebar-collapse-controls");
    const sectionsMeta = document.getElementById("sidebar-sections-meta");
    const expandAllBtn = document.getElementById("btn-sidebar-expand-all");
    const collapseAllBtn = document.getElementById("btn-sidebar-collapse-all");
    if (!treeContainer) return;

    const isAr = getLang() === "ar";
    if (expandAllBtn) expandAllBtn.textContent = isAr ? "فتح الكل" : "Expand all";
    if (collapseAllBtn) collapseAllBtn.textContent = isAr ? "طي الكل" : "Collapse all";

    updateFavoritesBadgesUI();
    treeContainer.innerHTML = "";
    flatRenderedItems = [];

    const q = (searchQuery || "").trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle("hidden", q.length === 0);

    // وضع عرض قائمة العناصر المفضلة (Bookmarks)
    if (sidebarSystemFilter === "favorites") {
      renderFavoritesListInSidebar(q, treeContainer, subFilterContainer, sidebarTitle, sidebarDot, countLabel);
      return;
    }

    if (collapseRow) collapseRow.classList.remove("hidden");

    // تحديد الأجهزة المعروضة في الفهرس
    const effectiveFilter =
      sidebarSystemFilter === "active"
        ? activeSystem === "integrated"
          ? "all"
          : activeSystem
        : sidebarSystemFilter;

    let targetSystems = [];
    if (effectiveFilter === "all") {
      targetSystems = [
        getLocalizedSystemObj("skeletal"),
        getLocalizedSystemObj("muscular"),
        getLocalizedSystemObj("nervous")
      ].filter(Boolean);
      if (sidebarTitle) sidebarTitle.innerText = tAtlas("sidebar.allSystemsTitle", null, "جميع الأجهزة التشريحية");
      if (sidebarDot) sidebarDot.style.backgroundColor = "#e8b84b";
      if (subFilterContainer) {
        subFilterContainer.innerHTML = `<button type="button" onclick="filterBySubGroup('all')" class="chip-btn is-active">${tAtlas("sidebar.allSectionsChip", null, "جميع الأقسام المنهجية")}</button>`;
      }
    } else {
      const sys = getLocalizedSystemObj(effectiveFilter);
      if (!sys) return;
      targetSystems = [sys];
      if (sidebarTitle) sidebarTitle.innerText = sys.name;
      if (sidebarDot) sidebarDot.style.backgroundColor = sys.accent;

      if (subFilterContainer) {
        let html = `<button type="button" onclick="filterBySubGroup('all')" class="chip-btn ${currentSubFilter === "all" ? "is-active" : ""}">${tAtlas("sidebar.allChip", null, "الكل")}</button>`;
        sys.sections.forEach((sec) => {
          const shortTitle = sec.name.split("(")[0].trim();
          const activeCls = currentSubFilter === sec.key ? "is-active" : "";
          html += `<button type="button" onclick="filterBySubGroup('${sec.key}')" class="chip-btn ${activeCls}">${shortTitle}</button>`;
        });
        subFilterContainer.innerHTML = html;
      }
    }

    let totalMatches = 0;
    let totalSectionsRendered = 0;
    const showSystemHeaders = targetSystems.length > 1;

    targetSystems.forEach((sys) => {
      const sysIconPath = getSystemIconSvgPath(sys.key);
      let sysMatchCount = 0;
      const sysCards = [];

      sys.sections.forEach((sec) => {
        if (effectiveFilter !== "all" && currentSubFilter !== "all" && sec.key !== currentSubFilter) {
          return;
        }

        const filteredItems = sec.items.filter((item) => {
          if (!q) return true;
          const haystack = [
            item.name,
            item.englishName,
            item.latinName,
            item.classification,
            item.muscleType,
            item.location,
            item.landmarks,
            item.structure,
            item.functionDesc,
            item.examNote
          ].filter(Boolean).join(" ").toLowerCase();
          return haystack.includes(q);
        });

        if (filteredItems.length === 0) return;

        totalSectionsRendered++;
        sysMatchCount += filteredItems.length;

        const secCompositeKey = `${sys.key}:${sec.key}`;
        const isCollapsed = !q && collapsedSidebarSections.has(secCompositeKey);

        const sectionCard = document.createElement("div");
        sectionCard.className = "idx-group-card rounded-2xl bg-slate-900/75 border border-slate-800/90 overflow-hidden";
        sectionCard.setAttribute("data-idx-sec-key", secCompositeKey);

        const secHeader = document.createElement("button");
        secHeader.type = "button";
        secHeader.setAttribute("data-idx-sec-toggle", "1");
        secHeader.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
        secHeader.className =
          "idx-sec-header w-full px-3 py-2.5 bg-slate-900/95 border-b border-slate-800/80 flex items-center justify-between gap-2 text-start hover:bg-slate-800/60 transition-colors min-h-[44px]";
        secHeader.innerHTML = `
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0" style="background: ${sys.accent}1f; color: ${sys.accent};">
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="${sysIconPath}" />
              </svg>
            </span>
            <span class="idx-sec-title font-bold text-xs text-slate-100 truncate">${sec.name}</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="idx-sec-count text-[10.5px] font-mono text-slate-400 tabular-nums">${fmtNum(filteredItems.length)}</span>
            <svg class="idx-chevron w-3.5 h-3.5 text-slate-400 transition-transform duration-200" style="transform: ${isCollapsed ? (isAr ? "rotate(90deg)" : "rotate(-90deg)") : "rotate(0deg)"}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        `;

        const itemsList = document.createElement("div");
        itemsList.setAttribute("data-idx-sec-list", "1");
        itemsList.className = `divide-y divide-slate-800/60 ${isCollapsed ? "hidden" : ""}`;

        filteredItems.forEach((item) => {
          totalMatches++;
          flatRenderedItems.push({ item, sectionName: sec.name, systemName: sys.name });

          const isSelected = Boolean(currentSelectedItem && currentSelectedItem.id === item.id);
          const bookmarked = isItemBookmarked(item.id);
          const unitLabel = getUnitLabel(item.system);
          const subTerm = item.englishName || item.latinName || "";

          const itemRow = document.createElement("div");
          itemRow.id = `tree-item-${item.id}`;
          itemRow.className = `index-item-card w-full flex items-center justify-between gap-1 transition-all ${
            isSelected ? "is-selected" : ""
          }`;

          const itemBtn = document.createElement("button");
          itemBtn.type = "button";
          itemBtn.className = "flex-1 min-w-0 py-2.5 ps-3 pe-1 text-start flex items-center justify-between gap-2 min-h-[46px]";
          itemBtn.onclick = () => {
            if (item.system && activeSystem !== "integrated" && item.system !== activeSystem) {
              switchSystem(item.system);
            }
            selectItem(item, sec.name, sys.name, true);
            if (window.innerWidth < 768) {
              toggleSidebar(false);
            }
          };

          itemBtn.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="idx-item-dot w-2 h-2 rounded-full shrink-0 transition-colors" style="background-color: ${isSelected ? "#e8b84b" : sys.accent}; box-shadow: ${isSelected ? "0 0 8px rgba(232,184,75,0.7)" : "none"}"></span>
              <div class="min-w-0">
                <div class="idx-item-title font-semibold text-xs text-slate-100 leading-snug break-words">${item.name}</div>
                ${
                  subTerm
                    ? `<div class="idx-item-meta text-[10px] text-slate-400 truncate mt-0.5 font-mono" dir="ltr">${subTerm}</div>`
                    : (q && item.functionDesc
                        ? `<div class="idx-item-meta text-[10.5px] text-slate-400 truncate mt-0.5">${item.functionDesc}</div>`
                        : "")
                }
              </div>
            </div>
            <span class="idx-item-count font-mono text-[10px] font-semibold text-sky-300/90 shrink-0 tabular-nums">
              ${fmtNum(item.count)} ${unitLabel}
            </span>
          `;

          const favBtn = document.createElement("button");
          favBtn.type = "button";
          favBtn.className = `bookmark-heart-btn w-8 h-8 me-2 rounded-lg viewer-ctrl-btn flex items-center justify-center shrink-0 ${
            bookmarked ? "is-bookmarked" : ""
          }`;
          favBtn.setAttribute("data-tip", bookmarked ? tAtlas("sidebar.removeFavTip", null, "إزالة من المفضلة") : tAtlas("sidebar.saveFavTip", null, "حفظ في المفضلة"));
          favBtn.setAttribute(
            "aria-label",
            bookmarked
              ? tAtlas("sidebar.removeFavAria", { name: item.name }, `إزالة ${item.name} من المفضلة`)
              : tAtlas("sidebar.saveFavAria", { name: item.name }, `حفظ ${item.name} في المفضلة`)
          );
          favBtn.setAttribute("aria-pressed", bookmarked ? "true" : "false");
          favBtn.innerHTML = createHeartSvgMarkup(bookmarked, "w-3.5 h-3.5");
          favBtn.onclick = (e) => {
            e.stopPropagation();
            toggleItemBookmarkByData(item, { sectionName: sec.name, systemName: sys.name }, false);
          };

          itemRow.appendChild(itemBtn);
          itemRow.appendChild(favBtn);
          itemsList.appendChild(itemRow);
        });

        secHeader.onclick = () => {
          const isHidden = itemsList.classList.toggle("hidden");
          if (isHidden) collapsedSidebarSections.add(secCompositeKey);
          else collapsedSidebarSections.delete(secCompositeKey);
          secHeader.setAttribute("aria-expanded", isHidden ? "false" : "true");
          const icon = secHeader.querySelector("svg.idx-chevron");
          if (icon) {
            icon.style.transform = isHidden ? (isAr ? "rotate(90deg)" : "rotate(-90deg)") : "rotate(0deg)";
          }
        };

        sectionCard.appendChild(secHeader);
        sectionCard.appendChild(itemsList);
        sysCards.push(sectionCard);
      });

      if (sysCards.length > 0) {
        if (showSystemHeaders) {
          const sysHead = document.createElement("div");
          sysHead.className = "idx-major-sys-header flex items-center justify-between gap-2 px-1.5 pt-2 pb-1";
          sysHead.innerHTML = `
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-5 h-5 rounded-md flex items-center justify-center shrink-0" style="background: ${sys.accent}22; color: ${sys.accent};">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="${sysIconPath}" />
                </svg>
              </span>
              <span class="text-[11.5px] font-black truncate" style="color: ${sys.accent};">${sys.name}</span>
            </div>
            <span class="text-[10.5px] font-mono text-slate-400 tabular-nums shrink-0">${fmtNum(sysMatchCount)}</span>
          `;
          treeContainer.appendChild(sysHead);
        }
        sysCards.forEach((c) => treeContainer.appendChild(c));
      }
    });

    if (sectionsMeta) {
      sectionsMeta.textContent = isAr
        ? `${fmtNum(totalSectionsRendered)} أقسام فرعية · ${fmtNum(totalMatches)} عنصر`
        : `${fmtNum(totalSectionsRendered)} sections · ${fmtNum(totalMatches)} items`;
    }

    if (countLabel) {
      countLabel.innerText = fmtNum(totalMatches);
    }

    if (totalMatches === 0) {
      if (collapseRow) collapseRow.classList.add("hidden");
      treeContainer.innerHTML = `
        <div class="idx-group-card p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
          <p class="idx-item-title text-xs font-bold text-slate-300">${tAtlas("sidebar.searchNoMatch", null, "لا توجد عناصر مطابقة لعبارة البحث")}</p>
          <p class="idx-item-meta text-[11px] text-slate-500">${tAtlas("sidebar.searchNoMatchHint", null, "جرّب البحث باسم العظمة أو العضلة أو العصب أو المصطلح الإنجليزي.")}</p>
          <button type="button" onclick="clearCurriculumSearch()" class="mt-2 px-3.5 py-2 rounded-lg bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-500/40">${tAtlas("sidebar.showAllItemsBtn", null, "إظهار جميع العناصر")}</button>
        </div>
      `;
    }
  }

  function filterBySubGroup(key) {
    currentSubFilter = key;
    confirmClearBookmarksPending = false;
    renderCurriculumSidebar(getSearchInputValue());
  }
  window.filterBySubGroup = filterBySubGroup;

  function handleSearch(val) {
    renderCurriculumSidebar(val);
  }
  window.handleSearch = handleSearch;

  function selectAdjacentCurriculumItem(dir) {
    if (!flatRenderedItems.length) {
      renderCurriculumSidebar("");
    }
    if (!flatRenderedItems.length) return;
    const curIdx = currentSelectedItem
      ? flatRenderedItems.findIndex((entry) => entry.item.id === currentSelectedItem.id)
      : -1;
    const nextIdx = (curIdx + dir + flatRenderedItems.length) % flatRenderedItems.length;
    const nextEntry = flatRenderedItems[nextIdx];
    if (nextEntry) {
      if (nextEntry.item.system && activeSystem !== "integrated" && nextEntry.item.system !== activeSystem) {
        switchSystem(nextEntry.item.system);
      }
      selectItem(nextEntry.item, nextEntry.sectionName, nextEntry.systemName, true);
    }
  }
  window.selectAdjacentCurriculumItem = selectAdjacentCurriculumItem;

  // --- 9. مطابقة المجسمات بدقة، العزل، وبطاقة المعلومات ---
  function getItemMeshes(item) {
    if (!item) return [];
    if (item.exactMeshes && item.exactMeshes.length > 0) {
      return item.exactMeshes;
    }

    const sysKey = item.system || activeSystem;
    const targetPool =
      activeSystem === "integrated"
        ? [...allMeshesBySystem.skeletal, ...allMeshesBySystem.muscular, ...allMeshesBySystem.nervous]
        : allMeshesBySystem[sysKey] || [];

    if (!targetPool.length) return [];

    // أولوية المطابقة الدقيقة لأسماء Z-Anatomy (بما في ذلك الأسماء الفرعية المدمجة)
    if (item.exactNames && item.exactNames.length > 0) {
      const exactSet = new Set(item.exactNames.map((n) => normalizeMeshLookupKey(n)));
      const exactHits = targetPool.filter((mesh) => {
        const list = mesh.userData.allNormNames && mesh.userData.allNormNames.length
          ? mesh.userData.allNormNames
          : [mesh.userData.normName];
        return list.some((nm) => exactSet.has(nm));
      });
      if (exactHits.length > 0) return exactHits;
    }

    if (!item.keys || !item.keys.length) return [];
    const normKeys = item.keys.map((k) => normalizeMeshLookupKey(k));

    return targetPool.filter((mesh) => {
      const list = mesh.userData.allNormNames && mesh.userData.allNormNames.length
        ? mesh.userData.allNormNames
        : [mesh.userData.normName || normalizeMeshLookupKey(mesh.name || "")];
      if (item.isHandPhalanx) {
        return list.some((nm) => nm.includes("phalanx") && (nm.includes("hand") || (nm.includes("finger") && !nm.includes("foot"))));
      }
      if (item.isFootPhalanx) {
        return list.some((nm) => (nm.includes("phalanx") || nm.includes("sesamoid")) && (nm.includes("foot") || nm.includes("toe")));
      }
      return normKeys.some((nk) => nk && list.some((nm) => nm.includes(nk)));
    });
  }

  function resetAllMaterials() {
    Object.keys(allMeshesBySystem).forEach((sysKey) => {
      allMeshesBySystem[sysKey].forEach((mesh) => {
        if (mesh.userData.originalMaterial) {
          mesh.userData.originalMaterial.wireframe = isMainWireframe;
          mesh.material = mesh.userData.originalMaterial;
        }
        mesh.userData.logicalHidden = false;
        mesh.visible = true;
      });
    });
    currentHighlightedMeshes = [];
  }

  function selectItem(item, sectionName, systemName, focusCamera, preserveTab) {
    if (!item) return;

    const targetSys = item.system || (activeSystem === "integrated" ? "skeletal" : activeSystem);
    ensureSystemLoaded(targetSys, () => {
      const resolvedSystemName = systemName || getSystemLabel(item.system || "skeletal");
      const resolvedSectionName = sectionName || tAtlas("card.defaultSection", null, "القسم المنهجي");

      currentSelectedItem = item;
      currentSelectedMeta = {
        sectionName: resolvedSectionName,
        systemName: resolvedSystemName
      };

      const isolateBtnText = document.getElementById("isolate-btn-text");
      const isolateBtn = document.getElementById("btn-card-isolate");

      if (!preserveTab) {
        isIsolatedMode = false;
        if (isolateBtnText) isolateBtnText.innerText = tAtlas("card.isolateItem", null, "عزل العنصر");
        if (isolateBtn) isolateBtn.classList.remove("is-active");
      } else {
        if (isolateBtnText) {
          isolateBtnText.innerText = isIsolatedMode
            ? tAtlas("card.unisolateItem", null, "إلغاء العزل")
            : tAtlas("card.isolateItem", null, "عزل العنصر");
        }
      }

      if (!preserveTab) {
        resetAllMaterials();
      }

      const targetMeshes = preserveTab && currentHighlightedMeshes.length ? currentHighlightedMeshes : getItemMeshes(item);
      currentHighlightedMeshes = targetMeshes;

      const allActiveMeshes =
        activeSystem === "integrated"
          ? [...allMeshesBySystem.skeletal, ...allMeshesBySystem.muscular, ...allMeshesBySystem.nervous]
          : allMeshesBySystem[activeSystem] || [];

      if (targetMeshes.length > 0 && !preserveTab) {
        dimmedMaterial.wireframe = isMainWireframe;
        highlightMaterial.wireframe = isMainWireframe;

        allActiveMeshes.forEach((mesh) => {
          mesh.material = dimmedMaterial;
          mesh.visible = true;
        });

        targetMeshes.forEach((mesh) => {
          mesh.material = highlightMaterial;
          mesh.visible = true;
        });

        const box = new THREE.Box3();
        targetMeshes.forEach((m) => box.expandByObject(m));
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        activateSelectionParticles(center, size, item.system || activeSystem, false);

        if (focusCamera !== false) {
          focusOnMeshes(targetMeshes);
        }
      }

      // تحديث بطاقة المعلومات التشريحية المطورة ذات التبويبات والمفضلة
      const cardTitleAr = document.getElementById("card-title-ar");
      const cardTitleEn = document.getElementById("card-title-en");
      const cardSysBadge = document.getElementById("card-system-pill");
      const cardGroupName = document.getElementById("card-group-name");
      const cardCountBadge = document.getElementById("card-count-badge");
      const cardFunction = document.getElementById("card-function");
      const cardExamNote = document.getElementById("card-exam-note");
      const cardItemClass = document.getElementById("card-item-class");
      const cardItemLoc = document.getElementById("card-item-loc");
      const cardItemRole = document.getElementById("card-item-role");
      const cardItemRoleBox = document.getElementById("card-item-role-box");
      const cardLandmarksText = document.getElementById("card-landmarks-text");
      const cardRelationsLabel = document.getElementById("card-relations-label");
      const cardRelationsText = document.getElementById("card-relations-text");
      const cardCurriculumImportance = document.getElementById("card-curriculum-importance");
      const cardCurriculumBox = document.getElementById("card-curriculum-box");
      const extractBtn = document.getElementById("btn-card-extract");
      const itemInfoCard = document.getElementById("item-info-card");

      if (cardTitleAr) cardTitleAr.innerText = item.name;
      if (cardTitleEn) cardTitleEn.innerText = item.englishName || "";
      if (cardSysBadge) cardSysBadge.innerText = resolvedSystemName;
      if (cardGroupName) cardGroupName.innerText = resolvedSectionName;
      if (cardCountBadge) {
        const unit = getUnitLabel(item.system);
        cardCountBadge.innerText = `${fmtNum(item.count || 1)} ${unit}`;
      }
      if (cardItemClass) cardItemClass.innerText = item.classification || item.muscleType || tAtlas("card.defaultClass", null, "عنصر تشريحي");
      if (cardItemLoc) cardItemLoc.innerText = item.location || resolvedSectionName;
      if (cardFunction) {
        cardFunction.innerText = item.functionDesc || tAtlas("card.defaultFunction", null, "الوظيفة الحيوية والتكامل التشريحي وفق منهج الأحياء.");
      }
      if (cardItemRole) {
        cardItemRole.innerText = item.role || item.actions || "";
      }
      if (cardItemRoleBox) {
        cardItemRoleBox.classList.toggle("hidden", !(item.role || item.actions));
      }

      if (cardLandmarksText) {
        cardLandmarksText.innerText = item.landmarks || item.structure || tAtlas("card.defaultLandmarks", null, "معالم تشريحية دقيقة وفق أطلس التشريح البشري المعتمد.");
      }
      if (cardRelationsLabel && cardRelationsText) {
        if (item.system === "muscular") {
          cardRelationsLabel.innerText = tAtlas("card.relMuscularLabel", null, "المنشأ، الارتكاز، التعصيب والمفاصل:");
          cardRelationsText.innerText = tAtlas(
            "card.relMuscularTemplate",
            {
              origin: item.origin || "-",
              insertion: item.insertion || "-",
              innervation: item.innervation || "-",
              joints: item.jointsCrossed || "-"
            },
            `المنشأ: ${item.origin || "-"} | الارتكاز: ${item.insertion || "-"} | العصب: ${item.innervation || "-"} | المفاصل: ${item.jointsCrossed || "-"}`
          );
        } else if (item.system === "nervous") {
          cardRelationsLabel.innerText = tAtlas("card.relNervousLabel", null, "المسارات والتفرعات والجهاز الذاتي:");
          cardRelationsText.innerText = tAtlas(
            "card.relNervousTemplate",
            {
              details: item.cranialSpinalDetails || "-",
              autonomic: item.autonomicRelations || "-"
            },
            `${item.cranialSpinalDetails || "-"} | التأثير الذاتي: ${item.autonomicRelations || "-"}`
          );
        } else {
          cardRelationsLabel.innerText = tAtlas("card.relSkeletalLabel", null, "المفاصل والعظام المرتبطة والعضلات:");
          cardRelationsText.innerText = tAtlas(
            "card.relSkeletalTemplate",
            {
              articulations: item.articulations || "-",
              muscles: item.muscleAttachments || "-"
            },
            `${item.articulations || "-"} | العضلات المرتبطة: ${item.muscleAttachments || "-"}`
          );
        }
      }

      if (cardExamNote) {
        cardExamNote.innerText = item.examNote || tAtlas("card.defaultExamNote", null, "راجع تفاصيل الاتصال والتمفصل وتنسيق السيالات العصبية في المنهج.");
      }
      if (cardCurriculumImportance) {
        cardCurriculumImportance.innerText = item.curriculumImportance || "";
      }
      if (cardCurriculumBox) {
        cardCurriculumBox.classList.toggle("hidden", !item.curriculumImportance);
      }

      if (extractBtn) {
        const isSkeletalItem = (item.system || activeSystem) === "skeletal" || Boolean(item.boneId);
        extractBtn.classList.toggle("hidden", !isSkeletalItem);
      }

      setCardTab(preserveTab ? activeCardTab : "overview");

      updateCardBookmarkButtonUI(false);

      if (itemInfoCard) {
        itemInfoCard.classList.remove("hidden");
        if (!preserveTab) setMobileCardMinimized(false);
      }

      setInteractionStatus(
        isIsolatedMode && preserveTab
          ? tAtlas("status.isolatedItem", { name: item.name }, `وضع العزل التشريحي النشط: ${item.name}`)
          : tAtlas("status.selectedItem", { name: item.name }, `محدد حالياً: ${item.name}`),
        "active"
      );

      // تمييز العنصر في الفهرس
      document.querySelectorAll(".index-item-card").forEach((el) => el.classList.remove("is-selected"));
      const activeTreeEl = document.getElementById(`tree-item-${item.id}`);
      if (activeTreeEl) {
        activeTreeEl.classList.add("is-selected");
        if (!preserveTab) activeTreeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
  window.selectItem = selectItem;

  function setCardTab(tabName) {
    activeCardTab = tabName;
    const tabs = ["overview", "landmarks", "exam"];
    tabs.forEach((t) => {
      const btn = document.getElementById(`tab-btn-${t}`);
      const content = document.getElementById(`card-tab-content-${t}`);
      if (btn) btn.classList.toggle("is-active", t === tabName);
      if (content) content.classList.toggle("hidden", t !== tabName);
    });
  }
  window.setCardTab = setCardTab;

  function setMobileCardMinimized(minimized) {
    isMobileSheetMinimized = minimized;
    const body = document.getElementById("card-collapsible-body");
    const chevron = document.getElementById("card-sheet-chevron");
    if (body) body.classList.toggle("hidden-mobile-sheet", minimized);
    if (chevron) chevron.style.transform = minimized ? "rotate(180deg)" : "rotate(0deg)";
  }

  function toggleMobileCardSheet() {
    setMobileCardMinimized(!isMobileSheetMinimized);
  }
  window.toggleMobileCardSheet = toggleMobileCardSheet;

  // --- العزل وإعادة الضبط وتركيز الكاميرا ---
  function resetSceneAndIsolation(resetCameraFlag = true) {
    resetAllMaterials();
    currentSelectedItem = null;
    currentSelectedMeta = { sectionName: "", systemName: "" };
    isIsolatedMode = false;
    updateCardBookmarkButtonUI(false);

    const itemInfoCard = document.getElementById("item-info-card");
    if (itemInfoCard) itemInfoCard.classList.add("hidden");

    const isolateBtnText = document.getElementById("isolate-btn-text");
    if (isolateBtnText) isolateBtnText.innerText = tAtlas("card.isolateItem", null, "عزل العنصر");

    hideSelectionParticles();

    if (currentExplodeRatio > 0) {
      setExplodePreset(0);
    }

    if (resetCameraFlag) {
      if (typeof tweenMainCameraTo === "function") {
        tweenMainCameraTo(DEFAULT_CAM_POS.clone(), DEFAULT_CAM_TARGET.clone(), 620, true);
      } else {
        masterGroup.rotation.set(0, 0, 0);
        camera.position.copy(DEFAULT_CAM_POS);
        controls.target.copy(DEFAULT_CAM_TARGET);
        controls.update();
      }
      highlightActiveCameraBtn("front");
      setInteractionStatus(tAtlas("status.freeExploreDefault", null, "وضع الاستكشاف الحر • المجسم في الوضع القياسي"), "ready");
    }

    document.querySelectorAll(".index-item-card").forEach((el) => el.classList.remove("is-selected"));
  }
  window.resetSceneAndIsolation = resetSceneAndIsolation;

  function closeInfoCard() {
    const itemInfoCard = document.getElementById("item-info-card");
    if (itemInfoCard) itemInfoCard.classList.add("hidden");
    resetAllMaterials();
    currentSelectedItem = null;
    currentSelectedMeta = { sectionName: "", systemName: "" };
    isIsolatedMode = false;
    updateCardBookmarkButtonUI(false);
    hideSelectionParticles();
    document.querySelectorAll(".index-item-card").forEach((el) => el.classList.remove("is-selected"));
    setInteractionStatus(tAtlas("status.freeExploreHint", null, "وضع الاستكشاف الحر • اسحب للتدوير أو انقر على أي عنصر"), "ready");
  }
  window.closeInfoCard = closeInfoCard;

  function focusCurrentSelectedItem() {
    if (currentHighlightedMeshes.length > 0) {
      focusOnMeshes(currentHighlightedMeshes);
    }
  }
  window.focusCurrentSelectedItem = focusCurrentSelectedItem;

  function toggleIsolateMode() {
    if (!currentSelectedItem || currentHighlightedMeshes.length === 0) return;
    isIsolatedMode = !isIsolatedMode;

    const isolateBtnText = document.getElementById("isolate-btn-text");
    const isolateBtn = document.getElementById("btn-card-isolate");
    const allActiveMeshes =
      activeSystem === "integrated"
        ? [...allMeshesBySystem.skeletal, ...allMeshesBySystem.muscular, ...allMeshesBySystem.nervous]
        : allMeshesBySystem[activeSystem] || [];

    const box = new THREE.Box3();
    currentHighlightedMeshes.forEach((m) => box.expandByObject(m));

    if (isIsolatedMode) {
      if (isolateBtnText) isolateBtnText.innerText = tAtlas("card.unisolateItem", null, "إلغاء العزل");
      if (isolateBtn) isolateBtn.classList.add("is-active");
      allActiveMeshes.forEach((mesh) => {
        const match = currentHighlightedMeshes.includes(mesh);
        mesh.userData.logicalHidden = !match;
        mesh.visible = match;
      });
      activateSelectionParticles(
        box.getCenter(new THREE.Vector3()),
        box.getSize(new THREE.Vector3()),
        currentSelectedItem.system || activeSystem,
        true
      );
      focusOnMeshes(currentHighlightedMeshes);
      setInteractionStatus(
        tAtlas("status.isolatedItem", { name: currentSelectedItem.name }, `وضع العزل التشريحي النشط: ${currentSelectedItem.name}`),
        "active"
      );
    } else {
      if (isolateBtnText) isolateBtnText.innerText = tAtlas("card.isolateItem", null, "عزل العنصر");
      if (isolateBtn) isolateBtn.classList.remove("is-active");
      allActiveMeshes.forEach((mesh) => {
        mesh.userData.logicalHidden = false;
        mesh.visible = true;
        mesh.material = currentHighlightedMeshes.includes(mesh) ? highlightMaterial : dimmedMaterial;
      });
      activateSelectionParticles(
        box.getCenter(new THREE.Vector3()),
        box.getSize(new THREE.Vector3()),
        currentSelectedItem.system || activeSystem,
        false
      );
      setInteractionStatus(
        tAtlas("status.selectedItem", { name: currentSelectedItem.name }, `محدد حالياً: ${currentSelectedItem.name}`),
        "active"
      );
    }
    if (typeof requestMainRender === "function") requestMainRender(false);
  }
  window.toggleIsolateMode = toggleIsolateMode;

  function focusOnMeshes(meshes) {
    if (!meshes || meshes.length === 0) return;
    const box = new THREE.Box3();
    meshes.forEach((m) => box.expandByObject(m));

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const targetDistance = Math.min(Math.max(maxDim * 2.15, 0.45), 2.15);

    const isMobile = window.innerWidth < 768;
    const yOffset = isMobile ? -0.08 : 0.0;

    const endPos = new THREE.Vector3(
      center.x + (camera.position.x >= 0 ? 0.3 : -0.3),
      center.y + 0.14,
      center.z + targetDistance
    );
    const endTarget = new THREE.Vector3(center.x, center.y + yOffset, center.z);

    if (typeof tweenMainCameraTo === "function") {
      tweenMainCameraTo(endPos, endTarget, 620, false);
    } else {
      camera.position.copy(endPos);
      controls.target.copy(endTarget);
      controls.update();
    }
  }

  // --- 10. النقر ثلاثي الأبعاد والتلميحات الذكية (DirectOrbit Tap + Throttled Desktop Hover) ---
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let lastHoverCheck = 0;

  renderer.domElement.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (controls && typeof controls.isDragging === "function" && controls.isDragging()) return;
    if (mainCameraTween) return;
    const now = performance.now();
    if (now - lastHoverCheck > 95) {
      lastHoverCheck = now;
      handle3DHoverTooltip(e);
    }
  });

  function findItemByMesh(mesh) {
    if (!mesh) return null;

    // 1. استخدام سجل التشريح الموحد ونظام التعرف والربط الذكي
    if (window.ANATOMICAL_REGISTRY) {
      const resolved = window.ANATOMICAL_REGISTRY.resolveMeshAnatomy(mesh, activeSystem);
      if (resolved && resolved.item) {
        return {
          item: resolved.item,
          section: { name: resolved.sectionName },
          system: { name: resolved.systemName }
        };
      }
    }

    // 2. مطابقة احتياطية على منهج الأحياء الأساسي
    const normMesh = mesh.userData.normName || normalizeMeshLookupKey(mesh.name || "");
    const sysKeys = activeSystem === "integrated" ? ["skeletal", "muscular", "nervous"] : [activeSystem];

    let bestMatch = null;
    let highestScore = 0;

    for (const sk of sysKeys) {
      const sys = getLocalizedSystemObj(sk);
      if (!sys || !sys.sections) continue;
      for (const sec of sys.sections) {
        for (const item of sec.items) {
          if (item.exactNames) {
            for (const ex of item.exactNames) {
              if (normalizeMeshLookupKey(ex) === normMesh) {
                return { item: Object.assign({}, item, { _meshRef: mesh }), section: sec, system: sys };
              }
            }
          }
          for (const k of item.keys || []) {
            const nk = normalizeMeshLookupKey(k);
            if (nk && normMesh.includes(nk)) {
              let score = nk.length;
              if (normMesh === nk) score += 60;
              else if (normMesh.startsWith(nk) || normMesh.endsWith(nk)) score += 20;
              if (score > highestScore) {
                highestScore = score;
                bestMatch = { item: Object.assign({}, item, { _meshRef: mesh }), section: sec, system: sys };
              }
            }
          }
        }
      }
    }
    return bestMatch;
  }

  function getActiveIntersectPool() {
    if (activeSystem === "integrated") {
      const pool = [];
      if (systemGroups.skeletal.visible) pool.push(...allMeshesBySystem.skeletal);
      if (systemGroups.muscular.visible) pool.push(...allMeshesBySystem.muscular);
      if (systemGroups.nervous.visible) pool.push(...allMeshesBySystem.nervous);
      return pool;
    }
    return allMeshesBySystem[activeSystem] || [];
  }

  function handle3DClick(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const pool = getActiveIntersectPool().filter((m) => m.visible);
    const intersects = raycaster.intersectObjects(pool, false);

    if (intersects.length > 0) {
      const hitMesh = intersects[0].object;
      const match = findItemByMesh(hitMesh);
      if (match && match.item) {
        const selectedObj = Object.assign({}, match.item, { exactMeshes: [hitMesh] });
        selectItem(selectedObj, match.section.name, match.system.name, true);
      }
    }
  }

  const hoverTooltip = document.getElementById("hover-tooltip");

  function showFloatingTooltip(text, x, y) {
    if (!hoverTooltip || !text) return;
    hoverTooltip.innerText = text;
    const maxX = window.innerWidth - 220;
    const clampedX = Math.max(12, Math.min(x + 14, maxX));
    const clampedY = Math.max(12, y - 36);
    hoverTooltip.style.left = `${clampedX}px`;
    hoverTooltip.style.top = `${clampedY}px`;
    hoverTooltip.classList.remove("hidden");
  }

  function hideFloatingTooltip() {
    if (hoverTooltip) hoverTooltip.classList.add("hidden");
  }

  function handle3DHoverTooltip(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const pool = getActiveIntersectPool().filter((m) => m.visible);
    const intersects = raycaster.intersectObjects(pool, false);

    if (intersects.length > 0) {
      const hitMesh = intersects[0].object;
      const match = findItemByMesh(hitMesh);
      renderer.domElement.style.cursor = "pointer";
      const label = match && match.item ? match.item.name : "";
      if (label) {
        showFloatingTooltip(label, e.clientX, e.clientY);
        return;
      }
    }
    renderer.domElement.style.cursor = "grab";
    hideFloatingTooltip();
  }

  // تلميحات الأزرار عند التمرير (Hover) أو الضغط المطول على الموبايل (Long-Press)
  function initControlTooltips() {
    let longPressTimer = null;

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-tip]");
      if (target && window.matchMedia("(hover: hover)").matches) {
        const r = target.getBoundingClientRect();
        showFloatingTooltip(target.getAttribute("data-tip"), r.left + r.width / 2 - 40, r.top);
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("[data-tip]")) {
        hideFloatingTooltip();
      }
    });

    document.addEventListener(
      "touchstart",
      (e) => {
        const target = e.target.closest("[data-tip]");
        if (!target) return;
        const touch = e.touches[0];
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(() => {
          showFloatingTooltip(target.getAttribute("data-tip"), touch.clientX - 40, touch.clientY - 18);
          setTimeout(hideFloatingTooltip, 1800);
        }, 420);
      },
      { passive: true }
    );

    document.addEventListener("touchend", () => clearTimeout(longPressTimer), { passive: true });
    document.addEventListener("touchmove", () => clearTimeout(longPressTimer), { passive: true });
  }
  initControlTooltips();

  // --- 11. أدوات الكاميرا الاحترافية، التكبير، الدوران التلقائي، والهيكل الشبكي ---
  function highlightActiveCameraBtn(angle) {
    document.querySelectorAll("[data-cam-angle]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cam-angle") === angle);
    });
  }

  function tweenMainCameraTo(endPos, endTarget, durationMs, resetMasterRot) {
    if (!controls || !camera) return;
    if (typeof controls.stopInertia === "function") controls.stopInertia();
    mainCameraTween = {
      startTime: performance.now(),
      duration: durationMs || 460,
      startPos: camera.position.clone(),
      endPos: endPos.clone(),
      startTarget: controls.target.clone(),
      endTarget: endTarget.clone(),
      resetMasterRot: Boolean(resetMasterRot),
      startMasterY: masterGroup.rotation.y
    };
    requestMainRender(false);
  }

  function setCameraAngle(angle) {
    const target = controls.target.clone();
    const dist = Math.max(camera.position.distanceTo(target), 2.15);
    let targetPos;
    let statusLabel = "";

    switch (angle) {
      case "front":
        targetPos = new THREE.Vector3(target.x, target.y + 0.05, target.z + dist);
        statusLabel = tAtlas("status.camFront", null, "زاوية العرض الأمامي (Anterior View)");
        break;
      case "back":
        targetPos = new THREE.Vector3(target.x, target.y + 0.05, target.z - dist);
        statusLabel = tAtlas("status.camBack", null, "زاوية العرض الخلفي (Posterior View)");
        break;
      case "side":
        sideToggleRight = !sideToggleRight;
        targetPos = new THREE.Vector3(target.x + (sideToggleRight ? dist : -dist), target.y + 0.05, target.z);
        statusLabel = sideToggleRight
          ? tAtlas("status.camSideR", null, "زاوية العرض الجانبي الأيمن (Lateral R)")
          : tAtlas("status.camSideL", null, "زاوية العرض الجانبي الأيسر (Lateral L)");
        break;
      case "top":
        targetPos = new THREE.Vector3(target.x, target.y + dist, target.z + 0.08);
        statusLabel = tAtlas("status.camTop", null, "زاوية العرض العلوي (Superior View)");
        break;
      default:
        targetPos = DEFAULT_CAM_POS.clone();
        statusLabel = tAtlas("status.camDefault", null, "الزاوية القياسية");
    }

    highlightActiveCameraBtn(angle);
    setInteractionStatus(statusLabel, "active");
    tweenMainCameraTo(targetPos, target, 460, true);
  }
  window.setCameraAngle = setCameraAngle;

  function zoomCamera(factor) {
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const curLen = dir.length();
    const nextLen = Math.min(controls.maxDistance, Math.max(controls.minDistance, curLen * factor));
    dir.setLength(nextLen);
    const nextPos = new THREE.Vector3().addVectors(controls.target, dir);
    tweenMainCameraTo(nextPos, controls.target, 240, false);
  }
  window.zoomCamera = zoomCamera;

  function toggleAutoRotate() {
    isAutoRotating = !isAutoRotating;
    const btn = document.getElementById("btn-autorotate");
    if (btn) btn.classList.toggle("is-active", isAutoRotating);
    setInteractionStatus(
      isAutoRotating
        ? tAtlas("status.autoRotateOn", null, "الدوران التلقائي 360° مفعل")
        : tAtlas("status.autoRotateOff", null, "تم إيقاف الدوران التلقائي"),
      isAutoRotating ? "active" : "ready"
    );
    if (typeof requestMainRender === "function") requestMainRender();
  }
  window.toggleAutoRotate = toggleAutoRotate;

  function toggleMainWireframe() {
    isMainWireframe = !isMainWireframe;
    const btn = document.getElementById("btn-main-wireframe");
    if (btn) btn.classList.toggle("is-active", isMainWireframe);

    [boneMaterial, muscleMaterial, nerveMaterial, highlightMaterial, dimmedMaterial].forEach((m) => {
      m.wireframe = isMainWireframe;
    });
    Object.keys(allMeshesBySystem).forEach((sysKey) => {
      allMeshesBySystem[sysKey].forEach((mesh) => {
        if (mesh.material) mesh.material.wireframe = isMainWireframe;
        if (mesh.userData.originalMaterial) mesh.userData.originalMaterial.wireframe = isMainWireframe;
      });
    });

    setInteractionStatus(
      isMainWireframe
        ? tAtlas("status.wireframeOn", null, "وضع الهيكل الشبكي الهندسي (Wireframe) مفعل")
        : tAtlas("status.wireframeOff", null, "وضع الإظهار التشريحي الواقعي مفعل"),
      isMainWireframe ? "active" : "ready"
    );
  }
  window.toggleMainWireframe = toggleMainWireframe;

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
  window.toggleFullscreen = toggleFullscreen;

  // --- 12. القائمة الجانبية للفهرس ---
  let isSidebarOpen = false;
  function toggleSidebar(forceState) {
    const sidebar = document.getElementById("curriculum-sidebar");
    const sidebarBackdrop = document.getElementById("sidebar-backdrop");
    const toggleBtn = document.getElementById("btn-toggle-sidebar");
    if (!sidebar) return;

    isSidebarOpen = typeof forceState === "boolean" ? forceState : !isSidebarOpen;
    sidebar.classList.toggle("translate-x-full", !isSidebarOpen);
    if (sidebarBackdrop) sidebarBackdrop.classList.toggle("hidden", !isSidebarOpen);
    if (toggleBtn) toggleBtn.classList.toggle("is-active", isSidebarOpen);
  }
  window.toggleSidebar = toggleSidebar;

  // --- 13. بنك الأسئلة والتحديات المطور (بدون أي window.alert) ---
  let currentQuestionIdx = 0;
  let quizScore = 0;
  let userAnswers = [];

  function openQuizModal() {
    const questions = getLocalizedQuizQuestions();
    currentQuestionIdx = 0;
    quizScore = 0;
    userAnswers = new Array(questions.length).fill(null);
    isQuizShowingSummary = false;

    const modal = document.getElementById("quiz-modal");
    const bodyView = document.getElementById("quiz-question-view");
    const summaryView = document.getElementById("quiz-summary-view");
    if (modal) modal.classList.remove("hidden");
    if (bodyView) bodyView.classList.remove("hidden");
    if (summaryView) summaryView.classList.add("hidden");

    loadQuizQuestion(0);
  }
  window.openQuizModal = openQuizModal;

  function closeQuizModal() {
    const modal = document.getElementById("quiz-modal");
    if (modal) modal.classList.add("hidden");
  }
  window.closeQuizModal = closeQuizModal;

  function renderQuizStepDots() {
    const dotsEl = document.getElementById("quiz-step-dots");
    if (!dotsEl) return;
    dotsEl.innerHTML = "";
    const questions = getLocalizedQuizQuestions();
    questions.forEach((q, idx) => {
      const ans = userAnswers[idx];
      const dot = document.createElement("button");
      dot.type = "button";
      dot.onclick = () => loadQuizQuestion(idx);
      let cls = "h-2 rounded-full transition-all ";
      if (idx === currentQuestionIdx) cls += "w-6 bg-sky-400 ";
      else if (ans === null) cls += "w-2 bg-slate-700 hover:bg-slate-500 ";
      else if (ans === q.correctIndex) cls += "w-2.5 bg-emerald-400 ";
      else cls += "w-2.5 bg-rose-400 ";
      dot.className = cls;
      dot.setAttribute("aria-label", tAtlas("quiz.questionAria", { n: fmtNum(idx + 1) }, `السؤال ${idx + 1}`));
      dotsEl.appendChild(dot);
    });
  }

  function loadQuizQuestion(idx) {
    const questions = getLocalizedQuizQuestions();
    if (!questions.length) return;
    isQuizShowingSummary = false;
    currentQuestionIdx = idx;
    const q = questions[idx];
    const savedAns = userAnswers[idx];

    const numEl = document.getElementById("quiz-question-num");
    const topicEl = document.getElementById("quiz-topic-badge");
    const textEl = document.getElementById("quiz-question-text");
    const scoreEl = document.getElementById("quiz-score");
    const progressEl = document.getElementById("quiz-progress-bar");
    const prevBtn = document.getElementById("btn-quiz-prev");
    const nextBtn = document.getElementById("btn-quiz-next");

    if (numEl) {
      numEl.innerText = tAtlas(
        "quiz.questionNum",
        { current: fmtNum(idx + 1), total: fmtNum(questions.length) },
        `السؤال ${idx + 1} من ${questions.length}`
      );
    }
    if (topicEl) topicEl.innerText = q.topic;
    if (textEl) textEl.innerText = q.question;
    if (scoreEl) scoreEl.innerText = `${fmtNum(quizScore)} / ${fmtNum(questions.length)}`;
    if (progressEl) progressEl.style.width = `${Math.round(((idx + 1) / questions.length) * 100)}%`;
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) {
      nextBtn.innerText =
        idx === questions.length - 1
          ? tAtlas("quiz.finishBtn", null, "عرض النتيجة النهائية")
          : tAtlas("quiz.nextBtn", null, "السؤال التالي ←");
    }

    renderQuizStepDots();

    const optsContainer = document.getElementById("quiz-options");
    const feedback = document.getElementById("quiz-feedback");
    if (!optsContainer) return;
    optsContainer.innerHTML = "";

    const locLetters = tAtlas("quiz.letters", null, ["أ", "ب", "ج", "د"]);
    const letters = Array.isArray(locLetters) ? locLetters : ["أ", "ب", "ج", "د"];

    q.options.forEach((opt, optIdx) => {
      const optBtn = document.createElement("button");
      optBtn.type = "button";
      optBtn.className =
        "w-full p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-start hover:border-sky-400/60 hover:bg-slate-800/80 transition-all text-slate-100 flex items-center justify-between gap-3";
      optBtn.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 text-sky-300 font-bold text-xs flex items-center justify-center shrink-0">${letters[optIdx] || optIdx + 1}</span>
          <span class="text-xs sm:text-sm font-medium leading-relaxed">${opt}</span>
        </div>
        <span class="quiz-state-icon text-sm font-bold shrink-0"></span>
      `;
      optBtn.onclick = () => answerQuiz(optIdx);
      optsContainer.appendChild(optBtn);
    });

    if (savedAns !== null) {
      applyQuizAnswerStyles(savedAns, false);
    } else if (feedback) {
      feedback.classList.add("hidden");
    }
  }

  function applyQuizAnswerStyles(selectedIdx, animateEffect) {
    const questions = getLocalizedQuizQuestions();
    const q = questions[currentQuestionIdx];
    if (!q) return;
    const isCorrect = selectedIdx === q.correctIndex;
    const optsContainer = document.getElementById("quiz-options");
    const feedback = document.getElementById("quiz-feedback");

    if (optsContainer) {
      Array.from(optsContainer.children).forEach((btn, i) => {
        const iconSpan = btn.querySelector(".quiz-state-icon");
        if (i === q.correctIndex) {
          btn.className =
            "w-full p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-400/80 text-emerald-100 text-start font-bold flex items-center justify-between gap-3 shadow-[0_0_20px_rgba(16,185,129,0.15)]";
          if (iconSpan) iconSpan.innerText = tAtlas("quiz.correctBadge", null, "✓ صحيحة");
        } else if (i === selectedIdx && !isCorrect) {
          btn.className =
            "w-full p-3.5 rounded-xl bg-rose-950/60 border border-rose-400/80 text-rose-100 text-start font-bold flex items-center justify-between gap-3";
          if (iconSpan) iconSpan.innerText = tAtlas("quiz.wrongBadge", null, "✕ خاطئة");
        } else {
          btn.className =
            "w-full p-3.5 rounded-xl bg-slate-950/40 border border-slate-800/40 text-slate-500 text-start flex items-center justify-between gap-3 opacity-70";
          if (iconSpan) iconSpan.innerText = "";
        }
      });
    }

    if (feedback) {
      feedback.className = `p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed transition-all ${
        isCorrect
          ? "bg-emerald-950/35 border-emerald-500/40 text-emerald-100"
          : "bg-rose-950/35 border-rose-500/40 text-rose-100"
      }`;
      feedback.innerHTML = `
        <div class="font-bold mb-1 flex items-center gap-2">
          <span>${
            isCorrect
              ? tAtlas("quiz.feedbackCorrect", null, "✓ إجابة علمية صحيحة وممتازة!")
              : tAtlas("quiz.feedbackWrong", null, "✕ إجابة غير دقيقة — راجع التفسير العلمي:")
          }</span>
        </div>
        <p class="text-slate-200/95 leading-relaxed">${q.explanation}</p>
      `;
      feedback.classList.remove("hidden");
      if (animateEffect) {
        gsap.fromTo(feedback, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" });
      }
    }
  }

  function answerQuiz(selectedIdx) {
    if (userAnswers[currentQuestionIdx] !== null) return;
    userAnswers[currentQuestionIdx] = selectedIdx;

    const questions = getLocalizedQuizQuestions();
    const q = questions[currentQuestionIdx];
    if (q && selectedIdx === q.correctIndex) {
      quizScore++;
    }

    const scoreEl = document.getElementById("quiz-score");
    if (scoreEl) scoreEl.innerText = `${fmtNum(quizScore)} / ${fmtNum(questions.length)}`;

    applyQuizAnswerStyles(selectedIdx, true);
    renderQuizStepDots();
  }
  window.answerQuiz = answerQuiz;

  function prevQuizQuestion() {
    if (currentQuestionIdx > 0) {
      loadQuizQuestion(currentQuestionIdx - 1);
    }
  }
  window.prevQuizQuestion = prevQuizQuestion;

  function nextQuizQuestion() {
    const questions = getLocalizedQuizQuestions();
    if (currentQuestionIdx < questions.length - 1) {
      loadQuizQuestion(currentQuestionIdx + 1);
    } else {
      showQuizSummary();
    }
  }
  window.nextQuizQuestion = nextQuizQuestion;

  function showQuizSummary() {
    isQuizShowingSummary = true;
    const questions = getLocalizedQuizQuestions();
    const bodyView = document.getElementById("quiz-question-view");
    const summaryView = document.getElementById("quiz-summary-view");
    const finalScoreEl = document.getElementById("quiz-final-score");
    const finalMsgEl = document.getElementById("quiz-final-message");

    if (bodyView) bodyView.classList.add("hidden");
    if (summaryView) summaryView.classList.remove("hidden");

    const pct = Math.round((quizScore / (questions.length || 1)) * 100);
    if (finalScoreEl) finalScoreEl.innerText = `${fmtNum(quizScore)} / ${fmtNum(questions.length)} (${fmtNum(pct)}%)`;
    if (finalMsgEl) {
      finalMsgEl.innerText =
        pct >= 80
          ? tAtlas("quiz.msgHigh", null, "مستوى متميز! إتقان رائع لتفاصيل الدعامة والحركة والتنسيق العصبي.")
          : pct >= 60
          ? tAtlas("quiz.msgMid", null, "مستوى جيد جداً! راجع التلميحات الامتحانية في البطاقات التشريحية للوصول للدرجة النهائية.")
          : tAtlas("quiz.msgLow", null, "فرصة رائعة للمراجعة! استكشف المجسمات ثلاثية الأبعاد والتلميحات الامتحانية ثم أعد الاختبار.");
    }
  }

  // --- 14. الموسوعة التشريحية الشاملة للأجهزة الحيوية ---
  let activeEncyclopediaSys = "circulatory";

  function openSystemsEncyclopedia(sysKey) {
    const modal = document.getElementById("systems-encyclopedia-modal");
    if (modal) modal.classList.remove("hidden");
    showEncyclopediaSystem(sysKey || activeEncyclopediaSys || "circulatory");
  }
  window.openSystemsEncyclopedia = openSystemsEncyclopedia;

  function closeSystemsEncyclopedia() {
    const modal = document.getElementById("systems-encyclopedia-modal");
    if (modal) modal.classList.add("hidden");
  }
  window.closeSystemsEncyclopedia = closeSystemsEncyclopedia;

  function showEncyclopediaSystem(sysKey) {
    const normKey =
      window.i18n && typeof window.i18n.normalizeEncyclopediaKey === "function"
        ? window.i18n.normalizeEncyclopediaKey(sysKey)
        : sysKey === "lymphatic"
        ? "lymphatic_immune"
        : sysKey;

    activeEncyclopediaSys = normKey;
    document.querySelectorAll(".encyclopedia-sys-tab").forEach((btn) => {
      const btnKey = btn.getAttribute("data-encyclopedia-sys");
      btn.classList.toggle("is-active", btnKey === normKey || btnKey === sysKey);
    });

    const content = document.getElementById("systems-encyclopedia-content");
    if (!content) return;

    const rawSysData = window.SYSTEMS_ENCYCLOPEDIA && window.SYSTEMS_ENCYCLOPEDIA[normKey];
    const sysData =
      rawSysData && window.i18n && typeof window.i18n.getEncyclopediaSystem === "function"
        ? window.i18n.getEncyclopediaSystem(normKey, rawSysData)
        : rawSysData;

    if (!sysData) {
      content.innerHTML = `<div class="p-4 text-center text-slate-400">${tAtlas("encyclopedia.noData", null, "لا تتوفر بيانات لهذا الجهاز حالياً.")}</div>`;
      return;
    }

    let html = `<div class="space-y-4">`;
    html += `
      <div class="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-start shadow-lg ring-1 ring-white/5">
        <div>
          <h4 class="text-sm sm:text-base font-extrabold text-white">${sysData.name}</h4>
          <p class="text-[11px] text-slate-300">${tAtlas("encyclopedia.sectionSummary", { count: fmtNum(sysData.organs.length) }, `يحتوي هذا القسم على دراسة ${sysData.organs.length} أعضاء وتراكيب حيوية رئيسية`)}</p>
        </div>
        <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold shrink-0" style="background: ${sysData.accent}20; color: ${sysData.accent}; border: 1px solid ${sysData.accent}40">${tAtlas("encyclopedia.organsBadge", { count: fmtNum(sysData.organs.length) }, `${sysData.organs.length} أعضاء`)}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
    `;

    sysData.organs.forEach((organ) => {
      html += `
        <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-2.5 shadow-md flex flex-col justify-between text-start">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-2">
              <div>
                <h5 class="text-xs sm:text-sm font-extrabold text-white">${organ.name}</h5>
                <span class="text-[11px] font-mono text-emerald-300">${organ.englishName}</span>
              </div>
            </div>

            <div class="text-[11px] space-y-1.5 text-slate-300">
              <div><span class="font-bold text-slate-400">${tAtlas("encyclopedia.labelLocation", null, "الموقع: ")}</span>${organ.location}</div>
              <div><span class="font-bold text-slate-400">${tAtlas("encyclopedia.labelClassification", null, "التصنيف: ")}</span>${organ.classification}</div>
              <div><span class="font-bold text-sky-300">${tAtlas("encyclopedia.labelStructure", null, "التركيب والمعالم: ")}</span>${organ.structure} ${organ.landmarks ? "• " + organ.landmarks : ""}</div>
              <div><span class="font-bold text-emerald-300">${tAtlas("encyclopedia.labelFunctions", null, "الوظائف الحيوية: ")}</span>${organ.primaryFunction} ${organ.secondaryFunction ? organ.secondaryFunction : ""}</div>
              <div><span class="font-bold text-indigo-300">${tAtlas("encyclopedia.labelRelations", null, "العلاقات والاتصالات: ")}</span>${organ.relations}</div>
            </div>
          </div>

          <div class="p-2.5 rounded-xl bg-amber-950/25 border border-amber-500/30 text-[11px] text-amber-100">
            <span class="font-bold text-amber-300 block mb-0.5">${tAtlas("encyclopedia.labelExamNote", null, "التلميح الامتحاني (ثانوية عامة):")}</span>
            ${organ.examNote}
          </div>
        </div>
      `;
    });

    html += `</div></div>`;
    content.innerHTML = html;
  }
  window.showEncyclopediaSystem = showEncyclopediaSystem;

  window.allMeshesBySystem = allMeshesBySystem;

  // --- مزامنة تبديل اللغة الفوري لجميع عناصر الواجهة والبيانات ثلاثية الأبعاد ---
  window.addEventListener("languageChanged", () => {
    updateActiveSystemBadge();
    updateModelStatusUI();
    renderCurriculumSidebar(getSearchInputValue());

    const loadingPctEl = document.getElementById("loading-percentage");
    const loadingStatusEl = document.getElementById("loading-status");
    if (loadingOverlayIsVisible()) {
      if (modelLoadState.skeletal.status === "loaded") {
        if (loadingStatusEl) loadingStatusEl.innerText = tAtlas("status.skeletonReady", null, "اكتمل تجهيز الهيكل العظمي التفاعلي!");
      } else if (loadingStatusEl) {
        loadingStatusEl.innerText = tAtlas("loading.status", null, "جاري استيراد المجسمات التشريحية الواقعية...");
      }
      if (loadingPctEl && modelLoadState.skeletal.status === "loaded") loadingPctEl.innerText = "100%";
    }

    const errToast = document.getElementById("model-error-toast");
    if (errToast && !errToast.classList.contains("hidden")) {
      const failedSys = ["skeletal", "muscular", "nervous"].find((k) => modelLoadState[k].status === "error") || activeSystem;
      showModelErrorBanner(failedSys);
    }

    const itemInfoCard = document.getElementById("item-info-card");
    if (itemInfoCard && !itemInfoCard.classList.contains("hidden") && currentSelectedItem) {
      let refreshedEntry = findCurriculumEntryById(currentSelectedItem.id);
      if (!refreshedEntry && currentSelectedItem._meshRef && window.ANATOMICAL_REGISTRY) {
        const res = window.ANATOMICAL_REGISTRY.resolveMeshAnatomy(currentSelectedItem._meshRef, activeSystem);
        if (res && res.item) {
          refreshedEntry = { item: res.item, sectionName: res.sectionName, systemName: res.systemName };
        }
      }
      if (!refreshedEntry && currentSelectedItem.id) {
        const savedBm = bookmarksList.find((b) => b.id === currentSelectedItem.id);
        if (savedBm) refreshedEntry = resolveBookmarkEntry(savedBm);
      }

      if (refreshedEntry && refreshedEntry.item) {
        const preservedItem = Object.assign({}, refreshedEntry.item, {
          exactMeshes: currentSelectedItem.exactMeshes || refreshedEntry.item.exactMeshes,
          _meshRef: currentSelectedItem._meshRef || refreshedEntry.item._meshRef
        });
        selectItem(preservedItem, refreshedEntry.sectionName, refreshedEntry.systemName, false, true);
      } else {
        selectItem(currentSelectedItem, currentSelectedMeta.sectionName, currentSelectedMeta.systemName, false, true);
      }
    } else if (currentExplodeRatio > 0) {
      updateExplodeUI(currentExplodeRatio);
    } else {
      setInteractionStatus(tAtlas("status.freeExplore", null, "وضع الاستكشاف الحر • اسحب للتدوير أو انقر على أي عنصر تشريحي"), "ready");
    }

    const quizModal = document.getElementById("quiz-modal");
    if (quizModal && !quizModal.classList.contains("hidden")) {
      if (isQuizShowingSummary) showQuizSummary();
      else loadQuizQuestion(currentQuestionIdx);
    }

    const encModal = document.getElementById("systems-encyclopedia-modal");
    if (encModal && !encModal.classList.contains("hidden")) {
      showEncyclopediaSystem(activeEncyclopediaSys);
    }
  });

  function loadingOverlayIsVisible() {
    const el = document.getElementById("loading-overlay");
    return Boolean(el && el.style.display !== "none");
  }

  // --- 15. التجاوب، Micro-LOD أثناء السحب، حلقة العرض عند الطلب، ولوحة تشخيص الأداء ---
  let mainFrameId = null;
  let mainNeedsRender = true;
  let mainEnginePaused = false;
  let mainLastFrameTs = 0;

  function updateMainActiveMeshesCount() {
    let cnt = 0;
    ["skeletal", "muscular", "nervous"].forEach((k) => {
      if (systemGroups[k] && systemGroups[k].visible) {
        (allMeshesBySystem[k] || []).forEach((m) => {
          if (m.visible) cnt++;
        });
      }
    });
    mainPerfMetrics.activeMeshes = cnt;
  }

  function applyMainMotionLod(isMoving) {
    const dist = controls && controls.radius !== undefined ? controls.radius : camera.position.distanceTo(DEFAULT_CAM_TARGET);
    const shouldHideMicro = isMoving && (mainQualityTier === "balanced" || mainQualityTier === "fast") && dist > 1.65;
    if (shouldHideMicro === mainMotionLodActive) return;
    mainMotionLodActive = shouldHideMicro;

    ["skeletal", "muscular", "nervous"].forEach((k) => {
      if (!systemGroups[k] || !systemGroups[k].visible) return;
      const list = allMeshesBySystem[k] || [];
      for (const m of list) {
        if (m.userData && m.userData.isMicroDetail) {
          m.visible = !shouldHideMicro && !m.userData.logicalHidden;
        }
      }
    });
    updateMainActiveMeshesCount();
  }

  function updateMainAutoQuality(frameMs, wasMoving) {
    if (!wasMoving) return;
    if (frameMs > 27) {
      mainSlowFrameStreak++;
      mainFastFrameStreak = 0;
      if (mainSlowFrameStreak >= 10 && mainQualityTier !== "fast") {
        mainQualityTier = mainQualityTier === "high" ? "balanced" : "fast";
        mainPerfMetrics.qualityTier = mainQualityTier.toUpperCase();
        mainSlowFrameStreak = 0;
        rimLight.visible = mainQualityTier === "high";
        fillLight.intensity = mainQualityTier === "fast" ? 0.72 : 1.15;
      }
    } else if (frameMs < 11) {
      mainFastFrameStreak++;
      mainSlowFrameStreak = 0;
      if (mainFastFrameStreak >= 35 && mainQualityTier === "fast" && !isSoftwareMainGl && window.innerWidth >= 1024) {
        mainQualityTier = "balanced";
        mainPerfMetrics.qualityTier = "BALANCED";
        mainFastFrameStreak = 0;
        fillLight.intensity = 1.15;
      }
    } else {
      mainSlowFrameStreak = 0;
    }
  }

  function updateMainHudDom() {
    const hud = document.getElementById("main-perf-hud");
    if (!hud || hud.classList.contains("hidden")) return;

    const fpsEl = document.getElementById("main-hud-fps");
    const ftEl = document.getElementById("main-hud-frametime");
    const dcEl = document.getElementById("main-hud-drawcalls");
    const triEl = document.getElementById("main-hud-tris");
    const meshEl = document.getElementById("main-hud-meshes");
    const sysEl = document.getElementById("main-hud-sys");
    const latEl = document.getElementById("main-hud-latency");
    const qualEl = document.getElementById("main-hud-quality");

    if (fpsEl) {
      fpsEl.textContent = String(mainPerfMetrics.currentFps);
      fpsEl.className =
        "font-bold " +
        (mainPerfMetrics.currentFps >= 45
          ? "text-emerald-400"
          : mainPerfMetrics.currentFps >= 28
          ? "text-amber-400"
          : "text-rose-400");
    }
    if (ftEl) ftEl.textContent = `${mainPerfMetrics.avgFrameDuration.toFixed(1)}ms (last ${mainPerfMetrics.lastFrameDuration.toFixed(1)}ms)`;
    if (renderer && renderer.info) {
      if (dcEl) dcEl.textContent = String(renderer.info.render.calls);
      if (triEl) triEl.textContent = renderer.info.render.triangles.toLocaleString();
    }
    if (meshEl) meshEl.textContent = String(mainPerfMetrics.activeMeshes);
    if (sysEl) sysEl.textContent = String(activeSystem).toUpperCase();
    if (latEl) latEl.textContent = `${mainPerfMetrics.interactionLatencyMs}ms`;
    if (qualEl) qualEl.textContent = `${mainPerfMetrics.qualityTier} @${mainPerfMetrics.dpr}x`;
  }

  window.toggleMainPerfHud = function (force) {
    const hud = document.getElementById("main-perf-hud");
    if (!hud) return;
    const show = typeof force === "boolean" ? force : hud.classList.contains("hidden");
    hud.classList.toggle("hidden", !show);
    if (show) {
      updateMainActiveMeshesCount();
      updateMainHudDom();
      requestMainRender(false);
    }
  };

  function requestMainRender() {
    mainNeedsRender = true;
    if (mainEnginePaused || document.hidden) return;
    if (!mainFrameId) {
      mainLastFrameTs = performance.now();
      mainFrameId = requestAnimationFrame(mainRenderTick);
    }
  }

  window.__pauseMainAtlasEngine = function () {
    mainEnginePaused = true;
    if (mainFrameId) {
      cancelAnimationFrame(mainFrameId);
      mainFrameId = null;
    }
  };

  window.__resumeMainAtlasEngine = function () {
    mainEnginePaused = false;
    requestMainRender(false);
  };

  if (!SharedCore && controls && typeof controls.addEventListener === "function") {
    controls.addEventListener("start", () => requestMainRender(true));
    controls.addEventListener("change", () => requestMainRender(true));
    controls.addEventListener("end", () => requestMainRender(true));
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    requestMainRender(false);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (mainFrameId) {
        cancelAnimationFrame(mainFrameId);
        mainFrameId = null;
      }
    } else if (!mainEnginePaused) {
      requestMainRender(false);
    }
  });

  const animClock = new THREE.Clock();
  function mainRenderTick(now) {
    mainFrameId = null;
    if (mainEnginePaused || document.hidden) return;
    if (window.HumanAnatomyAtlas && window.HumanAnatomyAtlas.isOpen()) {
      mainEnginePaused = true;
      return;
    }

    const t0 = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, ((now || t0) - (mainLastFrameTs || t0)) / 1000));
    mainLastFrameTs = now || t0;

    let keepGoing = false;
    const userMoving = controls && typeof controls.isDragging === "function"
      ? controls.isDragging() || controls.hasInertia()
      : false;

    if (mainCameraTween) {
      const elapsed = mainLastFrameTs - mainCameraTween.startTime;
      const t = Math.min(1, elapsed / mainCameraTween.duration);
      const ease = 1 - Math.pow(1 - t, 4);
      camera.position.lerpVectors(mainCameraTween.startPos, mainCameraTween.endPos, ease);
      controls.target.lerpVectors(mainCameraTween.startTarget, mainCameraTween.endTarget, ease);
      if (mainCameraTween.resetMasterRot) {
        masterGroup.rotation.y = mainCameraTween.startMasterY * (1 - ease);
        masterGroup.rotation.x = 0;
        masterGroup.rotation.z = 0;
      }
      controls.update();
      mainNeedsRender = true;
      if (t >= 1) mainCameraTween = null;
      else keepGoing = true;
    } else if (SharedCore && controls && typeof controls.step === "function") {
      const stepped = controls.step(dt, Boolean(isAutoRotating), 0.68);
      if (stepped) mainNeedsRender = true;
      if (controls.isDragging() || controls.hasInertia() || isAutoRotating) keepGoing = true;
    } else {
      if (isAutoRotating) {
        masterGroup.rotation.y += 0.0055;
        mainNeedsRender = true;
        keepGoing = true;
      }
      if (controls && controls.update()) mainNeedsRender = true;
    }

    const isSceneMoving = userMoving || Boolean(mainCameraTween) || Boolean(isAutoRotating);
    applyMainMotionLod(isSceneMoving);

    if (selectionParticlesGroup.visible) {
      updateSelectionParticlesAnimation(animClock.getElapsedTime());
    }

    if (mainNeedsRender) {
      mainNeedsRender = false;
      renderer.render(scene, camera);
    }

    const t1 = performance.now();
    const frameDur = t1 - t0;
    mainPerfMetrics.lastFrameDuration = frameDur;
    mainPerfMetrics.avgFrameDuration = mainPerfMetrics.avgFrameDuration * 0.85 + frameDur * 0.15;
    mainPerfMetrics.frameCount++;

    updateMainAutoQuality(frameDur, isSceneMoving);

    if (mainLastFrameTs - mainPerfMetrics.lastFpsUpdate >= 350) {
      mainPerfMetrics.currentFps = Math.min(
        120,
        Math.round((mainPerfMetrics.frameCount * 1000) / Math.max(16, mainLastFrameTs - mainPerfMetrics.lastFpsUpdate))
      );
      mainPerfMetrics.frameCount = 0;
      mainPerfMetrics.lastFpsUpdate = mainLastFrameTs;
      updateMainActiveMeshesCount();
      updateMainHudDom();
    }

    if (keepGoing || (typeof gsap !== "undefined" && gsap.globalTimeline.getChildren(true, true, false).length > 0)) {
      mainFrameId = requestAnimationFrame(mainRenderTick);
    } else if (mainMotionLodActive) {
      applyMainMotionLod(false);
      renderer.render(scene, camera);
      updateMainHudDom();
    }
  }

  window.__atlasMainDiagnostics = function () {
    updateMainActiveMeshesCount();
    return {
      activeSystem,
      fps: mainPerfMetrics.currentFps,
      avgFrameMs: Number(mainPerfMetrics.avgFrameDuration.toFixed(2)),
      lastFrameMs: Number(mainPerfMetrics.lastFrameDuration.toFixed(2)),
      drawCalls: renderer && renderer.info ? renderer.info.render.calls : 0,
      triangles: renderer && renderer.info ? renderer.info.render.triangles : 0,
      geometries: renderer && renderer.info ? renderer.info.memory.geometries : 0,
      activeMeshes: mainPerfMetrics.activeMeshes,
      rawMeshesBySystem: Object.assign({}, mainPerfMetrics.rawMeshesBySystem),
      mergedMeshesBySystem: Object.assign({}, mainPerfMetrics.mergedMeshesBySystem),
      qualityTier: mainPerfMetrics.qualityTier,
      dpr: mainPerfMetrics.dpr,
      latencyMs: mainPerfMetrics.interactionLatencyMs,
      usesDirectOrbitController: Boolean(SharedCore && controls instanceof SharedCore.DirectOrbitController)
    };
  };

  // Trigger main render on key interactive state updates
  ["switchSystem", "toggleMainWireframe", "toggleIsolateMode", "selectItem", "resetSceneAndIsolation"].forEach((fnName) => {
    if (typeof window[fnName] === "function") {
      const orig = window[fnName];
      window[fnName] = function () {
        const res = orig.apply(this, arguments);
        requestMainRender(false);
        return res;
      };
    }
  });
  const origObserver = new MutationObserver(() => {
    if (!mainEnginePaused) requestMainRender(false);
  });
  const sysBadgeEl = document.getElementById("current-system-badge");
  if (sysBadgeEl) origObserver.observe(sysBadgeEl, { childList: true, characterData: true, subtree: true });

  updateModelStatusUI();
  renderCurriculumSidebar("");
  initProgressiveModels();
  requestMainRender(false);
})();
