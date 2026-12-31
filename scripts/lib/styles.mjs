/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/lib/styles.mjs (RaggieSoft Backstage)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS MODULE BUILDS):
 *   Generates `/assets/backstage.css`, the complete layered stylesheet for
 *   **RaggieSoft Backstage** (`https://backstage.raggiesoft.com`), Windows
 *   `Backstage.exe` (`WebView2`), and installed Safari/Chromium PWAs.
 *
 * KEY ARCHITECTURAL & CSS PROBLEMS SOLVED IN THIS FILE:
 *   1. **Full-Width `<rs-ui-shell>` Top Bar inside `<wa-page slot="header">`**:
 *      Web Awesome's `<wa-page>` styles its internal `header` Shadow Part as a
 *      flex row (`display: flex`). Previously, putting `container-type: inline-size`
 *      directly on `.bs-header` without `flex: 1 1 100%` caused CSS Size Containment
 *      to collapse `<rs-ui-shell>` to half the window width on macOS! Giving
 *      `.bs-header` `flex: 1 1 100%; inline-size: 100%;` without size containment
 *      guarantees edge-to-edge full-width rendering across every OS window.
 *
 *   2. **Flush-Left Collapsible Navigation Sidebar (`left: 0`)**:
 *      Overrides `wa-page.bs-page::part(body)` to `max-inline-size: 100%; padding: 0`
 *      so `.bs-left-rail` pins 100% flush to the left viewport edge (`left: 0`)
 *      beneath the sticky header, collapses instantaneously via `[`
 *      (`html[data-bs-sidebar="collapsed"]`), and hides cleanly on mobile (`< 920px`)
 *      where the single-hamburger `#header-navigation-panel` drawer takes over.
 *
 *   3. **`raggiesoft.com`-Inspired Editorial Shelves & Tactile `2:3` Book Jackets**:
 *      Implements Twin Flagship Marquee Cards (`.bs-marquee-grid`), tactile `2:3`
 *      book cover cards (`.bs-jacket-grid`), widescreen `16:9` Story Arc & World
 *      cards, and clean `.bs-shelf-header` hairline section dividers.
 *
 *   4. **6 Reading Palettes, 6 Accessible Typefaces & Chapter Spoiler Shield**:
 *      Supports `System`, `Daylight`, `Sepia`, `Sepia Auto`, `Night`, and
 *      `Warm Night` alongside `Georgia`, `Lora`, `System Sans`, `Inter`,
 *      `Atkinson Hyperlegible`, and `OpenDyslexic`, plus CSS-driven Spoiler
 *      Shield veiling (`[data-bs-spoiler-veiled="true"]`) with zero layout jump.
 * ============================================================================
 */

/**
 * Emits `/assets/backstage.css`.
 * @returns {string}
 */
