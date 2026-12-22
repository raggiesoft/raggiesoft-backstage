/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/lib/client.mjs (RaggieSoft Backstage)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS MODULE BUILDS):
 *   Generates `/assets/backstage-client.js`, the progressive browser controller
 *   shared across `https://backstage.raggiesoft.com`, installed PWAs, and
 *   Windows `Backstage.exe` (`WebView2`).
 *
 * WHAT INTERACTIVE FEATURES IT ORCHESTRATES:
 *   1. **6 Reading Palettes + 6 Accessible Fonts + Text Size (`Appearance Studio`)**:
 *      Synchronizes `System`, `Daylight`, `Sepia`, `Sepia Auto`, `Night`, and
 *      `Warm Night` plus `Georgia`, `Lora`, `System Sans`, `Inter`,
 *      `Atkinson Hyperlegible`, and `OpenDyslexic` (matching Book Reader 1:1:1!)
 *      alongside Web Awesome Pro visual styles.
 *   2. **Collapsible Flush-Left Navigation Rail (`[` Keyboard Shortcut)**:
 *      Lets readers hide or restore the left sidebar anytime (persisted across
 *      page loads, ignoring `[` keypresses when typing inside search boxes).
 *   3. **Chapter-Anchored Spoiler Shield**:
 *      - Keeps `Mid-Story` and `Late Story` plot summaries veiled by default.
 *      - Supports 1-click per-card `"Reveal Summary"` buttons.
 *      - Supports per-book `"I've Finished This Book — Show All Summaries"`
 *        switches (`rs_bs_finished_books_v1`) and global Spoiler Shield toggles.
 *   4. **Continue Exploring & Return-to-Chapter Round-Trip Bar**:
 *      - Remembers the last opened bonus feature so `/` offers a warm 1-click
 *        "Continue Exploring" card to returning readers.
 *      - Detects `?return=...` or `?from=book` query parameters when arriving
 *        from RaggieSoft Book Reader and renders a `"← Return to Your Chapter"` pill.
 *   5. **Full-Screen Lightbox Zoom (`#bs-lightbox-dialog`)**:
 *      Clicking any hero or inline `16:9` illustration opens an accessible
 *      high-resolution inspection modal.
 *   6. **Dedicated `/search`, `/favorites`, and `/stats` Page Hydration**:
 *      Hydrates live spoiler-safe filtering on `/search`, saved favorites &
 *      portable backup (`raggiesoft-backstage-backup.json`) on `/favorites`,
 *      and Web Awesome Pro `<wa-data-grid>` + `<wa-tree>` on `/stats`.
 * ============================================================================
 */

/**
 * Emits `/assets/backstage-client.js`.
 * @returns {string}
 */
