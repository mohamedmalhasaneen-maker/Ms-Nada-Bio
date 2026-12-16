const fs = require('fs');
const arJson = fs.readFileSync('public/locales/ar.json', 'utf8');
const enJson = fs.readFileSync('public/locales/en.json', 'utf8');

const i18nCode = `// =========================================================================
// Bilingual i18n & Localization Engine (Arabic / English)
// Interactive 3D Biology Atlas • Ms. Nada Badawy
// =========================================================================
(function () {
  'use strict';

  const STORAGE_KEY = 'bio_atlas_lang';
  const CACHE_PREFIX = 'bio_atlas_locale_v1_';

  const savedLang = (function () {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  })();

  let currentLang = savedLang === 'en' ? 'en' : 'ar';

  const EMBEDDED_LOCALES = {
    ar: ${arJson},
    en: ${enJson}
  };

  const locales = {
    ar: null,
    en: null
  };

  const pendingFetches = {};

  function readCachedLocale(lang) {
    try {
      const raw = window.localStorage.getItem(CACHE_PREFIX + lang);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.curriculum && parsed.header) return parsed;
      }
    } catch (_) {}
    return null;
  }

  function writeCachedLocale(lang, data) {
    try {
      window.localStorage.setItem(CACHE_PREFIX + lang, JSON.stringify(data));
    } catch (_) {}
  }

  locales.ar = readCachedLocale('ar') || EMBEDDED_LOCALES.ar;
  locales.en = readCachedLocale('en') || EMBEDDED_LOCALES.en;

  function getNestedValue(obj, path) {
    if (!obj || !path) return undefined;
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length; i++) {
      if (cur === null || cur === undefined) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function interpolate(str, vars) {
    if (typeof str !== 'string' || !vars) return str;
    return str.replace(/\\{([a-zA-Z0-9_]+)\\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match;
    });
  }

  function getActiveLocale(langOverride) {
    const target = langOverride || currentLang;
    return locales[target] || EMBEDDED_LOCALES[target] || EMBEDDED_LOCALES.ar;
  }

  function t(path, vars, langOverride) {
    const target = langOverride || currentLang;
    let val = getNestedValue(locales[target], path);
    if (val === undefined) {
      val = getNestedValue(EMBEDDED_LOCALES[target], path);
    }
    if (val === undefined && target !== 'ar') {
      val = getNestedValue(locales.ar, path);
    }
    if (val === undefined && target !== 'ar') {
      val = getNestedValue(EMBEDDED_LOCALES.ar, path);
    }
    if (typeof val === 'string') {
      return interpolate(val, vars);
    }
    return val !== undefined ? val : path;
  }

  function formatNumber(num, options) {
    const n = Number(num);
    if (!Number.isFinite(n)) return String(num);
    try {
      const localeTag = currentLang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
      return new Intl.NumberFormat(localeTag, options).format(n);
    } catch (_) {
      return String(n);
    }
  }

  function fetchLocale(lang) {
    if (lang !== 'ar' && lang !== 'en') return Promise.resolve(null);
    if (pendingFetches[lang]) return pendingFetches[lang];

    pendingFetches[lang] = fetch('/locales/' + lang + '.json', { cache: 'default' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (data && data.header) {
          locales[lang] = data;
          writeCachedLocale(lang, data);
        }
        delete pendingFetches[lang];
        return locales[lang];
      })
      .catch(function (err) {
        delete pendingFetches[lang];
        return locales[lang];
      });

    return pendingFetches[lang];
  }

  function setMetaContent(selector, value) {
    if (!value) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function applyDomTranslations() {
    const lang = currentLang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const titleText = t('meta.title');
    if (titleText && titleText !== 'meta.title') {
      document.title = titleText;
    }

    setMetaContent('meta[name="description"]', t('meta.description'));
    setMetaContent('meta[property="og:site_name"]', t('meta.ogSiteName'));
    setMetaContent('meta[property="og:locale"]', lang === 'ar' ? 'ar_EG' : 'en_US');
    setMetaContent('meta[property="og:title"]', t('meta.ogTitle'));
    setMetaContent('meta[property="og:description"]', t('meta.ogDescription'));
    setMetaContent('meta[property="og:image:alt"]', t('meta.ogImageAlt'));
    setMetaContent('meta[name="twitter:title"]', t('meta.twitterTitle') !== 'meta.twitterTitle' ? t('meta.twitterTitle') : t('meta.ogTitle'));
    setMetaContent('meta[name="twitter:description"]', t('meta.ogDescription'));
    setMetaContent('meta[name="twitter:image:alt"]', t('meta.ogImageAlt'));
    setMetaContent('meta[name="apple-mobile-web-app-title"]', t('meta.appleTitle'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string' && val !== key) {
        el.innerText = val;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (typeof val === 'string' && val !== key) {
        el.innerHTML = val;
      }
    });

    document.querySelectorAll('[data-i18n-tip]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-tip');
      const val = t(key);
      if (typeof val === 'string' && val !== key) {
        el.setAttribute('data-tip', val);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (typeof val === 'string' && val !== key) {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (typeof val === 'string' && val !== key) {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-alt');
      const val = t(key);
      if (typeof val === 'string' && val !== key) {
        el.setAttribute('alt', val);
      }
    });

    const btnLabel = document.getElementById('current-lang-label');
    if (btnLabel) {
      btnLabel.innerText = t('lang.switchButtonLabel');
    }

    const switchBtn = document.getElementById('btn-lang-switch');
    if (switchBtn) {
      switchBtn.setAttribute('data-tip', t('lang.switchTooltip'));
      switchBtn.setAttribute('aria-label', t('lang.switchTooltip'));
    }
  }

  function notifyLanguageChanged(ready) {
    window.dispatchEvent(
      new CustomEvent('languageChanged', {
        detail: { lang: currentLang, ready: Boolean(ready) }
      })
    );
  }

  function getLang() {
    return currentLang;
  }

  function isReady(langOverride) {
    return Boolean(locales[langOverride || currentLang]);
  }

  function setLang(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    currentLang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    applyDomTranslations();
    notifyLanguageChanged(true);

    fetchLocale(lang).then(function (loaded) {
      if (loaded && currentLang === lang) {
        applyDomTranslations();
        notifyLanguageChanged(true);
      }
    });

    const alt = lang === 'ar' ? 'en' : 'ar';
    if (!locales[alt]) {
      fetchLocale(alt);
    }
  }

  function toggleAppLanguage() {
    setLang(currentLang === 'ar' ? 'en' : 'ar');
  }
  window.toggleAppLanguage = toggleAppLanguage;

  function getSystemMeta(sysKey, fallbackSys) {
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    const sysT = loc && loc.curriculum && loc.curriculum.systems && loc.curriculum.systems[sysKey];
    if (!sysT) return fallbackSys || {};
    return Object.assign({}, fallbackSys || {}, sysT);
  }

  function getSectionName(secKey, fallbackName) {
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    const secT = loc && loc.curriculum && loc.curriculum.sections && loc.curriculum.sections[secKey];
    return secT || fallbackName || '';
  }

  function getCurriculumItem(item) {
    if (!item) return item;
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    if (!loc || !loc.curriculum || !loc.curriculum.items || !item.id) return item;
    const tr = loc.curriculum.items[item.id];
    if (!tr) return item;
    return Object.assign({}, item, tr);
  }

  function getLocalizedCurriculumSystem(sysKey, rawSys) {
    if (!rawSys) return rawSys;
    const meta = getSystemMeta(sysKey, rawSys);
    const sections = (rawSys.sections || []).map(function (sec) {
      return Object.assign({}, sec, {
        name: getSectionName(sec.key, sec.name),
        items: (sec.items || []).map(getCurriculumItem)
      });
    });
    return Object.assign({}, rawSys, meta, { sections: sections });
  }

  function getQuizQuestions(fallbackArr) {
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    if (loc && loc.curriculum && Array.isArray(loc.curriculum.quizQuestions) && loc.curriculum.quizQuestions.length) {
      return loc.curriculum.quizQuestions;
    }
    return fallbackArr || [];
  }

  function getCurriculumFacts(fallbackArr) {
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    if (loc && loc.curriculum && Array.isArray(loc.curriculum.facts) && loc.curriculum.facts.length) {
      return loc.curriculum.facts;
    }
    return fallbackArr || [];
  }

  function normalizeEncyclopediaKey(sysKey) {
    return sysKey === 'lymphatic' ? 'lymphatic_immune' : sysKey;
  }

  function getEncyclopediaSystem(sysKey, fallbackSys) {
    if (!fallbackSys) return null;
    const normKey = normalizeEncyclopediaKey(sysKey);
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    const encData = loc && loc.encyclopediaData;
    if (!encData) return fallbackSys;

    const localizedSysName = encData.systems && encData.systems[normKey];
    const localizedOrgans = (fallbackSys.organs || []).map(function (org) {
      const trOrg = encData.organs && encData.organs[org.id];
      return trOrg ? Object.assign({}, org, trOrg) : org;
    });

    return Object.assign({}, fallbackSys, {
      name: localizedSysName || fallbackSys.name,
      organs: localizedOrgans
    });
  }

  function getBoneEntry(boneObj) {
    if (!boneObj) return boneObj;
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    const bData = loc && loc.boneStudioData && loc.boneStudioData[boneObj.id];
    if (!bData) return boneObj;

    const localizedLandmarks = (boneObj.landmarks || []).map(function (lm) {
      const lmTr = bData.landmarks && bData.landmarks[lm.id];
      return lmTr ? Object.assign({}, lm, lmTr) : lm;
    });

    return Object.assign({}, boneObj, {
      name: bData.name || boneObj.name,
      badge: bData.badge || boneObj.badge,
      articulation: bData.articulation || boneObj.articulation,
      examTrivia: bData.examTrivia || boneObj.examTrivia,
      landmarks: localizedLandmarks
    });
  }

  function getRegistryDictEntry(dictKey, fallbackObj) {
    const loc = locales[currentLang] || EMBEDDED_LOCALES[currentLang];
    const dictT = loc && loc.registryData && loc.registryData.dictionary && loc.registryData.dictionary[dictKey];
    if (!dictT) {
      if (!fallbackObj) return null;
      return Object.assign({}, fallbackObj, {
        name: fallbackObj.name || fallbackObj.arabicName
      });
    }
    return Object.assign({}, fallbackObj || {}, dictT, {
      arabicName: dictT.name || (fallbackObj && fallbackObj.arabicName) || ''
    });
  }

  function onDomReady() {
    applyDomTranslations();
    notifyLanguageChanged(true);
  }

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDomReady);
  } else {
    onDomReady();
  }

  window.i18n = {
    t: t,
    getLang: getLang,
    setLang: setLang,
    toggleAppLanguage: toggleAppLanguage,
    isReady: isReady,
    formatNumber: formatNumber,
    applyDomTranslations: applyDomTranslations,
    getActiveLocale: getActiveLocale,
    getSystemMeta: getSystemMeta,
    getSectionName: getSectionName,
    getCurriculumItem: getCurriculumItem,
    getLocalizedCurriculumSystem: getLocalizedCurriculumSystem,
    getQuizQuestions: getQuizQuestions,
    getCurriculumFacts: getCurriculumFacts,
    normalizeEncyclopediaKey: normalizeEncyclopediaKey,
    getEncyclopediaSystem: getEncyclopediaSystem,
    getBoneEntry: getBoneEntry,
    getRegistryDictEntry: getRegistryDictEntry,
    fetchLocale: fetchLocale
  };
})();
`;

fs.writeFileSync('public/js/i18n.js', i18nCode, 'utf8');
console.log('Successfully generated public/js/i18n.js');