export function buildBackstageCss() {
  return `/**
 * @license MIT
 * ============================================================================
 * /assets/backstage.css — RaggieSoft Backstage (backstage.raggiesoft.com)
 * ============================================================================
 * Layered modern CSS harmonizing Web Awesome Pro 3.16.0, Font Awesome Pro+,
 * RaggieSoft's Switchable UI Shell (<rs-ui-shell>), flush-left navigation,
 * raggiesoft.com editorial shelves, and Book Reader reading typography.
 * ============================================================================
 */

@layer base, theme, components, utilities;

@layer theme {
  :root {
    color-scheme: light dark;

    /* Synchronize CSS light-dark() with <meta name="color-scheme"> updated by Appearance Studio */
    &:has(> head > meta[name="color-scheme"][content="dark"]) {
      color-scheme: dark;
    }
    &:has(> head > meta[name="color-scheme"][content="light"]) {
      color-scheme: light;
    }

    /* Daylight baseline tokens (verified >= 4.5:1 AA / >= 7:1 body contrast) */
    --bs-fallback-bg: #f4f6fb;
    --bs-fallback-surface: #ffffff;
    --bs-fallback-elevated: #edf1f8;
    --bs-fallback-text: #0f172a;
    --bs-fallback-muted: #334155;
    --bs-fallback-border: rgba(71, 85, 105, 0.28);
    --bs-fallback-primary: #861f41;
    --bs-fallback-primary-fg: #ffffff;
    --bs-fallback-accent: #1d4ed8;
    --bs-fallback-link: #7a1938;
    --bs-door-bg: #f8fafc;
    --bs-door-hover: rgba(134, 31, 65, 0.08);
    --bs-email-bg: #fffdf9;
    --bs-email-bar: #f1f5f9;
    --bs-email-border: #94a3b8;
    --bs-aac-bg: #eff6ff;
    --bs-aac-fg: #1e3a8a;
    --bs-aac-border: #93c5fd;
    --bs-shadow: 0 10px 28px rgba(15, 23, 42, 0.07);
    --bs-hero-bg:
      radial-gradient(circle at 12% 16%, rgba(134, 31, 65, 0.1) 0%, transparent 48%),
      radial-gradient(circle at 88% 20%, rgba(29, 79, 145, 0.09) 0%, transparent 46%);

    /* Reading typography defaults (synchronized with Book Reader 6-font & scale options) */
    --bs-reading-font: Georgia, "New York", "Iowan Old Style", Charter, serif;
    --bs-reading-size: 1.06rem;
    --bs-reading-line-height: 1.8;
    --bs-reading-max-width: 74ch;

    @media (prefers-color-scheme: dark) {
      --bs-fallback-bg: #070b14;
      --bs-fallback-surface: #0f172a;
      --bs-fallback-elevated: #172238;
      --bs-fallback-text: #f8fafc;
      --bs-fallback-muted: #cbd5e1;
      --bs-fallback-border: rgba(148, 163, 184, 0.28);
      --bs-fallback-primary: #f59e0b;
      --bs-fallback-primary-fg: #0f172a;
      --bs-fallback-accent: #38bdf8;
      --bs-fallback-link: #7dd3fc;
      --bs-door-bg: rgba(30, 41, 59, 0.68);
      --bs-door-hover: rgba(56, 189, 248, 0.14);
      --bs-email-bg: #0b1324;
      --bs-email-bar: #15223a;
      --bs-email-border: #475569;
      --bs-aac-bg: rgba(56, 189, 248, 0.14);
      --bs-aac-fg: #bae6fd;
      --bs-aac-border: rgba(56, 189, 248, 0.48);
      --bs-shadow: 0 16px 38px rgba(0, 0, 0, 0.44);
      --bs-hero-bg:
        radial-gradient(circle at 12% 16%, rgba(245, 158, 11, 0.13) 0%, transparent 50%),
        radial-gradient(circle at 88% 20%, rgba(56, 189, 248, 0.12) 0%, transparent 48%);
    }

    @supports (color: light-dark(white, black)) {
      --bs-fallback-bg: light-dark(#f4f6fb, #070b14);
      --bs-fallback-surface: light-dark(#ffffff, #0f172a);
      --bs-fallback-elevated: light-dark(#edf1f8, #172238);
      --bs-fallback-text: light-dark(#0f172a, #f8fafc);
      --bs-fallback-muted: light-dark(#334155, #cbd5e1);
      --bs-fallback-border: light-dark(rgba(71, 85, 105, 0.28), rgba(148, 163, 184, 0.28));
      --bs-fallback-primary: light-dark(#861f41, #f59e0b);
      --bs-fallback-primary-fg: light-dark(#ffffff, #0f172a);
      --bs-fallback-accent: light-dark(#1d4ed8, #38bdf8);
      --bs-fallback-link: light-dark(#7a1938, #7dd3fc);
      --bs-door-bg: light-dark(#f8fafc, rgba(30, 41, 59, 0.68));
      --bs-door-hover: light-dark(rgba(134, 31, 65, 0.08), rgba(56, 189, 248, 0.14));
      --bs-email-bg: light-dark(#fffdf9, #0b1324);
      --bs-email-bar: light-dark(#f1f5f9, #15223a);
      --bs-email-border: light-dark(#94a3b8, #475569);
      --bs-aac-bg: light-dark(#eff6ff, rgba(56, 189, 248, 0.14));
      --bs-aac-fg: light-dark(#1e3a8a, #bae6fd);
      --bs-aac-border: light-dark(#93c5fd, rgba(56, 189, 248, 0.48));
    }

    --bs-bg: var(--wa-color-surface-lowered, var(--bs-fallback-bg));
    --bs-surface: var(--wa-color-surface-default, var(--bs-fallback-surface));
    --bs-elevated: var(--wa-color-neutral-fill-quiet, var(--bs-fallback-elevated));
    --bs-text: var(--wa-color-text-normal, var(--bs-fallback-text));
    --bs-muted: var(--bs-fallback-muted);
    --bs-border: var(--wa-color-surface-border, var(--bs-fallback-border));
    --bs-primary: var(--wa-color-brand-fill-loud, var(--bs-fallback-primary));
    --bs-primary-fg: var(--bs-fallback-primary-fg);
    --bs-accent: var(--bs-fallback-accent);
    --bs-link: var(--bs-fallback-link);
    --bs-radius-m: var(--wa-border-radius-m, 0.65rem);
    --bs-radius-l: 0.95rem;
    accent-color: var(--bs-primary);
  }

  /* Warm Sepia & Warm Night Reading Palettes (1:1:1 parity with Book Reader!) */
  html[data-bs-reading-palette="sepia"] {
    --bs-bg: #f4ecd8;
    --bs-surface: #fbf5e6;
    --bs-elevated: #efe3c8;
    --bs-text: #2c2216;
    --bs-muted: #574531;
    --bs-border: rgba(120, 92, 58, 0.3);
    --bs-door-bg: #f6eedc;
    --bs-email-bg: #fdf8ec;
    --bs-email-bar: #efe3c8;
  }

  html[data-bs-reading-palette="dark-sepia"] {
    --bs-bg: #17120d;
    --bs-surface: #221b14;
    --bs-elevated: #2d231a;
    --bs-text: #f3e7d3;
    --bs-muted: #d6c3a5;
    --bs-border: rgba(214, 195, 165, 0.25);
    --bs-door-bg: rgba(45, 35, 26, 0.85);
    --bs-email-bg: #1e1711;
    --bs-email-bar: #2c2218;
  }

  /* 6 Accessible Reading Font Choices (1:1:1 with RaggieSoft Book Reader) */
  html[data-bs-font="georgia"] {
    --bs-reading-font: Georgia, "New York", "Iowan Old Style", Charter, serif;
  }
  html[data-bs-font="lora"] {
    --bs-reading-font: "Lora", "New York", "Iowan Old Style", Georgia, serif;
  }
  html[data-bs-font="system"] {
    --bs-reading-font: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
  html[data-bs-font="inter"] {
    --bs-reading-font: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  html[data-bs-font="atkinson"] {
    --bs-reading-font: "Atkinson Hyperlegible", system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  html[data-bs-font="opendyslexic"] {
    --bs-reading-font: "OpenDyslexic", "Comic Sans MS", system-ui, sans-serif;
  }

  /* Windows Contrast Themes (forced-colors: active) */
  @media (forced-colors: active) {
    :root {
      --bs-bg: Canvas;
      --bs-surface: Canvas;
      --bs-elevated: Canvas;
      --bs-text: CanvasText;
      --bs-muted: CanvasText;
      --bs-border: ButtonBorder;
      --bs-primary: Highlight;
      --bs-primary-fg: HighlightText;
      --bs-link: LinkText;
      --bs-shadow: none;
    }
  }
}

@layer base {
  :root {
    --bs-safe-top: env(safe-area-inset-top, 0px);
    --bs-safe-right: env(safe-area-inset-right, 0px);
    --bs-safe-bottom: env(safe-area-inset-bottom, 0px);
    --bs-safe-left: env(safe-area-inset-left, 0px);
  }

  html[data-os="ios"][data-pwa="standalone"],
  html[data-os="ios"].is-pwa-standalone {
    --bs-safe-top: max(3.75rem, calc(env(safe-area-inset-top, 0px) + 0.25rem));
  }

  @media (min-width: 744px) {
    html[data-os="ios"][data-pwa="standalone"],
    html[data-os="ios"].is-pwa-standalone {
      --bs-safe-top: max(1.65rem, calc(env(safe-area-inset-top, 0px) + 0.2rem));
    }
  }

  @media (orientation: landscape) and (max-height: 500px) {
    html[data-os="ios"][data-pwa="standalone"],
    html[data-os="ios"].is-pwa-standalone {
      --bs-safe-top: env(safe-area-inset-top, 0px);
    }
  }

  html {
    scroll-behavior: smooth;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *,
    *::before,
    *::after {
      transition-duration: 0.001ms !important;
      animation-duration: 0.001ms !important;
    }
  }

  body {
    margin: 0;
    min-block-size: 100dvh;
    background-color: var(--bs-bg);
    color: var(--bs-text);
    font-family: var(--wa-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    line-height: 1.68;
  }

  wa-page:not(:defined) {
    display: flex;
    flex-direction: column;
    min-block-size: 100dvh;
  }

  /* Hide cross-property network bar inside installed standalone PWAs & desktop apps */
  @media (display-mode: standalone),
    (display-mode: window-controls-overlay),
    (display-mode: minimal-ui),
    (display-mode: fullscreen) {
    .rs-network-bar {
      display: none !important;
    }
  }

  html[data-pwa="standalone"] .rs-network-bar,
  html.is-pwa-standalone .rs-network-bar {
    display: none !important;
  }

  :where(a:any-link, button, summary, [tabindex="0"]):focus-visible {
    outline: 3px solid var(--bs-accent);
    outline-offset: 3px;
  }
}

@layer utilities {
  [hidden] {
    display: none !important;
  }

  .visually-hidden:where(:not(:focus-within, :active)) {
    position: absolute !important;
    clip-path: inset(50%) !important;
    overflow: hidden !important;
    inline-size: 1px !important;
    block-size: 1px !important;
    margin: -1px !important;
    padding: 0 !important;
    border: 0 !important;
    white-space: nowrap !important;
  }
}

@layer components {
  /* ==========================================================================
     1. FULL-WIDTH <wa-page> SHELL & FLUSH-LEFT COLLAPSIBLE SIDEBAR (left: 0)
     ========================================================================== */
  wa-page.bs-page {
    --header-height: calc(3.6rem + var(--bs-safe-top));
    --main-width: minmax(0, 1fr);
    --aside-width: 0px;
    position: relative;
    z-index: 1;
    display: block;
    inline-size: 100%;
    max-inline-size: 100%;
    min-block-size: 100dvh;
    overflow-x: clip;
    background-color: var(--bs-bg);
    color: var(--bs-text);
  }

  wa-page.bs-page::part(page),
  wa-page.bs-page::part(header),
  wa-page.bs-page::part(subheader),
  wa-page.bs-page::part(body),
  wa-page.bs-page::part(main),
  wa-page.bs-page::part(main-content),
  wa-page.bs-page::part(footer) {
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    box-sizing: border-box;
  }

  /* CRITICAL FIX: <wa-page>::part(header) is display:flex. Without flex: 1 1 100%
     and WITHOUT container-type: inline-size on .bs-header, CSS size containment
     previously shrank <rs-ui-shell> to min-content (half the window width)! */
  wa-page.bs-page::part(header) {
    display: flex;
    align-items: stretch;
  }

  .bs-header {
    flex: 1 1 100%;
    display: block;
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    box-sizing: border-box;
    padding-block-start: var(--bs-safe-top);
    padding-inline: var(--bs-safe-left) var(--bs-safe-right);
    background: color-mix(in oklab, var(--bs-surface) 96%, var(--bs-bg));
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    border-block-end: 1px solid var(--bs-border);
  }

  .bs-ui-shell-host,
  .bs-ui-shell-host > rs-ui-shell {
    display: block;
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
  }

  /* Desktop (>= 768px) shows <rs-ui-shell>; Mobile (< 768px) shows compact single-hamburger bar */
  @media (max-width: 767.98px) {
    .bs-ui-shell-host {
      display: none !important;
    }

    /* Offline-safe mobile hamburger drawer collapse/expand rules (closed by default, opens on tap) */
    .bs-mobile-header .rs-mobile-header-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: 2.5rem;
      block-size: 2.5rem;
      padding: 0;
      border-radius: 0.5rem;
      border: 1px solid var(--bs-border);
      background: var(--bs-surface);
      color: var(--bs-text);
      cursor: pointer;
    }

    .bs-mobile-header .rs-mobile-header-toggle .rs-icon-close {
      display: none;
    }

    .bs-mobile-header .rs-mobile-header-toggle[aria-expanded="true"] .rs-icon-bars {
      display: none;
    }

    .bs-mobile-header .rs-mobile-header-toggle[aria-expanded="true"] .rs-icon-close {
      display: block;
    }

    #header-navigation-panel[data-rs-collapsible="true"]:not(.is-open) {
      display: none !important;
    }

    #header-navigation-panel[data-rs-collapsible="true"].is-open {
      display: block !important;
      background: var(--bs-surface);
      border-block-start: 1px solid var(--bs-border);
    }
  }

  @media (min-width: 768px) {
    .bs-mobile-header,
    #header-navigation-panel {
      display: none !important;
    }
  }

  .bs-mobile-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    min-block-size: 3.25rem;
    padding-inline: 0.85rem;
    box-sizing: border-box;
  }

  .bs-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 800;
    font-size: 0.98rem;
    color: var(--bs-text);
    text-decoration: none;
    white-space: nowrap;
  }

  .bs-brand-icon {
    inline-size: 1.8rem;
    block-size: 1.8rem;
    border-radius: 0.44rem;
    display: block;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.22);
  }

  .bs-mobile-actions {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .skip-link {
    position: fixed;
    inset-block-start: calc(0.75rem + var(--bs-safe-top));
    inset-inline-start: calc(0.75rem + var(--bs-safe-left));
    z-index: 9999;
    padding: 0.65rem 1.15rem;
    background: var(--bs-fallback-primary);
    color: var(--bs-fallback-primary-fg);
    font-weight: 800;
    border-radius: var(--bs-radius-m);
    text-decoration: none;
    border: 2px solid currentColor;
  }

  .skip-link:where(:not(:focus-within, :active)) {
    position: absolute;
    clip-path: inset(50%);
    overflow: hidden;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    white-space: nowrap;
  }

  /* Full-width 2-Pane Workspace: Flush-Left Sidebar (left: 0) + Main Stage */
  .bs-workspace {
    display: flex;
    align-items: stretch;
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    min-block-size: calc(100dvh - 3.75rem);
  }

  .bs-left-rail {
    flex: 0 0 16.5rem;
    inline-size: 16.5rem;
    min-inline-size: 0;
    inset-inline-start: 0;
    background: var(--bs-surface);
    border-inline-end: 1px solid var(--bs-border);
    padding: 0.9rem 0.7rem 2rem calc(0.7rem + var(--bs-safe-left));
    box-sizing: border-box;
  }

  .bs-left-rail-sticky {
    position: sticky;
    inset-block-start: 4.5rem;
    max-block-size: calc(100dvh - 5.25rem);
    overflow-y: auto;
    overflow-x: hidden;
    padding-inline-end: 0.2rem;
    display: flex;
    flex-direction: column;
    gap: 1.05rem;
  }

  /* Collapse left sidebar when user presses '[' or clicks collapse button */
  html[data-bs-sidebar="collapsed"] .bs-left-rail {
    display: none;
  }

  .bs-sidebar-restore-pill {
    display: none;
    position: fixed;
    inset-inline-start: calc(0.75rem + var(--bs-safe-left));
    inset-block-end: calc(1rem + var(--bs-safe-bottom));
    z-index: 40;
  }

  @media (min-width: 920px) {
    html[data-bs-sidebar="collapsed"] .bs-sidebar-restore-pill {
      display: block;
    }
  }

  @media (max-width: 919.98px) {
    .bs-left-rail {
      display: none !important;
    }
  }

  .bs-rail-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.4rem;
    padding-inline: 0.4rem 0.2rem;
  }

  .bs-rail-group-label {
    display: block;
    padding-inline: 0.5rem;
    margin-block-end: 0.3rem;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--bs-muted);
  }

  .bs-rail-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.16rem;
  }

  .bs-rail-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.55rem;
    padding: 0.42rem 0.55rem;
    border-radius: 0.52rem;
    text-decoration: none;
    font-size: 0.86rem;
    font-weight: 650;
    color: var(--bs-text);
    border: 1px solid transparent;
    transition: background-color 0.14s ease, border-color 0.14s ease;
  }

  .bs-rail-link:hover {
    background: var(--bs-elevated);
    border-color: var(--bs-border);
  }

  .bs-rail-link[aria-current="page"],
  .bs-rail-link.is-active {
    background: var(--bs-fallback-primary);
    color: var(--bs-fallback-primary-fg);
    font-weight: 750;
  }

  .bs-rail-link-main {
    display: inline-flex;
    align-items: center;
    gap: 0.52rem;
    min-inline-size: 0;
  }

  .bs-rail-link-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .bs-rail-thumb {
    inline-size: 1.3rem;
    block-size: 1.95rem;
    border-radius: 0.22rem;
    object-fit: cover;
    flex-shrink: 0;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  }

  .bs-rail-count {
    font-size: 0.73rem;
    font-weight: 750;
    opacity: 0.82;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }

  .bs-rail-collapse-btn {
    background: transparent;
    border: 1px solid var(--bs-border);
    color: var(--bs-muted);
    border-radius: 0.42rem;
    padding: 0.2rem 0.45rem;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
  }

  .bs-rail-collapse-btn:hover {
    color: var(--bs-text);
    background: var(--bs-elevated);
  }

  /* Main Stage Column next to the flush-left sidebar */
  .bs-stage-column {
    flex: 1 1 auto;
    min-inline-size: 0;
    max-inline-size: 100%;
    display: flex;
    flex-direction: column;
  }

  .bs-container {
    inline-size: 100%;
    max-inline-size: min(100%, 1180px);
    min-inline-size: 0;
    margin-inline: auto;
    padding-inline: clamp(1rem, 3vw, 1.85rem);
    box-sizing: border-box;
  }

  .bs-stage-body {
    padding-block: 1.25rem 3rem;
  }

  /* Breadcrumb Subheader Strip inside Main Stage */
  .bs-subheader {
    inline-size: 100%;
    background: color-mix(in oklab, var(--bs-elevated) 92%, var(--bs-bg));
    border-block-end: 1px solid var(--bs-border);
  }

  .bs-subheader-inner {
    padding-block: 0.5rem;
    font-size: 0.84rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .bs-subheader wa-breadcrumb::part(breadcrumb) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    row-gap: 0.22rem;
  }

  .bs-subheader wa-breadcrumb-item::part(label) {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  /* ==========================================================================
     2. EDITORIAL HOME PAGE MASTHEAD, TWIN MARQUEE DOORS & SHELVES (raggiesoft.com DNA)
     ========================================================================== */
  .bs-ed-hero {
    position: relative;
    padding-block: clamp(1.5rem, 3vw, 2.35rem);
    background-image: var(--bs-hero-bg);
    border-block-end: 1px solid var(--bs-border);
    margin-block-end: 2rem;
  }

  .bs-ed-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    padding: 0.3rem 0.82rem;
    border-radius: 999px;
    font-size: 0.73rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    background-color: var(--bs-fallback-primary);
    color: var(--bs-fallback-primary-fg);
    margin-block-end: 0.8rem;
  }

  .bs-ed-hero-title {
    margin: 0 0 0.65rem;
    font-size: clamp(1.75rem, 1.35rem + 1.85vw, 2.65rem);
    font-weight: 850;
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  .bs-ed-hero-lead {
    margin: 0 0 1.2rem;
    font-size: 1.03rem;
    line-height: 1.65;
    max-inline-size: 66ch;
    color: var(--bs-muted);
  }

  .bs-hero-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    margin-block-end: 1.65rem;
  }

  .bs-hero-search-form {
    flex: 1 1 280px;
    max-inline-size: 460px;
    display: flex;
    gap: 0.45rem;
    align-items: center;
  }

  .bs-hero-search-form wa-input {
    flex: 1 1 auto;
  }

  /* Optional Continue Exploring / Return to Chapter Banner */
  .bs-continue-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.85rem;
    padding: 0.85rem 1.1rem;
    margin-block-end: 1.25rem;
    border-radius: 0.85rem;
    background: var(--bs-surface);
    border: 1.5px solid var(--bs-primary);
    box-shadow: var(--bs-shadow);
  }

  /* Twin Flagship Marquee Cards (Matching raggiesoft.com 2-Column Marquee Grid!) */
  .bs-marquee-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.35rem;
  }

  @media (min-width: 960px) {
    .bs-marquee-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .bs-marquee-card {
    display: flex;
    flex-direction: column;
    border-radius: 1rem;
    overflow: hidden;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
    box-shadow: var(--bs-shadow);
  }

  .bs-marquee-media {
    aspect-ratio: 1200 / 630;
    background: #0b1120;
    overflow: hidden;
  }

  .bs-marquee-media img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    display: block;
  }

  .bs-marquee-body {
    padding: 1.2rem 1.35rem 1.35rem;
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
  }

  .bs-marquee-title {
    margin: 0.45rem 0 0.4rem;
    font-size: 1.28rem;
    font-weight: 800;
    line-height: 1.25;
  }

  .bs-marquee-desc {
    margin: 0 0 1.05rem;
    font-size: 0.92rem;
    line-height: 1.58;
    color: var(--bs-muted);
  }

  .bs-marquee-doors {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.5rem;
    margin-block-start: auto;
  }

  .bs-marquee-door {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    min-block-size: 48px;
    padding: 0.6rem 0.85rem;
    border-radius: 0.65rem;
    text-decoration: none;
    color: var(--bs-text);
    background: var(--bs-door-bg);
    border: 1px solid var(--bs-border);
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .bs-marquee-door:hover {
    background: var(--bs-door-hover);
    border-color: var(--bs-accent);
  }

  .bs-marquee-door-left {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    min-inline-size: 0;
  }

  .bs-marquee-door-sub {
    display: block;
    font-size: 0.76rem;
    color: var(--bs-muted);
  }

  /* Editorial Shelf Headers (Matching .rs-shelf-header on raggiesoft.com) */
  .bs-shelf-section {
    margin-block-end: 2.6rem;
  }

  .bs-shelf-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0.85rem;
    padding-block-end: 0.85rem;
    margin-block-end: 1.35rem;
    border-block-end: 1px solid var(--bs-border);
  }

  .bs-shelf-title {
    margin: 0;
    font-size: clamp(1.22rem, 1.08rem + 0.6vw, 1.48rem);
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .bs-shelf-lead {
    margin: 0.22rem 0 0;
    font-size: 0.92rem;
    color: var(--bs-muted);
  }

  /* Tactile 2:3 Book Jacket Grid (Matching #shelf-books on raggiesoft.com!) */
  .bs-jacket-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.15rem;
  }

  @media (min-width: 680px) {
    .bs-jacket-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (min-width: 1180px) {
    .bs-jacket-grid.is-six-col {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
    .bs-jacket-grid.is-five-col {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }

  .bs-jacket-card {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: var(--bs-text);
    border-radius: 0.82rem;
    overflow: hidden;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
    box-shadow: var(--bs-shadow);
    transition: transform 0.18s ease, border-color 0.18s ease;
  }

  .bs-jacket-card:hover {
    transform: translateY(-3px);
    border-color: var(--bs-accent);
  }

  .bs-jacket-frame {
    position: relative;
    inline-size: 100%;
    aspect-ratio: 2 / 3;
    background: #0b1120;
    overflow: hidden;
  }

  .bs-jacket-frame img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    display: block;
  }

  .bs-jacket-pill {
    position: absolute;
    inset-block-start: 0.55rem;
    inset-inline-end: 0.55rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    font-size: 0.71rem;
    font-weight: 800;
    background: rgba(11, 17, 32, 0.88);
    color: #fef08a;
    border: 1px solid rgba(250, 204, 21, 0.45);
    backdrop-filter: blur(6px);
  }

  .bs-jacket-body {
    padding: 0.75rem 0.85rem 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    flex: 1 1 auto;
  }

  .bs-jacket-title {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 800;
    line-height: 1.3;
  }

  .bs-jacket-sub {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.45;
    color: var(--bs-muted);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Tactile 1:1 Square Album Sleeve Grid & Album Header (Music Always Uses 1:1!) */
  .bs-album-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.15rem;
  }

  @media (min-width: 680px) {
    .bs-album-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (min-width: 1180px) {
    .bs-album-grid.is-six-col {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
    .bs-album-grid.is-four-col {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  .bs-album-card {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: var(--bs-text);
    border-radius: 0.82rem;
    overflow: hidden;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
    box-shadow: var(--bs-shadow);
    transition: transform 0.18s ease, border-color 0.18s ease;
  }

  .bs-album-card:hover {
    transform: translateY(-3px);
    border-color: var(--bs-accent);
  }

  .bs-album-frame {
    position: relative;
    inline-size: 100%;
    aspect-ratio: 1 / 1;
    background: #0b1120;
    overflow: hidden;
  }

  .bs-album-frame img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    display: block;
  }

  .bs-rail-thumb-square {
    inline-size: 1.55rem;
    block-size: 1.55rem;
    border-radius: 0.28rem;
    object-fit: cover;
    flex-shrink: 0;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  }

  .bs-album-header-card {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.35rem;
    padding: clamp(1.1rem, 3vw, 1.75rem);
    border-radius: 1rem;
    background: var(--bs-surface);
    background-image: var(--bs-hero-bg);
    border: 1px solid var(--bs-border);
    box-shadow: var(--bs-shadow);
    margin-block-end: 1.75rem;
  }

  @media (min-width: 680px) {
    .bs-album-header-card {
      grid-template-columns: 184px minmax(0, 1fr);
      align-items: start;
    }
  }

  .bs-album-header-cover {
    inline-size: 176px;
    aspect-ratio: 1 / 1;
    border-radius: 0.72rem;
    object-fit: cover;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.36);
    border: 1px solid var(--bs-border);
    display: block;
  }

  .bs-track-story-list {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    margin-block: 1rem 2rem;
  }

  .bs-track-story-card {
    padding: 1rem 1.2rem;
    border-radius: 0.82rem;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
  }

  .bs-track-story-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .bs-track-story-body {
    margin-block-start: 0.65rem;
    padding-block-start: 0.65rem;
    border-block-start: 1px solid var(--bs-border);
    font-family: var(--bs-reading-font);
    font-size: 0.96rem;
    line-height: 1.68;
  }

  /* ==========================================================================
     3. BOOK COLLECTION HEADER, SPOILER SHIELD VEIL & BONUS ITEM CARDS
     ========================================================================== */
  .bs-book-header-card {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.35rem;
    padding: clamp(1.1rem, 3vw, 1.75rem);
    border-radius: 1rem;
    background: var(--bs-surface);
    background-image: var(--bs-hero-bg);
    border: 1px solid var(--bs-border);
    box-shadow: var(--bs-shadow);
    margin-block-end: 1.75rem;
  }

  @media (min-width: 680px) {
    .bs-book-header-card {
      grid-template-columns: 150px minmax(0, 1fr);
      align-items: start;
    }
  }

  .bs-book-header-cover {
    inline-size: 140px;
    aspect-ratio: 2 / 3;
    border-radius: 0.65rem;
    object-fit: cover;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.32);
    border: 1px solid var(--bs-border);
  }

  .bs-spoiler-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    margin-block-top: 1rem;
    border-radius: 0.75rem;
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
  }

  .bs-spoiler-bar-info {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.86rem;
  }

  /* Spoiler Veil on Mid-Story & Late-Story Cards */
  .bs-spoiler-veil-box {
    position: relative;
    margin-block-top: 0.35rem;
  }

  .bs-spoiler-curtain {
    display: none;
    padding: 0.65rem 0.8rem;
    border-radius: 0.6rem;
    background: var(--bs-elevated);
    border: 1px dashed var(--bs-border);
    font-size: 0.83rem;
    color: var(--bs-muted);
    align-items: center;
    justify-content: space-between;
    gap: 0.6rem;
    flex-wrap: wrap;
  }

  /* When Spoiler Shield is active and the card is mid/late and NOT manually unveiled:
     hide the plot-revealing summary and show the gentle 1-click Reveal Curtain! */
  html:not([data-bs-spoiler-shield="off"])
    [data-bs-spoiler-tier="mid"]:not([data-bs-unveiled="true"])
    .bs-card-summary,
  html:not([data-bs-spoiler-shield="off"])
    [data-bs-spoiler-tier="late"]:not([data-bs-unveiled="true"])
    .bs-card-summary {
    display: none;
  }

  html:not([data-bs-spoiler-shield="off"])
    [data-bs-spoiler-tier="mid"]:not([data-bs-unveiled="true"])
    .bs-spoiler-curtain,
  html:not([data-bs-spoiler-shield="off"])
    [data-bs-spoiler-tier="late"]:not([data-bs-unveiled="true"])
    .bs-spoiler-curtain {
    display: flex;
  }

  /* Standard 3-Column Widescreen Card Grid */
  .bs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 305px), 1fr));
    gap: 1.25rem;
    margin-block: 1rem 2rem;
    min-inline-size: 0;
  }

  .bs-card,
  .bs-dossier-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    min-inline-size: 0;
  }

  .bs-card::part(body),
  .bs-dossier-card::part(body) {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.8rem;
    flex: 1;
    min-inline-size: 0;
  }

  .bs-card-media-img {
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    display: block;
  }

  .bs-card-meta {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    flex-wrap: wrap;
    margin-block-end: 0.45rem;
  }

  .bs-card-title {
    margin: 0.2rem 0 0.3rem;
    font-size: 1.08rem;
    line-height: 1.34;
    overflow-wrap: break-word;
  }

  .bs-card-title a {
    color: var(--bs-text);
    text-decoration: none;
  }

  .bs-card-title a:hover {
    color: var(--bs-link);
    text-decoration: underline;
  }

  .bs-card-subtitle {
    font-size: 0.84rem;
    font-weight: 700;
    margin-block-end: 0.38rem;
    color: var(--bs-text);
  }

  .bs-card-summary {
    margin: 0;
    color: var(--bs-muted);
    font-size: 0.9rem;
    line-height: 1.55;
  }

  .bs-card-actions,
  .bs-card-footer {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-block-start: 0.35rem;
  }

  .bs-link {
    color: var(--bs-link);
    text-decoration: underline;
    text-underline-offset: 0.16em;
  }

  /* ==========================================================================
     4. INDIVIDUAL BONUS FEATURE READING VIEW, LIGHTBOX & COMPANION MUSIC CARDS
     ========================================================================== */
  .bs-reading-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.65rem;
    align-items: start;
  }

  @media (min-width: 1120px) {
    .bs-reading-layout.has-aside {
      grid-template-columns: minmax(0, 1fr) 17.5rem;
    }
  }

  .bs-aside-rail {
    position: sticky;
    inset-block-start: 4.75rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  @media (max-width: 1119.98px) {
    .bs-aside-rail {
      position: static;
    }
  }

  .bs-hero {
    margin-block-end: 1.4rem;
    padding: clamp(1.1rem, 3vw, 1.85rem);
    border-radius: var(--bs-radius-l);
    background: var(--bs-surface);
    background-image: var(--bs-hero-bg);
    border: 1px solid var(--bs-border);
    box-shadow: var(--bs-shadow);
  }

  .bs-badge-strip {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    flex-wrap: wrap;
    margin-block-end: 0.75rem;
  }

  .bs-title {
    margin: 0 0 0.45rem;
    font-size: clamp(1.45rem, 1.15rem + 1.5vw, 2.15rem);
    line-height: 1.2;
    text-wrap: balance;
  }

  .bs-subtitle {
    margin: 0 0 0.9rem;
    font-size: 1rem;
    color: var(--bs-muted);
    max-inline-size: 74ch;
  }

  .bs-action-row {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-wrap: wrap;
    margin-block-start: 0.85rem;
  }

  .bs-meta-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: 0.7rem;
    margin-block-start: 1.1rem;
    padding-block-start: 1rem;
    border-block-start: 1px solid var(--bs-border);
    font-size: 0.88rem;
  }

  .bs-meta-item {
    background: var(--bs-elevated);
    padding: 0.6rem 0.85rem;
    border-radius: var(--bs-radius-m);
    border: 1px solid var(--bs-border);
  }

  .bs-meta-label {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--bs-muted);
    margin-block-end: 0.12rem;
  }

  /* Hero & Inline Illustrations with Optional 1-Click Lightbox Zoom Trigger
     ---------------------------------------------------------------------------
     Teaching note: Every hero and inline figure displays the ENTIRE uncropped
     image (block-size: auto; object-fit: contain) AND its full <figcaption>
     directly on the page without requiring any click! We also avoid native
     <button> wrappers here so Web Awesome's native.css form-control height
     rules (--wa-form-control-height) can never squash an illustration. */
  .bs-dossier-hero,
  .bs-inline-figure {
    display: block;
    margin: 0 0 1.45rem;
    border-radius: var(--bs-radius-l);
    overflow: hidden;
    border: 1px solid var(--bs-border);
    background: var(--bs-surface);
    box-shadow: var(--bs-shadow);
  }

  .bs-inline-figure {
    margin-block: 1.55rem;
  }

  .bs-lightbox-trigger {
    position: relative;
    display: block !important;
    inline-size: 100%;
    block-size: auto !important;
    min-block-size: 0 !important;
    max-block-size: none !important;
    padding: 0 !important;
    margin: 0;
    border: none !important;
    background: #070b14;
    cursor: zoom-in;
    text-align: start;
    line-height: 0;
  }

  .bs-lightbox-trigger:focus-visible {
    outline: 3px solid var(--bs-accent);
    outline-offset: -3px;
  }

  .bs-dossier-hero-img,
  .bs-inline-img {
    display: block !important;
    inline-size: 100% !important;
    max-inline-size: 100% !important;
    block-size: auto !important;
    max-block-size: none !important;
    aspect-ratio: auto !important;
    object-fit: contain !important;
  }

  .bs-zoom-pill {
    position: absolute;
    inset-block-end: 0.65rem;
    inset-inline-end: 0.65rem;
    padding: 0.28rem 0.65rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 750;
    line-height: 1.25;
    background: rgba(11, 17, 32, 0.86);
    color: #f8fafc;
    border: 1px solid rgba(248, 250, 252, 0.3);
    pointer-events: none;
  }

  .bs-dossier-hero-caption,
  .bs-inline-caption {
    display: block !important;
    position: relative;
    z-index: 1;
    margin: 0 !important;
    padding: 0.8rem 1.15rem !important;
    font-size: 0.88rem;
    line-height: 1.55;
    color: var(--bs-text);
    background: var(--bs-elevated);
    border-block-start: 1px solid var(--bs-border);
  }

  /* Format-Tailored Prose Reading Surface (Honors 6 Reading Fonts & Scale!) */
  .bs-article-card {
    display: block;
    margin-block-end: 1.75rem;
  }

  .bs-article-prose {
    font-family: var(--bs-reading-font);
    font-size: var(--bs-reading-size);
    line-height: var(--bs-reading-line-height);
    max-inline-size: var(--bs-reading-max-width);
    margin-inline: auto;
    padding-block: 0.35rem;
    overflow-wrap: break-word;
  }

  /* World & Field Guides allow slightly wider measure for tables & LED matrices */
  .bs-article-card[data-bs-format="guide"] .bs-article-prose {
    max-inline-size: 84ch;
  }

  .bs-heading {
    font-family: var(--wa-font-sans, system-ui, -apple-system, sans-serif);
    line-height: 1.3;
    margin-block: 1.65rem 0.65rem;
    scroll-margin-block-start: 5.5rem;
  }

  /* Inline Companion Songs Strip ("Listen in RaggieSoft Engine Room") */
  .bs-music-companion-box {
    margin-block: 0 1.5rem;
    padding: 1rem 1.2rem;
    border-radius: 0.85rem;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
    border-inline-start: 4px solid var(--bs-primary);
    box-shadow: var(--bs-shadow);
  }

  .bs-music-song-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 0.65rem;
    margin-block-start: 0.7rem;
  }

  .bs-music-song-pill {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.6rem;
    padding: 0.55rem 0.8rem;
    border-radius: 0.6rem;
    background: var(--bs-door-bg);
    border: 1px solid var(--bs-border);
    color: var(--bs-text);
    text-decoration: none;
    font-size: 0.86rem;
    font-weight: 700;
  }

  .bs-music-song-pill:hover {
    background: var(--bs-door-hover);
    border-color: var(--bs-accent);
  }

  /* Previous / Next Bonus Feature Stepper Cards at Bottom of Reading View */
  .bs-stepper-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 1rem;
    margin-block: 1.5rem 2rem;
  }

  .bs-stepper-card {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.95rem 1.1rem;
    border-radius: 0.8rem;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
    text-decoration: none;
    color: var(--bs-text);
  }

  .bs-stepper-card:hover {
    border-color: var(--bs-accent);
    background: var(--bs-door-hover);
  }

  .bs-stepper-kicker {
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--bs-muted);
  }

  /* In-Universe Stationery, Blockquotes, Code, Tables, & Custom Narrative Chips */
  .bs-email-card {
    margin-block: 1.45rem;
    border: 1px solid var(--bs-email-border);
    border-inline-start: 5px solid var(--bs-primary);
    border-radius: 0.75rem;
    background: var(--bs-email-bg);
    overflow: hidden;
    font-family: var(--wa-font-sans, system-ui, -apple-system, sans-serif);
    font-size: 0.95rem;
  }

  .bs-email-card-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.6rem;
    padding: 0.55rem 1rem;
    background: var(--bs-email-bar);
    border-block-end: 1px solid var(--bs-email-border);
    font-size: 0.78rem;
    font-weight: 800;
  }

  .bs-email-card-seal {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    padding: 0.16rem 0.52rem;
    border-radius: 999px;
    background: var(--bs-fallback-primary);
    color: var(--bs-fallback-primary-fg);
  }

  .bs-email-card-body {
    padding: 0.95rem 1.2rem;
  }

  .bs-blockquote {
    margin-block: 1.2rem;
    margin-inline: 0;
    padding: 0.85rem 1.15rem;
    border-inline-start: 4px solid var(--bs-primary);
    background: var(--bs-elevated);
    border-radius: 0 var(--bs-radius-m) var(--bs-radius-m) 0;
  }

  .bs-code-block {
    padding: 0.95rem 1.1rem;
    border-radius: var(--bs-radius-m);
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
    overflow-x: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 0.86rem;
    line-height: 1.55;
  }

  .bs-inline-code {
    padding: 0.1rem 0.36rem;
    border-radius: 0.3rem;
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.88em;
  }

  .bs-divider {
    border: none;
    border-block-start: 1px solid var(--bs-border);
    margin-block: 1.5rem;
  }

  .bs-table-wrapper {
    max-inline-size: 100%;
    overflow-x: auto;
    margin-block: 1.25rem;
    border-radius: var(--bs-radius-m);
    border: 1px solid var(--bs-border);
  }

  .bs-table,
  .bs-data-table {
    inline-size: 100%;
    border-collapse: collapse;
    font-family: var(--wa-font-sans, system-ui, sans-serif);
    font-size: 0.88rem;
  }

  .bs-table th,
  .bs-table td,
  .bs-data-table th,
  .bs-data-table td {
    padding: 0.6rem 0.8rem;
    border-block-end: 1px solid var(--bs-border);
    text-align: start;
    vertical-align: top;
  }

  .bs-table thead th,
  .bs-data-table th {
    background: var(--bs-elevated);
    font-weight: 800;
  }

  .bs-cell-align-center { text-align: center !important; }
  .bs-cell-align-end { text-align: end !important; }

  .text-shout { text-transform: uppercase; font-weight: 700; letter-spacing: 0.02em; }
  .text-caps { text-transform: uppercase; letter-spacing: 0.03em; }

  .bs-aac-chip {
    display: inline-block;
    padding: 0.14rem 0.52rem;
    border-radius: 0.36rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.9em;
    font-weight: 700;
    background: var(--bs-aac-bg);
    color: var(--bs-aac-fg);
    border: 1px solid var(--bs-aac-border);
  }

  .bs-pa-chip {
    display: inline-block;
    padding: 0.14rem 0.52rem;
    border-radius: 0.36rem;
    font-weight: 700;
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
  }

  .bs-led-sign {
    display: inline-flex;
    align-items: center;
    gap: 0.45em;
    vertical-align: middle;
    padding: 0.22rem 0.64rem;
    border-radius: 0.35rem;
    background: #090d16;
    color: #fbbf24;
    border: 1px solid #f59e0b;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-weight: 800;
    letter-spacing: 0.05em;
    line-height: 1.15;
  }

  .bs-led-sign .bs-led-route {
    font-size: 1.48em;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    padding-inline-end: 0.4em;
    border-inline-end: 1px solid rgba(251, 191, 36, 0.35);
  }

  .bs-led-sign .bs-led-lines {
    display: inline-flex;
    flex-direction: column;
    gap: 0.08em;
  }

  .bs-led-sign .bs-led-line-top { font-size: 0.74em; font-weight: 800; }
  .bs-led-sign .bs-led-line-bottom { font-size: 0.7em; color: #fcd34d; }
  .bs-led-sign.bs-led-sign--flip-dot { background-color: #111612; color: #d6ee38; border-color: #6c7f1c; }
  .bs-led-sign.bs-led-sign--white { background: #090c12; color: #f8fafc; border-color: #475569; }
  .bs-led-sign.bs-led-sign--rollsign { background: #18181b; color: #fef3c7; border-color: #71717a; }
  .bs-led-sign-group.is-cycling .bs-led-sign:not(.is-active) { display: none; }

  /* ==========================================================================
     5. STORY ARCS, /STATS DASHBOARD WIDGETS, /SEARCH, & FOOTER
     ========================================================================== */
  .bs-arc-stop-stack {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    margin-block: 1rem 2rem;
  }

  .bs-arc-stop-card {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.05rem 1.2rem;
    border-radius: 0.85rem;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
  }

  .bs-arc-stop-card.is-backstage {
    border-inline-start: 4px solid var(--bs-primary);
  }

  .bs-arc-stop-main {
    display: flex;
    align-items: flex-start;
    gap: 0.9rem;
    flex: 1 1 300px;
    min-inline-size: 0;
  }

  .bs-arc-stop-num {
    inline-size: 2rem;
    block-size: 2rem;
    border-radius: 999px;
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.82rem;
    font-weight: 800;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }

  .bs-arc-stop-title {
    margin: 0.2rem 0;
    font-size: 1.03rem;
    font-weight: 800;
  }

  .bs-arc-stop-excerpt {
    margin: 0.2rem 0 0;
    font-size: 0.89rem;
    color: var(--bs-muted);
  }

  .bs-arc-stop-actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  /* Dedicated /stats Web Awesome Pro Dashboard Layouts */
  .bs-pulse-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
    gap: 1rem;
    margin-block-end: 2rem;
  }

  .bs-pulse-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.5rem;
    margin-block-end: 0.5rem;
  }

  .bs-pulse-title {
    font-size: 0.76rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--bs-muted);
  }

  .bs-pulse-value {
    display: block;
    font-size: 1.65rem;
    font-weight: 900;
    line-height: 1.12;
  }

  .bs-pulse-caption {
    margin: 0.45rem 0 0;
    font-size: 0.83rem;
    color: var(--bs-muted);
  }

  .bs-charts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
    gap: 1.25rem;
    margin-block-end: 1.2rem;
  }

  .bs-chart-figure {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .bs-chart-caption {
    font-size: 0.85rem;
    color: var(--bs-muted);
  }

  .bs-ledger-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-block: 0.75rem 1rem;
  }

  .bs-ledger-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .bs-explorer-split {
    display: grid;
    grid-template-columns: minmax(min(100%, 270px), 360px) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
    margin-block: 1rem 2rem;
  }

  @media (max-width: 860px) {
    .bs-explorer-split {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .bs-tree-pane {
    max-block-size: 32rem;
    overflow-y: auto;
  }

  /* Search & Filter Toolbar on /search & /books */
  .bs-filter-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.65rem;
    padding: 0.95rem 1.1rem;
    border-radius: 0.85rem;
    background: var(--bs-surface);
    border: 1px solid var(--bs-border);
    margin-block-end: 1.5rem;
  }

  .bs-toc-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-size: 0.85rem;
  }

  .bs-toc-link {
    display: block;
    padding: 0.24rem 0.5rem;
    border-radius: 0.38rem;
    color: var(--bs-muted);
    text-decoration: none;
    border-inline-start: 2px solid var(--bs-border);
  }

  .bs-toc-link:hover {
    color: var(--bs-text);
    background: var(--bs-elevated);
    border-inline-start-color: var(--bs-primary);
  }

  .bs-aside-heading {
    margin: 0 0 0.55rem;
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--bs-muted);
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .bs-studio-stack {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .bs-studio-note {
    margin: 0;
    font-size: 0.88rem;
    color: var(--bs-muted);
    line-height: 1.55;
  }

  .bs-copy-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.2rem 0.55rem;
    border-radius: 0.5rem;
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
    font-size: 0.82rem;
    font-weight: 700;
  }

  .bs-qr-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    text-align: center;
  }

  .bs-qr-caption {
    margin: 0;
    font-size: 0.78rem;
    color: var(--bs-muted);
    max-inline-size: 20ch;
  }

  .bs-dialog-width {
    --width: min(92vw, 52rem);
  }

  .bs-lightbox-dialog {
    --width: min(96vw, 76rem);
  }

  .bs-lightbox-img {
    inline-size: 100%;
    max-block-size: 76dvh;
    object-fit: contain;
    display: block;
    border-radius: 0.5rem;
    background: #05080f;
  }

  /* Responsive Web Awesome Shadow DOM Button Wrapping */
  :where(.bs-action-row, .bs-card-actions, .bs-card-footer, .bs-aside-rail, .bs-ledger-actions) wa-button {
    max-inline-size: 100%;
    min-inline-size: 0;
  }

  :where(.bs-action-row, .bs-card-actions, .bs-card-footer, .bs-aside-rail, .bs-ledger-actions) wa-button::part(button) {
    max-inline-size: 100%;
    block-size: auto;
    min-block-size: 2.25rem;
    white-space: normal;
    text-align: start;
    line-height: 1.32;
  }

  :where(.bs-action-row, .bs-card-actions, .bs-card-footer, .bs-aside-rail, .bs-ledger-actions) wa-button::part(label) {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  /* Footer & Mandatory Work of Fiction Notice */
  .bs-footer {
    inline-size: 100%;
    padding-block: 2rem calc(2rem + var(--bs-safe-bottom));
    padding-inline: var(--bs-safe-left) var(--bs-safe-right);
    background: var(--bs-surface);
    border-block-start: 1px solid var(--bs-border);
    font-size: 0.88rem;
  }

  .bs-disclaimer {
    padding: 1rem 1.2rem;
    border-radius: 0.75rem;
    background: var(--bs-elevated);
    border: 1px solid var(--bs-border);
    margin-block-end: 1.1rem;
    color: var(--bs-muted);
    line-height: 1.58;
  }

  .bs-footer-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.85rem;
  }

  .bs-footer-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
}
`;
}
