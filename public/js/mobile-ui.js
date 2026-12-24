/* ========================================================================= */
/* Interactive 3D Biology Atlas — Independent Mobile-First UI Controller     */
/* Coordinates exclusive mobile pages, zero-overlap sheets, theme, & i18n.   */
/* Reuses 100% of existing Three.js engines, GLB models, and anatomy data.   */
/* ========================================================================= */
(function () {
  'use strict';

  const THEME_KEY = 'bio_atlas_theme_v1';
  const LEGACY_HA_THEME_KEY = 'human_anatomy_atlas_theme';
  const SHEET_STATES = ['peek', 'half', 'full'];

  const COPY = {
    ar: {
      brandTitle: 'أطلس الأحياء التفاعلي 3D',
      brandSubtitle: 'الأحياء للثانوية العامة · مس/ ندى بدوي',
      heroEyebrow: 'منصة تشريحية طبية ثلاثية الأبعاد',
      heroDesc: 'استكشف جسم الإنسان بدقة علمية واقعية: الهيكل العظمي، الجهاز العضلي، الجهاز العصبي، وأطلس الـ 11 جهازاً حيوياً.',
      heroPrimaryCta: 'أطلس التشريح البشري 3D',
      heroPrimarySub: '11 جهازاً حيوياً · رجل / امرأة · 8 طبقات تفاعلية',
      heroSecondaryCta: 'استعراض الهيكل العظمي (206)',
      sectionSystems: 'الأجهزة الأساسية ثلاثية الأبعاد',
      skeletalTitle: 'الهيكل العظمي البشري',
      skeletalMeta: '80 محورية · 126 طرفية',
      muscularTitle: 'الجهاز العضلي الهيكلي',
      muscularMeta: 'الرأس والجذع والأطراف والأوتار',
      nervousTitle: 'الجهاز العصبي',
      nervousMeta: '31 زوجاً شوكياً · 12 مخياً',
      exploreAction: 'دخول',
      sectionTools: 'أدوات الدراسة والتعلم',
      encyclopediaTitle: 'موسوعة الأجهزة',
      encyclopediaShortMeta: 'أجهزة الجسم الحيوية',
      boneStudioTitle: 'استوديو العظام',
      boneStudioShortMeta: 'مجسمات منفردة',
      quizTitle: 'بنك الأسئلة',
      quizShortMeta: 'اختبارات فورية',
      favTitle: 'المفضلة المحفوظة',
      favMeta: 'رجوع سريع للعناصر التي حفظتها',
      installTitle: 'تثبيت التطبيق دون إنترنت',
      installMeta: 'حفظ المجسمات للعمل السريع في أي وقت',
      navHome: 'الرئيسية',
      navSkeleton: 'العظمي',
      navAtlas: 'التشريح',
      navIndex: 'الفهرس',
      navMore: 'المزيد',
      moreTitle: 'المزيد والإعدادات',
      moreClose: 'إغلاق',
      moreGroupQuick: 'خصائص الوصول السريع',
      moreGroupSettings: 'الإعدادات والمظهر',
      moreGroupAbout: 'عن التطبيق',
      moreThemeTitle: 'المظهر',
      moreThemeDark: 'داكن',
      moreThemeLight: 'فاتح',
      moreLangTitle: 'اللغة',
      moreLangAr: 'العربية',
      moreLangEn: 'English',
      moreFullscreen: 'وضع ملء الشاشة',
      moreFullscreenMeta: 'مساحة رؤية أوسع للمجسمات',
      moreAboutOverview: 'نظرة عامة سريعة',
      moreAboutOverviewBody: 'منصة تعليمية تفاعلية ثلاثية الأبعاد لمنهج الأحياء للثانوية العامة، تضم 3 أجهزة منهجية كاملة (الهيكل العظمي، العضلي، العصبي)، بالإضافة إلى أطلس شامل لـ 11 جهازاً حيوياً يدعم الوضع الليلي والنهاري والعمل دون إنترنت.',
      moreStatSystems: 'أجهزة 3D منهجية',
      moreStatAtlas: 'أجهزة بالأطلس الكامل',
      moreStatBones: 'عظمة تفاعلية',
      moreThemeLightLabel: 'الوضع النهاري',
      moreThemeDarkLabel: 'الوضع الليلي',
      toolsHide: 'إخفاء الأدوات',
      toolsShow: 'الأدوات',
      camHide: 'إخفاء الكاميرا',
      camShow: 'الكاميرا',
      haBack: 'رجوع',
      haMale: 'رجل',
      haFemale: 'امرأة',
      haSearchPlaceholder: 'ابحث بالعربية، الإنجليزية، أو اللاتينية...',
      haCloseSearch: 'إغلاق',
      haSheetTitle: 'الطبقات وأدوات العرض',
      haSheetHint: 'اسحب لأعلى أو اضغط للتوسيع',
      haTabLayers: 'الطبقات',
      haTabModes: 'الأوضاع',
      haTabIndex: 'المرجع',
      haTabSystems: 'الأنظمة'
    },
    en: {
      brandTitle: 'Interactive 3D Biology Atlas',
      brandSubtitle: 'High School Biology · Ms. Nada Badawy',
      heroEyebrow: 'Medical 3D Anatomy Platform',
      heroDesc: 'Explore the human body in realistic 3D: skeletal, muscular, nervous systems, and the complete 11-system human anatomy atlas.',
      heroPrimaryCta: 'Human Anatomy Atlas 3D',
      heroPrimarySub: '11 vital systems · Male / Female · 8 interactive layers',
      heroSecondaryCta: 'Explore Skeletal System (206)',
      sectionSystems: 'Primary 3D Systems',
      skeletalTitle: 'Human Skeletal System',
      skeletalMeta: '80 axial · 126 appendicular',
      muscularTitle: 'Muscular System',
      muscularMeta: 'Head, trunk, limbs & tendons',
      nervousTitle: 'Nervous System',
      nervousMeta: '31 spinal · 12 cranial pairs',
      exploreAction: 'Open',
      sectionTools: 'Core Study Tools',
      encyclopediaTitle: 'Encyclopedia',
      encyclopediaShortMeta: 'Vital body systems',
      boneStudioTitle: 'Bone Studio',
      boneStudioShortMeta: 'Isolated specimens',
      quizTitle: 'Question Bank',
      quizShortMeta: 'Instant quizzes',
      favTitle: 'Saved Favorites',
      favMeta: 'Fast access to bookmarked structures',
      installTitle: 'Install for Offline Use',
      installMeta: 'Save 3D models locally for instant access',
      navHome: 'Home',
      navSkeleton: 'Skeleton',
      navAtlas: 'Atlas 3D',
      navIndex: 'Index',
      navMore: 'More',
      moreTitle: 'More & Settings',
      moreClose: 'Close',
      moreGroupQuick: 'Quick Features',
      moreGroupSettings: 'Display & Settings',
      moreGroupAbout: 'About',
      moreThemeTitle: 'Theme',
      moreThemeDark: 'Dark',
      moreThemeLight: 'Light',
      moreLangTitle: 'Language',
      moreLangAr: 'العربية',
      moreLangEn: 'English',
      moreFullscreen: 'Fullscreen Mode',
      moreFullscreenMeta: 'Wider viewing area for 3D models',
      moreAboutOverview: 'Quick Overview',
      moreAboutOverviewBody: 'An interactive 3D biology learning platform featuring 3 complete curriculum systems (skeletal, muscular, nervous) plus a full 11-system human anatomy atlas with dark/light modes and offline support.',
      moreStatSystems: 'Curriculum 3D',
      moreStatAtlas: 'Atlas Systems',
      moreStatBones: 'Interactive Bones',
      moreThemeLightLabel: 'Light Mode',
      moreThemeDarkLabel: 'Dark Mode',
      toolsHide: 'Hide Tools',
      toolsShow: 'Tools',
      camHide: 'Hide Camera',
      camShow: 'Camera',
      haBack: 'Back',
      haMale: 'Male',
      haFemale: 'Female',
      haSearchPlaceholder: 'Search Arabic, English, or Latin...',
      haCloseSearch: 'Close',
      haSheetTitle: 'Layers & Display Modes',
      haSheetHint: 'Swipe up or tap to expand',
      haTabLayers: 'Layers',
      haTabModes: 'Modes',
      haTabIndex: 'Reference',
      haTabSystems: 'Systems'
    }
  };

  function getLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }

  function c() {
    return COPY[getLang()];
  }

  function isMobileViewport() {
    return window.innerWidth < 768;
  }

  // Theme Sync (global across Home, Main 3D Workspace, Modals & Human Atlas)
  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_KEY) || window.localStorage.getItem(LEGACY_HA_THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return 'dark';
  }

  function applyGlobalTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-app-theme', next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
      window.localStorage.setItem(LEGACY_HA_THEME_KEY, next);
    } catch (_) {}

    const haSec = document.getElementById('human-anatomy-atlas-section');
    if (haSec) {
      haSec.setAttribute('data-atlas-theme', next);
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'light' ? '#ffffff' : '#040914');
    }

    syncThemeButtons(next);
  }

  function setGlobalTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    applyGlobalTheme(next);
    if (window.HumanAnatomyAtlas && typeof window.HumanAnatomyAtlas.toggleTheme === 'function') {
      const haSec = document.getElementById('human-anatomy-atlas-section');
      if (haSec && haSec.getAttribute('data-atlas-theme') !== next) {
        try { window.HumanAnatomyAtlas.toggleTheme(); } catch (_) {}
      }
    }
  }

  function toggleGlobalTheme() {
    const cur = document.documentElement.getAttribute('data-app-theme') || 'dark';
    setGlobalTheme(cur === 'dark' ? 'light' : 'dark');
  }

  function sunIconSvg() {
    return '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>';
  }

  function moonIconSvg() {
    return '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
  }

  function syncThemeButtons(theme) {
    const cur = theme || document.documentElement.getAttribute('data-app-theme') || 'dark';
    const isDark = cur === 'dark';
    const icon = isDark ? sunIconSvg() : moonIconSvg();
    const label = isDark ? c().moreThemeLightLabel : c().moreThemeDarkLabel;

    const topBtn = document.getElementById('btn-mobile-theme-toggle');
    if (topBtn) {
      topBtn.innerHTML = icon;
      topBtn.setAttribute('aria-label', label);
    }
    const haBtn = document.getElementById('ha-m-theme-btn');
    if (haBtn) {
      haBtn.innerHTML = icon;
      haBtn.setAttribute('aria-label', label);
    }
    document.querySelectorAll('#mobile-more-sheet [data-mmore-action="theme-dark"]').forEach((btn) => {
      btn.classList.toggle('is-active', isDark);
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    });
    document.querySelectorAll('#mobile-more-sheet [data-mmore-action="theme-light"]').forEach((btn) => {
      btn.classList.toggle('is-active', !isDark);
      btn.setAttribute('aria-pressed', !isDark ? 'true' : 'false');
    });
  }

  function syncMoreSheetMeta() {
    const srcFav = document.getElementById('sidebar-favorites-count');
    const dstFav = document.getElementById('mmore-fav-count');
    if (dstFav) {
      const val = (srcFav && srcFav.textContent ? srcFav.textContent.trim() : '0') || '0';
      dstFav.textContent = val;
      dstFav.classList.toggle('is-nonzero', val !== '0' && val !== '٠');
    }
    const curLang = getLang();
    document.querySelectorAll('#mobile-more-sheet [data-mmore-action="lang-ar"]').forEach((btn) => {
      btn.classList.toggle('is-active', curLang === 'ar');
      btn.setAttribute('aria-pressed', curLang === 'ar' ? 'true' : 'false');
    });
    document.querySelectorAll('#mobile-more-sheet [data-mmore-action="lang-en"]').forEach((btn) => {
      btn.classList.toggle('is-active', curLang === 'en');
      btn.setAttribute('aria-pressed', curLang === 'en' ? 'true' : 'false');
    });
    syncThemeButtons();
  }

  function getMedicalSystemIconSvg(sysKey) {
    if (sysKey === 'skeletal') {
      // Stylized medical bone icon
      return '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/></svg>';
    }
    if (sysKey === 'muscular') {
      // Stylized muscular fiber / power icon
      return '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 14.5c1.5-4.5 4.5-7 7.5-7 2.5 0 4.5 1.8 4.5 4.2 0 3.3-3 5.8-7.5 5.8-2.8 0-5-.8-6.5-2.5"/><path d="M9.5 11.5c1.8-.9 3.7-.9 5.5 0"/><path d="M8.5 14.5c2 .8 4.5.8 6.5-.2"/><path d="M4.5 19c1.2-2.2 1.8-4.5 2-7.5"/></svg>';
    }
    // Stylized neuron / synapse network icon
    return '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 9V4M12 20v-5M9 12H4M20 12h-5M9.8 9.8 6.2 6.2M17.8 17.8l-3.6-3.6M14.2 9.8l3.6-3.6M6.2 17.8l3.6-3.6"/><circle cx="12" cy="3" r="1"/><circle cx="21" cy="12" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="12" cy="21" r="1"/></svg>';
  }

  // Mobile UI State
  const mState = {
    hubOpen: isMobileViewport(),
    hubScrollTop: 0,
    moreOpen: false,
    mainToolsVisible: true,
    haCamVisible: true,
    haSearchOpen: false,
    sheetState: 'peek',
    sheetTab: 'layers',
    activeNav: 'home'
  };

  function setBottomNavActive(tabKey) {
    mState.activeNav = tabKey;
    document.querySelectorAll('#mobile-bottom-nav .mbnav-btn').forEach((btn) => {
      const isActive = btn.dataset.mbnav === tabKey;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  // Strict mutually-exclusive helpers so two mobile pages never overlap
  function closeConflictingMainOverlays() {
    if (typeof window.toggleSidebar === 'function') {
      try { window.toggleSidebar(false); } catch (_) {}
    }
    if (typeof window.toggleExplodedBar === 'function') {
      const ex = document.getElementById('exploded-view-bar');
      if (ex && !ex.classList.contains('hidden')) {
        try { window.toggleExplodedBar(false); } catch (_) {}
      }
    }
    const il = document.getElementById('integrated-layers-control');
    if (il) il.classList.add('hidden');
  }

  function closeMoreSheet() {
    mState.moreOpen = false;
    document.getElementById('mobile-more-backdrop')?.classList.remove('is-open');
    document.getElementById('mobile-more-sheet')?.classList.remove('is-open');
  }

  function openMoreSheet() {
    mState.moreOpen = true;
    syncMoreSheetMeta();
    document.getElementById('mobile-more-backdrop')?.classList.add('is-open');
    document.getElementById('mobile-more-sheet')?.classList.add('is-open');
  }

  function openMobileHomeHub() {
    closeMoreSheet();
    closeConflictingMainOverlays();
    if (window.HumanAnatomyAtlas && typeof window.HumanAnatomyAtlas.isOpen === 'function' && window.HumanAnatomyAtlas.isOpen()) {
      try { window.HumanAnatomyAtlas.close(); } catch (_) {}
    }
    const card = document.getElementById('item-info-card');
    if (card && !card.classList.contains('hidden') && typeof window.closeInfoCard === 'function') {
      try { window.closeInfoCard(); } catch (_) {}
    }

    mState.hubOpen = true;
    const hub = document.getElementById('mobile-home-hub');
    if (hub) {
      hub.classList.remove('is-closed');
      if (mState.hubScrollTop > 0) {
        window.requestAnimationFrame(() => { hub.scrollTop = mState.hubScrollTop; });
      }
    }
    syncProgressBars();
    setBottomNavActive('home');
  }

  function closeMobileHomeHub() {
    const hub = document.getElementById('mobile-home-hub');
    if (hub) {
      if (mState.hubOpen) mState.hubScrollTop = hub.scrollTop;
      hub.classList.add('is-closed');
    }
    mState.hubOpen = false;
  }

  function enterMainSystem(sysKey) {
    closeMoreSheet();
    closeMobileHomeHub();
    if (window.HumanAnatomyAtlas && typeof window.HumanAnatomyAtlas.isOpen === 'function' && window.HumanAnatomyAtlas.isOpen()) {
      try { window.HumanAnatomyAtlas.close(); } catch (_) {}
    }
    closeConflictingMainOverlays();
    setBottomNavActive(sysKey === 'skeletal' ? 'skeleton' : 'more');
    if (typeof window.enterAtlasWorkspace === 'function') {
      window.enterAtlasWorkspace(sysKey);
    }
    syncMainBottomOverlays();
  }

  function openHumanAtlasMobile() {
    closeMoreSheet();
    closeMobileHomeHub();
    closeConflictingMainOverlays();
    setBottomNavActive('atlas');
    setSheetState('peek');
    toggleHaMobileSearch(false);
    if (typeof window.openHumanAnatomyAtlas === 'function') {
      window.openHumanAnatomyAtlas();
    }
    window.requestAnimationFrame(() => {
      syncHumanAtlasSexUI();
      syncThemeButtons();
      syncHaOverlays();
    });
  }

  // Main 3D Workspace Bottom-Overlay Exclusion (Toolbar vs InfoCard vs Explode vs Layers)
  function syncMainBottomOverlays() {
    if (!isMobileViewport()) return;
    const infoCard = document.getElementById('item-info-card');
    const explodeBar = document.getElementById('exploded-view-bar');
    const layersCard = document.getElementById('integrated-layers-control');
    const dock = document.querySelector('body > main > aside[aria-label]');
    const toggleBtn = document.getElementById('mobile-main-tools-toggle');

    const hasInfo = infoCard && !infoCard.classList.contains('hidden');
    const hasExplode = explodeBar && !explodeBar.classList.contains('hidden');
    const hasLayers = layersCard && !layersCard.classList.contains('hidden');

    // Never let exploded bar or integrated layers overlap an open organ card
    if (hasInfo) {
      if (hasExplode) explodeBar.classList.add('hidden');
      if (hasLayers) layersCard.classList.add('hidden');
    }

    const suppressDock = Boolean(hasInfo || hasExplode || hasLayers);
    if (dock) dock.classList.toggle('is-tools-hidden', suppressDock || !mState.mainToolsVisible);
    if (toggleBtn) toggleBtn.classList.toggle('is-suppressed', suppressDock);
  }

  function toggleMainToolsDock() {
    mState.mainToolsVisible = !mState.mainToolsVisible;
    const btn = document.getElementById('mobile-main-tools-toggle');
    if (btn) btn.classList.toggle('is-dock-hidden', !mState.mainToolsVisible);
    const lbl = document.getElementById('mobile-main-tools-label');
    if (lbl) lbl.textContent = mState.mainToolsVisible ? c().toolsHide : c().toolsShow;
    syncMainBottomOverlays();
  }

  // Human Anatomy Atlas Bottom Sheet & Exclusion Logic
  function setSheetState(nextState) {
    if (!SHEET_STATES.includes(nextState)) return;
    mState.sheetState = nextState;
    const panel = document.getElementById('ha-side-panel');
    const backdrop = document.getElementById('ha-sheet-backdrop');
    if (panel) {
      panel.dataset.sheetState = nextState;
      panel.style.transform = '';
    }
    if (backdrop) {
      backdrop.classList.toggle('is-open', nextState !== 'peek');
    }
    const hint = document.getElementById('ha-sheet-peek-hint');
    if (hint) {
      hint.classList.toggle('hidden', nextState !== 'peek');
    }
    syncHaOverlays();
  }

  function setSheetTab(tab) {
    if (tab === 'index') {
      if (window.HumanAnatomyAtlas && typeof window.HumanAnatomyAtlas.setView === 'function') {
        window.HumanAnatomyAtlas.setView('reference');
      }
      setSheetState('peek');
      return;
    }
    mState.sheetTab = tab;
    const panel = document.getElementById('ha-side-panel');
    if (panel) panel.dataset.sheetTab = tab;
    document.querySelectorAll('#ha-sheet-quick-tabs button').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.sheetTab === tab);
    });
    if (window.HumanAnatomyAtlas && typeof window.HumanAnatomyAtlas.setView === 'function') {
      window.HumanAnatomyAtlas.setView('explorer');
    }
    if (mState.sheetState === 'peek') {
      setSheetState('half');
    }
  }

  function syncHaOverlays() {
    if (!isMobileViewport()) return;
    const quickCard = document.getElementById('ha-quick-card');
    const camBar = document.querySelector('#ha-explorer-view > div.bottom-3.left-1\\/2');
    const camToggle = document.getElementById('ha-mobile-cam-toggle');
    const hasQuick = quickCard && !quickCard.classList.contains('hidden');
    const sheetExpanded = mState.sheetState !== 'peek';

    // When sheet is expanded, hide camera bar & quick card cleanly
    const suppressCam = Boolean(hasQuick || sheetExpanded);
    if (camBar) camBar.classList.toggle('is-suppressed', suppressCam);
    if (camToggle) camToggle.classList.toggle('is-suppressed', suppressCam);
  }

  function toggleHaCamBar() {
    mState.haCamVisible = !mState.haCamVisible;
    const bar = document.querySelector('#ha-explorer-view > div.bottom-3.left-1\\/2');
    const btn = document.getElementById('ha-mobile-cam-toggle');
    if (bar) bar.classList.toggle('is-cam-hidden', !mState.haCamVisible);
    if (btn) btn.classList.toggle('is-cam-hidden', !mState.haCamVisible);
    const lbl = document.getElementById('ha-mobile-cam-label');
    if (lbl) lbl.textContent = mState.haCamVisible ? c().camHide : c().camShow;
  }

  function toggleHaMobileSearch(forceOpen) {
    const next = typeof forceOpen === 'boolean' ? forceOpen : !mState.haSearchOpen;
    mState.haSearchOpen = next;
    const bar = document.getElementById('ha-mobile-search-bar');
    if (bar) bar.classList.toggle('hidden', !next);
    if (next) {
      setSheetState('peek');
      setTimeout(() => {
        document.getElementById('ha-mobile-search-input')?.focus();
      }, 60);
    }
  }

  function syncHumanAtlasSexUI(sex) {
    const activeSex = sex || (window.HumanAnatomyAtlas && window.HumanAnatomyAtlas.getState ? window.HumanAnatomyAtlas.getState().bodySex : 'male');
    document.querySelectorAll('#ha-mobile-header-bar [data-ha-m-sex]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.haMSex === activeSex);
    });
  }

  function syncProgressBars() {
    ['skeletal', 'muscular', 'nervous'].forEach((sys) => {
      const srcBar = document.getElementById('status-bar-' + sys);
      const srcText = document.getElementById('status-text-' + sys);
      const dstBar = document.getElementById('mhub-bar-' + sys);
      const dstText = document.getElementById('mhub-status-' + sys);
      if (srcBar && dstBar) dstBar.style.width = srcBar.style.width || '0%';
      if (srcText && dstText) dstText.textContent = srcText.textContent || '';
    });
  }

  // =========================================================================
  // DOM Builders (Clean Semantic Markup, Zero Duplicate Data)
  // =========================================================================
  function enhanceMainHeader() {
    const actionGroup = document.querySelector('body > header > div:last-child');
    if (actionGroup && !document.getElementById('btn-mobile-theme-toggle')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-mobile-theme-toggle';
      btn.className = 'md:hidden rounded-xl flex items-center justify-center shrink-0';
      btn.setAttribute('aria-label', 'Toggle theme');
      btn.addEventListener('click', toggleGlobalTheme);
      actionGroup.insertBefore(btn, actionGroup.firstChild);
      syncThemeButtons();
    }
  }

  function buildMobileHomeHub() {
    if (document.getElementById('mobile-home-hub')) return;
    const hub = document.createElement('section');
    hub.id = 'mobile-home-hub';
    hub.setAttribute('aria-label', 'Mobile Home');
    if (!isMobileViewport()) hub.classList.add('is-closed');
    document.body.appendChild(hub);
  }

  function renderMobileHomeHub() {
    const hub = document.getElementById('mobile-home-hub');
    if (!hub) return;
    const t = c();
    const isEn = getLang() === 'en';
    const arrow = isEn ? '→' : '←';

    const primarySystems = [
      { key: 'skeletal', count: '206', color: '#38bdf8', title: t.skeletalTitle, meta: t.skeletalMeta },
      { key: 'muscular', count: '600+', color: '#fb7185', title: t.muscularTitle, meta: t.muscularMeta },
      { key: 'nervous', count: '43', color: '#e8b84b', title: t.nervousTitle, meta: t.nervousMeta }
    ];

    const studyTools = [
      {
        act: 'encyclopedia',
        color: '#34d399',
        title: t.encyclopediaTitle,
        meta: t.encyclopediaShortMeta,
        icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
      },
      {
        act: 'bone-studio',
        color: '#38bdf8',
        title: t.boneStudioTitle,
        meta: t.boneStudioShortMeta,
        icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
      },
      {
        act: 'quiz',
        color: '#e8b84b',
        title: t.quizTitle,
        meta: t.quizShortMeta,
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
      }
    ];

    hub.innerHTML = `
      <div class="space-y-5 max-w-lg mx-auto">
        <!-- Hero Identity Block (1 Dominant Primary Action + 1 Subtle Link) -->
        <div class="mhub-hero p-4 space-y-3.5">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bio-logo-frame overflow-hidden p-0.5 shrink-0">
              <img src="/logo-atlas.png?v=2" alt="${t.brandTitle}" class="w-full h-full object-cover rounded-[12px]" />
            </div>
            <div class="min-w-0">
              <div class="text-[11px] font-bold" style="color: var(--bio-accent);">${t.heroEyebrow}</div>
              <h2 class="text-[17px] font-black leading-tight" style="color: var(--bio-text);">${t.brandTitle}</h2>
              <div class="text-[11px] truncate" style="color: var(--bio-text-muted);">${t.brandSubtitle}</div>
            </div>
          </div>

          <p class="text-[12.5px] leading-relaxed" style="color: var(--bio-text-secondary);">${t.heroDesc}</p>

          <div class="space-y-2 pt-0.5">
            <button type="button" data-mhub-action="open-human-atlas" class="w-full min-h-[54px] px-4 py-2.5 rounded-xl bio-gold-cta flex items-center justify-between gap-2 text-start">
              <div class="min-w-0">
                <div class="text-[14px] font-black leading-tight truncate">${t.heroPrimaryCta}</div>
                <div class="text-[10.5px] font-semibold opacity-85 truncate mt-0.5">${t.heroPrimarySub}</div>
              </div>
              <span class="text-lg font-black shrink-0" aria-hidden="true">${arrow}</span>
            </button>
            <button type="button" data-mhub-action="open-skeletal" class="mhub-subtle-link w-full min-h-[40px] px-3 py-1.5 rounded-xl flex items-center justify-center gap-1.5 text-[12px] font-bold">
              <span>${t.heroSecondaryCta}</span>
              <span aria-hidden="true">${arrow}</span>
            </button>
          </div>
        </div>

        <!-- Primary 3D Curriculum Systems (Uniform Heights + Medical SVG Icons) -->
        <section class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <h3 class="text-xs font-extrabold" style="color: var(--bio-accent);">${t.sectionSystems}</h3>
            <span class="text-[10.5px] font-mono font-bold tabular-nums" style="color: var(--bio-text-muted);">3D</span>
          </div>
          <div class="space-y-2">
            ${primarySystems.map((sys) => `
              <button type="button" data-mhub-sys="${sys.key}" class="mhub-card mhub-sys-card w-full p-3.5 text-start">
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background: ${sys.color}1c; color: ${sys.color};">
                      ${getMedicalSystemIconSvg(sys.key)}
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[13.5px] font-extrabold truncate" style="color: var(--bio-text);">${sys.title}</span>
                      </div>
                      <div class="text-[11px] truncate mt-0.5" style="color: var(--bio-text-muted);">${sys.meta}</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="font-mono text-[11.5px] font-extrabold tabular-nums" style="color: ${sys.color};">${sys.count}</span>
                    <span class="text-xs font-bold" style="color: var(--bio-text-muted);" aria-hidden="true">${arrow}</span>
                  </div>
                </div>
                <div class="mt-2.5 flex items-center justify-between gap-2 text-[10px]" style="color: var(--bio-text-muted);">
                  <span id="mhub-status-${sys.key}" class="truncate"></span>
                  <div class="flex-1 max-w-[120px] h-1 rounded-full overflow-hidden shrink-0" style="background: var(--bio-surface-muted);">
                    <div id="mhub-bar-${sys.key}" class="h-full rounded-full transition-all duration-300" style="width: 0%; background: ${sys.color};"></div>
                  </div>
                </div>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- Core Study Tools (Balanced 3-Tile Uniform Grid — No Secondary Clutter) -->
        <section class="space-y-2.5">
          <h3 class="text-xs font-extrabold px-1" style="color: var(--bio-accent);">${t.sectionTools}</h3>
          <div class="mhub-tools-grid">
            ${studyTools.map((item) => `
              <button type="button" data-mhub-action="${item.act}" class="mhub-tool-tile">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background: ${item.color}1c; color: ${item.color};">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9">
                    <path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}" />
                  </svg>
                </div>
                <div class="min-w-0 w-full">
                  <div class="mhub-tool-title">${item.title}</div>
                  <div class="mhub-tool-meta">${item.meta}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </section>
      </div>
    `;
    syncProgressBars();
  }

  function buildMobileBottomNav() {
    if (document.getElementById('mobile-bottom-nav')) return;
    const nav = document.createElement('nav');
    nav.id = 'mobile-bottom-nav';
    nav.setAttribute('aria-label', 'Mobile Navigation');
    document.body.appendChild(nav);
    renderMobileBottomNav();
  }

  function renderMobileBottomNav() {
    const nav = document.getElementById('mobile-bottom-nav');
    if (!nav) return;
    const t = c();
    const items = [
      { key: 'home', label: t.navHome, icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
      { key: 'skeleton', label: t.navSkeleton, icon: 'M8.5 5.5a2.5 2.5 0 113.5 3.5l-3 3a2.5 2.5 0 11-3.5-3.5m10 7a2.5 2.5 0 11-3.5-3.5l3-3a2.5 2.5 0 113.5 3.5' },
      { key: 'atlas', label: t.navAtlas, icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
      { key: 'index', label: t.navIndex, icon: 'M4 6h16M4 12h16M4 18h10' },
      { key: 'more', label: t.navMore, icon: 'M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z' }
    ];
    nav.innerHTML = items.map((it) => `
      <button type="button" data-mbnav="${it.key}" class="mbnav-btn ${mState.activeNav === it.key ? 'is-active' : ''}" aria-current="${mState.activeNav === it.key ? 'page' : 'false'}">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9">
          <path stroke-linecap="round" stroke-linejoin="round" d="${it.icon}" />
        </svg>
        <span>${it.label}</span>
      </button>
    `).join('');
  }

  function buildMobileMoreSheet() {
    if (!document.getElementById('mobile-more-backdrop')) {
      const bd = document.createElement('div');
      bd.id = 'mobile-more-backdrop';
      document.body.appendChild(bd);
    }
    if (!document.getElementById('mobile-more-sheet')) {
      const sheet = document.createElement('div');
      sheet.id = 'mobile-more-sheet';
      sheet.setAttribute('role', 'dialog');
      sheet.setAttribute('aria-modal', 'true');
      document.body.appendChild(sheet);
    }
    renderMobileMoreSheet();
  }

  function renderMobileMoreSheet() {
    const sheet = document.getElementById('mobile-more-sheet');
    if (!sheet) return;
    const t = c();
    const isEn = getLang() === 'en';
    const isDark = (document.documentElement.getAttribute('data-app-theme') || 'dark') === 'dark';
    const arrow = isEn ? '→' : '←';
    const favCount = (document.getElementById('sidebar-favorites-count')?.textContent || '0').trim() || '0';

    sheet.innerHTML = `
      <div class="sheet-grab-bar"></div>
      <div class="flex items-center justify-between pb-3 mb-3" style="border-bottom: 1px solid var(--bio-border-line);">
        <h3 class="text-[15px] font-black" style="color: var(--bio-text);">${t.moreTitle}</h3>
        <button type="button" data-mmore-close="1" class="min-h-[36px] px-3.5 rounded-xl text-xs font-bold" style="background: var(--bio-surface-muted); color: var(--bio-text-secondary); border: 1px solid var(--bio-border-line);">${t.moreClose}</button>
      </div>

      <div class="space-y-4">
        <!-- Group 1: Quick Features (Zero duplication with Main Menu) -->
        <section class="space-y-1.5">
          <h4 class="mmore-group-label">${t.moreGroupQuick}</h4>
          <div class="mmore-group-card">
            <button type="button" data-mmore-action="favorites" class="mmore-row w-full text-start">
              <div class="flex items-center gap-3 min-w-0">
                <span class="mmore-icon-box" style="background: rgba(251, 113, 133, 0.16); color: #fb7185;">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-[13px] font-bold truncate" style="color: var(--bio-text);">${t.favTitle}</div>
                  <div class="text-[11px] truncate" style="color: var(--bio-text-muted);">${t.favMeta}</div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span id="mmore-fav-count" class="mmore-count-num ${favCount !== '0' && favCount !== '٠' ? 'is-nonzero' : ''}">${favCount}</span>
                <span class="text-xs font-bold" style="color: var(--bio-text-muted);" aria-hidden="true">${arrow}</span>
              </div>
            </button>

            <button type="button" data-mmore-action="install" class="mmore-row w-full text-start">
              <div class="flex items-center gap-3 min-w-0">
                <span class="mmore-icon-box" style="background: rgba(56, 189, 248, 0.16); color: var(--bio-sky);">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-[13px] font-bold truncate" style="color: var(--bio-text);">${t.installTitle}</div>
                  <div class="text-[11px] truncate" style="color: var(--bio-text-muted);">${t.installMeta}</div>
                </div>
              </div>
              <span class="text-xs font-bold shrink-0" style="color: var(--bio-text-muted);" aria-hidden="true">${arrow}</span>
            </button>

            <button type="button" data-mmore-action="fullscreen" class="mmore-row w-full text-start">
              <div class="flex items-center gap-3 min-w-0">
                <span class="mmore-icon-box" style="background: rgba(148, 163, 184, 0.18); color: var(--bio-text-secondary);">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-[13px] font-bold truncate" style="color: var(--bio-text);">${t.moreFullscreen}</div>
                  <div class="text-[11px] truncate" style="color: var(--bio-text-muted);">${t.moreFullscreenMeta}</div>
                </div>
              </div>
              <span class="text-xs font-bold shrink-0" style="color: var(--bio-text-muted);" aria-hidden="true">${arrow}</span>
            </button>
          </div>
        </section>

        <!-- Group 2: Display & Settings (Segmented Controls) -->
        <section class="space-y-1.5">
          <h4 class="mmore-group-label">${t.moreGroupSettings}</h4>
          <div class="mmore-group-card">
            <div class="mmore-setting-row">
              <div class="flex items-center gap-3 min-w-0">
                <span class="mmore-icon-box" style="background: var(--bio-gold-soft); color: var(--bio-accent);">
                  ${isDark ? moonIconSvg() : sunIconSvg()}
                </span>
                <span class="text-[13px] font-bold" style="color: var(--bio-text);">${t.moreThemeTitle}</span>
              </div>
              <div class="mmore-seg" role="group" aria-label="${t.moreThemeTitle}">
                <button type="button" data-mmore-action="theme-dark" class="${isDark ? 'is-active' : ''}" aria-pressed="${isDark ? 'true' : 'false'}">${t.moreThemeDark}</button>
                <button type="button" data-mmore-action="theme-light" class="${!isDark ? 'is-active' : ''}" aria-pressed="${!isDark ? 'true' : 'false'}">${t.moreThemeLight}</button>
              </div>
            </div>

            <div class="mmore-setting-row">
              <div class="flex items-center gap-3 min-w-0">
                <span class="mmore-icon-box" style="background: var(--bio-sky-soft); color: var(--bio-sky);">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </span>
                <span class="text-[13px] font-bold" style="color: var(--bio-text);">${t.moreLangTitle}</span>
              </div>
              <div class="mmore-seg" role="group" aria-label="${t.moreLangTitle}">
                <button type="button" data-mmore-action="lang-ar" class="${!isEn ? 'is-active' : ''}" aria-pressed="${!isEn ? 'true' : 'false'}">${t.moreLangAr}</button>
                <button type="button" data-mmore-action="lang-en" class="${isEn ? 'is-active' : ''}" aria-pressed="${isEn ? 'true' : 'false'}">${t.moreLangEn}</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Group 3: About / Info -->
        <section class="space-y-1.5">
          <h4 class="mmore-group-label">${t.moreGroupAbout}</h4>
          <div class="mmore-about-card">
            <div class="flex items-center gap-3 p-3">
              <div class="w-11 h-11 rounded-xl bio-logo-frame overflow-hidden p-0.5 shrink-0">
                <img src="/logo-atlas.png?v=2" alt="${t.brandTitle}" class="w-full h-full object-cover rounded-[10px]" />
              </div>
              <div class="min-w-0 flex-1">
                <div class="text-[13px] font-black truncate" style="color: var(--bio-text);">${t.brandTitle}</div>
                <div class="text-[11px] truncate" style="color: var(--bio-text-muted);">${t.brandSubtitle}</div>
              </div>
            </div>
            <button type="button" data-mmore-action="about-overview" aria-expanded="false" aria-controls="mmore-about-details" class="mmore-about-toggle w-full px-3 py-2.5 flex items-center justify-between gap-2 text-xs font-bold">
              <span style="color: var(--bio-accent);">${t.moreAboutOverview}</span>
              <svg id="mmore-about-chevron" class="w-4 h-4 transition-transform duration-200" style="color: var(--bio-text-muted);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div id="mmore-about-details" class="hidden px-3 pb-3 pt-1 space-y-2.5">
              <p class="text-[11.5px] leading-relaxed" style="color: var(--bio-text-secondary);">${t.moreAboutOverviewBody}</p>
              <div class="grid grid-cols-3 gap-1.5 text-center pt-1">
                <div class="mmore-stat-cell">
                  <div class="font-mono text-sm font-black tabular-nums" style="color: var(--bio-sky);">3</div>
                  <div class="text-[9.5px] font-semibold leading-tight mt-0.5" style="color: var(--bio-text-muted);">${t.moreStatSystems}</div>
                </div>
                <div class="mmore-stat-cell">
                  <div class="font-mono text-sm font-black tabular-nums" style="color: var(--bio-accent);">11</div>
                  <div class="text-[9.5px] font-semibold leading-tight mt-0.5" style="color: var(--bio-text-muted);">${t.moreStatAtlas}</div>
                </div>
                <div class="mmore-stat-cell">
                  <div class="font-mono text-sm font-black tabular-nums" style="color: #34d399;">206</div>
                  <div class="text-[9.5px] font-semibold leading-tight mt-0.5" style="color: var(--bio-text-muted);">${t.moreStatBones}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function buildMainToolsToggle() {
    const main = document.querySelector('body > main');
    if (!main || document.getElementById('mobile-main-tools-toggle')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'mobile-main-tools-toggle';
    btn.innerHTML = `<span id="mobile-main-tools-label">${c().toolsHide}</span>`;
    btn.addEventListener('click', toggleMainToolsDock);
    main.appendChild(btn);
  }

  function enhanceHumanAnatomyAtlas() {
    const sec = document.getElementById('human-anatomy-atlas-section');
    if (!sec) return;

    // Tag the desktop 3-row header so CSS hides it cleanly on mobile without affecting desktop
    const desktopHdr = sec.querySelector(':scope > div.ha-surface');
    if (desktopHdr && !desktopHdr.classList.contains('ha-desktop-header')) {
      desktopHdr.classList.add('ha-desktop-header');
    }

    // Single-row compact mobile header
    if (!document.getElementById('ha-mobile-header-bar')) {
      const mHdr = document.createElement('div');
      mHdr.id = 'ha-mobile-header-bar';
      sec.insertBefore(mHdr, sec.firstChild);
    }

    // Expandable search bar directly under mobile header
    if (!document.getElementById('ha-mobile-search-bar')) {
      const sBar = document.createElement('div');
      sBar.id = 'ha-mobile-search-bar';
      sBar.className = 'hidden';
      const bodyWrap = sec.querySelector(':scope > div.relative.flex-1');
      if (bodyWrap) sec.insertBefore(sBar, bodyWrap);
      else sec.appendChild(sBar);
    }

    // Wrap #ha-side-panel existing children into #ha-sheet-body-scroll (desktop uses display: contents)
    const panel = document.getElementById('ha-side-panel');
    if (panel && !document.getElementById('ha-sheet-body-scroll')) {
      const firstHeader = panel.querySelector(':scope > div:first-of-type');
      if (firstHeader) firstHeader.classList.add('ha-legacy-panel-head');
      const layersTitle = document.getElementById('ha-layers-title');
      if (layersTitle && layersTitle.parentElement) {
        layersTitle.parentElement.id = 'ha-layers-title-row';
      }

      const scrollBody = document.createElement('div');
      scrollBody.id = 'ha-sheet-body-scroll';
      while (panel.firstChild) {
        scrollBody.appendChild(panel.firstChild);
      }

      const handle = document.createElement('div');
      handle.id = 'ha-sheet-handle-zone';
      const tabs = document.createElement('div');
      tabs.id = 'ha-sheet-quick-tabs';

      panel.appendChild(handle);
      panel.appendChild(tabs);
      panel.appendChild(scrollBody);
      panel.dataset.sheetState = 'peek';
      panel.dataset.sheetTab = 'layers';

      bindSheetDragGestures(handle, panel);
    }

    // Add tap-to-collapse backdrop for expanded Bottom Sheet
    const explorer = document.getElementById('ha-explorer-view');
    if (explorer && !document.getElementById('ha-sheet-backdrop')) {
      const bd = document.createElement('div');
      bd.id = 'ha-sheet-backdrop';
      bd.addEventListener('click', () => {
        setSheetState('peek');
        renderHaSheetChrome();
      });
      explorer.appendChild(bd);
    }

    // Add compact camera toolbar toggle inside Human Atlas
    if (explorer && !document.getElementById('ha-mobile-cam-toggle')) {
      const camBtn = document.createElement('button');
      camBtn.type = 'button';
      camBtn.id = 'ha-mobile-cam-toggle';
      camBtn.innerHTML = `<span id="ha-mobile-cam-label">${c().camHide}</span>`;
      camBtn.addEventListener('click', toggleHaCamBar);
      explorer.appendChild(camBtn);
    }

    renderHaMobileHeader();
    renderHaMobileSearchBar();
    renderHaSheetChrome();
  }

  function renderHaMobileHeader() {
    const hdr = document.getElementById('ha-mobile-header-bar');
    if (!hdr) return;
    const t = c();
    const isEn = getLang() === 'en';
    hdr.innerHTML = `
      <div class="flex items-center gap-1.5 min-w-0">
        <button type="button" data-ha-m-back="1" class="ha-m-btn" aria-label="${t.haBack}">
          <span>${isEn ? '←' : '→'}</span>
        </button>
        <div class="ha-m-seg" role="group" aria-label="Body Sex">
          <button type="button" data-ha-m-sex="male" class="is-active">${t.haMale}</button>
          <button type="button" data-ha-m-sex="female">${t.haFemale}</button>
        </div>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" data-ha-m-search="1" class="ha-m-btn" aria-label="Search">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
        </button>
        <button type="button" id="ha-m-theme-btn" data-ha-m-theme="1" class="ha-m-btn" aria-label="Theme"></button>
        <button type="button" data-ha-m-lang="1" class="ha-m-btn font-mono !text-[10.5px]">${isEn ? 'AR' : 'EN'}</button>
      </div>
    `;
    syncHumanAtlasSexUI();
    syncThemeButtons();
  }

  function renderHaMobileSearchBar() {
    const sBar = document.getElementById('ha-mobile-search-bar');
    if (!sBar) return;
    const t = c();
    sBar.innerHTML = `
      <div class="flex items-center gap-2">
        <input id="ha-mobile-search-input" type="search" placeholder="${t.haSearchPlaceholder}" class="ha-input flex-1 min-h-[42px] px-3 rounded-xl text-xs focus:outline-none" />
        <button type="button" data-ha-m-close-search="1" class="min-h-[42px] px-3 rounded-xl text-xs font-bold shrink-0" style="background: var(--bio-surface-muted); color: var(--bio-text); border: 1px solid var(--bio-border-line);">${t.haCloseSearch}</button>
      </div>
      <div id="ha-mobile-search-results" class="mt-2 space-y-1 hidden"></div>
    `;

    const inp = document.getElementById('ha-mobile-search-input');
    const resultsBox = document.getElementById('ha-mobile-search-results');
    if (inp && resultsBox) {
      let timer = null;
      inp.addEventListener('input', () => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          const realInput = document.getElementById('ha-search-input');
          const realResults = document.getElementById('ha-search-results');
          if (realInput) {
            realInput.value = inp.value;
            realInput.dispatchEvent(new Event('input', { bubbles: true }));
          }
          window.requestAnimationFrame(() => {
            if (realResults && inp.value.trim()) {
              resultsBox.innerHTML = realResults.innerHTML;
              resultsBox.classList.remove('hidden');
            } else {
              resultsBox.innerHTML = '';
              resultsBox.classList.add('hidden');
            }
          });
        }, 65);
      });
    }
  }

  function renderHaSheetChrome() {
    const handle = document.getElementById('ha-sheet-handle-zone');
    const tabs = document.getElementById('ha-sheet-quick-tabs');
    const t = c();
    if (handle) {
      handle.innerHTML = `
        <div class="sheet-grab-bar !my-1"></div>
        <div class="flex items-center justify-between px-1">
          <div class="min-w-0">
            <div class="text-xs font-black truncate" style="color: var(--bio-accent);">${t.haSheetTitle}</div>
            <div id="ha-sheet-peek-hint" class="text-[10px] truncate ${mState.sheetState !== 'peek' ? 'hidden' : ''}" style="color: var(--bio-text-muted);">${t.haSheetHint}</div>
          </div>
          <button type="button" data-ha-sheet-toggle="1" class="min-w-[36px] min-h-[36px] rounded-xl flex items-center justify-center text-xs font-bold shrink-0" style="background: var(--bio-surface-muted); border: 1px solid var(--bio-border-line); color: var(--bio-accent);" aria-label="Toggle Sheet">
            ${mState.sheetState === 'peek' ? '▲' : '▼'}
          </button>
        </div>
      `;
    }
    if (tabs) {
      tabs.innerHTML = `
        <button type="button" data-sheet-tab="layers" class="${mState.sheetTab === 'layers' ? 'is-active' : ''}">${t.haTabLayers}</button>
        <button type="button" data-sheet-tab="modes" class="${mState.sheetTab === 'modes' ? 'is-active' : ''}">${t.haTabModes}</button>
        <button type="button" data-sheet-tab="index">${t.haTabIndex}</button>
      `;
    }
  }

  function bindSheetDragGestures(handle, panel) {
    let startY = 0;
    let deltaY = 0;
    let dragging = false;
    let baseOffset = 0;

    function baseOffsetPx(st) {
      const h = panel.getBoundingClientRect().height || window.innerHeight * 0.76;
      if (st === 'full') return 0;
      if (st === 'half') return Math.max(0, h - window.innerHeight * 0.46);
      return Math.max(0, h - 66);
    }

    handle.addEventListener('touchstart', (e) => {
      if (!isMobileViewport() || e.target.closest('button')) return;
      dragging = true;
      startY = e.touches[0].clientY;
      deltaY = 0;
      baseOffset = baseOffsetPx(mState.sheetState);
      panel.classList.add('is-dragging');
    }, { passive: true });

    handle.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      deltaY = e.touches[0].clientY - startY;
      const maxOff = baseOffsetPx('peek');
      const clamped = Math.max(0, Math.min(maxOff, baseOffset + deltaY));
      panel.style.transform = `translateY(${clamped}px)`;
    }, { passive: true });

    function finish() {
      if (!dragging) return;
      dragging = false;
      panel.classList.remove('is-dragging');
      if (Math.abs(deltaY) < 18) {
        panel.style.transform = '';
        return;
      }
      if (deltaY < -52) {
        setSheetState(mState.sheetState === 'peek' ? 'half' : 'full');
      } else if (deltaY > 52) {
        setSheetState(mState.sheetState === 'full' ? 'half' : 'peek');
      } else {
        setSheetState(mState.sheetState);
      }
      renderHaSheetChrome();
    }

    handle.addEventListener('touchend', finish, { passive: true });
    handle.addEventListener('touchcancel', finish, { passive: true });
  }

  function refreshAllMobileCopy() {
    renderMobileHomeHub();
    renderMobileBottomNav();
    renderMobileMoreSheet();
    renderHaMobileHeader();
    renderHaMobileSearchBar();
    renderHaSheetChrome();
    const tLbl = document.getElementById('mobile-main-tools-label');
    if (tLbl) tLbl.textContent = mState.mainToolsVisible ? c().toolsHide : c().toolsShow;
    const cLbl = document.getElementById('ha-mobile-cam-label');
    if (cLbl) cLbl.textContent = mState.haCamVisible ? c().camHide : c().camShow;
    syncThemeButtons();
    syncMoreSheetMeta();
  }

  function setupObservers() {
    if (typeof MutationObserver === 'undefined') return;

    // 1. Observe Main 3D Workspace bottom overlays so they NEVER collide
    const mainWatchIds = ['item-info-card', 'exploded-view-bar', 'integrated-layers-control'];
    const mainObserver = new MutationObserver(syncMainBottomOverlays);
    mainWatchIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) mainObserver.observe(node, { attributes: true, attributeFilter: ['class'] });
    });

    // 2. Observe Human Atlas Quick Card — auto-collapse sheet to peek & suppress camera bar
    const quickCard = document.getElementById('ha-quick-card');
    if (quickCard) {
      const qcObserver = new MutationObserver(() => {
        if (!isMobileViewport()) return;
        const isOpen = !quickCard.classList.contains('hidden');
        if (isOpen && mState.sheetState !== 'peek') {
          setSheetState('peek');
          renderHaSheetChrome();
        }
        syncHaOverlays();
      });
      qcObserver.observe(quickCard, { attributes: true, attributeFilter: ['class'] });
    }

    // 3. Event-driven loading progress sync (disconnects automatically when all 3 hit 100%)
    syncProgressBars();
    const statusIds = [
      'status-bar-skeletal', 'status-text-skeletal',
      'status-bar-muscular', 'status-text-muscular',
      'status-bar-nervous', 'status-text-nervous'
    ];
    let pRaf = 0;
    const progressObserver = new MutationObserver(() => {
      if (pRaf) return;
      pRaf = window.requestAnimationFrame(() => {
        pRaf = 0;
        syncProgressBars();
        const s1 = document.getElementById('status-bar-skeletal');
        const s2 = document.getElementById('status-bar-muscular');
        const s3 = document.getElementById('status-bar-nervous');
        if (s1?.style.width === '100%' && s2?.style.width === '100%' && s3?.style.width === '100%') {
          progressObserver.disconnect();
        }
      });
    });
    statusIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) progressObserver.observe(node, { attributes: true, attributeFilter: ['style'], childList: true, characterData: true, subtree: true });
    });
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      // Mobile Home Hub Actions
      const hubBtn = e.target.closest('#mobile-home-hub [data-mhub-action], #mobile-home-hub [data-mhub-sys]');
      if (hubBtn) {
        const sys = hubBtn.getAttribute('data-mhub-sys');
        const action = hubBtn.getAttribute('data-mhub-action');
        if (sys) {
          enterMainSystem(sys);
          return;
        }
        if (action === 'open-human-atlas') openHumanAtlasMobile();
        else if (action === 'open-skeletal') enterMainSystem('skeletal');
        else if (action === 'encyclopedia') window.openSystemsEncyclopedia?.();
        else if (action === 'bone-studio') window.openBoneExtractionStudio?.();
        else if (action === 'quiz') window.openQuizModal?.();
        else if (action === 'index') {
          closeMobileHomeHub();
          setBottomNavActive('index');
          window.toggleSidebar?.(true);
        } else if (action === 'favorites') {
          closeMobileHomeHub();
          setBottomNavActive('index');
          window.toggleSidebar?.(true);
          window.toggleFavoritesSidebarView?.();
        } else if (action === 'install') window.handlePWAInstallClick?.();
        return;
      }

      // Bottom Navigation Bar
      const navBtn = e.target.closest('#mobile-bottom-nav [data-mbnav]');
      if (navBtn) {
        const key = navBtn.dataset.mbnav;
        closeMoreSheet();
        if (key === 'home') openMobileHomeHub();
        else if (key === 'skeleton') enterMainSystem('skeletal');
        else if (key === 'atlas') openHumanAtlasMobile();
        else if (key === 'index') {
          closeMobileHomeHub();
          closeConflictingMainOverlays();
          setBottomNavActive('index');
          window.toggleSidebar?.(true);
        } else if (key === 'more') {
          openMoreSheet();
        }
        return;
      }

      // More Sheet Backdrop / Close / Actions
      if (e.target.id === 'mobile-more-backdrop' || e.target.closest('[data-mmore-close]')) {
        closeMoreSheet();
        return;
      }

      const moreBtn = e.target.closest('#mobile-more-sheet [data-mmore-action]');
      if (moreBtn) {
        const act = moreBtn.dataset.mmoreAction;
        if (act === 'theme-dark') {
          setGlobalTheme('dark');
          return;
        }
        if (act === 'theme-light') {
          setGlobalTheme('light');
          return;
        }
        if (act === 'lang-ar') {
          if (getLang() !== 'ar') window.toggleAppLanguage?.();
          return;
        }
        if (act === 'lang-en') {
          if (getLang() !== 'en') window.toggleAppLanguage?.();
          return;
        }
        if (act === 'about-overview') {
          const details = document.getElementById('mmore-about-details');
          const chev = document.getElementById('mmore-about-chevron');
          if (details) {
            const isHidden = details.classList.toggle('hidden');
            moreBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
            if (chev) chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
          }
          return;
        }
        closeMoreSheet();
        if (act === 'favorites') {
          closeMobileHomeHub();
          closeConflictingMainOverlays();
          setBottomNavActive('index');
          window.toggleSidebar?.(true);
          window.setSidebarSystemFilter?.('favorites');
        } else if (act === 'install') {
          window.handlePWAInstallClick?.();
        } else if (act === 'fullscreen') {
          window.toggleFullscreen?.();
        }
        return;
      }

      // Human Anatomy Atlas Mobile Header
      if (e.target.closest('[data-ha-m-back]')) {
        toggleHaMobileSearch(false);
        setSheetState('peek');
        window.HumanAnatomyAtlas?.close?.();
        if (isMobileViewport()) openMobileHomeHub();
        return;
      }

      const mSexBtn = e.target.closest('[data-ha-m-sex]');
      if (mSexBtn) {
        const nextSex = mSexBtn.dataset.haMSex;
        syncHumanAtlasSexUI(nextSex);
        window.HumanAnatomyAtlas?.setBodySex?.(nextSex);
        return;
      }

      if (e.target.closest('[data-ha-m-search]')) {
        toggleHaMobileSearch();
        return;
      }

      if (e.target.closest('[data-ha-m-close-search]')) {
        toggleHaMobileSearch(false);
        return;
      }

      if (e.target.closest('[data-ha-m-theme]')) {
        toggleGlobalTheme();
        return;
      }

      if (e.target.closest('[data-ha-m-lang]')) {
        window.toggleAppLanguage?.();
        return;
      }

      // Search Result Tap
      const sRes = e.target.closest('#ha-mobile-search-results [data-ha-select-organ]');
      if (sRes) {
        const oid = sRes.getAttribute('data-ha-select-organ');
        toggleHaMobileSearch(false);
        setSheetState('peek');
        renderHaSheetChrome();
        window.HumanAnatomyAtlas?.selectOrgan?.(oid, { openDetail: false, focusCamera: true, switchToExplorer: true });
        return;
      }

      // Sheet toggle chevron
      if (e.target.closest('[data-ha-sheet-toggle]')) {
        const next = mState.sheetState === 'peek' ? 'half' : (mState.sheetState === 'half' ? 'full' : 'peek');
        setSheetState(next);
        renderHaSheetChrome();
        return;
      }

      // Sheet quick tabs
      const tabBtn = e.target.closest('#ha-sheet-quick-tabs [data-sheet-tab]');
      if (tabBtn) {
        setSheetTab(tabBtn.dataset.sheetTab);
        renderHaSheetChrome();
      }
    });

    // Header Logo taps on mobile reopen Home Hub cleanly
    const logoBtn = document.querySelector('body > header button[onclick="openHeroOverview()"]');
    if (logoBtn) {
      logoBtn.addEventListener('click', (e) => {
        if (isMobileViewport()) {
          e.preventDefault();
          openMobileHomeHub();
        }
      });
    }

    // Sync sex switcher if desktop controls change it
    document.addEventListener('click', (e) => {
      const ds = e.target.closest('[data-ha-body-sex]');
      if (ds) setTimeout(() => syncHumanAtlasSexUI(ds.getAttribute('data-ha-body-sex')), 40);
    });

    // Language switch sync
    window.addEventListener('languageChanged', () => {
      setTimeout(refreshAllMobileCopy, 25);
    });

    // Viewport height sync across browser chrome collapse & rotation
    let oriTimer = null;
    function syncVh() {
      const h = window.innerHeight || 0;
      if (h > 0) document.documentElement.style.setProperty('--app-vh', `${h * 0.01}px`);
    }
    window.addEventListener('resize', () => {
      syncVh();
      if (!isMobileViewport()) {
        closeMoreSheet();
      }
    }, { passive: true });
    window.addEventListener('orientationchange', () => {
      if (oriTimer) clearTimeout(oriTimer);
      oriTimer = setTimeout(() => {
        syncVh();
        window.dispatchEvent(new Event('resize'));
      }, 220);
    }, { passive: true });
    syncVh();
  }

  function init() {
    applyGlobalTheme(getSavedTheme());
    enhanceMainHeader();
    buildMobileHomeHub();
    renderMobileHomeHub();
    buildMobileBottomNav();
    buildMobileMoreSheet();
    buildMainToolsToggle();
    enhanceHumanAnatomyAtlas();
    setupObservers();
    bindGlobalEvents();

    window.BioMobileUI = {
      openHome: openMobileHomeHub,
      closeHome: closeMobileHomeHub,
      openMore: openMoreSheet,
      closeMore: closeMoreSheet,
      setSheetState,
      setSheetTab,
      toggleTheme: toggleGlobalTheme,
      refreshCopy: refreshAllMobileCopy
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
