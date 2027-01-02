/* ============================================================
   SENGOL (செங்கோல்) · 5-Tab Museum-Grade Monochrome E-Magazine
   Header: Logo + Title/Tagline | Lang, Search, Menu
   Sidebar: 5 Tabs + Site Settings (Theme & Translation Toggles)
   Search: Articles & News Only
   ============================================================ */

(function () {
  const rawSlug = window.location.pathname.replace(/\/+$/, '').split('/').pop() || '';
  const CURRENT_SLUG = rawSlug.replace(/\.html$/i, '').toLowerCase() || 'index';

  function isActive(slug) {
    return CURRENT_SLUG === slug ? 'active' : '';
  }

  const PAGE_INDICATOR_MAP = {
    index: 'nav_home',
    about: 'nav_about',
    articles: 'nav_articles',
    news: 'nav_news',
    contact: 'nav_contact'
  };

  function renderLayout() {
    const headerTarget = document.getElementById('siteHeader');
    const sidebarTarget = document.getElementById('siteSidebar');
    const footerTarget = document.getElementById('siteFooter');

    if (headerTarget) {
      headerTarget.className = 'site-header';
      headerTarget.innerHTML = `
        <div class="meta-strip">
          <div class="container meta-strip-inner">
            <span id="current-section-indicator" class="meta-strip-active" data-i18n="${PAGE_INDICATOR_MAP[CURRENT_SLUG] || 'nav_home'}">முகப்பு</span>
            <div class="nav-controls">
              <button class="icon-btn meta-ctrl-btn" id="langToggle" type="button" aria-label="Switch Language" title="Switch Language">
                <i class="fas fa-language"></i>
                <span id="langLabel">EN</span>
              </button>
              <button class="icon-btn meta-ctrl-btn" id="searchOpenBtn" type="button" aria-label="Search" title="Search Articles &amp; News">
                <i class="fas fa-search"></i>
                <span data-i18n="btn_search">தேடுக</span>
              </button>
              <button class="menu-btn-solid meta-ctrl-btn" id="menuOpen" type="button" aria-label="Open menu">
                <i class="fas fa-bars"></i>
                <span data-i18n="btn_menu">பட்டியல்</span>
              </button>
            </div>
          </div>
        </div>

        <div class="container masthead-wrap">
          <a href="/" class="masthead-box" aria-label="Sengol Home">
            <span class="masthead-logo">
              <img src="/assets/images/logo.png" alt="Sengol Logo">
            </span>
            <span class="masthead-titles">
              <span class="masthead-title" data-i18n="brand_title">செங்கோல்</span>
              <span class="masthead-subtitle" data-i18n="brand_subtitle">மின்னிதழ்</span>
            </span>
          </a>
        </div>

        <div class="container">
          <div class="tier2-bar">
            <span class="tier2-tagline" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
            <span class="tier2-date"><i class="far fa-calendar-alt"></i> <span id="liveDateText"></span></span>
          </div>
        </div>

        <div class="container tier3-nav-wrap">
          <nav class="tier3-nav" aria-label="Primary Navigation">
            <a href="/" class="tier3-link ${isActive('index')}" data-i18n="nav_home">முகப்பு</a>
            <a href="/about" class="tier3-link ${isActive('about')}" data-i18n="nav_about">எங்களைப் பற்றி</a>
            <a href="/articles" class="tier3-link ${isActive('articles')}" data-i18n="nav_articles">கட்டுரைகள்</a>
            <a href="/news" class="tier3-link ${isActive('news')}" data-i18n="nav_news">செய்திகள்</a>
            <a href="/contact" class="tier3-link ${isActive('contact')}" data-i18n="nav_contact">தொடர்பு கொள்க</a>
          </nav>
        </div>
      `;
    }

    if (sidebarTarget) {
      sidebarTarget.innerHTML = `
        <div class="sidebar-overlay" id="sidebarOverlay"></div>
        <aside class="sidebar" id="sidebar" aria-label="Sidebar navigation">
          <div>
            <div class="sidebar-header">
              <div>
                <div class="sidebar-title" data-i18n="brand_title">செங்கோல்</div>
                <div class="sidebar-subtitle" data-i18n="sidebar_index">பொருளடக்கம்</div>
              </div>
              <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Close menu">
                <i class="fas fa-times"></i> <span data-i18n="btn_close">மூடு</span>
              </button>
            </div>
            <nav class="sidebar-nav">
              <a href="/" class="${isActive('index')}"><span class="sidebar-nav-left"><span class="sidebar-num">01</span><span data-i18n="nav_home">முகப்பு</span></span><span>→</span></a>
              <a href="/about" class="${isActive('about')}"><span class="sidebar-nav-left"><span class="sidebar-num">02</span><span data-i18n="nav_about">எங்களைப் பற்றி</span></span><span>→</span></a>
              <a href="/articles" class="${isActive('articles')}"><span class="sidebar-nav-left"><span class="sidebar-num">03</span><span data-i18n="nav_articles">கட்டுரைகள்</span></span><span>→</span></a>
              <a href="/news" class="${isActive('news')}"><span class="sidebar-nav-left"><span class="sidebar-num">04</span><span data-i18n="nav_news">செய்திகள்</span></span><span>→</span></a>
              <a href="/contact" class="${isActive('contact')}"><span class="sidebar-nav-left"><span class="sidebar-num">05</span><span data-i18n="nav_contact">தொடர்பு கொள்க</span></span><span>→</span></a>
            </nav>
          </div>

          <div class="sidebar-bottom">
            <div class="sidebar-controls">
              <div class="sidebar-settings-heading" data-i18n="site_settings">தள அமைப்புகள்</div>

              <div class="sidebar-setting-row">
                <div class="sidebar-setting-info">
                  <span class="sidebar-setting-title" data-i18n="setting_theme">வண்ண அமைப்பு</span>
                  <span class="sidebar-setting-sub" id="sidebarThemeState">இருள்</span>
                </div>
                <label class="mono-switch" id="sidebarThemeSwitchWrap" aria-label="Toggle Dark or Light Mode">
                  <input type="checkbox" id="sidebarThemeSwitch">
                  <span class="mono-switch-thumb"></span>
                </label>
              </div>

              <div class="sidebar-setting-row">
                <div class="sidebar-setting-info">
                  <span class="sidebar-setting-title" data-i18n="setting_lang">மொழிபெயர்ப்பு</span>
                  <span class="sidebar-setting-sub" id="sidebarLangState">தமிழ்</span>
                </div>
                <label class="mono-switch" id="sidebarLangSwitchWrap" aria-label="Toggle Tamil or English">
                  <input type="checkbox" id="sidebarLangSwitch">
                  <span class="mono-switch-thumb"></span>
                </label>
              </div>
            </div>

            <div class="sidebar-footer">
              <span data-i18n="meta_issue">மின்னிதழ் • விரைவில்</span>
              <span style="color:var(--text);" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
            </div>
          </div>
        </aside>

        <div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Search Articles and News">
          <div class="search-overlay-head">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.74rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--text-muted);" data-i18n="search_header">செங்கோல் • கட்டுரைகள் &amp; செய்திகள் தேடல்</span>
              <button class="btn btn-sm" id="searchCloseBtn" type="button" data-i18n="btn_close_esc">மூடு [ESC]</button>
            </div>
          </div>
          <div class="search-overlay-body">
            <form id="globalSearchForm" class="search-form-row">
              <input id="globalSearchInput" type="search" class="input-mono" placeholder="கட்டுரைகள் மற்றும் செய்திகளைத் தேடுக..." autocomplete="off">
              <button type="submit" class="btn btn-solid" data-i18n="btn_search">தேடுக</button>
            </form>
            <div id="globalSearchResults" class="search-results-list"></div>
          </div>
        </div>
      `;
    }

    if (footerTarget) {
      footerTarget.className = 'site-footer';
      footerTarget.innerHTML = `
        <div class="container">
          <div class="footer-bottom" style="padding-top:0;">
            <div class="footer-copy" data-i18n="footer_copy">© 2026 செங்கோல் (Sengol) மின்னிதழ்</div>
            <div class="footer-links">
              <a href="/" data-i18n="nav_home">முகப்பு</a>
              <a href="/about" data-i18n="nav_about">எங்களைப் பற்றி</a>
              <a href="/articles" data-i18n="nav_articles">கட்டுரைகள்</a>
              <a href="/news" data-i18n="nav_news">செய்திகள்</a>
              <a href="/contact" data-i18n="nav_contact">தொடர்பு கொள்க</a>
            </div>
          </div>
        </div>
      `;
    }
  }

  /* TRANSLATION DICTIONARY (TA DEFAULT / EN) */
  const baseTranslations = {
    ta: {
      brand_title: "செங்கோல்",
      brand_subtitle: "மின்னிதழ்",
      brand_tagline: "சட்டம் எல்லாவற்றையும் விட மேலானது",
      meta_issue: "மின்னிதழ் • விரைவில்",
      sidebar_index: "பொருளடக்கம்",
      site_settings: "தள அமைப்புகள்",
      setting_theme: "வண்ண அமைப்பு",
      setting_lang: "மொழிபெயர்ப்பு",
      btn_search: "தேடுக",
      btn_menu: "பட்டியல்",
      btn_close: "மூடு",
      btn_close_esc: "மூடு [ESC]",
      theme_dark: "இருள்",
      theme_light: "ஒளி",
      search_header: "செங்கோல் • கட்டுரைகள் &amp; செய்திகள் தேடல்",
      search_placeholder: "கட்டுரைகள் மற்றும் செய்திகளைத் தேடுக...",
      search_hint: "கட்டுரைகள் மற்றும் செய்திகளைத் தேட ஒரு வார்த்தையை உள்ளிடவும். (முதல் இதழ் விரைவில் வெளியாகும்.)",
      search_empty: "பொருத்தமான கட்டுரைகள் அல்லது செய்திகள் எதுவும் இல்லை — முதல் இதழ் விரைவில் வெளியாகும்.",
      nav_home: "முகப்பு",
      nav_about: "எங்களைப் பற்றி",
      nav_articles: "கட்டுரைகள்",
      nav_news: "செய்திகள்",
      nav_contact: "தொடர்பு கொள்க",
      footer_copy: "© 2026 செங்கோல் (Sengol) மின்னிதழ்"
    },
    en: {
      brand_title: "Sengol",
      brand_subtitle: "E-Magazine",
      brand_tagline: "சட்டம் எல்லாவற்றையும் விட மேலானது",
      meta_issue: "E-Magazine • Coming Soon",
      sidebar_index: "Publication Index",
      site_settings: "Site Settings",
      setting_theme: "Theme Mode",
      setting_lang: "Translation",
      btn_search: "Search",
      btn_menu: "Menu",
      btn_close: "Close",
      btn_close_esc: "Close [ESC]",
      theme_dark: "Dark",
      theme_light: "Light",
      search_header: "Sengol • Search Articles &amp; News",
      search_placeholder: "Search articles and news...",
      search_hint: "Search published articles and news dispatches. (Inaugural issue coming soon.)",
      search_empty: "No matching articles or news found — inaugural content is coming soon.",
      nav_home: "Home",
      nav_about: "About Us",
      nav_articles: "Articles",
      nav_news: "News",
      nav_contact: "Contact Us",
      footer_copy: "© 2026 Sengol (செங்கோல்) E-Magazine"
    }
  };

  renderLayout();

  /* THEME TOGGLE (SIDEBAR SITE SETTINGS) */
  const html = document.documentElement;
  const sidebarThemeSwitch = document.getElementById('sidebarThemeSwitch');
  const sidebarThemeSwitchWrap = document.getElementById('sidebarThemeSwitchWrap');
  const sidebarThemeState = document.getElementById('sidebarThemeState');

  let currentLang = 'ta';
  try { currentLang = localStorage.getItem('sengol_lang') || 'ta'; } catch (e) {}

  function applyTheme(theme) {
    const mode = theme === 'light' ? 'light' : 'dark';
    html.setAttribute('data-theme', mode);
    const isLight = mode === 'light';
    if (sidebarThemeSwitch) sidebarThemeSwitch.checked = isLight;
    if (sidebarThemeSwitchWrap) sidebarThemeSwitchWrap.classList.toggle('is-on', isLight);
    if (sidebarThemeState) {
      const dict = baseTranslations[currentLang];
      sidebarThemeState.textContent = isLight ? dict.theme_light : dict.theme_dark;
    }
    try { localStorage.setItem('sengol_theme', mode); } catch (e) {}
  }

  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('sengol_theme') || 'dark'; } catch (e) {}
  applyTheme(savedTheme);

  if (sidebarThemeSwitch) {
    sidebarThemeSwitch.addEventListener('change', () => {
      applyTheme(sidebarThemeSwitch.checked ? 'light' : 'dark');
    });
  }

  /* LANGUAGE TOGGLE (HEADER BUTTON + SIDEBAR SITE SETTINGS SWITCH) */
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const sidebarLangSwitch = document.getElementById('sidebarLangSwitch');
  const sidebarLangSwitchWrap = document.getElementById('sidebarLangSwitchWrap');
  const sidebarLangState = document.getElementById('sidebarLangState');

  function getTranslation(lang, key) {
    if (window.PAGE_I18N && window.PAGE_I18N[lang] && window.PAGE_I18N[lang][key]) {
      return window.PAGE_I18N[lang][key];
    }
    if (baseTranslations[lang] && baseTranslations[lang][key]) {
      return baseTranslations[lang][key];
    }
    return null;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ta';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getTranslation(currentLang, key);
      if (val) el.innerHTML = val;
    });

    const isEn = currentLang === 'en';
    if (langLabel) langLabel.textContent = isEn ? 'தமிழ்' : 'EN';
    if (sidebarLangSwitch) sidebarLangSwitch.checked = isEn;
    if (sidebarLangSwitchWrap) sidebarLangSwitchWrap.classList.toggle('is-on', isEn);
    if (sidebarLangState) sidebarLangState.textContent = isEn ? 'English' : 'தமிழ்';

    html.setAttribute('lang', currentLang);
    html.setAttribute('data-lang', currentLang);
    try { localStorage.setItem('sengol_lang', currentLang); } catch (e) {}

    applyTheme(html.getAttribute('data-theme') || 'dark');
    updateLiveDate();

    const gInput = document.getElementById('globalSearchInput');
    if (gInput) gInput.placeholder = baseTranslations[currentLang].search_placeholder;
    renderSearchResults(gInput ? gInput.value : '');

    document.dispatchEvent(new CustomEvent('sengol:langchange', { detail: { lang: currentLang } }));
  }

  function updateLiveDate() {
    const el = document.getElementById('liveDateText');
    if (!el) return;
    const now = new Date();
    if (currentLang === 'ta') {
      const daysTa = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];
      const monthsTa = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'];
      const day = daysTa[now.getDay()];
      const d = String(now.getDate()).padStart(2, '0');
      const m = monthsTa[now.getMonth()];
      el.textContent = `சென்னை · ${day}, ${d} ${m} ${now.getFullYear()}`;
    } else {
      const formatted = now.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });
      el.textContent = `Chennai · ${formatted}`;
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'ta' ? 'en' : 'ta');
    });
  }

  if (sidebarLangSwitch) {
    sidebarLangSwitch.addEventListener('change', () => {
      applyLanguage(sidebarLangSwitch.checked ? 'en' : 'ta');
    });
  }

  /* SIDEBAR DRAWER */
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuOpen = document.getElementById('menuOpen');
  const sidebarClose = document.getElementById('sidebarClose');

  function openSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (menuOpen) menuOpen.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

  /* SEARCH OVERLAY — ONLY ARTICLES & NEWS */
  const EDITORIAL_SEARCH_INDEX = [
    {
      url: '/articles',
      type_ta: 'கட்டுரைகள் · விரைவில்',
      type_en: 'Articles · Coming Soon',
      title_ta: 'கட்டுரைகள் பிரிவு (விரைவில் வெளியாகும்)',
      title_en: 'Articles Section (Coming Soon)',
      kw: 'articles katturaigal essays editorial society culture law கட்டுரைகள் தலையங்கம் சமூகம் பண்பாடு சட்டம்'
    },
    {
      url: '/news',
      type_ta: 'செய்திகள் · விரைவில்',
      type_en: 'News · Coming Soon',
      title_ta: 'செய்திகள் பிரிவு (விரைவில் வெளியாகும்)',
      title_en: 'News Dispatches (Coming Soon)',
      kw: 'news seithigal dispatch updates chennai tamil nadu செய்திகள் அறிவிப்புகள்'
    }
  ];

  const searchOverlay = document.getElementById('searchOverlay');
  const searchOpenBtn = document.getElementById('searchOpenBtn');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const globalSearchForm = document.getElementById('globalSearchForm');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const globalSearchResults = document.getElementById('globalSearchResults');

  function renderSearchResults(query) {
    if (!globalSearchResults) return;
    const q = (query || '').trim().toLowerCase();
    const dict = baseTranslations[currentLang];
    if (!q) {
      globalSearchResults.innerHTML = `<p style="padding:1.2rem 0; font-size:0.9rem;">${dict.search_hint}</p>`;
      return;
    }
    const matches = EDITORIAL_SEARCH_INDEX.filter((item) => {
      const title = currentLang === 'ta' ? item.title_ta : item.title_en;
      return title.toLowerCase().includes(q) || item.kw.toLowerCase().includes(q);
    });
    if (!matches.length) {
      globalSearchResults.innerHTML = `
        <p style="padding:1.2rem 0; font-size:0.9rem;">${dict.search_empty}</p>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:0.5rem;">
          <a href="/articles" class="btn btn-sm">${dict.nav_articles}</a>
          <a href="/news" class="btn btn-sm">${dict.nav_news}</a>
        </div>
      `;
      return;
    }
    globalSearchResults.innerHTML = matches.map((m) => `
      <a href="${m.url}" class="search-result-item">
        <div>
          <div style="font-size:0.7rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--text-dim); margin-bottom:0.2rem;">${currentLang === 'ta' ? m.type_ta : m.type_en}</div>
          <span style="font-size:1.08rem; font-weight:500;">${currentLang === 'ta' ? m.title_ta : m.title_en}</span>
        </div>
        <span style="font-size:0.85rem; color:var(--text-muted);">→</span>
      </a>
    `).join('');
  }

  function openSearch() {
    if (!searchOverlay) return;
    closeSidebar();
    searchOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderSearchResults(globalSearchInput ? globalSearchInput.value : '');
    setTimeout(() => { if (globalSearchInput) globalSearchInput.focus(); }, 50);
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }
  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', () => renderSearchResults(globalSearchInput.value));
  }
  if (globalSearchForm) {
    globalSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      renderSearchResults(globalSearchInput ? globalSearchInput.value : '');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSidebar();
      closeSearch();
    }
  });

  applyLanguage(currentLang);

  /* GENERIC FORM HANDLER */
  document.querySelectorAll('form[data-sengol-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback') || form.parentElement.querySelector('.form-feedback');
      if (feedback) {
        const msgEn = form.getAttribute('data-msg-en') || 'Thank you. Your inquiry has been noted by the Sengol editorial desk.';
        const msgTa = form.getAttribute('data-msg-ta') || 'நன்றி. உங்கள் செய்தி செங்கோல் ஆசிரியர் குழுவிற்குப் பதிவு செய்யப்பட்டது.';
        feedback.textContent = currentLang === 'ta' ? msgTa : msgEn;
        feedback.classList.add('show');
      }
      form.reset();
    });
  });

  /* MODERN CLIPBOARD COPY */
  window.sengolCopyText = function (text, feedbackEl) {
    const done = (ok) => {
      if (!feedbackEl) return;
      feedbackEl.textContent = ok
        ? (currentLang === 'ta' ? 'மின்னஞ்சல் முகவரி நகலெடுக்கப்பட்டது.' : 'Email address copied to clipboard.')
        : (currentLang === 'ta' ? 'நகலெடுக்க முடியவில்லை.' : 'Unable to copy automatically.');
      setTimeout(() => { feedbackEl.textContent = ''; }, 3000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(false));
    } else {
      done(false);
    }
  };
})();
