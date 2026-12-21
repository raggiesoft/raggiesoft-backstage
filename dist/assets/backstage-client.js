/**
 * @license MIT
 * ============================================================================
 * /assets/backstage-client.js — RaggieSoft Backstage Progressive Controller
 * ============================================================================
 * Orchestrates Web Awesome Pro 3.16.0 interactive components, the Reading
 * Appearance Studio (themes, palettes, and 3-state lighting), Install App
 * progressive prompts, debounced search live-region announcements, the
 * Archival Ledger data grid, Folder Explorer, and Quick View modal.
 * ============================================================================
 */
// Wrap all browser code inside an Immediately Invoked Function Expression (IIFE)
// '(function () { ... })()' so helper variables never leak onto 'window'.
(function () {
  // Allowlists of official Web Awesome Pro 3.16.0 theme and color-palette class suffixes
  var VALID_THEMES = ['default', 'awesome', 'glossy', 'mellow', 'premium'];
  var VALID_PALETTES = ['default', 'elegant', 'natural', 'vogue'];

  // Query <meta name="color-scheme"> and OS dark-mode MediaQueryList once up front
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var mqlDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  // Appearance Studio (<wa-drawer> + <wa-radio-group>) DOM references
  var appearanceBtn = document.getElementById('bs-open-appearance');
  var appearanceDrawer = document.getElementById('bs-appearance-drawer');
  var closeAppearanceBtn = document.getElementById('bs-close-appearance');
  var resetAppearanceBtn = document.getElementById('bs-reset-appearance');
  var schemeRadios = document.getElementById('bs-scheme-radios');
  var themeRadios = document.getElementById('bs-theme-radios');
  var paletteRadios = document.getElementById('bs-palette-radios');
  var systemHint = document.getElementById('bs-system-hint');

  // Wrap localStorage reads/writes in try/catch so strict Safari Private Browsing
  // or blocked third-party storage settings never throw an uncaught SecurityError.
  function safeGetStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      if (val === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, val);
      }
    } catch (e) {}
  }

  function getSystemScheme() {
    return mqlDark && mqlDark.matches ? 'dark' : 'light';
  }

  // Returns 'light', 'dark', or 'system' (when no explicit override is saved)
  function getStoredSchemeMode() {
    var s = safeGetStorage('color-scheme');
    return s === 'light' || s === 'dark' ? s : 'system';
  }

  function getStoredTheme() {
    var t = safeGetStorage('bs-wa-theme');
    return VALID_THEMES.indexOf(t) !== -1 ? t : 'default';
  }

  function getStoredPalette() {
    var p = safeGetStorage('bs-wa-palette');
    return VALID_PALETTES.indexOf(p) !== -1 ? p : 'default';
  }

  /**
   * Applies the active lighting scheme, Web Awesome Pro theme, and color palette
   * to <html> and <meta name="color-scheme"> without touching stored values when
   * reacting to OS preference changes:
   *   1. Updates <meta name="color-scheme"> ('light dark' | 'light' | 'dark') -> drives CSS light-dark()!
   *   2. Updates <html class="wa-theme-<t> wa-palette-<p> [wa-dark]"> -> drives Web Awesome Shadow DOM tokens!
   *   3. Syncs the <wa-radio-group> selected values inside the Appearance Studio drawer.
   */
  function syncAppearanceDom(modeOverride, themeOverride, paletteOverride) {
    var mode = modeOverride || getStoredSchemeMode();
    var theme = themeOverride || getStoredTheme();
    var palette = paletteOverride || getStoredPalette();
    var sys = getSystemScheme();
    var resolved = mode === 'system' ? sys : mode;

    if (metaScheme) {
      metaScheme.content = mode === 'system' ? 'light dark' : mode;
    }

    var root = document.documentElement;
    // Remove only previous wa-theme-*, wa-palette-*, and wa-dark classes via classList
    // so seasonal and PWA classes (rs-holiday-season, is-pwa-standalone) stay intact!
    var existingClasses = Array.prototype.slice.call(root.classList);
    for (var ci = 0; ci < existingClasses.length; ci++) {
      var cn = existingClasses[ci];
      if (cn.indexOf('wa-theme-') === 0 || cn.indexOf('wa-palette-') === 0 || cn === 'wa-dark') {
        root.classList.remove(cn);
      }
    }
    root.classList.add('wa-theme-' + theme);
    root.classList.add('wa-palette-' + palette);
    if (resolved === 'dark') {
      root.classList.add('wa-dark');
    }
    if (root.getAttribute('data-pwa') === 'standalone') {
      root.classList.add('is-pwa-standalone');
    }
    root.setAttribute('data-theme', resolved);

    if (systemHint) {
      systemHint.textContent = sys === 'dark' ? '(Currently Dark)' : '(Currently Light)';
    }
    if (schemeRadios && schemeRadios.value !== mode) {
      schemeRadios.value = mode;
    }
    if (themeRadios && themeRadios.value !== theme) {
      themeRadios.value = theme;
    }
    if (paletteRadios && paletteRadios.value !== palette) {
      paletteRadios.value = palette;
    }
  }

  syncAppearanceDom();

  // React to OS dark/light shifts ONLY when in system mode — never clear a pinned choice
  if (mqlDark && typeof mqlDark.addEventListener === 'function') {
    mqlDark.addEventListener('change', function () {
      syncAppearanceDom();
    });
  }

  // Keep open tabs synchronized when appearance preferences change in another browser tab or via Unified Settings
  window.addEventListener('storage', function (e) {
    if (!e.key || e.key === 'color-scheme' || e.key === 'bs-wa-theme' || e.key === 'bs-wa-palette') {
      syncAppearanceDom();
    }
  });
  window.addEventListener('rs:preferences-change', function () {
    syncAppearanceDom();
  });

  var openAllSettingsBtn = document.getElementById('bs-open-all-settings');
  if (openAllSettingsBtn) {
    openAllSettingsBtn.addEventListener('click', function () {
      if (appearanceDrawer) appearanceDrawer.open = false;
      if (window.RaggieSoftSettings && typeof window.RaggieSoftSettings.openModal === 'function') {
        window.RaggieSoftSettings.openModal({ tab: 'backstage' });
      }
    });
  }

  // Open/close Web Awesome <wa-drawer> by toggling its boolean '.open' property
  if (appearanceBtn && appearanceDrawer) {
    appearanceBtn.addEventListener('click', function () {
      syncAppearanceDom();
      appearanceDrawer.open = true;
    });
  }

  if (closeAppearanceBtn && appearanceDrawer) {
    closeAppearanceBtn.addEventListener('click', function () {
      appearanceDrawer.open = false;
    });
  }

  // Persist user selections from the three <wa-radio-group> controls
  if (schemeRadios) {
    schemeRadios.addEventListener('change', function () {
      var val = schemeRadios.value;
      if (val === 'light' || val === 'dark') {
        safeSetStorage('color-scheme', val);
        syncAppearanceDom(val, null, null);
      } else {
        safeSetStorage('color-scheme', null);
        syncAppearanceDom('system', null, null);
      }
      if (window.RaggieSoftSettings && typeof window.RaggieSoftSettings.set === 'function') {
        window.RaggieSoftSettings.set({ backstage: { colorScheme: (val === 'light' || val === 'dark') ? val : 'system' } });
      }
    });
  }

  if (themeRadios) {
    themeRadios.addEventListener('change', function () {
      var val = VALID_THEMES.indexOf(themeRadios.value) !== -1 ? themeRadios.value : 'default';
      safeSetStorage('bs-wa-theme', val === 'default' ? null : val);
      syncAppearanceDom(null, val, null);
      if (window.RaggieSoftSettings && typeof window.RaggieSoftSettings.set === 'function') {
        window.RaggieSoftSettings.set({ backstage: { visualStyle: val } });
      }
    });
  }

  if (paletteRadios) {
    paletteRadios.addEventListener('change', function () {
      var val = VALID_PALETTES.indexOf(paletteRadios.value) !== -1 ? paletteRadios.value : 'default';
      safeSetStorage('bs-wa-palette', val === 'default' ? null : val);
      syncAppearanceDom(null, null, val);
      if (window.RaggieSoftSettings && typeof window.RaggieSoftSettings.set === 'function') {
        window.RaggieSoftSettings.set({ backstage: { palette: val } });
      }
    });
  }

  if (resetAppearanceBtn) {
    resetAppearanceBtn.addEventListener('click', function () {
      safeSetStorage('color-scheme', null);
      safeSetStorage('bs-wa-theme', null);
      safeSetStorage('bs-wa-palette', null);
      syncAppearanceDom('system', 'default', 'default');
    });
  }

  // ==========================================================================
  // INSTALL APP & CROSS-PWA HANDOFF CONTROLLER
  // ==========================================================================
  var installBtn = document.getElementById('bs-install-app');
  var iosInstallDialog = document.getElementById('bs-ios-install-dialog');
  var closeIosInstallBtn = document.getElementById('bs-close-ios-install');
  var deferredInstallPrompt = null;

  // Detect whether the user is already running inside an installed standalone PWA window
  // across standard CSS display-mode, iOS 'navigator.standalone', or Android TWA referrer.
  var isStandalone =
    (window.matchMedia &&
      window.matchMedia(
        '(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: minimal-ui), (display-mode: fullscreen)'
      ).matches) ||
    window.navigator.standalone === true ||
    (document.referrer && document.referrer.indexOf('android-app://') === 0);

  // Cross-PWA Incoming Link Consumer (Launch Handler API: window.launchQueue):
  // Reuses an already-open RaggieSoft Backstage PWA window when Book Reader or
  // The Listening Room hands off a dossier or collection URL.
  if ('launchQueue' in window && window.launchQueue && typeof window.launchQueue.setConsumer === 'function') {
    window.launchQueue.setConsumer(function (launchParams) {
      if (!launchParams || !launchParams.targetURL) return;
      try {
        var incoming = new URL(launchParams.targetURL, window.location.origin);
        if (incoming.origin !== window.location.origin) return;
        var dest = incoming.pathname + incoming.search + incoming.hash;
        var here = window.location.pathname + window.location.search + window.location.hash;
        if (dest !== here) {
          window.location.assign(dest);
        }
      } catch (e) {}
    });
  }

  // Sibling RaggieSoft PWA Outbound Handoff Enhancer:
  // When running as an installed standalone PWA, stamp target="_blank" rel="noopener"
  // onto sibling PWA links (books.raggiesoft.com, music.raggiesoft.com) across both
  // standard <a> tags and Web Awesome <wa-button href="..."> Shadow DOM controls so
  // Chromium & Android PWA Link Capturing hands them cleanly to the sibling PWA window.
  if (isStandalone) {
    var siblingHosts = { 'books.raggiesoft.com': true, 'music.raggiesoft.com': true };
    var upgradeSiblingControl = function (el) {
      if (!el || typeof el.getAttribute !== 'function') return;
      var rawHref = el.getAttribute('href');
      if (!rawHref) return;
      try {
        var parsed = new URL(rawHref, window.location.href);
        if (parsed.hostname !== window.location.hostname && siblingHosts[parsed.hostname]) {
          el.setAttribute('target', '_blank');
          if ('target' in el) el.target = '_blank';
          var existingRel = (el.getAttribute('rel') || '').trim();
          var relParts = existingRel ? existingRel.split(/\s+/) : [];
          if (relParts.indexOf('noopener') === -1) relParts.push('noopener');
          var nextRel = relParts.join(' ');
          el.setAttribute('rel', nextRel);
          if ('rel' in el) el.rel = nextRel;
        }
      } catch (e) {}
    };

    Array.prototype.slice
      .call(document.querySelectorAll('a[href], wa-button[href]'))
      .forEach(upgradeSiblingControl);

    // 'event.composedPath()' traverses across Shadow DOM boundaries so dynamically rendered
    // '<wa-button>' controls inside '<wa-data-grid>' row details are upgraded right before activation!
    var handleSiblingInteraction = function (event) {
      if (event.defaultPrevented) return;
      var path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      for (var i = 0; i < path.length; i++) {
        var node = path[i];
        if (node && node.nodeType === 1) {
          var tag = node.tagName ? node.tagName.toLowerCase() : '';
          if (tag === 'a' || tag === 'wa-button') {
            upgradeSiblingControl(node);
          }
        }
      }
      var targetNode = event.target && event.target.closest ? event.target.closest('a[href], wa-button[href]') : null;
      if (targetNode) upgradeSiblingControl(targetNode);
    };

    document.addEventListener('pointerdown', handleSiblingInteraction, true);
    document.addEventListener('click', handleSiblingInteraction, true);
  }

  // Detect iOS / iPadOS Safari (including iPadOS desktop-class UA reporting 'MacIntel' + touch points)
  var ua = window.navigator.userAgent || '';
  var isIosSafari =
    (/iPad|iPhone|iPod/.test(ua) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1)) &&
    !/CriOS|FxiOS|EdgiOS/.test(ua);

  // Chromium fires 'beforeinstallprompt' so we can trigger a native one-click install prompt;
  // iOS Safari does not fire 'beforeinstallprompt', so we reveal the button and open the step-by-step <wa-dialog>.
  if (!isStandalone && installBtn) {
    if (isIosSafari) {
      installBtn.hidden = false;
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      installBtn.hidden = false;
    });

    window.addEventListener('appinstalled', function () {
      deferredInstallPrompt = null;
      installBtn.hidden = true;
    });

    installBtn.addEventListener('click', function () {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(function () {
          deferredInstallPrompt = null;
        });
      } else if (iosInstallDialog) {
        iosInstallDialog.open = true;
      }
    });
  }

  if (closeIosInstallBtn && iosInstallDialog) {
    closeIosInstallBtn.addEventListener('click', function () {
      iosInstallDialog.open = false;
    });
  }

  // Header Collections <wa-dropdown> navigation:
  // Web Awesome <wa-dropdown> dispatches custom 'wa-select' with 'e.detail.item.value'
  var navDropdown = document.getElementById('bs-collections-dropdown');
  if (navDropdown) {
    navDropdown.addEventListener('wa-select', function (e) {
      var item = e.detail && e.detail.item;
      var href = item && item.value;
      if (!href) return;
      if (/^https?:\/\//i.test(href)) {
        var extAnchor = document.createElement('a');
        extAnchor.href = href;
        extAnchor.target = '_blank';
        extAnchor.rel = 'noopener';
        extAnchor.style.display = 'none';
        document.body.appendChild(extAnchor);
        extAnchor.click();
        extAnchor.remove();
      } else {
        window.location.href = href;
      }
    });
  }

  // ==========================================================================
  // INSTANT CLIENT-SIDE SEARCH + DEBOUNCED LIVE-REGION ANNOUNCEMENTS
  // ==========================================================================
  // Filtering cards happens synchronously on every keystroke for zero-lag visuals,
  // while updating '#backstage-search-count' ('aria-live="polite"') is debounced by 220ms
  // so screen readers announce the final count cleanly instead of reading partial keystrokes!
  var searchInput = document.getElementById('backstage-search');
  var searchCount = document.getElementById('backstage-search-count');
  var mainTabGroup = document.getElementById('bs-main-tabs');
  var announceTimer = null;

  if (searchInput) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-bs-card]'));
    var runFilter = function (switchToAllTab) {
      var q = String(searchInput.value || '').toLowerCase().trim();
      var visible = 0;
      cards.forEach(function (card) {
        var hay = (card.getAttribute('data-bs-search') || '').toLowerCase();
        var match = !q || hay.indexOf(q) !== -1;
        card.hidden = !match;
        card.style.display = match ? '' : 'none';
        if (match && card.getAttribute('data-bs-primary-card') === 'true') {
          visible++;
        }
      });

      // Automatically switch <wa-tab-group> to the 'All Records' tab when typing a search query
      if (q && switchToAllTab && mainTabGroup && typeof mainTabGroup.show === 'function') {
        mainTabGroup.show('all');
      }

      if (searchCount) {
        clearTimeout(announceTimer);
        announceTimer = setTimeout(function () {
          searchCount.textContent = q
            ? visible + (visible === 1 ? ' matching record' : ' matching records')
            : 'Showing all ' + visible + ' records';
        }, 220);
      }
    };

    searchInput.addEventListener('input', function () {
      runFilter(true);
    });
    // '<wa-input with-clear>' emits 'wa-clear' when the user clicks its built-in clear button
    searchInput.addEventListener('wa-clear', function () {
      searchInput.value = '';
      runFilter(false);
    });

    // Event delegation for popular topic filter chips ('data-bs-filter-term="..."')
    document.addEventListener('click', function (e) {
      var chip = e.target.closest && e.target.closest('[data-bs-filter-term]');
      if (!chip) return;
      var term = chip.getAttribute('data-bs-filter-term') || '';
      searchInput.value = term;
      runFilter(true);
      if (typeof searchInput.focus === 'function') {
        searchInput.focus();
      }
    });
  }

  // Parse embedded archive JSON dataset ('<script id="bs-archive-dataset" type="application/json">')
  // shared by both the '<wa-data-grid>' Archival Ledger and '<wa-tree>' Folder Explorer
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

  // ==========================================================================
  // WEB AWESOME PRO <wa-data-grid> INTERACTIVE ARCHIVAL LEDGER
  // ==========================================================================
  // Rich JavaScript properties like 'columns', 'rowDetail' (a DOM-returning callback),
  // and 'data' are assigned after 'customElements.whenDefined("wa-data-grid")' resolves
  // so the upgraded Web Component class setters receive them cleanly.
  var ledgerGrid = document.getElementById('bs-ledger-grid');
  if (ledgerGrid && archiveRows.length > 0) {
    var initLedger = function () {
      ledgerGrid.columns = [
        {
          id: 'date',
          field: 'date',
          header: 'Story Date',
          label: 'Story Date',
          sortable: true,
          width: 135,
          minWidth: 115
        },
        {
          id: 'title',
          field: 'title',
          header: 'Dossier / Dispatch Title',
          label: 'Dossier / Dispatch Title',
          sortable: true,
          minWidth: 260
        },
        {
          id: 'collection',
          field: 'collection',
          header: 'Collection',
          label: 'Collection',
          sortable: true,
          filterable: true,
          width: 230,
          minWidth: 170
        },
        {
          id: 'origin',
          field: 'origin',
          header: 'In-Universe Source / Location',
          label: 'In-Universe Source / Location',
          sortable: true,
          minWidth: 220
        }
      ];

      // Expandable row detail renderer using safe 'document.createElement' + 'textContent'
      ledgerGrid.rowDetail = function (row) {
        var wrap = document.createElement('div');
        wrap.className = 'bs-grid-detail';

        var summaryP = document.createElement('p');
        summaryP.textContent = row.summary || '';
        wrap.appendChild(summaryP);

        var actions = document.createElement('div');
        actions.className = 'bs-card-actions';

        var openBtn = document.createElement('wa-button');
        openBtn.setAttribute('variant', 'brand');
        openBtn.setAttribute('size', 'small');
        openBtn.setAttribute('href', row.routePath);
        openBtn.textContent = 'Open Full Dossier';
        actions.appendChild(openBtn);

        var quickBtn = document.createElement('wa-button');
        quickBtn.setAttribute('variant', 'neutral');
        quickBtn.setAttribute('appearance', 'outlined');
        quickBtn.setAttribute('size', 'small');
        quickBtn.setAttribute('data-bs-preview-slug', row.slug);
        quickBtn.textContent = 'Quick View';
        actions.appendChild(quickBtn);

        wrap.appendChild(actions);
        return wrap;
      };

      ledgerGrid.data = archiveRows;
    };

    if (window.customElements && window.customElements.whenDefined) {
      window.customElements.whenDefined('wa-data-grid').then(initLedger).catch(initLedger);
    } else {
      initLedger();
    }

    // Wire toolbar buttons to Web Awesome Pro <wa-data-grid> imperative methods:
    //   - 'groupBy': groups rows into collapsible sections by 'collection'
    //   - 'sizeColumnsToFit()': auto-scales column widths to fill container
    //   - 'resetState()': restores default column order, sort, and filters
    //   - 'exportDataAsCsv({ escapeFormulas: true })': exports CSV while neutralizing
    //     spreadsheet formula-injection prefixes ('=', '+', '-', '@')!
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
        if (typeof ledgerGrid.sizeColumnsToFit === 'function') {
          ledgerGrid.sizeColumnsToFit();
        }
      });
    }
    if (resetLedgerBtn) {
      resetLedgerBtn.addEventListener('click', function () {
        ledgerGrid.groupBy = null;
        if (groupToggleBtn) groupToggleBtn.setAttribute('appearance', 'outlined');
        if (typeof ledgerGrid.resetState === 'function') {
          ledgerGrid.resetState();
        }
      });
    }
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', function () {
        if (typeof ledgerGrid.exportDataAsCsv === 'function') {
          ledgerGrid.exportDataAsCsv({
            fileName: 'raggiesoft-backstage-archive.csv',
            includeHeaders: true,
            escapeFormulas: true
          });
        }
      });
    }
  }

  // ==========================================================================
  // WEB AWESOME <wa-tree> HIERARCHICAL FOLDER EXPLORER INSPECTOR
  // ==========================================================================
  // Listens for 'wa-selection-change' on '#bs-archive-tree' and updates the
  // right-hand live inspector card with the selected leaf item's metadata.
  var archiveTree = document.getElementById('bs-archive-tree');
  var treeTitle = document.getElementById('bs-tree-title');
  var treeCollection = document.getElementById('bs-tree-collection');
  var treeDate = document.getElementById('bs-tree-date');
  var treeOrigin = document.getElementById('bs-tree-origin');
  var treeSummary = document.getElementById('bs-tree-summary');
  var treeOpenBtn = document.getElementById('bs-tree-open');
  var treeQuickBtn = document.getElementById('bs-tree-quick');

  function updateTreeInspector(slug) {
    var rec = archiveBySlug[slug];
    if (!rec || !treeTitle) return;
    treeTitle.textContent = rec.title;
    if (treeCollection) treeCollection.textContent = rec.collection;
    if (treeDate) treeDate.textContent = rec.date || 'Archival Record';
    if (treeOrigin) {
      treeOrigin.textContent = rec.origin ? 'Source / Setting: ' + rec.origin : '';
    }
    if (treeSummary) treeSummary.textContent = rec.summary;
    if (treeOpenBtn) treeOpenBtn.setAttribute('href', rec.routePath);
    if (treeQuickBtn) treeQuickBtn.setAttribute('data-bs-preview-slug', rec.slug);
  }

  if (archiveTree) {
    archiveTree.addEventListener('wa-selection-change', function (e) {
      var sel = e.detail && e.detail.selection && e.detail.selection[0];
      if (!sel) return;
      var slug = sel.getAttribute('data-slug');
      if (slug) updateTreeInspector(slug);
    });
  }

  // ==========================================================================
  // QUICK-PREVIEW <wa-dialog> MODAL (CONSUMING STATIC '/api/v1/<slug>.json')
  // ==========================================================================
  // Clicking any button with 'data-bs-preview-slug="<slug>"' opens '#bs-preview-dialog'
  // immediately with '<wa-skeleton effect="sheen">' placeholders, fetches the static
  // JSON payload '/api/v1/<slug>.json', and hydrates the modal (falling back to full
  // page navigation '/<slug>' if the network fetch ever fails).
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

    previewDialog.label = 'Loading Backstage Dossier…';
    if (previewMeta) previewMeta.innerHTML = '';
    if (previewBody) {
      previewBody.innerHTML =
        '<div class="bs-skeleton-stack" aria-busy="true">' +
        '<wa-skeleton effect="sheen"></wa-skeleton>' +
        '<wa-skeleton effect="sheen"></wa-skeleton>' +
        '<wa-skeleton effect="sheen"></wa-skeleton>' +
        '</div>';
    }
    if (previewFullLink) previewFullLink.setAttribute('href', '/' + slug);
    if (previewCopyBtn) {
      previewCopyBtn.setAttribute('value', 'https://backstage.raggiesoft.com/' + slug);
    }

    previewDialog.open = true;

    fetch('/api/v1/' + slug + '.json')
      .then(function (r) {
        if (!r.ok) throw new Error('Failed to load dossier');
        return r.json();
      })
      .then(function (data) {
        previewDialog.label = data.title || 'Backstage Dossier';
        if (previewMeta) {
          previewMeta.innerHTML = '';
          var addPill = function (text, variant) {
            if (!text) return;
            var badge = document.createElement('wa-badge');
            badge.setAttribute('variant', variant || 'neutral');
            badge.setAttribute('appearance', 'filled-outlined');
            badge.setAttribute('pill', '');
            badge.textContent = text;
            previewMeta.appendChild(badge);
          };
          addPill(data.category, 'brand');
          if (data.date) addPill(data.date + (data.time ? ' • ' + data.time : ''), 'neutral');
          if (data.sender) addPill('From: ' + data.sender, 'neutral');
          if (data.location) addPill(data.location, 'neutral');
        }
        if (previewBody) {
          var heroHtml = '';
          if (data.image) {
            var safeSrc = String(data.image).replace(/"/g, '&quot;');
            var safeAlt = String(data.imageAlt || data.title || '').replace(/"/g, '&quot;');
            heroHtml =
              '<figure class="bs-inline-figure" style="margin-block-start:0">' +
              '<img src="' + safeSrc + '" alt="' + safeAlt + '" width="1408" height="768" loading="lazy" class="bs-inline-img" />' +
              '</figure>';
          }
          previewBody.innerHTML = heroHtml + '<div class="bs-article-prose">' + (data.html || '') + '</div>';
        }
        if (previewFullLink && data.slug) {
          previewFullLink.setAttribute('href', '/' + data.slug);
        }
        if (previewCopyBtn && data.canonicalUrl) {
          previewCopyBtn.setAttribute('value', data.canonicalUrl);
        }
      })
      .catch(function () {
        window.location.href = '/' + slug;
      });
  });

  // Register Offline-Capable PWA Service Worker after 'window.load' so initial page paint is never contended
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }

  // ==========================================================================
  // SWITCHABLE UI SHELL (<rs-ui-shell>), SAVED FAVORITES, PORTABLE BACKUP,
  // OFFLINE ARCHIVE SAVE & DESKTOP C++20 WebView2 COMPANION BRIDGE
  // ==========================================================================
  var FAV_STORAGE_KEY = 'rs_backstage_favorites_v1';
  var desktopWv = window.chrome && window.chrome.webview ? window.chrome.webview : null;

  function loadFavorites() {
    try {
      var raw = localStorage.getItem(FAV_STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (x) { return typeof x === 'string' && x.length > 0; }) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites(list) {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
    syncFavoriteButtonsUi();
  }

  function toggleFavoriteSlug(slug) {
    if (!slug) return;
    var clean = String(slug).replace(/^\/+|\/+$/g, '');
    var list = loadFavorites();
    var idx = list.indexOf(clean);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift(clean);
    }
    saveFavorites(list);
    renderVaultFavoritesList();
  }

  function syncFavoriteButtonsUi() {
    var favs = loadFavorites();
    var btns = document.querySelectorAll('[data-bs-fav-slug]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var sl = String(b.getAttribute('data-bs-fav-slug') || '').replace(/^\/+|\/+$/g, '');
      var active = favs.indexOf(sl) >= 0;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      var lbl = b.querySelector('.bs-fav-btn-label');
      if (lbl) lbl.textContent = active ? 'Saved in Favorites' : 'Save to Favorites';
    }
  }

  var vaultDialog = document.getElementById('bs-vault-dialog');
  var vaultFavList = document.getElementById('bs-vault-fav-list');
  var vaultStatusEl = document.getElementById('bs-vault-status');

  function renderVaultFavoritesList() {
    if (!vaultFavList) return;
    var favs = loadFavorites();
    if (favs.length === 0) {
      vaultFavList.innerHTML =
        '<p class="bs-studio-note" style="margin:0;">No saved favorite dossiers yet. Use <strong>Save to Favorites</strong> on any dossier page to pin it here.</p>';
      return;
    }
    var rows = favs.map(function (sl) {
      var rec = archiveBySlug[sl] || { title: sl, routePath: '/' + sl, collection: 'Saved Dossier' };
      var safeT = String(rec.title || sl).replace(/</g, '&lt;');
      var safeC = String(rec.collection || '').replace(/</g, '&lt;');
      var safeHref = String(rec.routePath || ('/' + sl)).replace(/"/g, '&quot;');
      var safeSlug = String(sl).replace(/"/g, '&quot;');
      return (
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.55rem 0.7rem;border:1px solid var(--bs-border,rgba(148,163,184,0.25));border-radius:0.65rem;">' +
        '<div style="min-width:0;">' +
        '<a href="' + safeHref + '" class="bs-link" style="font-weight:700;display:block;">' + safeT + '</a>' +
        '<span style="font-size:0.76rem;opacity:0.75;">' + safeC + '</span>' +
        '</div>' +
        '<wa-button size="small" variant="neutral" appearance="outlined" data-bs-remove-fav="' + safeSlug + '">Remove</wa-button>' +
        '</div>'
      );
    });
    vaultFavList.innerHTML = rows.join('');
  }

  function openVaultModal() {
    renderVaultFavoritesList();
    if (vaultDialog) vaultDialog.open = true;
  }

  function exportBackstageBackup() {
    var payload = {
      schemaVersion: 1,
      app: 'raggiesoft-backstage',
      exportedAt: new Date().toISOString(),
      favoriteSlugs: loadFavorites(),
      appearanceScheme: localStorage.getItem('rs_bs_scheme') || 'system',
      appearanceTheme: localStorage.getItem('rs_bs_theme') || 'default',
      appearancePalette: localStorage.getItem('rs_bs_palette') || 'default',
      lastVisitedPath: window.location.pathname || '/'
    };
    if (desktopWv && typeof desktopWv.postMessage === 'function') {
      try { desktopWv.postMessage({ type: 'MIRROR_BACKSTAGE_BACKUP', backup: payload }); } catch (e) {}
    }
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'raggiesoft-backstage-backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    if (vaultStatusEl) vaultStatusEl.textContent = 'Saved raggiesoft-backstage-backup.json to your downloads.';
  }

  function importBackstageBackupText(rawText) {
    try {
      var doc = JSON.parse(rawText);
      if (!doc || doc.app !== 'raggiesoft-backstage') {
        if (vaultStatusEl) vaultStatusEl.textContent = 'Please select a valid raggiesoft-backstage-backup.json file.';
        return;
      }
      if (Array.isArray(doc.favoriteSlugs)) {
        var merged = loadFavorites();
        doc.favoriteSlugs.forEach(function (s) {
          if (typeof s === 'string' && s && merged.indexOf(s) < 0) merged.push(s);
        });
        saveFavorites(merged);
      }
      if (doc.appearanceScheme) localStorage.setItem('rs_bs_scheme', doc.appearanceScheme);
      if (doc.appearanceTheme) localStorage.setItem('rs_bs_theme', doc.appearanceTheme);
      if (doc.appearancePalette) localStorage.setItem('rs_bs_palette', doc.appearancePalette);
      renderVaultFavoritesList();
      if (vaultStatusEl) vaultStatusEl.textContent = 'Backup restored! Reloading appearance preferences...';
      setTimeout(function () { window.location.reload(); }, 650);
    } catch (e) {
      if (vaultStatusEl) vaultStatusEl.textContent = 'Could not read that backup file.';
    }
  }

  function triggerOfflineArchiveSave() {
    if (desktopWv && typeof desktopWv.postMessage === 'function') {
      if (vaultStatusEl) vaultStatusEl.textContent = 'Saving complete Backstage archive & illustrations on this computer...';
      try { desktopWv.postMessage({ type: 'SAVE_BACKSTAGE_OFFLINE' }); } catch (e) {}
      return;
    }
    if (!('caches' in window)) {
      if (vaultStatusEl) vaultStatusEl.textContent = 'Offline storage is managed automatically by your browser.';
      return;
    }
    if (vaultStatusEl) vaultStatusEl.textContent = 'Saving all Backstage dossiers for offline reading...';
    fetch('/api/v1/index.json')
      .then(function (r) { return r.json(); })
      .then(function (idxData) {
        var rawItems = idxData && idxData.items;
        var records = Array.isArray(rawItems)
          ? rawItems
          : (rawItems && typeof rawItems === 'object' ? Object.keys(rawItems).map(function (k) { return rawItems[k]; }) : []);
        return caches.open('raggiesoft-backstage-offline-user-v1').then(function (cache) {
          var urls = ['/', '/arcs', '/api/v1/index.json', '/api/v1/story-arcs.json'];
          records.forEach(function (it) {
            if (it && it.routePath) urls.push(it.routePath);
            if (it && it.slug) urls.push('/api/v1/' + it.slug + '.json');
          });
          return Promise.all(urls.map(function (u) { return cache.add(u).catch(function () {}); }));
        });
      })
      .then(function () {
        if (vaultStatusEl) vaultStatusEl.textContent = 'Complete Backstage archive saved for offline reading!';
      })
      .catch(function () {
        if (vaultStatusEl) vaultStatusEl.textContent = 'Could not finish offline save. Please check your connection.';
      });
  }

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
    if (openVaultBtn) {
      e.preventDefault();
      openVaultModal();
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
        return;
      }
    }
  });

  var btnExportBk = document.getElementById('bs-vault-export');
  var btnImportBk = document.getElementById('bs-vault-import-btn');
  var fileImportBk = document.getElementById('bs-vault-import-file');
  var btnOfflineBk = document.getElementById('bs-vault-save-offline');
  var btnVaultClose = document.getElementById('bs-vault-close');
  if (btnExportBk) btnExportBk.addEventListener('click', exportBackstageBackup);
  if (btnOfflineBk) btnOfflineBk.addEventListener('click', triggerOfflineArchiveSave);
  if (btnVaultClose && vaultDialog) {
    btnVaultClose.addEventListener('click', function () { vaultDialog.open = false; });
  }
  if (btnImportBk && fileImportBk) {
    btnImportBk.addEventListener('click', function () { fileImportBk.click(); });
    fileImportBk.addEventListener('change', function () {
      var f = fileImportBk.files && fileImportBk.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () { importBackstageBackupText(String(reader.result || '')); };
      reader.readAsText(f);
      fileImportBk.value = '';
    });
  }

  // Bind <rs-ui-shell> Consumer commands
  var shellEl = document.getElementById('rs-backstage-ui-shell');
  if (shellEl) {
    shellEl.addEventListener('rs-shell-command', function (ev) {
      var detail = (ev && ev.detail) || {};
      var cid = detail.id || '';
      if (cid === 'bs-favorites' || cid === 'bs-backup') {
        openVaultModal();
      } else if (cid === 'bs-offline') {
        openVaultModal();
        triggerOfflineArchiveSave();
      } else if (cid === 'bs-appearance') {
        var dr = document.getElementById('bs-appearance-drawer');
        if (dr) dr.open = true;
      } else if (cid === 'bs-search') {
        var sb = document.getElementById('backstage-search');
        if (sb && typeof sb.focus === 'function') {
          sb.focus();
        } else {
          window.location.href = '/#backstage-search';
        }
      } else if (cid === 'bs-install') {
        var inst = document.getElementById('bs-ios-install-dialog');
        if (inst) inst.open = true;
      } else if (cid === 'comp-books' && desktopWv && typeof desktopWv.postMessage === 'function') {
        ev.preventDefault();
        desktopWv.postMessage({ type: 'OPEN_IN_BOOK_READER', bookSlug: '', partPath: '' });
      } else if (cid === 'comp-music' && desktopWv && typeof desktopWv.postMessage === 'function') {
        ev.preventDefault();
        desktopWv.postMessage({ type: 'OPEN_IN_LISTENING_ROOM', artistSlug: '', albumSlug: '', trackSlug: '' });
      }
    });
  }

  syncFavoriteButtonsUi();

  // Multi-Screen <led> Destination Sign Cycling & Unrolling ("||" -> .bs-led-sign-group)
  var bsLedCycleTimer = 0;
  function shouldUnrollBsSigns() {
    var root = document.documentElement;
    if (root.getAttribute('data-rs-unroll-signs') === 'true') return true;
    if (root.getAttribute('data-rs-motion') === 'reduce') return true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return false;
  }
  function syncBsMultiScreenSigns() {
    if (bsLedCycleTimer) {
      clearInterval(bsLedCycleTimer);
      bsLedCycleTimer = 0;
    }
    var groups = document.querySelectorAll('.bs-led-sign-group[data-led-group]');
    if (!groups.length) return;
    var unroll = shouldUnrollBsSigns();
    for (var gi = 0; gi < groups.length; gi++) {
      var g = groups[gi];
      if (unroll) {
        g.classList.remove('is-cycling');
        g.removeAttribute('title');
      } else {
        g.classList.add('is-cycling');
        g.setAttribute('title', 'Tap to switch destination sign screen');
        if (!g.dataset.ledBound) {
          g.dataset.ledBound = '1';
          g.addEventListener('click', function () {
            if (shouldUnrollBsSigns()) return;
            var screens = this.querySelectorAll('.bs-led-sign[data-led-screen]');
            if (screens.length < 2) return;
            var cur = 0;
            for (var s = 0; s < screens.length; s++) {
              if (screens[s].classList.contains('is-active')) cur = s;
              screens[s].classList.remove('is-active');
            }
            screens[(cur + 1) % screens.length].classList.add('is-active');
            this.dataset.pausedUntil = String(Date.now() + 6400);
          });
        }
      }
    }
    if (!unroll) {
      bsLedCycleTimer = setInterval(function () {
        if (shouldUnrollBsSigns()) {
          syncBsMultiScreenSigns();
          return;
        }
        var now = Date.now();
        var live = document.querySelectorAll('.bs-led-sign-group.is-cycling');
        for (var li = 0; li < live.length; li++) {
          var lg = live[li];
          if (lg.matches(':hover') || Number(lg.dataset.pausedUntil || 0) > now) continue;
          var frames = lg.querySelectorAll('.bs-led-sign[data-led-screen]');
          if (frames.length < 2) continue;
          var activeIdx = 0;
          for (var fi = 0; fi < frames.length; fi++) {
            if (frames[fi].classList.contains('is-active')) activeIdx = fi;
            frames[fi].classList.remove('is-active');
          }
          frames[(activeIdx + 1) % frames.length].classList.add('is-active');
        }
      }, 3200);
    }
  }
  syncBsMultiScreenSigns();
  window.addEventListener('rs:preferences-change', syncBsMultiScreenSigns);
  if (window.matchMedia) {
    try { window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', syncBsMultiScreenSigns); } catch (e) {}
  }
  var pvBodyEl = document.getElementById('bs-preview-body');
  if (pvBodyEl && typeof MutationObserver !== 'undefined') {
    new MutationObserver(syncBsMultiScreenSigns).observe(pvBodyEl, { childList: true });
  }

  // Desktop Windows Backstage.exe (WebView2) lifecycle & IPC receiver
  if (desktopWv) {
    var onHostMessage = function (ev) {
      var d = ev && ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'BACKSTAGE_OFFLINE_PROGRESS' && vaultStatusEl) {
        vaultStatusEl.textContent = d.status || '';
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
          type: 'THEME_CHANGED',
          scheme: document.documentElement.classList.contains('wa-dark') ? 'dark' : 'light'
        });
        desktopWv.postMessage({
          type: 'UPDATE_WINDOW_TITLE',
          title: document.title.replace(/\s*[—|-]\s*RaggieSoft Backstage.*$/i, '').trim()
        });
      } catch (e) {}
    }
  }
})();
