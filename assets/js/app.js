/* ============================================================
   SENGOL (செங்கோல்) · Shared Masthead, Search, Sidebar & i18n
   Clean Extensionless URLs · No Language/Theme in Sidebar
   ============================================================ */

(function () {
  const rawSlug = window.location.pathname.replace(/\/+$/, '').split('/').pop() || '';
  const CURRENT_SLUG = rawSlug.replace(/\.html$/i, '').toLowerCase() || 'index';

  function isActive(slugs) {
    return slugs.includes(CURRENT_SLUG) ? 'active' : '';
  }

  const PAGE_INDICATOR_MAP = {
    index: 'nav_home',
    about: 'nav_about_us',
    'editor-profile': 'nav_editor',
    'editorial-board': 'nav_board',
    projects: 'nav_projects',
    'e-paper': 'nav_archive_short',
    reader: 'nav_flipbook',
    judgments: 'nav_judgments',
    'human-rights': 'nav_rights',
    'acts-rules': 'nav_acts',
    'legal-aid': 'nav_legalaid',
    gallery: 'nav_gallery',
    'ad-tariff': 'nav_ad',
    careers: 'nav_careers',
    donate: 'nav_donate',
    links: 'nav_links',
    subscribe: 'nav_subscribe',
    contact: 'nav_contact',
    privacy: 'footer_privacy'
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
            <span data-i18n="meta_issue">E-Magazine • Est. 1992 · Issue 12</span>
            <span id="current-section-indicator" class="meta-strip-active" data-i18n="${PAGE_INDICATOR_MAP[CURRENT_SLUG] || 'nav_home'}">Home</span>
          </div>
        </div>
        <div class="container">
          <nav class="navbar" aria-label="Main navigation">
            <a href="/" class="logo" aria-label="Sengol Home">
              <span class="logo-icon">
                <img src="/assets/images/logo.png" alt="Sengol Logo">
              </span>
              <span class="logo-text">
                <span class="logo-title" data-i18n="brand_title">SENGOL</span>
                <span class="logo-tagline" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
              </span>
            </a>

            <div class="nav-links">
              <a href="/" class="${isActive(['index', ''])}" data-i18n="nav_home">Home</a>

              <div class="nav-item">
                <a href="/about" class="${isActive(['about', 'editor-profile', 'editorial-board', 'projects'])}">
                  <span data-i18n="nav_about">About</span> <i class="fas fa-chevron-down" style="font-size:0.62rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="/about" data-i18n="nav_about_us">About Us</a>
                  <a href="/editor-profile" data-i18n="nav_editor">Editor Profile</a>
                  <a href="/editorial-board" data-i18n="nav_board">Editorial Board</a>
                  <a href="/projects" data-i18n="nav_projects">Projects &amp; Reports</a>
                </div>
              </div>

              <div class="nav-item">
                <a href="/e-paper" class="${isActive(['e-paper', 'reader'])}">
                  <span data-i18n="nav_epaper">E-Paper</span> <i class="fas fa-chevron-down" style="font-size:0.62rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="/e-paper" data-i18n="nav_archive">All Issues &amp; Archive</a>
                  <a href="/reader?issue=december-2026" data-i18n="nav_flipbook">Flip-book Reader</a>
                </div>
              </div>

              <div class="nav-item">
                <a href="/judgments" class="${isActive(['judgments', 'human-rights', 'acts-rules', 'legal-aid'])}">
                  <span data-i18n="nav_legal">Legal</span> <i class="fas fa-chevron-down" style="font-size:0.62rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="/judgments" data-i18n="nav_judgments">Judgments</a>
                  <a href="/human-rights" data-i18n="nav_rights">Human Rights</a>
                  <a href="/acts-rules" data-i18n="nav_acts">Acts &amp; Rules</a>
                  <a href="/legal-aid" data-i18n="nav_legalaid">Legal Aid</a>
                </div>
              </div>

              <div class="nav-item">
                <a href="/gallery" class="${isActive(['gallery', 'ad-tariff', 'careers', 'donate', 'links'])}">
                  <span data-i18n="nav_more">More</span> <i class="fas fa-chevron-down" style="font-size:0.62rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="/gallery" data-i18n="nav_gallery">Gallery</a>
                  <a href="/ad-tariff" data-i18n="nav_ad">AD Tariff</a>
                  <a href="/careers" data-i18n="nav_careers">Careers</a>
                  <a href="/donate" data-i18n="nav_donate">Donate</a>
                  <a href="/links" data-i18n="nav_links">Useful Links</a>
                </div>
              </div>

              <a href="/subscribe" class="${isActive(['subscribe'])}" data-i18n="nav_subscribe">Subscribe</a>
              <a href="/contact" class="${isActive(['contact'])}" data-i18n="nav_contact">Contact</a>
            </div>

            <div class="nav-controls">
              <button class="icon-btn" id="langToggle" type="button" title="Switch Language">
                <i class="fas fa-language"></i>
                <span id="langLabel">தமிழ்</span>
              </button>
              <button class="icon-btn" id="themeToggle" type="button" title="Toggle Theme">
                <i class="fas fa-sun" id="themeIcon"></i>
                <span id="themeLabel">Light</span>
              </button>
              <button class="icon-btn" id="searchOpenBtn" type="button" aria-label="Search" title="Search">
                <i class="fas fa-search"></i>
                <span data-i18n="btn_search">Search</span>
              </button>
              <button class="menu-btn-solid" id="menuOpen" type="button" aria-label="Open menu">
                <i class="fas fa-bars"></i>
                <span data-i18n="btn_menu">Menu</span>
              </button>
            </div>
          </nav>
        </div>
      `;
    }

    if (sidebarTarget) {
      sidebarTarget.innerHTML = `
        <div class="sidebar-overlay" id="sidebarOverlay"></div>
        <aside class="sidebar" id="sidebar" aria-label="Editorial navigation">
          <div>
            <div class="sidebar-header">
              <div>
                <div class="sidebar-title" data-i18n="brand_title">SENGOL</div>
                <div class="sidebar-subtitle" data-i18n="sidebar_index">Publication Index</div>
              </div>
              <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Close menu">
                <i class="fas fa-times"></i> <span data-i18n="btn_close">Close</span>
              </button>
            </div>
            <nav class="sidebar-nav">
              <a href="/" class="${isActive(['index', ''])}"><span class="sidebar-nav-left"><span class="sidebar-num">01</span><span data-i18n="nav_home">Home</span></span><span>→</span></a>
              <a href="/e-paper" class="${isActive(['e-paper'])}"><span class="sidebar-nav-left"><span class="sidebar-num">02</span><span data-i18n="nav_archive">All Issues &amp; Archive</span></span><span>→</span></a>
              <a href="/reader?issue=december-2026" class="${isActive(['reader'])}"><span class="sidebar-nav-left"><span class="sidebar-num">03</span><span data-i18n="nav_flipbook">Flip-book Reader</span></span><span>→</span></a>
              <a href="/judgments" class="${isActive(['judgments'])}"><span class="sidebar-nav-left"><span class="sidebar-num">04</span><span data-i18n="nav_judgments">Judgments</span></span><span>→</span></a>
              <a href="/human-rights" class="${isActive(['human-rights'])}"><span class="sidebar-nav-left"><span class="sidebar-num">05</span><span data-i18n="nav_rights">Human Rights</span></span><span>→</span></a>
              <a href="/acts-rules" class="${isActive(['acts-rules'])}"><span class="sidebar-nav-left"><span class="sidebar-num">06</span><span data-i18n="nav_acts">Acts &amp; Rules</span></span><span>→</span></a>
              <a href="/legal-aid" class="${isActive(['legal-aid'])}"><span class="sidebar-nav-left"><span class="sidebar-num">07</span><span data-i18n="nav_legalaid">Legal Aid</span></span><span>→</span></a>
              <a href="/about" class="${isActive(['about'])}"><span class="sidebar-nav-left"><span class="sidebar-num">08</span><span data-i18n="nav_about_us">About Us</span></span><span>→</span></a>
              <a href="/editor-profile" class="${isActive(['editor-profile'])}"><span class="sidebar-nav-left"><span class="sidebar-num">09</span><span data-i18n="nav_editor">Editor Profile</span></span><span>→</span></a>
              <a href="/editorial-board" class="${isActive(['editorial-board'])}"><span class="sidebar-nav-left"><span class="sidebar-num">10</span><span data-i18n="nav_board">Editorial Board</span></span><span>→</span></a>
              <a href="/projects" class="${isActive(['projects'])}"><span class="sidebar-nav-left"><span class="sidebar-num">11</span><span data-i18n="nav_projects">Projects &amp; Reports</span></span><span>→</span></a>
              <a href="/gallery" class="${isActive(['gallery'])}"><span class="sidebar-nav-left"><span class="sidebar-num">12</span><span data-i18n="nav_gallery">Gallery</span></span><span>→</span></a>
              <a href="/ad-tariff" class="${isActive(['ad-tariff'])}"><span class="sidebar-nav-left"><span class="sidebar-num">13</span><span data-i18n="nav_ad">AD Tariff</span></span><span>→</span></a>
              <a href="/careers" class="${isActive(['careers'])}"><span class="sidebar-nav-left"><span class="sidebar-num">14</span><span data-i18n="nav_careers">Careers</span></span><span>→</span></a>
              <a href="/donate" class="${isActive(['donate'])}"><span class="sidebar-nav-left"><span class="sidebar-num">15</span><span data-i18n="nav_donate">Donate</span></span><span>→</span></a>
              <a href="/links" class="${isActive(['links'])}"><span class="sidebar-nav-left"><span class="sidebar-num">16</span><span data-i18n="nav_links">Useful Links</span></span><span>→</span></a>
              <a href="/subscribe" class="${isActive(['subscribe'])}"><span class="sidebar-nav-left"><span class="sidebar-num">17</span><span data-i18n="nav_subscribe">Subscribe</span></span><span>→</span></a>
              <a href="/contact" class="${isActive(['contact'])}"><span class="sidebar-nav-left"><span class="sidebar-num">18</span><span data-i18n="nav_contact">Contact</span></span><span>→</span></a>
            </nav>
          </div>
          <div class="sidebar-footer">
            <span data-i18n="sidebar_footer">Est. 1992 · Chennai, India</span>
            <span style="color:var(--text);" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
          </div>
        </aside>

        <div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Search Sengol">
          <div class="search-overlay-head">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.74rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--text-muted);" data-i18n="search_header">Sengol • Search</span>
              <button class="btn btn-sm" id="searchCloseBtn" type="button" data-i18n="btn_close_esc">Close [ESC]</button>
            </div>
          </div>
          <div class="search-overlay-body">
            <form id="globalSearchForm" class="search-form-row">
              <input id="globalSearchInput" type="search" class="input-mono" placeholder="Search sections, judgments, acts, e-paper..." autocomplete="off">
              <button type="submit" class="btn btn-solid" data-i18n="btn_search">Search</button>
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
          <div class="footer-grid">
            <div class="footer-col">
              <a href="/" class="logo" style="margin-bottom: 1rem;">
                <span class="logo-icon">
                  <img src="/assets/images/logo.png" alt="Sengol Logo">
                </span>
                <span class="logo-text">
                  <span class="logo-title" data-i18n="brand_title">SENGOL</span>
                  <span class="logo-tagline" data-i18n="brand_tagline">சட்டம் எல்லாவற்றையும் விட மேலானது</span>
                </span>
              </a>
              <p style="font-size:0.9rem;" data-i18n="footer_about">The pioneering Tamil monthly journal dedicated to law, justice, human rights, and conflict resolution since October 1992.</p>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_journal">Journal</h4>
              <ul>
                <li><a href="/e-paper" data-i18n="nav_archive">All Issues &amp; Archive</a></li>
                <li><a href="/reader?issue=december-2026" data-i18n="nav_flipbook">Flip-book Reader</a></li>
                <li><a href="/judgments" data-i18n="nav_judgments">Judgments</a></li>
                <li><a href="/human-rights" data-i18n="nav_rights">Human Rights</a></li>
                <li><a href="/acts-rules" data-i18n="nav_acts">Acts &amp; Rules</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_org">Institution</h4>
              <ul>
                <li><a href="/about" data-i18n="nav_about_us">About Us</a></li>
                <li><a href="/editor-profile" data-i18n="nav_editor">Editor Profile</a></li>
                <li><a href="/editorial-board" data-i18n="nav_board">Editorial Board</a></li>
                <li><a href="/legal-aid" data-i18n="nav_legalaid">Legal Aid</a></li>
                <li><a href="/projects" data-i18n="nav_projects">Projects &amp; Reports</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_connect">Connect</h4>
              <ul>
                <li><a href="/subscribe" data-i18n="nav_subscribe">Subscribe</a></li>
                <li><a href="/donate" data-i18n="nav_donate">Donate</a></li>
                <li><a href="/ad-tariff" data-i18n="nav_ad">AD Tariff</a></li>
                <li><a href="/careers" data-i18n="nav_careers">Careers</a></li>
                <li><a href="/contact" data-i18n="nav_contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <div class="footer-copy" data-i18n="footer_copy">© 2026 SENGOL — ALL RIGHTS RESERVED</div>
            <div class="footer-links">
              <a href="/e-paper" data-i18n="nav_archive_short">Archive</a>
              <a href="/links" data-i18n="nav_links">Useful Links</a>
              <a href="/privacy" data-i18n="footer_privacy">Privacy</a>
              <a href="/contact" data-i18n="nav_contact">Contact</a>
            </div>
          </div>
        </div>
      `;
    }
  }

  /* 2. TRANSLATION DICTIONARY (EN / TA) */
  const baseTranslations = {
    en: {
      brand_title: "SENGOL",
      brand_tagline: "சட்டம் எல்லாவற்றையும் விட மேலானது",
      meta_issue: "E-Magazine • Est. 1992 · Issue 12",
      sidebar_index: "Publication Index",
      btn_search: "Search",
      btn_menu: "Menu",
      btn_close: "Close",
      btn_close_esc: "Close [ESC]",
      search_header: "Sengol • Search",
      search_placeholder: "Search sections, judgments, acts, e-paper...",
      search_hint: "Type a keyword to jump to any section (e.g., Judgments, Reader, Subscribe, Legal Aid).",
      search_empty: "No matching sections found.",
      nav_home: "Home",
      nav_about: "About",
      nav_about_us: "About Us",
      nav_editor: "Editor Profile",
      nav_board: "Editorial Board",
      nav_projects: "Projects & Reports",
      nav_epaper: "E-Paper",
      nav_archive: "All Issues & Archive",
      nav_archive_short: "Archive",
      nav_flipbook: "Flip-book Reader",
      nav_legal: "Legal",
      nav_judgments: "Judgments",
      nav_rights: "Human Rights",
      nav_acts: "Acts & Rules",
      nav_legalaid: "Legal Aid",
      nav_more: "More",
      nav_gallery: "Gallery",
      nav_ad: "AD Tariff",
      nav_careers: "Careers",
      nav_donate: "Donate",
      nav_links: "Useful Links",
      nav_subscribe: "Subscribe",
      nav_contact: "Contact",
      sidebar_footer: "Est. 1992 · Chennai, India",
      footer_about: "The pioneering Tamil monthly journal dedicated to law, justice, human rights, and conflict resolution since October 1992.",
      footer_journal: "Journal",
      footer_org: "Institution",
      footer_connect: "Connect",
      footer_copy: "© 2026 SENGOL — ALL RIGHTS RESERVED",
      footer_privacy: "Privacy",
      award: "State Award Recipient",
      flip: "Flip through this issue",
      countries: "8+ Countries in circulation"
    },
    ta: {
      brand_title: "செங்கோல்",
      brand_tagline: "சட்டம் எல்லாவற்றையும் விட மேலானது",
      meta_issue: "மின்னிதழ் • நிறுவப்பட்டது 1992 · இதழ் 12",
      sidebar_index: "பொருளடக்கம்",
      btn_search: "தேடுக",
      btn_menu: "பட்டியல்",
      btn_close: "மூடு",
      btn_close_esc: "மூடு [ESC]",
      search_header: "செங்கோல் • தேடுக",
      search_placeholder: "பகுதிகள், தீர்ப்புகள், சட்டங்கள், மின்னிதழ்...",
      search_hint: "விரைவாகச் செல்ல ஒரு வார்த்தையை உள்ளிடவும் (எ.கா: தீர்ப்புகள், சந்தா, சட்ட உதவி).",
      search_empty: "பொருத்தமான பகுதிகள் எதுவும் கிடைக்கவில்லை.",
      nav_home: "முகப்பு",
      nav_about: "எங்களைப் பற்றி",
      nav_about_us: "நிறுவனம் பற்றி",
      nav_editor: "ஆசிரியர் சுயவிவரம்",
      nav_board: "ஆசிரியர் குழு",
      nav_projects: "திட்டங்கள் & அறிக்கைகள்",
      nav_epaper: "மின்-இதழ்",
      nav_archive: "அனைத்து இதழ்கள் & காப்பகம்",
      nav_archive_short: "காப்பகம்",
      nav_flipbook: "புத்தகப் பார்வை",
      nav_legal: "சட்டம்",
      nav_judgments: "தீர்ப்புகள்",
      nav_rights: "மனித உரிமைகள்",
      nav_acts: "சட்டங்கள் & விதிகள்",
      nav_legalaid: "சட்ட உதவி",
      nav_more: "மேலும்",
      nav_gallery: "புகைப்படத் தொகுப்பு",
      nav_ad: "விளம்பர கட்டணம்",
      nav_careers: "வேலைவாய்ப்பு",
      nav_donate: "நன்கொடை",
      nav_links: "பயனுள்ள இணைப்புகள்",
      nav_subscribe: "சந்தா",
      nav_contact: "தொடர்பு",
      sidebar_footer: "நிறுவப்பட்டது 1992 · சென்னை, இந்தியா",
      footer_about: "அக்டோபர் 1992 முதல் சட்டம், நீதி, மனித உரிமைகள் மற்றும் சச்சரவு தீர்வுக்காக அர்ப்பணிக்கப்பட்ட முன்னோடி தமிழ் மாதாந்திர இதழ்.",
      footer_journal: "இதழ்",
      footer_org: "நிறுவனம்",
      footer_connect: "தொடர்பு",
      footer_copy: "© 2026 செங்கோல் — அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை",
      footer_privacy: "தனியுரிமை",
      award: "மாநில விருது பெற்றது",
      flip: "இந்த இதழைப் புரட்டிப் பாருங்கள்",
      countries: "8+ நாடுகளில் விநியோகம்"
    }
  };

  renderLayout();

  /* 3. THEME TOGGLE */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (themeIcon && themeLabel) {
      if (theme === 'light') {
        themeIcon.className = 'fas fa-moon';
        themeLabel.textContent = 'Dark';
      } else {
        themeIcon.className = 'fas fa-sun';
        themeLabel.textContent = 'Light';
      }
    }
    try { localStorage.setItem('sengol-theme', theme); } catch (e) {}
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('sengol-theme'); } catch (e) {}
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(savedTheme || (prefersLight ? 'light' : 'dark'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* 4. LANGUAGE TOGGLE */
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  let currentLang = 'en';
  try { currentLang = localStorage.getItem('sengol-lang') || 'en'; } catch (e) {}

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
    currentLang = lang === 'ta' ? 'ta' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getTranslation(currentLang, key);
      if (val) el.innerHTML = val;
    });
    if (langLabel) langLabel.textContent = currentLang === 'en' ? 'தமிழ்' : 'EN';
    html.setAttribute('lang', currentLang);
    html.setAttribute('data-lang', currentLang);
    try { localStorage.setItem('sengol-lang', currentLang); } catch (e) {}

    const gInput = document.getElementById('globalSearchInput');
    if (gInput) gInput.placeholder = baseTranslations[currentLang].search_placeholder;
    renderSearchResults(gInput ? gInput.value : '');

    document.dispatchEvent(new CustomEvent('sengol:langchange', { detail: { lang: currentLang } }));
  }

  /* 5. SIDEBAR DRAWER */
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

  /* 6. FULL-SCREEN SEARCH OVERLAY */
  const SEARCH_INDEX = [
    { url: '/', key: 'nav_home', kw: 'home mugappu quote sengol முகப்பு மேற்கோள்' },
    { url: '/e-paper', key: 'nav_archive', kw: 'e-paper archive issues monthly மின்னிதழ் காப்பகம் இதழ்கள்' },
    { url: '/reader?issue=december-2026', key: 'nav_flipbook', kw: 'flip-book reader magazine புத்தகப் பார்வை வாசிப்பாளர்' },
    { url: '/judgments', key: 'nav_judgments', kw: 'judgments supreme court high court madras தீர்ப்புகள் உச்ச நீதிமன்றம்' },
    { url: '/human-rights', key: 'nav_rights', kw: 'human rights liberties labour மனித உரிமைகள்' },
    { url: '/acts-rules', key: 'nav_acts', kw: 'acts rules bnss bsa mediation சட்டங்கள் விதிகள்' },
    { url: '/legal-aid', key: 'nav_legalaid', kw: 'legal aid nalsa helpline 15100 சட்ட உதவி' },
    { url: '/about', key: 'nav_about_us', kw: 'about us mission 1992 museum theatre எங்களைப் பற்றி' },
    { url: '/editor-profile', key: 'nav_editor', kw: 'editor profile founder ஆசிரியர் சுயவிவரம்' },
    { url: '/editorial-board', key: 'nav_board', kw: 'editorial board team ஆசிரியர் குழு' },
    { url: '/projects', key: 'nav_projects', kw: 'projects reports lexicon camps திட்டங்கள் அறிக்கைகள்' },
    { url: '/gallery', key: 'nav_gallery', kw: 'gallery photos awards புகைப்படத் தொகுப்பு' },
    { url: '/ad-tariff', key: 'nav_ad', kw: 'ad tariff advertisement rates விளம்பர கட்டணம்' },
    { url: '/careers', key: 'nav_careers', kw: 'careers jobs internship வேலைவாய்ப்பு' },
    { url: '/donate', key: 'nav_donate', kw: 'donate support contribution நன்கொடை' },
    { url: '/links', key: 'nav_links', kw: 'useful links sci ecourts indiacode இணைப்புகள்' },
    { url: '/subscribe', key: 'nav_subscribe', kw: 'subscribe print magazine yearly life patron சந்தா' },
    { url: '/contact', key: 'nav_contact', kw: 'contact email chennai office தொடர்பு மின்னஞ்சல்' },
    { url: '/privacy', key: 'footer_privacy', kw: 'privacy policy disclaimer தனியுரிமை' }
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
      applyLanguage(currentLang === 'en' ? 'ta' : 'en');
    });
  }

  applyLanguage(currentLang);

  /* 7. GENERIC FORM HANDLER */
  document.querySelectorAll('form[data-sengol-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback') || form.parentElement.querySelector('.form-feedback');
      if (feedback) {
        const msgEn = form.getAttribute('data-msg-en') || 'Thank you. Your submission has been recorded.';
        const msgTa = form.getAttribute('data-msg-ta') || 'நன்றி. உங்கள் பதிவு பெறப்பட்டது.';
        feedback.textContent = currentLang === 'ta' ? msgTa : msgEn;
        feedback.classList.add('show');
      }
      form.reset();
    });
  });

  /* 8. MODERN CLIPBOARD COPY HELPER */
  window.sengolCopyText = function (text, feedbackEl) {
    const done = (ok) => {
      if (!feedbackEl) return;
      feedbackEl.textContent = ok
        ? (currentLang === 'ta' ? 'மின்னஞ்சல் முகவரி நகலெடுக்கப்பட்டது.' : 'Copied to clipboard.')
        : (currentLang === 'ta' ? 'நகலெடுக்க முடியவில்லை.' : 'Unable to copy.');
      setTimeout(() => { feedbackEl.textContent = ''; }, 3000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true)).catch(() => done(false));
    } else {
      done(false);
    }
  };
})();
