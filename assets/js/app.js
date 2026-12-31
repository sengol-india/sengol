/* ============================================================
   SENGOL (செங்கோல்) · 5-Tab Museum-Grade Monochrome E-Magazine
   Clean Extensionless URLs · No Language/Theme in Sidebar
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
            <span data-i18n="meta_issue">மின்னிதழ் • இதழ் 01</span>
            <span id="current-section-indicator" class="meta-strip-active" data-i18n="${PAGE_INDICATOR_MAP[CURRENT_SLUG] || 'nav_home'}">முகப்பு</span>
          </div>
        </div>

        <div class="container">
          <nav class="navbar" aria-label="Masthead">
            <a href="/" class="logo" aria-label="Sengol Home">
              <span class="logo-icon">
                <img src="/assets/images/logo.png" alt="Sengol Logo">
              </span>
              <span class="logo-text">
                <span class="logo-title" data-i18n="brand_title">செங்கோல்</span>
                <span class="logo-tagline" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
              </span>
            </a>

            <div class="nav-controls">
              <button class="icon-btn" id="langToggle" type="button" title="Switch Language">
                <i class="fas fa-language"></i>
                <span id="langLabel">EN</span>
              </button>
              <button class="icon-btn" id="themeToggle" type="button" title="Toggle Theme">
                <i class="fas fa-sun" id="themeIcon"></i>
                <span id="themeLabel">ஒளி</span>
              </button>
              <button class="icon-btn" id="searchOpenBtn" type="button" aria-label="Search" title="Search">
                <i class="fas fa-search"></i>
                <span data-i18n="btn_search">தேடுக</span>
              </button>
              <button class="menu-btn-solid" id="menuOpen" type="button" aria-label="Open menu">
                <i class="fas fa-bars"></i>
                <span data-i18n="btn_menu">பட்டியல்</span>
              </button>
            </div>
          </nav>
        </div>

        <div class="tab-bar">
          <div class="container">
            <nav class="tab-list" aria-label="Primary sections">
              <a href="/" class="tab-link ${isActive('index')}">
                <span class="tab-num">01</span>
                <span data-i18n="nav_home">முகப்பு</span>
              </a>
              <a href="/about" class="tab-link ${isActive('about')}">
                <span class="tab-num">02</span>
                <span data-i18n="nav_about">எங்களைப் பற்றி</span>
              </a>
              <a href="/articles" class="tab-link ${isActive('articles')}">
                <span class="tab-num">03</span>
                <span data-i18n="nav_articles">கட்டுரைகள்</span>
              </a>
              <a href="/news" class="tab-link ${isActive('news')}">
                <span class="tab-num">04</span>
                <span data-i18n="nav_news">செய்திகள்</span>
              </a>
              <a href="/contact" class="tab-link ${isActive('contact')}">
                <span class="tab-num">05</span>
                <span data-i18n="nav_contact">தொடர்பு கொள்க</span>
              </a>
            </nav>
          </div>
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
          <div class="sidebar-footer">
            <span data-i18n="meta_issue">மின்னிதழ் • இதழ் 01</span>
            <span style="color:var(--text);" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
          </div>
        </aside>

        <div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Search Sengol">
          <div class="search-overlay-head">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.74rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--text-muted);" data-i18n="search_header">செங்கோல் • தேடுக</span>
              <button class="btn btn-sm" id="searchCloseBtn" type="button" data-i18n="btn_close_esc">மூடு [ESC]</button>
            </div>
          </div>
          <div class="search-overlay-body">
            <form id="globalSearchForm" class="search-form-row">
              <input id="globalSearchInput" type="search" class="input-mono" placeholder="பகுதிகள், ஆசிரியர், கட்டுரைகள், செய்திகள்..." autocomplete="off">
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
      brand_tagline: "சட்டம் எல்லாவற்றையும் விட மேலானது",
      meta_issue: "மின்னிதழ் • இதழ் 01",
      sidebar_index: "பொருளடக்கம்",
      btn_search: "தேடுக",
      btn_menu: "பட்டியல்",
      btn_close: "மூடு",
      btn_close_esc: "மூடு [ESC]",
      theme_to_light: "ஒளி",
      theme_to_dark: "இருள்",
      search_header: "செங்கோல் • தேடுக",
      search_placeholder: "பகுதிகள், ஆசிரியர், கட்டுரைகள், செய்திகள்...",
      search_hint: "விரைவாகச் செல்ல ஒரு வார்த்தையை உள்ளிடவும் (எ.கா: ஆசிரியர், கட்டுரைகள், செய்திகள், தொடர்பு).",
      search_empty: "பொருத்தமான பகுதிகள் எதுவும் கிடைக்கவில்லை.",
      nav_home: "முகப்பு",
      nav_about: "எங்களைப் பற்றி",
      nav_articles: "கட்டுரைகள்",
      nav_news: "செய்திகள்",
      nav_contact: "தொடர்பு கொள்க",
      footer_copy: "© 2026 செங்கோல் (Sengol) மின்னிதழ்"
    },
    en: {
      brand_title: "Sengol",
      brand_tagline: "சட்டம் எல்லாவற்றையும் விட மேலானது",
      meta_issue: "E-Magazine • Issue 01",
      sidebar_index: "Publication Index",
      btn_search: "Search",
      btn_menu: "Menu",
      btn_close: "Close",
      btn_close_esc: "Close [ESC]",
      theme_to_light: "Light",
      theme_to_dark: "Dark",
      search_header: "Sengol • Search",
      search_placeholder: "Search sections, editor, articles, news...",
      search_hint: "Enter a keyword to jump to a section (e.g., Editor, Articles, News, Contact).",
      search_empty: "No matching sections found.",
      nav_home: "Home",
      nav_about: "About Us",
      nav_articles: "Articles",
      nav_news: "News",
      nav_contact: "Contact Us",
      footer_copy: "© 2026 Sengol (செங்கோல்) E-Magazine"
    }
  };

  renderLayout();

  /* THEME TOGGLE */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  let currentLang = 'ta';
  try { currentLang = localStorage.getItem('sengol_lang') || 'ta'; } catch (e) {}

  function applyTheme(theme) {
    const mode = theme === 'light' ? 'light' : 'dark';
    html.setAttribute('data-theme', mode);
    if (themeIcon && themeLabel) {
      themeIcon.className = mode === 'light' ? 'fas fa-moon' : 'fas fa-sun';
      const dict = baseTranslations[currentLang];
      themeLabel.textContent = mode === 'dark' ? dict.theme_to_light : dict.theme_to_dark;
    }
    try { localStorage.setItem('sengol_theme', mode); } catch (e) {}
  }

  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('sengol_theme') || 'dark'; } catch (e) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* LANGUAGE TOGGLE */
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');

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
    if (langLabel) langLabel.textContent = currentLang === 'ta' ? 'EN' : 'தமிழ்';
    html.setAttribute('lang', currentLang);
    html.setAttribute('data-lang', currentLang);
    try { localStorage.setItem('sengol_lang', currentLang); } catch (e) {}

    // Refresh theme label in active language
    applyTheme(html.getAttribute('data-theme') || 'dark');

    const gInput = document.getElementById('globalSearchInput');
    if (gInput) gInput.placeholder = baseTranslations[currentLang].search_placeholder;
    renderSearchResults(gInput ? gInput.value : '');

    document.dispatchEvent(new CustomEvent('sengol:langchange', { detail: { lang: currentLang } }));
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

  /* SEARCH OVERLAY */
  const SEARCH_INDEX = [
    { url: '/', key: 'nav_home', kw: 'home mugappu quote overview sengol முகப்பு மேற்கோள் அறிமுகம் மின்னிதழ்' },
    { url: '/about', key: 'nav_about', kw: 'about mission purpose editor aasiriyar team bio ஆசிரியர் எங்களைப் பற்றி நோக்கம் குழு' },
    { url: '/articles', key: 'nav_articles', kw: 'articles katturaigal essays editorial society culture கட்டுரைகள் தலையங்கம் சமூகம் பண்பாடு' },
    { url: '/news', key: 'nav_news', kw: 'news seithigal dispatch updates செய்திகள்' },
    { url: '/contact', key: 'nav_contact', kw: 'contact email website instagram name தொடர்பு மின்னஞ்சல் இன்ஸ்டாகிராம் பெயர்' }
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
    const matches = SEARCH_INDEX.filter((item) => {
      const title = (dict[item.key] || '').toLowerCase();
      return title.includes(q) || item.kw.toLowerCase().includes(q);
    });
    if (!matches.length) {
      globalSearchResults.innerHTML = `<p style="padding:1.2rem 0; font-size:0.9rem;">${dict.search_empty}</p>`;
      return;
    }
    globalSearchResults.innerHTML = matches.map((m) => `
      <a href="${m.url}" class="search-result-item">
        <span style="font-size:1.1rem; font-weight:500;">${dict[m.key]}</span>
        <span style="font-size:0.8rem; color:var(--text-muted);">→</span>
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

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'ta' ? 'en' : 'ta');
    });
  }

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