export function buildBackstageClientJs() {
  return `/**
 * @license MIT
 * ============================================================================
 * /assets/backstage-client.js — RaggieSoft Backstage Progressive Controller
 * ============================================================================
 */
(function () {
  var VALID_SCHEMES = ['system', 'light', 'sepia', 'sepia-system', 'dark', 'dark-sepia'];
  var VALID_FONTS = ['georgia', 'lora', 'system', 'inter', 'atkinson', 'opendyslexic'];
  var VALID_THEMES = ['default', 'awesome', 'glossy', 'mellow', 'premium'];
  var VALID_PALETTES = ['default', 'elegant', 'natural', 'vogue'];

  var FAV_STORAGE_KEY = 'rs_backstage_favorites_v1';
  var FINISHED_BOOKS_KEY = 'rs_bs_finished_books_v1';
  var SPOILER_SHIELD_KEY = 'rs_bs_spoiler_shield';
  var SIDEBAR_KEY = 'rs_bs_sidebar_collapsed';
  var LAST_READ_KEY = 'rs_bs_last_dossier_v1';

  var desktopWv = window.chrome && window.chrome.webview ? window.chrome.webview : null;
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var mqlDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      if (val === null) localStorage.removeItem(key);
      else localStorage.setItem(key, val);
    } catch (e) {}
  }

  function safeJsonArray(key) {
    try {
      var raw = safeGet(key);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  // ==========================================================================
  // 1. APPEARANCE, 6 READING PALETTES & 6 ACCESSIBLE TYPEFACES
  // ==========================================================================
  function getSystemScheme() {
    return mqlDark && mqlDark.matches ? 'dark' : 'light';
  }

  function getStoredScheme() {
    var s = safeGet('color-scheme');
    return VALID_SCHEMES.indexOf(s) !== -1 ? s : 'system';
  }

  function getStoredFont() {
    var f = safeGet('rs_bs_font');
    return VALID_FONTS.indexOf(f) !== -1 ? f : 'georgia';
  }

  function getStoredFontSize() {
    var n = Number(safeGet('rs_bs_font_px') || 17);
    return n >= 14 && n <= 26 ? n : 17;
  }

  function getStoredTheme() {
    var t = safeGet('bs-wa-theme');
    return VALID_THEMES.indexOf(t) !== -1 ? t : 'default';
  }

  function getStoredPalette() {
    var p = safeGet('bs-wa-palette');
    return VALID_PALETTES.indexOf(p) !== -1 ? p : 'default';
  }

  function syncAppearanceDom() {
    var mode = getStoredScheme();
    var font = getStoredFont();
    var fontPx = getStoredFontSize();
    var theme = getStoredTheme();
    var palette = getStoredPalette();
    var sys = getSystemScheme();

    var isDark = false;
    var readingPalette = 'standard';
    if (mode === 'dark') {
      isDark = true;
    } else if (mode === 'dark-sepia') {
      isDark = true;
      readingPalette = 'dark-sepia';
    } else if (mode === 'sepia') {
      isDark = false;
      readingPalette = 'sepia';
    } else if (mode === 'sepia-system') {
      isDark = sys === 'dark';
      readingPalette = isDark ? 'dark-sepia' : 'sepia';
    } else if (mode === 'light') {
      isDark = false;
    } else {
      isDark = sys === 'dark';
    }

    if (metaScheme) {
      metaScheme.content = mode === 'system' ? 'light dark' : (isDark ? 'dark' : 'light');
    }

    var root = document.documentElement;
    var existing = Array.prototype.slice.call(root.classList);
    for (var i = 0; i < existing.length; i++) {
      var cn = existing[i];
      if (cn.indexOf('wa-theme-') === 0 || cn.indexOf('wa-palette-') === 0 || cn === 'wa-dark') {
        root.classList.remove(cn);
      }
    }
    root.classList.add('wa-theme-' + theme);
    root.classList.add('wa-palette-' + palette);
    if (isDark) root.classList.add('wa-dark');
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    root.setAttribute('data-bs-reading-palette', readingPalette);
    root.setAttribute('data-bs-font', font);
    root.style.setProperty('--bs-reading-size', (fontPx / 16).toFixed(3) + 'rem');

    var schemeRadios = document.getElementById('bs-scheme-radios');
    var fontSelect = document.getElementById('bs-font-select');
    var sizeRange = document.getElementById('bs-size-range');
    var sizeLabel = document.getElementById('bs-size-value');
    var themeRadios = document.getElementById('bs-theme-radios');
    var paletteRadios = document.getElementById('bs-palette-radios');

    if (schemeRadios && schemeRadios.value !== mode) schemeRadios.value = mode;
    if (fontSelect && fontSelect.value !== font) fontSelect.value = font;
    if (sizeRange && String(sizeRange.value) !== String(fontPx)) sizeRange.value = String(fontPx);
    if (sizeLabel) sizeLabel.textContent = fontPx + ' px';
    if (themeRadios && themeRadios.value !== theme) themeRadios.value = theme;
    if (paletteRadios && paletteRadios.value !== palette) paletteRadios.value = palette;

    if (desktopWv && typeof desktopWv.postMessage === 'function') {
      try {
        desktopWv.postMessage({ type: 'THEME_CHANGED', scheme: isDark ? 'dark' : 'light' });
      } catch (e) {}
    }
  }

  syncAppearanceDom();
  if (mqlDark && typeof mqlDark.addEventListener === 'function') {
    mqlDark.addEventListener('change', syncAppearanceDom);
  }

  var appearanceDrawer = document.getElementById('bs-appearance-drawer');
  document.addEventListener('click', function (e) {
    var openAppBtn = e.target.closest && e.target.closest('[data-bs-open-appearance], #bs-open-appearance');
    if (openAppBtn && appearanceDrawer) {
      e.preventDefault();
      syncAppearanceDom();
      appearanceDrawer.open = true;
    }
  });

  var closeAppearanceBtn = document.getElementById('bs-close-appearance');
  if (closeAppearanceBtn && appearanceDrawer) {
    closeAppearanceBtn.addEventListener('click', function () {
      appearanceDrawer.open = false;
    });
  }

  var schemeRadiosEl = document.getElementById('bs-scheme-radios');
  if (schemeRadiosEl) {
    schemeRadiosEl.addEventListener('change', function () {
      var val = VALID_SCHEMES.indexOf(schemeRadiosEl.value) !== -1 ? schemeRadiosEl.value : 'system';
      safeSet('color-scheme', val === 'system' ? null : val);
      syncAppearanceDom();
    });
  }

  var fontSelectEl = document.getElementById('bs-font-select');
  if (fontSelectEl) {
    fontSelectEl.addEventListener('change', function () {
      var val = VALID_FONTS.indexOf(fontSelectEl.value) !== -1 ? fontSelectEl.value : 'georgia';
      safeSet('rs_bs_font', val);
      syncAppearanceDom();
    });
  }

  var sizeRangeEl = document.getElementById('bs-size-range');
  if (sizeRangeEl) {
    sizeRangeEl.addEventListener('input', function () {
      var val = Math.max(14, Math.min(26, Number(sizeRangeEl.value || 17)));
      safeSet('rs_bs_font_px', String(val));
      syncAppearanceDom();
    });
  }

  var themeRadiosEl = document.getElementById('bs-theme-radios');
  if (themeRadiosEl) {
    themeRadiosEl.addEventListener('change', function () {
      var val = VALID_THEMES.indexOf(themeRadiosEl.value) !== -1 ? themeRadiosEl.value : 'default';
      safeSet('bs-wa-theme', val === 'default' ? null : val);
      syncAppearanceDom();
    });
  }

  var paletteRadiosEl = document.getElementById('bs-palette-radios');
  if (paletteRadiosEl) {
    paletteRadiosEl.addEventListener('change', function () {
      var val = VALID_PALETTES.indexOf(paletteRadiosEl.value) !== -1 ? paletteRadiosEl.value : 'default';
      safeSet('bs-wa-palette', val === 'default' ? null : val);
      syncAppearanceDom();
    });
  }

  var resetAppearanceBtn = document.getElementById('bs-reset-appearance');
  if (resetAppearanceBtn) {
    resetAppearanceBtn.addEventListener('click', function () {
      safeSet('color-scheme', null);
      safeSet('rs_bs_font', null);
      safeSet('rs_bs_font_px', null);
      safeSet('bs-wa-theme', null);
      safeSet('bs-wa-palette', null);
      syncAppearanceDom();
    });
  }

  var openAllSettingsBtn = document.getElementById('bs-open-all-settings');
  if (openAllSettingsBtn) {
    openAllSettingsBtn.addEventListener('click', function () {
      if (appearanceDrawer) appearanceDrawer.open = false;
      if (window.RaggieSoftSettings && typeof window.RaggieSoftSettings.openModal === 'function') {
        window.RaggieSoftSettings.openModal({ tab: 'backstage' });
      }
    });
  }

  // ==========================================================================
  // 2. COLLAPSIBLE FLUSH-LEFT SIDEBAR ('[' KEYBOARD SHORTCUT & BUTTONS)
  // ==========================================================================
  function isSidebarCollapsed() {
    return safeGet(SIDEBAR_KEY) === '1';
  }

  function applySidebarState(collapsed) {
    safeSet(SIDEBAR_KEY, collapsed ? '1' : null);
    if (collapsed) {
      document.documentElement.setAttribute('data-bs-sidebar', 'collapsed');
    } else {
      document.documentElement.removeAttribute('data-bs-sidebar');
    }
  }

  applySidebarState(isSidebarCollapsed());

  document.addEventListener('click', function (e) {
    var toggleSidebar = e.target.closest && e.target.closest('[data-bs-toggle-sidebar]');
    if (toggleSidebar) {
      e.preventDefault();
      applySidebarState(!isSidebarCollapsed());
      return;
    }

    // Offline-safe fallback for mobile hamburger toggle (< 768px) when raggiesoft-network.js is offline
    var mobBtn = e.target.closest && e.target.closest('[data-rs-mobile-toggle]');
    if (mobBtn) {
      var prevExp = mobBtn.getAttribute('aria-expanded');
      setTimeout(function () {
        if (mobBtn.getAttribute('aria-expanded') === prevExp) {
          var panel = document.getElementById('header-navigation-panel');
          if (!panel) return;
          var nextOpen = !panel.classList.contains('is-open');
          panel.classList.toggle('is-open', nextOpen);
          mobBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        }
      }, 0);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '[' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'wa-input' || (e.target && e.target.isContentEditable)) {
        return;
      }
      e.preventDefault();
      applySidebarState(!isSidebarCollapsed());
    }
  });

  // ==========================================================================
  // 3. CHAPTER-ANCHORED SPOILER SHIELD (PER-CARD, PER-BOOK & GLOBAL)
  // ==========================================================================
  function getFinishedBooks() {
    return safeJsonArray(FINISHED_BOOKS_KEY);
  }

  function isBookMarkedFinished(bookSlug) {
    if (!bookSlug) return false;
    return getFinishedBooks().indexOf(bookSlug) !== -1;
  }

  function toggleBookFinished(bookSlug, finished) {
    if (!bookSlug) return;
    var list = getFinishedBooks();
    var idx = list.indexOf(bookSlug);
    if (finished && idx === -1) list.push(bookSlug);
    if (!finished && idx !== -1) list.splice(idx, 1);
    safeSet(FINISHED_BOOKS_KEY, JSON.stringify(list));
    syncSpoilerShieldDom();
  }

  function isGlobalSpoilerShieldOff() {
    return safeGet(SPOILER_SHIELD_KEY) === 'off';
  }

  function setGlobalSpoilerShieldOff(isOff) {
    safeSet(SPOILER_SHIELD_KEY, isOff ? 'off' : null);
    syncSpoilerShieldDom();
  }

  function syncSpoilerShieldDom() {
    var globalOff = isGlobalSpoilerShieldOff();
    if (globalOff) {
      document.documentElement.setAttribute('data-bs-spoiler-shield', 'off');
    } else {
      document.documentElement.removeAttribute('data-bs-spoiler-shield');
    }

    var finished = getFinishedBooks();
    var cards = document.querySelectorAll('[data-bs-card]');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var bSlug = c.getAttribute('data-bs-book') || '';
      var manual = c.getAttribute('data-bs-manual-unveil') === 'true';
      if (manual || (bSlug && finished.indexOf(bSlug) !== -1)) {
        c.setAttribute('data-bs-unveiled', 'true');
      } else {
        c.removeAttribute('data-bs-unveiled');
      }
    }

    var bookSwitches = document.querySelectorAll('[data-bs-finish-book-switch]');
    for (var j = 0; j < bookSwitches.length; j++) {
      var sw = bookSwitches[j];
      var slug = sw.getAttribute('data-bs-finish-book-switch') || '';
      var done = isBookMarkedFinished(slug);
      sw.checked = done;
      if (done) sw.setAttribute('checked', '');
      else sw.removeAttribute('checked');
    }

    var globalSwitches = document.querySelectorAll('[data-bs-global-spoiler-switch]');
    for (var k = 0; k < globalSwitches.length; k++) {
      var gsw = globalSwitches[k];
      var shieldOn = !globalOff;
      gsw.checked = shieldOn;
    }
  }

  syncSpoilerShieldDom();

  document.addEventListener('click', function (e) {
    var revealBtn = e.target.closest && e.target.closest('[data-bs-reveal-card]');
    if (revealBtn) {
      e.preventDefault();
      var parentCard = revealBtn.closest('[data-bs-card]');
      if (parentCard) {
        parentCard.setAttribute('data-bs-manual-unveil', 'true');
        parentCard.setAttribute('data-bs-unveiled', 'true');
      }
    }
  });

  document.addEventListener('change', function (e) {
    var target = e.target;
    if (!target || typeof target.getAttribute !== 'function') return;
    var bookSlug = target.getAttribute('data-bs-finish-book-switch');
    if (bookSlug) {
      toggleBookFinished(bookSlug, Boolean(target.checked));
      return;
    }
    if (target.hasAttribute('data-bs-global-spoiler-switch')) {
      setGlobalSpoilerShieldOff(!target.checked);
    }
  });

  // ==========================================================================
  // 4. CONTINUE EXPLORING & RETURN-TO-CHAPTER ROUND-TRIP CONTEXT
  // ==========================================================================
  var activeArticleMeta = document.getElementById('bs-current-dossier-meta');
  if (activeArticleMeta) {
    try {
      var curMeta = JSON.parse(activeArticleMeta.textContent || '{}');
      if (curMeta && curMeta.slug && !curMeta.isCollectionHub) {
        safeSet(
          LAST_READ_KEY,
          JSON.stringify({
            slug: curMeta.slug,
            routePath: curMeta.routePath || '/' + curMeta.slug,
            title: curMeta.title || curMeta.slug,
            collection: curMeta.collection || 'RaggieSoft Backstage',
            savedAt: new Date().toISOString()
          })
        );
      }
    } catch (e) {}
  }

  var homeContinueBox = document.getElementById('bs-home-continue');
  if (homeContinueBox) {
    try {
      var lastRaw = safeGet(LAST_READ_KEY);
      var lastObj = lastRaw ? JSON.parse(lastRaw) : null;
      if (lastObj && lastObj.routePath && lastObj.title) {
        var titleLink = document.getElementById('bs-home-continue-title');
        var kickerEl = document.getElementById('bs-home-continue-kicker');
        var btnEl = document.getElementById('bs-home-continue-btn');
        if (titleLink) {
          titleLink.textContent = lastObj.title;
          titleLink.setAttribute('href', lastObj.routePath);
        }
        if (kickerEl) kickerEl.textContent = 'Continue Exploring • ' + (lastObj.collection || 'Backstage');
        if (btnEl) btnEl.setAttribute('href', lastObj.routePath);
        homeContinueBox.hidden = false;
      }
    } catch (e) {}
  }

  // Detect ?return=<booksUrl> when arriving from RaggieSoft Book Reader
  try {
    var sp = new URLSearchParams(window.location.search || '');
    var retParam = sp.get('return') || sp.get('returnUrl') || '';
    var returnBar = document.getElementById('bs-return-chapter-bar');
    var returnBtn = document.getElementById('bs-return-chapter-btn');
    if (retParam && returnBar && returnBtn) {
      var safeRet = '';
      if (retParam.indexOf('/') === 0) {
        safeRet = 'https://books.raggiesoft.com' + retParam;
      } else if (/^https:\\/\\/(?:books|music)\\.raggiesoft\\.com\\//i.test(retParam)) {
        safeRet = retParam;
      }
      if (safeRet) {
        returnBtn.setAttribute('href', safeRet);
        returnBar.hidden = false;
      }
    }
  } catch (e) {}

  // ==========================================================================
  // 5. FULL-SCREEN LIGHTBOX ZOOM FOR HERO & INLINE ILLUSTRATIONS
  // ==========================================================================
  var lightboxDialog = document.getElementById('bs-lightbox-dialog');
  var lightboxImg = document.getElementById('bs-lightbox-img');
  var lightboxCap = document.getElementById('bs-lightbox-caption');
  var lightboxClose = document.getElementById('bs-lightbox-close');

  if (lightboxClose && lightboxDialog) {
    lightboxClose.addEventListener('click', function () {
      lightboxDialog.open = false;
    });
  }

  function openLightboxTrigger(trig) {
    if (!trig || !lightboxDialog || !lightboxImg) return;
    var src = trig.getAttribute('data-bs-lightbox-src') || '';
    var alt = trig.getAttribute('data-bs-lightbox-alt') || '';
    if (!src) return;
    lightboxImg.setAttribute('src', src);
    lightboxImg.setAttribute('alt', alt);
    if (lightboxCap) lightboxCap.textContent = alt;
    lightboxDialog.open = true;
  }

  document.addEventListener('click', function (e) {
    var trig = e.target.closest && e.target.closest('[data-bs-lightbox-src]');
    if (!trig) return;
    e.preventDefault();
    openLightboxTrigger(trig);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var trig = e.target && e.target.closest && e.target.closest('[data-bs-lightbox-src]');
    if (!trig) return;
    e.preventDefault();
    openLightboxTrigger(trig);
  });

  // ==========================================================================
  // 6. SAVED FAVORITES, OFFLINE ARCHIVE SAVER & PORTABLE BACKUP
  // ==========================================================================
  var archiveDataEl = document.getElementById('bs-archive-dataset');
  var archiveRows = [];
  if (archiveDataEl) {
    try {
      archiveRows = JSON.parse(archiveDataEl.textContent || '[]');
    } catch (e) {
      archiveRows = [];
    }
  }
  var archiveBySlug = {};
  archiveRows.forEach(function (r) {
    archiveBySlug[r.slug] = r;
  });

  function loadFavorites() {
    return safeJsonArray(FAV_STORAGE_KEY).filter(function (x) {
      return typeof x === 'string' && x.length > 0;
    });
  }

  function saveFavorites(list) {
    safeSet(FAV_STORAGE_KEY, JSON.stringify(list));
    syncFavoriteButtonsUi();
    renderFavoritesContainers();
  }

  function toggleFavoriteSlug(slug) {
    if (!slug) return;
    var clean = String(slug).replace(/^\\/+|\\/+$/g, '');
    var list = loadFavorites();
    var idx = list.indexOf(clean);
    if (idx >= 0) list.splice(idx, 1);
    else list.unshift(clean);
    saveFavorites(list);
  }

  function syncFavoriteButtonsUi() {
    var favs = loadFavorites();
    var btns = document.querySelectorAll('[data-bs-fav-slug]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var sl = String(b.getAttribute('data-bs-fav-slug') || '').replace(/^\\/+|\\/+$/g, '');
      var active = favs.indexOf(sl) >= 0;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      var lbl = b.querySelector('.bs-fav-btn-label');
      if (lbl) lbl.textContent = active ? 'Saved in Favorites' : 'Save to Favorites';
    }
    var railBadges = document.querySelectorAll('[data-bs-fav-count]');
    for (var j = 0; j < railBadges.length; j++) {
      railBadges[j].textContent = favs.length > 0 ? String(favs.length) : '';
    }
  }

  function renderFavoritesContainers() {
    var containers = document.querySelectorAll('[data-bs-favorites-list]');
    if (!containers.length) return;
    var favs = loadFavorites();
    for (var c = 0; c < containers.length; c++) {
      var el = containers[c];
      if (favs.length === 0) {
        el.innerHTML =
          '<p class="bs-studio-note">You have not saved any favorite bonus scenes or world guides yet. Select <strong>Save to Favorites</strong> on any item to pin it here for quick reading.</p>';
        continue;
      }
      var rowsHtml = favs
        .map(function (sl) {
          var rec = archiveBySlug[sl] || { title: sl, routePath: '/' + sl, collection: 'Saved Bonus Item', formatLabel: '' };
          var safeT = String(rec.title || sl).replace(/</g, '&lt;');
          var safeC = String(rec.collection || '').replace(/</g, '&lt;');
          var safeF = String(rec.formatLabel || '').replace(/</g, '&lt;');
          var safeHref = String(rec.routePath || '/' + sl).replace(/"/g, '&quot;');
          var safeSlug = String(sl).replace(/"/g, '&quot;');
          return (
            '<div class="bs-arc-stop-card" style="padding:0.85rem 1rem;">' +
            '<div style="min-width:0;flex:1;">' +
            '<a href="' + safeHref + '" class="bs-link" style="font-weight:800;font-size:1rem;display:block;">' + safeT + '</a>' +
            '<span style="font-size:0.82rem;color:var(--bs-muted);">' + safeC + (safeF ? ' • ' + safeF : '') + '</span>' +
            '</div>' +
            '<div class="bs-card-actions">' +
            '<wa-button size="small" variant="brand" href="' + safeHref + '">Open</wa-button>' +
            '<wa-button size="small" variant="neutral" appearance="outlined" data-bs-remove-fav="' + safeSlug + '">Remove</wa-button>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');
      el.innerHTML = rowsHtml;
    }
  }

  function setBackupStatus(msg) {
    var els = document.querySelectorAll('[data-bs-backup-status], #bs-vault-status');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = msg;
    }
  }

  function exportBackstageBackup() {
    var payload = {
      schemaVersion: 1,
      app: 'raggiesoft-backstage',
      exportedAt: new Date().toISOString(),
      favoriteSlugs: loadFavorites(),
      finishedBooks: getFinishedBooks(),
      appearanceScheme: getStoredScheme(),
      appearanceTheme: getStoredTheme(),
      appearancePalette: getStoredPalette(),
      fontChoice: getStoredFont(),
      fontSizePx: getStoredFontSize(),
      lastVisitedPath: window.location.pathname || '/'
    };
    if (desktopWv && typeof desktopWv.postMessage === 'function') {
      try {
        desktopWv.postMessage({ type: 'MIRROR_BACKSTAGE_BACKUP', backup: payload });
      } catch (e) {}
    }
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'raggiesoft-backstage-backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    setBackupStatus('Saved raggiesoft-backstage-backup.json to your downloads.');
  }

  function importBackstageBackupText(rawText) {
    try {
      var doc = JSON.parse(rawText);
      if (!doc || doc.app !== 'raggiesoft-backstage') {
        setBackupStatus('Please select a valid raggiesoft-backstage-backup.json file.');
        return;
      }
      if (Array.isArray(doc.favoriteSlugs)) {
        var merged = loadFavorites();
        doc.favoriteSlugs.forEach(function (s) {
          if (typeof s === 'string' && s && merged.indexOf(s) < 0) merged.push(s);
        });
        saveFavorites(merged);
      }
      if (Array.isArray(doc.finishedBooks)) {
        safeSet(FINISHED_BOOKS_KEY, JSON.stringify(doc.finishedBooks));
      }
      if (doc.appearanceScheme) safeSet('color-scheme', doc.appearanceScheme === 'system' ? null : doc.appearanceScheme);
      if (doc.appearanceTheme) safeSet('bs-wa-theme', doc.appearanceTheme === 'default' ? null : doc.appearanceTheme);
      if (doc.appearancePalette) safeSet('bs-wa-palette', doc.appearancePalette === 'default' ? null : doc.appearancePalette);
      if (doc.fontChoice) safeSet('rs_bs_font', doc.fontChoice);
      if (doc.fontSizePx) safeSet('rs_bs_font_px', String(doc.fontSizePx));
      syncAppearanceDom();
      syncSpoilerShieldDom();
      renderFavoritesContainers();
      setBackupStatus('Backup restored cleanly!');
    } catch (e) {
      setBackupStatus('Could not read that backup file.');
    }
  }

  function triggerOfflineArchiveSave() {
    if (desktopWv && typeof desktopWv.postMessage === 'function') {
      setBackupStatus('Saving complete Backstage archive and illustrations on this computer…');
      try {
        desktopWv.postMessage({ type: 'SAVE_BACKSTAGE_OFFLINE' });
      } catch (e) {}
      return;
    }
    if (!('caches' in window)) {
      setBackupStatus('Offline storage is managed automatically by your browser.');
      return;
    }
    setBackupStatus('Saving all Backstage pages and bonus scenes for offline reading…');
    fetch('/api/v1/index.json')
      .then(function (r) {
        return r.json();
      })
      .then(function (idxData) {
        var rawItems = idxData && idxData.items;
        var records = Array.isArray(rawItems)
          ? rawItems
          : rawItems && typeof rawItems === 'object'
            ? Object.keys(rawItems).map(function (k) {
                return rawItems[k];
              })
            : [];
        return caches.open('raggiesoft-backstage-offline-user-v2').then(function (cache) {
          var urls = [
            '/',
            '/books',
            '/arcs',
            '/music',
            '/worlds',
            '/favorites',
            '/search',
            '/stats',
            '/api/v1/index.json',
            '/api/v1/story-arcs.json'
          ];
          records.forEach(function (it) {
            if (it && it.slug) {
              urls.push('/' + it.slug);
              urls.push('/api/v1/' + it.slug + '.json');
            }
          });
          return Promise.all(
            urls.map(function (u) {
              return cache.add(u).catch(function () {});
            })
          );
        });
      })
      .then(function () {
        setBackupStatus('Complete Backstage archive saved for offline reading!');
      })
      .catch(function () {
        setBackupStatus('Could not finish offline save. Please check your connection.');
      });
  }

  var vaultDialog = document.getElementById('bs-vault-dialog');
  document.addEventListener('click', function (e) {
    var favBtn = e.target.closest && e.target.closest('[data-bs-fav-slug]');
    if (favBtn) {
      e.preventDefault();
      toggleFavoriteSlug(favBtn.getAttribute('data-bs-fav-slug'));
      return;
    }
    var remBtn = e.target.closest && e.target.closest('[data-bs-remove-fav]');
    if (remBtn) {
      e.preventDefault();
      toggleFavoriteSlug(remBtn.getAttribute('data-bs-remove-fav'));
      return;
    }
    var openVaultBtn = e.target.closest && e.target.closest('[data-bs-open-vault]');
    if (openVaultBtn && vaultDialog) {
      e.preventDefault();
      renderFavoritesContainers();
      vaultDialog.open = true;
      return;
    }
    var expBtn = e.target.closest && e.target.closest('[data-bs-export-backup], #bs-vault-export');
    if (expBtn) {
      e.preventDefault();
      exportBackstageBackup();
      return;
    }
    var offBtn = e.target.closest && e.target.closest('[data-bs-save-offline], #bs-vault-save-offline');
    if (offBtn) {
      e.preventDefault();
      triggerOfflineArchiveSave();
      return;
    }
    var impTrigger = e.target.closest && e.target.closest('[data-bs-import-backup-trigger], #bs-vault-import-btn');
    if (impTrigger) {
      e.preventDefault();
      var fileInp = document.getElementById('bs-vault-import-file');
      if (fileInp) fileInp.click();
      return;
    }
    var compLink = e.target.closest && e.target.closest('[data-bs-companion]');
    if (compLink && desktopWv && typeof desktopWv.postMessage === 'function') {
      var targetProp = compLink.getAttribute('data-bs-companion');
      var subSlug = compLink.getAttribute('data-bs-companion-slug') || '';
      if (targetProp === 'books') {
        e.preventDefault();
        desktopWv.postMessage({ type: 'OPEN_IN_BOOK_READER', bookSlug: subSlug, partPath: '' });
        return;
      }
      if (targetProp === 'music') {
        e.preventDefault();
        var segs = subSlug.split('/').filter(Boolean);
        desktopWv.postMessage({
          type: 'OPEN_IN_LISTENING_ROOM',
          artistSlug: segs[0] || '',
          albumSlug: segs[1] || '',
          trackSlug: segs[2] || ''
        });
      }
    }
  });

  var fileImportInput = document.getElementById('bs-vault-import-file');
  if (fileImportInput) {
    fileImportInput.addEventListener('change', function () {
      var f = fileImportInput.files && fileImportInput.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        importBackstageBackupText(String(reader.result || ''));
      };
      reader.readAsText(f);
      fileImportInput.value = '';
    });
  }

  var btnVaultClose = document.getElementById('bs-vault-close');
  if (btnVaultClose && vaultDialog) {
    btnVaultClose.addEventListener('click', function () {
      vaultDialog.open = false;
    });
  }

  syncFavoriteButtonsUi();
  renderFavoritesContainers();

  // ==========================================================================
  // 7. DEDICATED /SEARCH SPOILER-SAFE FILTER CONTROLLER
  // ==========================================================================
  var searchPageInput = document.getElementById('bs-search-page-input');
  var searchBookSelect = document.getElementById('bs-search-book-filter');
  var searchFormatSelect = document.getElementById('bs-search-format-filter');
  var searchCountEl = document.getElementById('bs-search-results-count');

  if (searchPageInput) {
    try {
      var qInit = new URLSearchParams(window.location.search || '').get('q') || '';
      if (qInit) searchPageInput.value = qInit;
      var bInit = new URLSearchParams(window.location.search || '').get('book') || '';
      if (bInit && searchBookSelect) searchBookSelect.value = bInit;
      var fInit = new URLSearchParams(window.location.search || '').get('format') || '';
      if (fInit && searchFormatSelect) searchFormatSelect.value = fInit;
    } catch (e) {}

    var searchCards = Array.prototype.slice.call(document.querySelectorAll('[data-bs-search-card]'));
    var runSearchPageFilter = function () {
      var q = String(searchPageInput.value || '').toLowerCase().trim();
      var bVal = searchBookSelect ? String(searchBookSelect.value || '') : '';
      var fVal = searchFormatSelect ? String(searchFormatSelect.value || '') : '';
      var visible = 0;

      searchCards.forEach(function (card) {
        var hay = (card.getAttribute('data-bs-search') || '').toLowerCase();
        var cBook = card.getAttribute('data-bs-book') || '';
        var cFmt = card.getAttribute('data-bs-format') || '';
        var okQ = !q || hay.indexOf(q) !== -1;
        var okB = !bVal || cBook === bVal;
        var okF = !fVal || cFmt === fVal;
        var show = okQ && okB && okF;
        card.hidden = !show;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      if (searchCountEl) {
        searchCountEl.textContent =
          visible + (visible === 1 ? ' matching bonus item' : ' matching bonus items');
      }
    };

    searchPageInput.addEventListener('input', runSearchPageFilter);
    searchPageInput.addEventListener('wa-clear', function () {
      searchPageInput.value = '';
      runSearchPageFilter();
    });
    if (searchBookSelect) searchBookSelect.addEventListener('change', runSearchPageFilter);
    if (searchFormatSelect) searchFormatSelect.addEventListener('change', runSearchPageFilter);
    setTimeout(runSearchPageFilter, 0);
  }

  // ==========================================================================
  // 8. DEDICATED /STATS WEB AWESOME PRO <wa-data-grid> & <wa-tree> HYDRATION
  // ==========================================================================
  var ledgerGrid = document.getElementById('bs-ledger-grid');
  if (ledgerGrid && archiveRows.length > 0) {
    var initLedger = function () {
      ledgerGrid.columns = [
        { id: 'date', field: 'date', header: 'Story Date', label: 'Story Date', sortable: true, width: 130, minWidth: 110 },
        { id: 'title', field: 'title', header: 'Title', label: 'Title', sortable: true, minWidth: 250 },
        { id: 'collection', field: 'collection', header: 'Book / World', label: 'Book / World', sortable: true, filterable: true, width: 215, minWidth: 160 },
        { id: 'formatLabel', field: 'formatLabel', header: 'Format', label: 'Format', sortable: true, filterable: true, width: 160, minWidth: 130 },
        { id: 'readAfterLabel', field: 'readAfterLabel', header: 'Reading Spot', label: 'Reading Spot', sortable: true, minWidth: 185 }
      ];
      ledgerGrid.rowDetail = function (row) {
        var wrap = document.createElement('div');
        wrap.style.padding = '0.85rem 1rem';
        var p = document.createElement('p');
        p.style.margin = '0 0 0.6rem';
        p.textContent = row.summary || '';
        wrap.appendChild(p);
        var btn = document.createElement('wa-button');
        btn.setAttribute('variant', 'brand');
        btn.setAttribute('size', 'small');
        btn.setAttribute('href', row.routePath);
        btn.textContent = 'Open Item';
        wrap.appendChild(btn);
        return wrap;
      };
      ledgerGrid.data = archiveRows;
    };

    if (window.customElements && window.customElements.whenDefined) {
      window.customElements.whenDefined('wa-data-grid').then(initLedger).catch(initLedger);
    } else {
      initLedger();
    }

    var groupToggleBtn = document.getElementById('bs-ledger-group');
    var fitColsBtn = document.getElementById('bs-ledger-fit');
    var resetLedgerBtn = document.getElementById('bs-ledger-reset');
    var exportCsvBtn = document.getElementById('bs-ledger-csv');

    if (groupToggleBtn) {
      groupToggleBtn.addEventListener('click', function () {
        var grouped = Boolean(ledgerGrid.groupBy);
        ledgerGrid.groupBy = grouped ? null : 'collection';
        groupToggleBtn.setAttribute('appearance', grouped ? 'outlined' : 'accent');
      });
    }
    if (fitColsBtn) {
      fitColsBtn.addEventListener('click', function () {
        if (typeof ledgerGrid.sizeColumnsToFit === 'function') ledgerGrid.sizeColumnsToFit();
      });
    }
    if (resetLedgerBtn) {
      resetLedgerBtn.addEventListener('click', function () {
        ledgerGrid.groupBy = null;
        if (groupToggleBtn) groupToggleBtn.setAttribute('appearance', 'outlined');
        if (typeof ledgerGrid.resetState === 'function') ledgerGrid.resetState();
      });
    }
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', function () {
        if (typeof ledgerGrid.exportDataAsCsv === 'function') {
          ledgerGrid.exportDataAsCsv({
            fileName: 'raggiesoft-backstage-index.csv',
            includeHeaders: true,
            escapeFormulas: true
          });
        }
      });
    }
  }

  var archiveTree = document.getElementById('bs-archive-tree');
  if (archiveTree) {
    archiveTree.addEventListener('wa-selection-change', function (e) {
      var sel = e.detail && e.detail.selection && e.detail.selection[0];
      if (!sel) return;
      var slug = sel.getAttribute('data-slug');
      var rec = slug && archiveBySlug[slug];
      if (!rec) return;
      var tTitle = document.getElementById('bs-tree-title');
      var tCol = document.getElementById('bs-tree-collection');
      var tDate = document.getElementById('bs-tree-date');
      var tSum = document.getElementById('bs-tree-summary');
      var tOpen = document.getElementById('bs-tree-open');
      if (tTitle) tTitle.textContent = rec.title;
      if (tCol) tCol.textContent = rec.collection;
      if (tDate) tDate.textContent = rec.readAfterLabel || rec.date || 'Bonus Item';
      if (tSum) tSum.textContent = rec.summary;
      if (tOpen) tOpen.setAttribute('href', rec.routePath);
    });
  }

  // ==========================================================================
  // 9. QUICK VIEW MODAL, <rs-ui-shell> BRIDGE, LED SIGNS, & PWA SERVICE WORKER
  // ==========================================================================
  var previewDialog = document.getElementById('bs-preview-dialog');
  var previewMeta = document.getElementById('bs-preview-meta');
  var previewBody = document.getElementById('bs-preview-body');
  var previewFullLink = document.getElementById('bs-preview-full-link');
  var previewCopyBtn = document.getElementById('bs-preview-copy');
  var previewClose = document.getElementById('bs-preview-close');

  if (previewDialog && previewClose) {
    previewClose.addEventListener('click', function () {
      previewDialog.open = false;
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-bs-preview-slug]');
    if (!btn || !previewDialog) return;
    e.preventDefault();
    var slug = btn.getAttribute('data-bs-preview-slug');
    if (!slug) return;
    previewDialog.label = 'Opening Bonus Feature…';
    if (previewMeta) previewMeta.innerHTML = '';
    if (previewBody) {
      previewBody.innerHTML = '<wa-skeleton effect="sheen"></wa-skeleton><wa-skeleton effect="sheen"></wa-skeleton>';
    }
    if (previewFullLink) previewFullLink.setAttribute('href', '/' + slug);
    if (previewCopyBtn) previewCopyBtn.setAttribute('value', 'https://backstage.raggiesoft.com/' + slug);
    previewDialog.open = true;

    fetch('/api/v1/' + slug + '.json')
      .then(function (r) {
        if (!r.ok) throw new Error('Not found');
        return r.json();
      })
      .then(function (data) {
        previewDialog.label = data.title || 'Backstage';
        if (previewBody) {
          previewBody.innerHTML = '<div class="bs-article-prose">' + (data.html || '') + '</div>';
        }
      })
      .catch(function () {
        window.location.href = '/' + slug;
      });
  });

  // Wire <rs-ui-shell> Consumer commands
  var shellEl = document.getElementById('rs-backstage-ui-shell');
  if (shellEl) {
    shellEl.addEventListener('rs-shell-command', function (ev) {
      var detail = (ev && ev.detail) || {};
      var cid = detail.id || '';
      if (cid === 'bs-appearance') {
        if (appearanceDrawer) appearanceDrawer.open = true;
      } else if (cid === 'bs-toggle-sidebar') {
        applySidebarState(!isSidebarCollapsed());
      } else if (cid === 'bs-offline') {
        if (vaultDialog) vaultDialog.open = true;
        triggerOfflineArchiveSave();
      } else if (cid === 'bs-install') {
        var inst = document.getElementById('bs-ios-install-dialog');
        if (inst) inst.open = true;
      } else if (cid === 'bs-about') {
        var aboutDlg = document.getElementById('bs-about-dialog');
        if (aboutDlg) aboutDlg.open = true;
      } else if (cid === 'comp-books' && desktopWv && typeof desktopWv.postMessage === 'function') {
        ev.preventDefault();
        desktopWv.postMessage({ type: 'OPEN_IN_BOOK_READER', bookSlug: '', partPath: '' });
      } else if (cid === 'comp-music' && desktopWv && typeof desktopWv.postMessage === 'function') {
        ev.preventDefault();
        desktopWv.postMessage({ type: 'OPEN_IN_LISTENING_ROOM', artistSlug: '', albumSlug: '', trackSlug: '' });
      }
    });
  }

  var closeIosBtn = document.getElementById('bs-close-ios-install');
  var iosDlg = document.getElementById('bs-ios-install-dialog');
  if (closeIosBtn && iosDlg) {
    closeIosBtn.addEventListener('click', function () {
      iosDlg.open = false;
    });
  }

  var closeAboutBtn = document.getElementById('bs-close-about');
  var aboutDialogEl = document.getElementById('bs-about-dialog');
  if (closeAboutBtn && aboutDialogEl) {
    closeAboutBtn.addEventListener('click', function () {
      aboutDialogEl.open = false;
    });
  }

  // Multi-frame transit <led> sign cycling (pauses automatically when prefers-reduced-motion is active)
  var ledTimer = 0;
  function syncLedSigns() {
    if (ledTimer) clearInterval(ledTimer);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var groups = document.querySelectorAll('.bs-led-sign-group[data-led-group]');
    for (var i = 0; i < groups.length; i++) {
      if (reduce) groups[i].classList.remove('is-cycling');
      else groups[i].classList.add('is-cycling');
    }
    if (!reduce && groups.length > 0) {
      ledTimer = setInterval(function () {
        var live = document.querySelectorAll('.bs-led-sign-group.is-cycling');
        for (var j = 0; j < live.length; j++) {
          var frames = live[j].querySelectorAll('.bs-led-sign[data-led-screen]');
          if (frames.length < 2) continue;
          var cur = 0;
          for (var k = 0; k < frames.length; k++) {
            if (frames[k].classList.contains('is-active')) cur = k;
            frames[k].classList.remove('is-active');
          }
          frames[(cur + 1) % frames.length].classList.add('is-active');
        }
      }, 3200);
    }
  }
  syncLedSigns();

  // Desktop Windows Backstage.exe (WebView2) lifecycle notifications
  if (desktopWv) {
    var onHostMessage = function (ev) {
      var d = ev && ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'BACKSTAGE_OFFLINE_PROGRESS') {
        setBackupStatus(d.status || '');
      } else if (d.type === 'NAVIGATE_BACKSTAGE' && d.path) {
        window.location.href = d.path;
      }
    };
    window.addEventListener('message', onHostMessage);
    if (typeof desktopWv.addEventListener === 'function') {
      desktopWv.addEventListener('message', onHostMessage);
    }
    if (typeof desktopWv.postMessage === 'function') {
      try {
        desktopWv.postMessage({ type: 'WEB_READY' });
        desktopWv.postMessage({
          type: 'UPDATE_WINDOW_TITLE',
          title: document.title.replace(/\\s*[—|-]\\s*RaggieSoft Backstage.*$/i, '').trim()
        });
      } catch (e) {}
    }
  }

  // Register PWA Service Worker (/sw.js) on HTTPS / localhost
  if ('serviceWorker' in navigator && !desktopWv && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
`;
}
