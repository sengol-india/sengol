/* ============================================================
   SENGOL · Shared Layout, Theme, Language (EN/TA) & Interactions
   ============================================================ */

(function () {
  const CURRENT_PAGE = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function isActive(pages) {
    return pages.includes(CURRENT_PAGE) ? 'active' : '';
  }

  /* 1. RENDER SHARED HEADER, SIDEBAR & FOOTER */
  function renderLayout() {
    const headerTarget = document.getElementById('siteHeader');
    const sidebarTarget = document.getElementById('siteSidebar');
    const footerTarget = document.getElementById('siteFooter');

    if (headerTarget) {
      headerTarget.className = 'site-header';
      headerTarget.innerHTML = `
        <div class="container">
          <nav class="navbar" aria-label="Main navigation">
            <a href="index.html" class="logo" aria-label="Sengol Home">
              <span class="logo-icon">
                <img src="assets/images/logo.png" alt="Sengol Logo">
              </span>
              <span>SENGOL<span>.</span></span>
            </a>

            <div class="nav-links">
              <a href="index.html" class="${isActive(['index.html', ''])}" data-i18n="nav_home">Home</a>

              <div class="nav-item">
                <a href="about.html" class="${isActive(['about.html', 'editor-profile.html', 'editorial-board.html', 'projects.html'])}">
                  <span data-i18n="nav_about">About</span> <i class="fas fa-chevron-down" style="font-size:0.65rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="about.html" data-i18n="nav_about_us">About Us</a>
                  <a href="editor-profile.html" data-i18n="nav_editor">Editor Profile</a>
                  <a href="editorial-board.html" data-i18n="nav_board">Editorial Board</a>
                  <a href="projects.html" data-i18n="nav_projects">Projects & Reports</a>
                </div>
              </div>

              <div class="nav-item">
                <a href="e-paper.html" class="${isActive(['e-paper.html', 'reader.html'])}">
                  <span data-i18n="nav_epaper">E-Paper</span> <i class="fas fa-chevron-down" style="font-size:0.65rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="e-paper.html" data-i18n="nav_archive">All Issues & Archive</a>
                  <a href="reader.html?issue=december-2026" data-i18n="nav_flipbook">Flip-book Reader</a>
                </div>
              </div>

              <div class="nav-item">
                <a href="judgments.html" class="${isActive(['judgments.html', 'human-rights.html', 'acts-rules.html', 'legal-aid.html'])}">
                  <span data-i18n="nav_legal">Legal</span> <i class="fas fa-chevron-down" style="font-size:0.65rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="judgments.html" data-i18n="nav_judgments">Judgments</a>
                  <a href="human-rights.html" data-i18n="nav_rights">Human Rights</a>
                  <a href="acts-rules.html" data-i18n="nav_acts">Acts & Rules</a>
                  <a href="legal-aid.html" data-i18n="nav_legalaid">Legal Aid</a>
                </div>
              </div>

              <div class="nav-item">
                <a href="gallery.html" class="${isActive(['gallery.html', 'ad-tariff.html', 'careers.html', 'donate.html', 'links.html'])}">
                  <span data-i18n="nav_more">More</span> <i class="fas fa-chevron-down" style="font-size:0.65rem"></i>
                </a>
                <div class="nav-dropdown">
                  <a href="gallery.html" data-i18n="nav_gallery">Gallery</a>
                  <a href="ad-tariff.html" data-i18n="nav_ad">AD Tariff</a>
                  <a href="careers.html" data-i18n="nav_careers">Careers</a>
                  <a href="donate.html" data-i18n="nav_donate">Donate</a>
                  <a href="links.html" data-i18n="nav_links">Useful Links</a>
                </div>
              </div>

              <a href="subscribe.html" class="${isActive(['subscribe.html'])}" data-i18n="nav_subscribe">Subscribe</a>
              <a href="contact.html" class="${isActive(['contact.html'])}" data-i18n="nav_contact">Contact</a>
            </div>

            <div class="nav-controls">
              <button class="icon-btn" id="langToggle" title="Translate to Tamil / English">
                <i class="fas fa-language"></i>
                <span id="langLabel">தமிழ்</span>
              </button>
              <button class="icon-btn" id="themeToggle" title="Toggle light/dark theme">
                <i class="fas fa-sun" id="themeIcon"></i>
                <span id="themeLabel">Light</span>
              </button>
              <button class="menu-icon" id="menuOpen" aria-label="Open menu">
                <i class="fas fa-bars"></i>
              </button>
            </div>
          </nav>
        </div>
      `;
    }

    if (sidebarTarget) {
      sidebarTarget.innerHTML = `
        <div class="sidebar-overlay" id="sidebarOverlay"></div>
        <aside class="sidebar" id="sidebar" aria-label="Mobile navigation">
          <div class="sidebar-header">
            <div class="sidebar-title" data-i18n="menu_title">MENU</div>
            <button class="sidebar-close" id="sidebarClose" aria-label="Close menu">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <nav class="sidebar-nav">
            <a href="index.html" class="${isActive(['index.html', ''])}"><i class="fas fa-home"></i> <span data-i18n="nav_home">Home</span></a>
            <a href="e-paper.html" class="${isActive(['e-paper.html'])}"><i class="fas fa-archive"></i> <span data-i18n="nav_archive">All Issues & Archive</span></a>
            <a href="reader.html?issue=december-2026" class="${isActive(['reader.html'])}"><i class="fas fa-book-open"></i> <span data-i18n="nav_flipbook">Flip-book Reader</span></a>
            <a href="judgments.html" class="${isActive(['judgments.html'])}"><i class="fas fa-gavel"></i> <span data-i18n="nav_judgments">Judgments</span></a>
            <a href="human-rights.html" class="${isActive(['human-rights.html'])}"><i class="fas fa-balance-scale"></i> <span data-i18n="nav_rights">Human Rights</span></a>
            <a href="acts-rules.html" class="${isActive(['acts-rules.html'])}"><i class="fas fa-file-contract"></i> <span data-i18n="nav_acts">Acts & Rules</span></a>
            <a href="legal-aid.html" class="${isActive(['legal-aid.html'])}"><i class="fas fa-hands-helping"></i> <span data-i18n="nav_legalaid">Legal Aid</span></a>
            <a href="about.html" class="${isActive(['about.html'])}"><i class="fas fa-info-circle"></i> <span data-i18n="nav_about_us">About Us</span></a>
            <a href="editor-profile.html" class="${isActive(['editor-profile.html'])}"><i class="fas fa-user-tie"></i> <span data-i18n="nav_editor">Editor Profile</span></a>
            <a href="editorial-board.html" class="${isActive(['editorial-board.html'])}"><i class="fas fa-users"></i> <span data-i18n="nav_board">Editorial Board</span></a>
            <a href="projects.html" class="${isActive(['projects.html'])}"><i class="fas fa-project-diagram"></i> <span data-i18n="nav_projects">Projects & Reports</span></a>
            <a href="gallery.html" class="${isActive(['gallery.html'])}"><i class="fas fa-images"></i> <span data-i18n="nav_gallery">Gallery</span></a>
            <a href="ad-tariff.html" class="${isActive(['ad-tariff.html'])}"><i class="fas fa-ad"></i> <span data-i18n="nav_ad">AD Tariff</span></a>
            <a href="careers.html" class="${isActive(['careers.html'])}"><i class="fas fa-briefcase"></i> <span data-i18n="nav_careers">Careers</span></a>
            <a href="donate.html" class="${isActive(['donate.html'])}"><i class="fas fa-heart"></i> <span data-i18n="nav_donate">Donate</span></a>
            <a href="links.html" class="${isActive(['links.html'])}"><i class="fas fa-external-link-alt"></i> <span data-i18n="nav_links">Useful Links</span></a>
            <a href="subscribe.html" class="${isActive(['subscribe.html'])}"><i class="fas fa-envelope-open-text"></i> <span data-i18n="nav_subscribe">Subscribe</span></a>
            <a href="contact.html" class="${isActive(['contact.html'])}"><i class="fas fa-phone-alt"></i> <span data-i18n="nav_contact">Contact</span></a>
          </nav>
          <div class="sidebar-footer" data-i18n="sidebar_footer">Est. 1992 · Chennai, India</div>
        </aside>
      `;
    }

    if (footerTarget) {
      footerTarget.className = 'site-footer';
      footerTarget.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="logo" style="margin-bottom: 1rem;">
                <span class="logo-icon">
                  <img src="assets/images/logo.png" alt="Sengol Logo">
                </span>
                <span>SENGOL<span>.</span></span>
              </div>
              <p style="font-size:0.9rem;" data-i18n="footer_about">The pioneering Tamil monthly journal dedicated to law, justice, human rights, and conflict resolution since October 1992.</p>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_journal">Journal</h4>
              <ul>
                <li><a href="e-paper.html" data-i18n="nav_archive">All Issues & Archive</a></li>
                <li><a href="reader.html?issue=december-2026" data-i18n="nav_flipbook">Flip-book Reader</a></li>
                <li><a href="judgments.html" data-i18n="nav_judgments">Judgments</a></li>
                <li><a href="human-rights.html" data-i18n="nav_rights">Human Rights</a></li>
                <li><a href="acts-rules.html" data-i18n="nav_acts">Acts & Rules</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_org">Institution</h4>
              <ul>
                <li><a href="about.html" data-i18n="nav_about_us">About Us</a></li>
                <li><a href="editor-profile.html" data-i18n="nav_editor">Editor Profile</a></li>
                <li><a href="editorial-board.html" data-i18n="nav_board">Editorial Board</a></li>
                <li><a href="legal-aid.html" data-i18n="nav_legalaid">Legal Aid</a></li>
                <li><a href="projects.html" data-i18n="nav_projects">Projects & Reports</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer_connect">Connect</h4>
              <ul>
                <li><a href="subscribe.html" data-i18n="nav_subscribe">Subscribe</a></li>
                <li><a href="donate.html" data-i18n="nav_donate">Donate</a></li>
                <li><a href="ad-tariff.html" data-i18n="nav_ad">AD Tariff</a></li>
                <li><a href="careers.html" data-i18n="nav_careers">Careers</a></li>
                <li><a href="contact.html" data-i18n="nav_contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <div class="footer-copy" data-i18n="footer_copy">© 2026 SENGOL — ALL RIGHTS RESERVED</div>
            <div class="footer-links">
              <a href="e-paper.html" data-i18n="nav_archive_short">Archive</a>
              <a href="links.html" data-i18n="nav_links">Useful Links</a>
              <a href="privacy.html" data-i18n="footer_privacy">Privacy</a>
              <a href="contact.html" data-i18n="nav_contact">Contact</a>
            </div>
          </div>
        </div>
      `;
    }
  }

  /* 2. TRANSLATION DICTIONARY (EN / TA) */
  const baseTranslations = {
    en: {
      menu_title: "MENU",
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
      menu_title: "பட்டியல்",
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
    localStorage.setItem('sengol-theme', theme);
  }

  const savedTheme = localStorage.getItem('sengol-theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(savedTheme || (prefersLight ? 'light' : 'dark'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* 4. LANGUAGE TOGGLE */
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  let currentLang = localStorage.getItem('sengol-lang') || 'en';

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
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getTranslation(lang, key);
      if (val) el.innerHTML = val;
    });
    if (langLabel) langLabel.textContent = lang === 'en' ? 'தமிழ்' : 'EN';
    document.documentElement.setAttribute('lang', lang === 'ta' ? 'ta' : 'en');
    localStorage.setItem('sengol-lang', lang);
    document.dispatchEvent(new CustomEvent('sengol:langchange', { detail: { lang } }));
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ta' : 'en');
    });
  }

  /* 5. SIDEBAR MENU */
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  /* 6. GENERIC FORM HANDLER (Newsletter, Subscribe, Contact, Donate, Legal Aid) */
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
})();
