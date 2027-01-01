/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/lib/pages.mjs (RaggieSoft Backstage)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS MODULE RENDERS):
 *   This module contains all HTML page templates for **RaggieSoft Backstage**
 *   (`https://backstage.raggiesoft.com`), turning our auto-discovered book,
 *   music, Story Arc, and worldbuilding datasets into a multi-page application
 *   inspired by the editorial warmth of `https://raggiesoft.com`:
 *
 *     - `/`                                -> Editorial Home Page (Twin Marquee Doors,
 *                                             `2:3` Book Jackets, `1:1` Album Covers,
 *                                             `16:9` Story Arcs & World Spotlights)
 *     - `/books` & `/books/<book-slug>`    -> All 11 Novels (`2:3` vertical covers) +
 *                                             chronological Spoiler-Shielded chapters
 *     - `/music`, `/music/<artist>`,       -> All 8 Bands & 40 Albums (`1:1` square
 *       `/music/<artist>/<album>`             album sleeves, Liner Notes, Behind-the-
 *                                             Console Studio Archives & Track Stories!)
 *     - `/arcs` & `/arcs/<playlist-slug>`  -> Director's Cut Story Arc Playlists
 *     - `/worlds`                          -> Campuses, Transit & Shared Field Guides
 *     - `/formats/<kind>`                  -> Browse by Format (Scenes, Letters, Guides, Music)
 *     - `/favorites`                       -> Saved Favorites, Offline Save & Backup
 *     - `/search`                          -> Dedicated Spoiler-Safe Search
 *     - `/stats`                           -> Dedicated Web Awesome Pro "By the Numbers"
 *                                             (`<wa-sparkline>`, `<wa-bar-chart>`,
 *                                             `<wa-doughnut-chart>`, `<wa-data-grid>`, `<wa-tree>`)
 *     - `/<slug>`                          -> Individual Bonus Scene / Letter / Guide Reader
 * ============================================================================
 */

import { OG_CDN_BASE, describeCollection, resolveOgImageForSlug } from './catalog.mjs';
import { clampMetaText, escapeHtml, safeJsonForScript } from './markdown.mjs';

export const ASSET_VERSION = '20261231b';
export const WA_PRO_BASE = 'https://ka-p.webawesome.com/kit/bb765cf132c5414e/webawesome@3.16.0';
export const FA_PRO_KIT_CODE = 'ec060982d4';
export const PWA_CDN_BASE = 'https://assets.raggiesoft.com/raggiesoft-backstage/images/pwa-icons';

const IOS_SPLASH_SPECS = [
  { dw: 1024, dh: 1366, dpr: 2, pw: 2048, ph: 2732 },
  { dw: 1032, dh: 1376, dpr: 2, pw: 2064, ph: 2752 },
  { dw: 834, dh: 1210, dpr: 2, pw: 1668, ph: 2420 },
  { dw: 834, dh: 1194, dpr: 2, pw: 1668, ph: 2388 },
  { dw: 834, dh: 1112, dpr: 2, pw: 1668, ph: 2224 },
  { dw: 768, dh: 1024, dpr: 2, pw: 1536, ph: 2048 },
  { dw: 820, dh: 1180, dpr: 2, pw: 1640, ph: 2360 },
  { dw: 810, dh: 1080, dpr: 2, pw: 1620, ph: 2160 },
  { dw: 744, dh: 1133, dpr: 2, pw: 1488, ph: 2266 },
  { dw: 440, dh: 956, dpr: 3, pw: 1320, ph: 2868 },
  { dw: 402, dh: 874, dpr: 3, pw: 1206, ph: 2622 },
  { dw: 420, dh: 912, dpr: 3, pw: 1260, ph: 2736 },
  { dw: 430, dh: 932, dpr: 3, pw: 1290, ph: 2796 },
  { dw: 393, dh: 852, dpr: 3, pw: 1179, ph: 2556 },
  { dw: 390, dh: 844, dpr: 3, pw: 1170, ph: 2532 },
  { dw: 428, dh: 926, dpr: 3, pw: 1284, ph: 2778 },
  { dw: 360, dh: 780, dpr: 3, pw: 1080, ph: 2340 },
  { dw: 414, dh: 896, dpr: 3, pw: 1242, ph: 2688 },
  { dw: 375, dh: 812, dpr: 3, pw: 1125, ph: 2436 },
  { dw: 414, dh: 896, dpr: 2, pw: 828, ph: 1792 },
  { dw: 414, dh: 736, dpr: 3, pw: 1242, ph: 2208 },
  { dw: 375, dh: 667, dpr: 2, pw: 750, ph: 1334 },
  { dw: 320, dh: 568, dpr: 2, pw: 640, ph: 1136 }
];

/**
 * Renders all 92 Light & Dark iOS/iPadOS startup splash `<link>` tags.
 * @returns {string}
 */
function renderIosSplashLinksHtml() {
  const lines = [];
  for (const s of IOS_SPLASH_SPECS) {
    lines.push(
      `    <link rel="apple-touch-startup-image" href="${PWA_CDN_BASE}/apple-splash-${s.pw}-${s.ph}.jpg?v=${ASSET_VERSION}" media="(device-width: ${s.dw}px) and (device-height: ${s.dh}px) and (-webkit-device-pixel-ratio: ${s.dpr}) and (orientation: portrait)" />`,
      `    <link rel="apple-touch-startup-image" href="${PWA_CDN_BASE}/apple-splash-${s.ph}-${s.pw}.jpg?v=${ASSET_VERSION}" media="(device-width: ${s.dw}px) and (device-height: ${s.dh}px) and (-webkit-device-pixel-ratio: ${s.dpr}) and (orientation: landscape)" />`,
      `    <link rel="apple-touch-startup-image" href="${PWA_CDN_BASE}/apple-splash-dark-${s.pw}-${s.ph}.jpg?v=${ASSET_VERSION}" media="(prefers-color-scheme: dark) and (device-width: ${s.dw}px) and (device-height: ${s.dh}px) and (-webkit-device-pixel-ratio: ${s.dpr}) and (orientation: portrait)" />`,
      `    <link rel="apple-touch-startup-image" href="${PWA_CDN_BASE}/apple-splash-dark-${s.ph}-${s.pw}.jpg?v=${ASSET_VERSION}" media="(prefers-color-scheme: dark) and (device-width: ${s.dw}px) and (device-height: ${s.dh}px) and (-webkit-device-pixel-ratio: ${s.dpr}) and (orientation: landscape)" />`
    );
  }
  return lines.join('\n');
}

/**
 * Renders a tactile `2:3` vertical Book Jacket Card (novels ALWAYS use `2:3` covers!).
 *
 * @param {Record<string, any>} col
 * @returns {string}
 */
export function renderBookJacketCard(col) {
  const countLabel = `${col.dossierCount} ${col.dossierCount === 1 ? 'Bonus Item' : 'Bonus Items'}`;
  return `
    <a href="${escapeHtml(col.routePath)}" class="bs-jacket-card">
      <div class="bs-jacket-frame">
        <img
          src="${escapeHtml(col.cover2x3)}"
          alt="${escapeHtml(col.title)} book cover"
          width="400"
          height="600"
          loading="lazy"
          decoding="async"
        />
        <span class="bs-jacket-pill">${escapeHtml(countLabel)}</span>
      </div>
      <div class="bs-jacket-body">
        <h3 class="bs-jacket-title">${escapeHtml(col.title)}</h3>
        <p class="bs-jacket-sub">${escapeHtml(col.shortDescription || '')}</p>
      </div>
    </a>`;
}

/**
 * Renders a tactile `1:1` square Album Sleeve Card (music ALWAYS uses `1:1` covers!).
 *
 * @param {Record<string, any>} album
 * @returns {string}
 */
export function renderAlbumSleeveCard(album) {
  const notesCount =
    (album.linerNotesHtml ? 1 : 0) +
    (album.studioArchives?.length || 0) +
    (album.tracksWithNotesCount || 0);
  const pillText =
    notesCount > 0
      ? `${album.tracksWithNotesCount || album.totalTracks} Song Stories`
      : `${album.totalTracks} Tracks`;

  return `
    <a href="${escapeHtml(album.routePath)}" class="bs-album-card">
      <div class="bs-album-frame">
        <img
          src="${escapeHtml(album.cover1x1)}"
          alt="${escapeHtml(album.title)} by ${escapeHtml(album.artistName)} album cover"
          width="500"
          height="500"
          loading="lazy"
          decoding="async"
        />
        <span class="bs-jacket-pill">${escapeHtml(pillText)}</span>
      </div>
      <div class="bs-jacket-body">
        <span style="font-size:0.72rem;font-weight:800;color:var(--bs-primary);text-transform:uppercase;letter-spacing:0.04em;">
          ${escapeHtml(album.artistName)}${album.year ? ` • ${escapeHtml(album.year)}` : ''}
        </span>
        <h3 class="bs-jacket-title">${escapeHtml(album.title)}</h3>
        <p class="bs-jacket-sub">${escapeHtml(album.subtitle || album.description || album.albumTypeLabel || '')}</p>
      </div>
    </a>`;
}

/**
 * Renders a tactile `1:1` square Band / Artist Card for `/music`.
 *
 * @param {Record<string, any>} artist
 * @returns {string}
 */
export function renderBandSquareCard(artist) {
  const pillText = `${artist.albumCount} ${artist.albumCount === 1 ? 'Album' : 'Albums'}`;
  const subParts = [];
  if (artist.linerCount > 0) subParts.push(`${artist.linerCount} Liner Booklets`);
  if (artist.trackNotesCount > 0) subParts.push(`${artist.trackNotesCount} Song Stories`);
  const subText = subParts.join(' • ') || 'Engine Room Records Artist';

  return `
    <a href="${escapeHtml(artist.routePath)}" class="bs-album-card">
      <div class="bs-album-frame">
        <img
          src="${escapeHtml(artist.cover1x1)}"
          alt="${escapeHtml(artist.name)} discography artwork"
          width="500"
          height="500"
          loading="lazy"
          decoding="async"
        />
        <span class="bs-jacket-pill">${escapeHtml(pillText)}</span>
      </div>
      <div class="bs-jacket-body">
        <h3 class="bs-jacket-title">${escapeHtml(artist.name)}</h3>
        <p class="bs-jacket-sub">${escapeHtml(subText)}</p>
      </div>
    </a>`;
}

/**
 * Renders a bonus item `<wa-card>` with Format Badge, Chapter Reading-Spot Badge,
 * and automatic Spoiler Shield veiling on `mid` and `late` story items!
 *
 * @param {Record<string, any>} item
 * @param {Record<string, any>} booksMap
 * @param {object} [opts]
 * @param {boolean} [opts.isSearchCard]
 * @returns {string}
 */
export function renderBonusCard(item, booksMap = {}, opts = {}) {
  const col = describeCollection(item, booksMap);
  const searchHaystack = [
    item.title,
    item.subtitle,
    col.label,
    item.formatLabel,
    item.readAfterLabel,
    item.sender,
    item.recipient,
    item.location,
    item.date
  ]
    .filter(Boolean)
    .join(' ');

  const hasMedia = Boolean(item.image);
  const mediaSlotHtml = hasMedia
    ? `<img slot="media" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}" width="704" height="396" loading="lazy" class="bs-card-media-img" />`
    : '';

  const tier = item.spoilerTier || 'none';
  const needsVeil = tier === 'mid' || tier === 'late';
  const searchAttr = opts.isSearchCard ? ' data-bs-search-card="true"' : '';

  return `
    <wa-card${hasMedia ? ' with-media' : ''}
      class="bs-card"
      data-bs-card="true"${searchAttr}
      data-bs-book="${escapeHtml(item.bookSlug || '')}"
      data-bs-format="${escapeHtml(item.formatKind || 'scene')}"
      data-bs-spoiler-tier="${escapeHtml(tier)}"
      data-bs-search="${escapeHtml(searchHaystack)}"
    >
      ${mediaSlotHtml}
      <div>
        <div class="bs-card-meta">
          <wa-badge variant="${escapeHtml(item.formatBadgeVariant || 'brand')}" appearance="filled-outlined" pill>
            <wa-icon family="duotone" name="${escapeHtml(item.formatIcon || 'clapperboard-play')}" aria-hidden="true"></wa-icon>&nbsp;${escapeHtml(item.formatLabel || 'Bonus Scene')}
          </wa-badge>
          <wa-tag size="small" pill>${escapeHtml(item.readAfterLabel || col.label)}</wa-tag>
        </div>
        <h3 class="bs-card-title"><a href="${escapeHtml(item.routePath)}">${escapeHtml(item.title)}</a></h3>
        ${item.subtitle ? `<div class="bs-card-subtitle">${escapeHtml(item.subtitle)}</div>` : ''}
        <div class="bs-spoiler-veil-box">
          <p class="bs-card-summary">${escapeHtml(item.summary || '')}</p>
          ${
            needsVeil
              ? `<div class="bs-spoiler-curtain">
                  <span><wa-icon family="duotone" name="eye-slash" aria-hidden="true"></wa-icon> Summary hidden (${escapeHtml(item.readAfterLabel || 'Later Chapters')})</span>
                  <wa-button size="small" variant="neutral" appearance="outlined" data-bs-reveal-card="true">Reveal Summary</wa-button>
                </div>`
              : ''
          }
        </div>
      </div>
      <div class="bs-card-actions">
        <wa-button variant="brand" size="small" href="${escapeHtml(item.routePath)}">
          <wa-icon slot="start" family="duotone" name="book-open" aria-hidden="true"></wa-icon>
          Read<span class="visually-hidden">: ${escapeHtml(item.title)}</span>
        </wa-button>
        <wa-button variant="neutral" appearance="outlined" size="small" data-bs-preview-slug="${escapeHtml(item.slug)}">
          <wa-icon slot="start" family="duotone" name="expand" aria-hidden="true"></wa-icon>
          Quick View<span class="visually-hidden">: ${escapeHtml(item.title)}</span>
        </wa-button>
        <wa-button variant="neutral" appearance="plain" size="small" data-bs-fav-slug="${escapeHtml(item.slug)}" aria-pressed="false" title="Save to Favorites">
          <wa-icon family="duotone" name="bookmark" aria-hidden="true"></wa-icon>
          <span class="visually-hidden bs-fav-btn-label">Save to Favorites</span>
        </wa-button>
      </div>
    </wa-card>`;
}

/**
 * Renders a widescreen `16:9` Story Arc Playlist card.
 *
 * @param {Record<string, any>} arc
 * @returns {string}
 */
export function renderStoryArcCard(arc) {
  const rawImg = String(arc.image || '');
  const imgSrc = rawImg.startsWith('http')
    ? rawImg
    : `https://assets.raggiesoft.com/${rawImg.replace(/^\/+/, '')}`;
  const detailHref = `/arcs/${arc.backstage_playlist_slug}`;
  const startBookUrl = `https://books.raggiesoft.com${arc.start_url || `/${arc.series_slug}`}`;
  const readTimeLabel =
    Number(arc.reading_hours || 0) >= 1
      ? `~${Number(arc.reading_hours).toFixed(1)} hrs`
      : `~${Number(arc.reading_minutes || 1)} min`;

  return `
    <wa-card with-media class="bs-dossier-card">
      <a href="${escapeHtml(detailHref)}" slot="media" tabindex="-1" aria-hidden="true">
        <img
          src="${escapeHtml(imgSrc)}"
          alt=""
          width="800"
          height="450"
          loading="lazy"
          decoding="async"
          class="bs-card-media-img"
        />
      </a>
      <div>
        <div class="bs-card-meta">
          <wa-badge variant="brand" appearance="filled-outlined" pill>
            <wa-icon family="duotone" name="timeline" aria-hidden="true"></wa-icon>&nbsp;${escapeHtml(arc.series_title)}
          </wa-badge>
          <wa-tag size="small" pill>${Number(arc.part_count || 0)} Chapters${Number(arc.backstage_count || 0) > 0 ? ` + ${Number(arc.backstage_count)} Bonus` : ''} • ${escapeHtml(readTimeLabel)}</wa-tag>
        </div>
        <h3 class="bs-card-title"><a href="${escapeHtml(detailHref)}">${escapeHtml(arc.title)}</a></h3>
        ${arc.subtitle ? `<p class="bs-card-subtitle">${escapeHtml(arc.subtitle)}</p>` : ''}
        <p class="bs-card-summary">${escapeHtml(arc.description || '')}</p>
      </div>
      <div class="bs-card-footer">
        <wa-button variant="brand" size="small" href="${escapeHtml(detailHref)}">
          <wa-icon slot="start" family="duotone" name="timeline" aria-hidden="true"></wa-icon>
          View Playlist (${Number(arc.stop_count || 0)})
        </wa-button>
        <wa-button variant="neutral" appearance="outlined" size="small" href="${escapeHtml(startBookUrl)}" target="_blank" rel="noopener" data-bs-companion="books" data-bs-companion-slug="${escapeHtml(arc.series_slug)}">
          <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
          Start in Reader ↗
        </wa-button>
      </div>
    </wa-card>`;
}

/**
 * Renders the Flush-Left Collapsible App Sidebar (`left: 0`) showing:
 *   1. Main Browse Views (`Home`, `By Book`, `Music & Albums`, `Story Arcs`, `Worlds & Places`, `Saved Favorites`, `Search`, `By the Numbers`)
 *   2. All 11 Novels with `2:3` book jacket thumbnails
 *   3. All 8 Bands with `1:1` square album thumbnails
 */
function renderFlushLeftSidebar({ canonicalPath, groups, musicCatalog }) {
  const isRouteActive = (href) => {
    if (href === '/') return canonicalPath === '/';
    return canonicalPath === href || canonicalPath.startsWith(`${href}/`);
  };

  const primaryLinks = [
    { href: '/', label: 'Home', icon: 'house', count: '' },
    { href: '/books', label: 'By Book', icon: 'books', count: String(groups.bookCollections.length) },
    { href: '/music', label: 'Music & Albums', icon: 'compact-disc', count: String(musicCatalog.totals.albumCount) },
    { href: '/arcs', label: 'Story Arcs', icon: 'timeline', count: String(groups.counts.storyArcs) },
    { href: '/worlds', label: 'Worlds & Places', icon: 'globe', count: String(groups.counts.worlds + groups.bookFieldGuides.length) },
    { href: '/favorites', label: 'Saved Favorites', icon: 'bookmark', count: '', favBadge: true },
    { href: '/search', label: 'Search Archive', icon: 'magnifying-glass', count: '' },
    { href: '/stats', label: 'By the Numbers', icon: 'chart-column', count: '' }
  ];

  const primaryHtml = primaryLinks
    .map((lnk) => {
      const active = isRouteActive(lnk.href);
      const countAttr = lnk.favBadge ? ' data-bs-fav-count="true"' : '';
      return `
        <li>
          <a href="${lnk.href}" class="bs-rail-link"${active ? ' aria-current="page"' : ''}>
            <span class="bs-rail-link-main">
              <wa-icon family="duotone" name="${lnk.icon}" aria-hidden="true"></wa-icon>
              <span class="bs-rail-link-text">${escapeHtml(lnk.label)}</span>
            </span>
            <span class="bs-rail-count"${countAttr}>${escapeHtml(lnk.count)}</span>
          </a>
        </li>`;
    })
    .join('');

  const booksHtml = groups.bookCollections
    .map((bc) => {
      const active = isRouteActive(bc.routePath);
      return `
        <li>
          <a href="${escapeHtml(bc.routePath)}" class="bs-rail-link"${active ? ' aria-current="page"' : ''}>
            <span class="bs-rail-link-main">
              <img src="${escapeHtml(bc.cover2x3)}" alt="" width="20" height="30" loading="lazy" class="bs-rail-thumb" />
              <span class="bs-rail-link-text">${escapeHtml(bc.title)}</span>
            </span>
            <span class="bs-rail-count">${bc.dossierCount}</span>
          </a>
        </li>`;
    })
    .join('');

  const bandsHtml = musicCatalog.artists
    .map((art) => {
      const active = isRouteActive(art.routePath);
      return `
        <li>
          <a href="${escapeHtml(art.routePath)}" class="bs-rail-link"${active ? ' aria-current="page"' : ''}>
            <span class="bs-rail-link-main">
              <img src="${escapeHtml(art.cover1x1)}" alt="" width="24" height="24" loading="lazy" class="bs-rail-thumb-square" />
              <span class="bs-rail-link-text">${escapeHtml(art.name)}</span>
            </span>
            <span class="bs-rail-count">${art.albumCount}</span>
          </a>
        </li>`;
    })
    .join('');

  return `
    <aside class="bs-left-rail" aria-label="Backstage Library Navigation">
      <div class="bs-left-rail-sticky">
        <div>
          <div class="bs-rail-head">
            <span class="bs-rail-group-label" style="margin:0;padding:0;">Explore Backstage</span>
            <button type="button" class="bs-rail-collapse-btn" data-bs-toggle-sidebar="true" title="Hide sidebar (Shortcut: [)" aria-label="Hide left sidebar">
              [ Hide
            </button>
          </div>
          <ul class="bs-rail-list" style="margin-block-start:0.35rem;">
            ${primaryHtml}
          </ul>
        </div>

        <div>
          <span class="bs-rail-group-label">Novels</span>
          <ul class="bs-rail-list">
            ${booksHtml}
          </ul>
        </div>

        <div>
          <span class="bs-rail-group-label">Music &amp; Bands</span>
          <ul class="bs-rail-list">
            ${bandsHtml}
          </ul>
        </div>
      </div>
    </aside>`;
}

/**
 * Renders the outer HTML5 document shell (`<wa-page>`, full-width `<rs-ui-shell>`,
 * single-hamburger `< 768px` mobile header, flush-left sidebar, Reading Appearance
 * Studio drawer, Lightbox Zoom dialog, and Mandatory Work of Fiction Disclaimer).
 */
export function renderBackstageShell({
  title,
  description,
  canonicalPath = '/',
  ogImage = `${OG_CDN_BASE}/backstage-hub-og.jpg`,
  ogImageAlt = 'RaggieSoft Backstage — Bonus Scenes, Album Liner Notes & Story Worlds',
  noindex = false,
  groups,
  musicCatalog,
  subheaderHtml = '',
  bodyHtml,
  extraBottomJsonHtml = ''
}) {
  const safeTitle = escapeHtml(clampMetaText(title, 60));
  const safeDesc = escapeHtml(clampMetaText(description, 155));
  const safeOgAlt = escapeHtml(clampMetaText(ogImageAlt || title, 180));
  const isErrorPage = canonicalPath === '/404';
  const canonicalUrl = `https://backstage.raggiesoft.com${canonicalPath === '/' ? '' : canonicalPath}`;
  const robotsMetaHtml = noindex ? '\n    <meta name="robots" content="noindex, follow" />' : '';
  const canonicalLinkHtml = isErrorPage ? '' : `\n    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
  const splashLinksHtml = renderIosSplashLinksHtml();

  // Build `<rs-ui-shell>` Consumer configuration (`Library -> View -> Companion -> Help` canonical order,
  // zero technical jargon, zero hardcoded single-book button, zero duplicate Search icon!).
  const shellViews = [
    { id: 'view-home', title: 'Backstage Home', category: 'Explore', href: '/' },
    { id: 'view-books', title: 'Bonus Features by Book', category: 'Explore', href: '/books' },
    { id: 'view-music', title: 'Music Liner Notes & Album Vaults', category: 'Explore', href: '/music' },
    { id: 'view-arcs', title: 'Story Arc Reading Playlists', category: 'Explore', href: '/arcs' },
    { id: 'view-worlds', title: 'Campuses, Transit & World Guides', category: 'Explore', href: '/worlds' },
    { id: 'view-favorites', title: 'Saved Favorites & Portable Backup', category: 'Personal', href: '/favorites' },
    { id: 'view-search', title: 'Spoiler-Safe Search', category: 'Explore', href: '/search' },
    { id: 'view-stats', title: 'Archive by the Numbers & Full Index', category: 'Explore', href: '/stats' },
    ...groups.bookCollections.map((bc) => ({
      id: `view-book-${bc.bookSlug}`,
      title: `${bc.title} (${bc.dossierCount} Bonus Items)`,
      category: 'Novels',
      href: bc.routePath
    })),
    ...musicCatalog.artists.map((art) => ({
      id: `view-band-${art.artistSlug}`,
      title: `${art.name} (${art.albumCount} Albums)`,
      category: 'Music Bands',
      href: art.routePath
    }))
  ];

  const shellCommands = [
    { id: 'bs-home', label: 'Backstage Home', shortLabel: 'Home', menu: 'Library', ribbonTab: 'Explore', icon: 'home', href: '/', toolbar: true, quickStrip: true, primary: true },
    { id: 'bs-books', label: 'Bonus Features by Book', shortLabel: 'By Book', menu: 'Library', ribbonTab: 'Explore', icon: 'book-open', href: '/books', toolbar: true, quickStrip: true },
    { id: 'bs-music', label: 'Music & Album Liner Notes', shortLabel: 'Music', menu: 'Library', ribbonTab: 'Explore', icon: 'audio-waveform', href: '/music', toolbar: true, quickStrip: true },
    { id: 'bs-arcs', label: 'Story Arc Playlists', shortLabel: 'Story Arcs', menu: 'Library', ribbonTab: 'Explore', icon: 'signpost', href: '/arcs', toolbar: true, quickStrip: true },
    { id: 'bs-worlds', label: 'Worlds & Field Guides', shortLabel: 'Worlds', menu: 'Library', ribbonTab: 'Explore', icon: 'compass', href: '/worlds', toolbar: true },
    { id: 'bs-favorites', label: 'Saved Favorites & Backup', shortLabel: 'Favorites', menu: 'Library', ribbonTab: 'Personal', icon: 'bookmark', href: '/favorites', toolbar: true, quickStrip: true, separatorBefore: true },
    { id: 'bs-offline', label: 'Save Complete Archive Offline', shortLabel: 'Save Offline', menu: 'Library', ribbonTab: 'Personal', icon: 'download' },
    { id: 'bs-appearance', label: 'Text Size & Appearance...', shortLabel: 'Appearance', menu: 'View', ribbonTab: 'Appearance', icon: 'moon-theme', toolbar: true, quickStrip: true },
    { id: 'bs-toggle-sidebar', label: 'Show or Hide Left Sidebar', shortLabel: 'Sidebar', menu: 'View', ribbonTab: 'Appearance', icon: 'layout-grid', shortcut: '[' },
    { id: 'bs-stats', label: 'Archive by the Numbers', shortLabel: 'By the Numbers', menu: 'View', ribbonTab: 'Explore', icon: 'table-grid', href: '/stats', separatorBefore: true },
    { id: 'comp-books', label: 'Open RaggieSoft Book Reader', shortLabel: 'Book Reader', menu: 'Companion', ribbonTab: 'Companion', icon: 'book-open', href: 'https://books.raggiesoft.com', external: true, toolbar: true, quickStrip: true },
    { id: 'comp-music', label: 'Open RaggieSoft Engine Room', shortLabel: 'Engine Room', menu: 'Companion', ribbonTab: 'Companion', icon: 'audio-waveform', href: 'https://music.raggiesoft.com', external: true, toolbar: true, quickStrip: true },
    { id: 'comp-crossroads', label: 'Open Story Crossroads', shortLabel: 'Crossroads', menu: 'Companion', ribbonTab: 'Companion', icon: 'signpost', href: 'https://crossroads.raggiesoft.com', external: true },
    { id: 'bs-search-page', label: 'Search Bonus Scenes & Liner Notes', shortLabel: 'Search Page', menu: 'Help', ribbonTab: 'Explore', icon: 'search', href: '/search' },
    { id: 'bs-install', label: 'Install App Guide', shortLabel: 'Install', menu: 'Help', ribbonTab: 'Companion', icon: 'help' },
    { id: 'bs-about', label: 'About Backstage & Work of Fiction Notice', shortLabel: 'About', menu: 'Help', ribbonTab: 'Companion', icon: 'info', separatorBefore: true }
  ];

  const leftSidebarHtml = renderFlushLeftSidebar({ canonicalPath, groups, musicCatalog });

  // Mobile drawer section links so < 768px phones get full Backstage navigation inside the single hamburger menu
  const mobileDrawerLinksHtml = `
    <div style="padding:0.75rem 1rem;border-block-end:1px solid rgba(148,163,184,0.22);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.45rem;">
      <a href="/" class="bs-rail-link">Home</a>
      <a href="/books" class="bs-rail-link">By Book (${groups.bookCollections.length})</a>
      <a href="/music" class="bs-rail-link">Music (${musicCatalog.totals.albumCount})</a>
      <a href="/arcs" class="bs-rail-link">Story Arcs (${groups.counts.storyArcs})</a>
      <a href="/worlds" class="bs-rail-link">Worlds &amp; Places</a>
      <a href="/favorites" class="bs-rail-link">Favorites</a>
      <a href="/search" class="bs-rail-link">Search</a>
      <a href="/stats" class="bs-rail-link">By the Numbers</a>
    </div>`;

  return `<!DOCTYPE html>
<html lang="en-US" data-site-locale="en-us" class="wa-theme-default wa-palette-default" data-fa-kit-code="${FA_PRO_KIT_CODE}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="color-scheme" content="light dark" />
    <script>
      try {
        var s = localStorage.getItem('color-scheme') || 'system';
        var f = localStorage.getItem('rs_bs_font') || 'georgia';
        var fpx = Number(localStorage.getItem('rs_bs_font_px') || 17);
        var t = localStorage.getItem('bs-wa-theme') || 'default';
        var p = localStorage.getItem('bs-wa-palette') || 'default';
        var sb = localStorage.getItem('rs_bs_sidebar_collapsed') === '1';
        var shOff = localStorage.getItem('rs_bs_spoiler_shield') === 'off';
        var vt = ['default', 'awesome', 'glossy', 'mellow', 'premium'];
        var vp = ['default', 'elegant', 'natural', 'vogue'];
        if (vt.indexOf(t) === -1) t = 'default';
        if (vp.indexOf(p) === -1) p = 'default';
        var sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        var isDark = s === 'dark' || s === 'dark-sepia' || ((s === 'system' || s === 'sepia-system') && sysDark);
        var rPal = s === 'sepia' ? 'sepia' : (s === 'dark-sepia' ? 'dark-sepia' : (s === 'sepia-system' ? (isDark ? 'dark-sepia' : 'sepia') : 'standard'));
        document.querySelector('meta[name="color-scheme"]').content = s === 'system' ? 'light dark' : (isDark ? 'dark' : 'light');
        var isPwa =
          window.navigator.standalone === true ||
          (window.matchMedia &&
            window.matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: minimal-ui), (display-mode: fullscreen)').matches);
        var ua = navigator.userAgent || '';
        var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        var root = document.documentElement;
        root.className = 'wa-theme-' + t + ' wa-palette-' + p + (isDark ? ' wa-dark' : '') + (isPwa ? ' is-pwa-standalone' : '');
        root.setAttribute('data-theme', isDark ? 'dark' : 'light');
        root.setAttribute('data-bs-reading-palette', rPal);
        root.setAttribute('data-bs-font', f);
        if (fpx >= 14 && fpx <= 26) root.style.setProperty('--bs-reading-size', (fpx / 16).toFixed(3) + 'rem');
        if (sb) root.setAttribute('data-bs-sidebar', 'collapsed');
        if (shOff) root.setAttribute('data-bs-spoiler-shield', 'off');
        root.setAttribute('data-pwa', isPwa ? 'standalone' : 'browser');
        if (isIOS) root.setAttribute('data-os', 'ios');
      } catch (e) {}
    </script>

    <link rel="preconnect" href="https://assets.raggiesoft.com" crossorigin />
    <link rel="preconnect" href="https://ka-p.webawesome.com" crossorigin />
    <link rel="preconnect" href="https://kit.fontawesome.com" crossorigin />

    <link rel="manifest" href="/manifest.json" />
    <meta name="theme-color" content="#070b14" media="(prefers-color-scheme: dark)" />
    <meta name="theme-color" content="#861f41" media="(prefers-color-scheme: light)" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="Backstage" />
    <link rel="icon" href="/favicon.ico?v=${ASSET_VERSION}" sizes="32x32" />
    <link rel="icon" type="image/svg+xml" href="/icons/icon.svg?v=${ASSET_VERSION}" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png?v=${ASSET_VERSION}" />
    <link rel="icon" type="image/png" sizes="512x512" href="/icons/icon-512.png?v=${ASSET_VERSION}" />
    <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-icon-180.png?v=${ASSET_VERSION}" />
    <link rel="apple-touch-icon" sizes="512x512" href="/icons/apple-icon-512.png?v=${ASSET_VERSION}" />

    <link rel="stylesheet" href="https://assets.raggiesoft.com/common/css/raggiesoft-network.css?v=${ASSET_VERSION}" />
    <link rel="stylesheet" href="/shell/raggiesoft-ui-shell.css?v=${ASSET_VERSION}" />
    <link rel="stylesheet" href="https://assets.raggiesoft.com/common/css/raggiesoft-settings.css?v=${ASSET_VERSION}" />
    <script src="/shell/raggiesoft-ui-shell.js?v=${ASSET_VERSION}" defer></script>
    <script src="https://assets.raggiesoft.com/common/js/raggiesoft-settings.js?v=${ASSET_VERSION}" defer></script>
${splashLinksHtml}

    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />${robotsMetaHtml}${canonicalLinkHtml}
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="${canonicalPath === '/' ? 'website' : 'article'}" />
    <meta property="og:site_name" content="RaggieSoft Backstage" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:logo" content="https://assets.raggiesoft.com/raggiesoft-backstage/images/pwa-icons/icon-512.png" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${safeOgAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <meta name="twitter:image:alt" content="${safeOgAlt}" />

    <script type="application/ld+json">${safeJsonForScript({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://raggiesoft.com/#organization',
          name: 'RaggieSoft',
          url: 'https://raggiesoft.com'
        },
        {
          '@type': 'WebSite',
          '@id': 'https://backstage.raggiesoft.com/#website',
          url: 'https://backstage.raggiesoft.com',
          name: 'RaggieSoft Backstage',
          publisher: { '@id': 'https://raggiesoft.com/#organization' }
        },
        {
          '@type': 'WebApplication',
          '@id': 'https://backstage.raggiesoft.com/#webapp',
          name: 'RaggieSoft Backstage',
          url: 'https://backstage.raggiesoft.com',
          applicationCategory: 'EntertainmentApplication',
          operatingSystem: 'Web, macOS, Windows, Linux, iOS, Android',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: clampMetaText(title, 60),
          description: clampMetaText(description, 155),
          isPartOf: { '@id': 'https://backstage.raggiesoft.com/#website' },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage,
            width: 1200,
            height: 630
          },
          license: 'https://creativecommons.org/licenses/by-sa/4.0/'
        }
      ]
    })}</script>

    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/themes/default.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/themes/awesome.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/themes/glossy.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/themes/mellow.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/themes/premium.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/color/palettes/default.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/color/palettes/elegant.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/color/palettes/natural.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/color/palettes/vogue.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/utilities.css" />
    <link rel="stylesheet" href="${WA_PRO_BASE}/styles/native.css" />
    <script type="module" src="${WA_PRO_BASE}/webawesome.loader.js"></script>
    <link rel="stylesheet" href="https://kit.fontawesome.com/${FA_PRO_KIT_CODE}.css" crossorigin="anonymous" />
    <link rel="stylesheet" href="/assets/backstage.css?v=${ASSET_VERSION}" />
  </head>
  <body>
    <a href="#content" class="skip-link">Skip to Backstage main content</a>

    <nav class="rs-network-bar" aria-label="RaggieSoft Ecosystem Network"></nav>

    <wa-page disable-navigation-toggle mobile-breakpoint="920" class="bs-page">
      <div slot="header" class="bs-header">
        <div class="bs-ui-shell-host">
          <rs-ui-shell
            id="rs-backstage-ui-shell"
            app-slug="backstage"
            app-name="RaggieSoft Backstage"
            family="consumer"
            brand-href="/"
            brand-logo="/icons/icon-192.png?v=${ASSET_VERSION}"
            brand-icon="book-open"
            allow-focus="true"
          >
            <script type="application/json" data-rs-shell-config>${safeJsonForScript({
              views: shellViews,
              commands: shellCommands
            })}</script>
          </rs-ui-shell>
        </div>

        <div class="bs-mobile-header">
          <a href="/" class="bs-brand">
            <img src="/icons/icon-192.png?v=${ASSET_VERSION}" alt="" width="29" height="29" class="bs-brand-icon" />
            <span>RaggieSoft Backstage</span>
          </a>
          <div class="bs-mobile-actions">
            <wa-button size="small" variant="neutral" appearance="outlined" href="/search" aria-label="Search Backstage">
              <wa-icon family="duotone" name="magnifying-glass" aria-hidden="true"></wa-icon>
            </wa-button>
            <wa-button size="small" variant="neutral" appearance="outlined" data-bs-open-appearance="true" aria-label="Appearance and text size">
              <wa-icon family="duotone" name="sliders" aria-hidden="true"></wa-icon>
            </wa-button>
            <button
              type="button"
              class="rs-mobile-header-toggle"
              data-rs-mobile-toggle
              data-open-label="Open RaggieSoft menu"
              data-close-label="Close RaggieSoft menu"
              aria-expanded="false"
              aria-controls="header-navigation-panel"
              aria-label="Open RaggieSoft menu"
            >
              <svg class="rs-icon-bars" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
              <svg class="rs-icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div id="header-navigation-panel" data-rs-collapsible="true">${mobileDrawerLinksHtml}</div>
      </div>

      <div class="bs-workspace">
        ${leftSidebarHtml}

        <div class="bs-stage-column">
          ${subheaderHtml}
          <main id="content" tabindex="-1">
            ${bodyHtml}
          </main>
        </div>
      </div>

      <div slot="footer" class="bs-footer">
        <div class="bs-container">
          <div class="bs-disclaimer" role="note" aria-label="Fictitious Persons and Entities Disclaimer">
            <strong>Work of Fiction Notice:</strong> All narrative characters, bands (including The Stardust Engine, Fractured Prisms, Crimson Node, The Paper Wall, Firelight, Mana Canvas, The Arctic Symphony Project, and The Hoshizora Ensemble), biographies, universities and schools (including <strong>Commonwealth Polytechnic Institute / CPI</strong>, Virginia Dominion University / VDU, The Forgers, The Crucible, and Morrison Middle School), corporations (including OmniCorp, Vectron Energy Corp., Quantum Corporation, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (TAPS, CVTA, ShoreLine Transit, Blue Ridge Transit, and Radford Transit), in-universe correspondence, legal filings, and any entity with <strong>&ldquo;LLC&rdquo;</strong>, <strong>&ldquo;Trust&rdquo;</strong>, or <strong>&ldquo;Holdings&rdquo;</strong> in its name are <strong>100% works of fiction</strong> inside the RaggieSoft universe. Any resemblance to actual persons, living or dead, or actual institutions is purely coincidental. In real life, <strong>RaggieSoft</strong>, <strong>Ocean View Archives</strong>, <strong>Engine Room Records</strong> (no &ldquo;LLC&rdquo;), and <strong>RaggieSoft Story Crossroads</strong> are unincorporated personal creative brand names of <strong>Michael P. Ragsdale</strong>.
          </div>
          <div class="bs-footer-bar">
            <p style="margin:0;">
              &copy; <span data-rs-copyright-start="2026">${(() => {
                const nyYr = Number.parseInt(
                  new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric' }).format(new Date()),
                  10
                );
                return Number.isFinite(nyYr) && nyYr > 2026 ? `2026&ndash;${nyYr}` : '2026';
              })()}</span> Michael P. Ragsdale / RaggieSoft. Code licensed under the
              <a href="https://opensource.org/licenses/MIT" class="bs-link" target="_blank" rel="noopener noreferrer">MIT License</a>.
              Creative content licensed under
              <a href="https://creativecommons.org/licenses/by-sa/4.0/" class="bs-link" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
            </p>
            <div class="bs-footer-links">
              <a href="https://books.raggiesoft.com" class="bs-link"><wa-icon family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon> Book Reader</a>
              <a href="https://music.raggiesoft.com" class="bs-link"><wa-icon family="duotone" name="headphones" aria-hidden="true"></wa-icon> RaggieSoft Engine Room</a>
              <a href="https://crossroads.raggiesoft.com" class="bs-link"><wa-icon family="duotone" name="signs-post" aria-hidden="true"></wa-icon> Story Crossroads</a>
              <a href="/stats" class="bs-link"><wa-icon family="duotone" name="chart-column" aria-hidden="true"></wa-icon> By the Numbers</a>
              <a href="https://raggiesoft.com" class="bs-link"><wa-icon family="duotone" name="globe" aria-hidden="true"></wa-icon> RaggieSoft Hub</a>
              <a href="https://raggiesoft.com/about/privacy" class="bs-link">Privacy</a>
              <a href="https://raggiesoft.com/about/terms" class="bs-link">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </wa-page>

    <div class="bs-sidebar-restore-pill">
      <wa-button size="small" variant="neutral" appearance="filled-outlined" data-bs-toggle-sidebar="true">
        <wa-icon slot="start" family="duotone" name="sidebar" aria-hidden="true"></wa-icon>
        Show Sidebar [
      </wa-button>
    </div>

    <!-- Reading Typography, 6 Palettes & Appearance Studio (<wa-drawer>) -->
    <wa-drawer id="bs-appearance-drawer" label="Text Size &amp; Reading Appearance" placement="end" light-dismiss>
      <div class="bs-studio-stack">
        <p class="bs-studio-note">
          Customize lighting, reading palette, typeface, and text size to match RaggieSoft Book Reader.
        </p>

        <wa-radio-group id="bs-scheme-radios" label="Reading Palette &amp; Lighting" value="system">
          <wa-radio value="system">Match Device (Auto Daylight / Night)</wa-radio>
          <wa-radio value="light">Daylight</wa-radio>
          <wa-radio value="sepia">Sepia Parchment</wa-radio>
          <wa-radio value="sepia-system">Sepia Auto (Parchment Day / Warm Night)</wa-radio>
          <wa-radio value="dark">Night</wa-radio>
          <wa-radio value="dark-sepia">Warm Night</wa-radio>
        </wa-radio-group>

        <wa-divider></wa-divider>

        <div>
          <label for="bs-font-select" style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:0.35rem;">Reading Typeface</label>
          <select id="bs-font-select" style="width:100%;padding:0.5rem 0.65rem;border-radius:0.5rem;border:1px solid var(--bs-border);background:var(--bs-surface);color:var(--bs-text);font-size:0.9rem;">
            <option value="georgia">Classic Serif (Georgia)</option>
            <option value="lora">Book Serif (Lora)</option>
            <option value="system">System Sans</option>
            <option value="inter">Modern Sans (Inter)</option>
            <option value="atkinson">Atkinson Hyperlegible</option>
            <option value="opendyslexic">OpenDyslexic</option>
          </select>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.88rem;margin-bottom:0.3rem;">
            <label for="bs-size-range">Reading Text Size</label>
            <span id="bs-size-value">17 px</span>
          </div>
          <input id="bs-size-range" type="range" min="14" max="26" step="1" value="17" style="width:100%;" />
        </div>

        <wa-divider></wa-divider>

        <div>
          <wa-switch data-bs-global-spoiler-switch="true" checked>Spoiler Shield (Veil Mid &amp; Late-Book Summaries)</wa-switch>
        </div>

        <wa-divider></wa-divider>

        <wa-radio-group id="bs-theme-radios" label="Card &amp; Interface Style" value="default">
          <wa-radio value="default">Default — Crisp Archival</wa-radio>
          <wa-radio value="awesome">Awesome — Playbill</wa-radio>
          <wa-radio value="glossy">Glossy — Screening Room</wa-radio>
          <wa-radio value="mellow">Mellow — Reading Lamp</wa-radio>
          <wa-radio value="premium">Premium — Editorial Press</wa-radio>
        </wa-radio-group>

        <wa-radio-group id="bs-palette-radios" label="Accent Tone" value="default">
          <wa-radio value="default">Default — Slate &amp; Crimson</wa-radio>
          <wa-radio value="elegant">Elegant — Ivory &amp; Charcoal</wa-radio>
          <wa-radio value="natural">Natural — Botanical Stone</wa-radio>
          <wa-radio value="vogue">Vogue — Theatrical Noir</wa-radio>
        </wa-radio-group>
      </div>

      <div slot="footer" class="bs-card-actions">
        <wa-button id="bs-open-all-settings" variant="neutral" appearance="outlined" size="small">All RaggieSoft Settings…</wa-button>
        <wa-button id="bs-reset-appearance" variant="neutral" appearance="outlined" size="small">Reset</wa-button>
        <wa-button id="bs-close-appearance" variant="brand" size="small">Done</wa-button>
      </div>
    </wa-drawer>

    <!-- Full-Screen Illustration Lightbox (<wa-dialog>) -->
    <wa-dialog id="bs-lightbox-dialog" class="bs-lightbox-dialog" label="Illustration Inspection" light-dismiss>
      <img id="bs-lightbox-img" src="" alt="" class="bs-lightbox-img" />
      <p id="bs-lightbox-caption" class="bs-studio-note" style="margin:0.75rem 0 0;"></p>
      <div slot="footer" class="bs-card-actions">
        <wa-button id="bs-lightbox-close" variant="brand" size="small">Close</wa-button>
      </div>
    </wa-dialog>

    <!-- Quick View Dossier Modal (<wa-dialog>) -->
    <wa-dialog id="bs-preview-dialog" class="bs-dialog-width" label="Quick View" light-dismiss>
      <div id="bs-preview-meta"></div>
      <div id="bs-preview-body"></div>
      <div slot="footer" class="bs-footer-bar">
        <span class="bs-copy-pill">
          <span>Copy Link:</span>
          <wa-copy-button id="bs-preview-copy" value="https://backstage.raggiesoft.com/"></wa-copy-button>
        </span>
        <div class="bs-card-actions">
          <wa-button id="bs-preview-close" variant="neutral" appearance="outlined" size="small">Close</wa-button>
          <wa-button id="bs-preview-full-link" variant="brand" size="small" href="/">Open Full Page</wa-button>
        </div>
      </div>
    </wa-dialog>

    <!-- Saved Favorites & Offline Backup Modal (<wa-dialog>) -->
    <wa-dialog id="bs-vault-dialog" class="bs-dialog-width" label="Saved Favorites &amp; Offline Backup" light-dismiss>
      <div class="bs-studio-stack">
        <div data-bs-favorites-list="true"></div>
        <wa-divider></wa-divider>
        <div class="bs-card-actions">
          <wa-button id="bs-vault-save-offline" variant="brand" size="small">Save Archive Offline</wa-button>
          <wa-button id="bs-vault-export" variant="neutral" appearance="outlined" size="small">Export Backup</wa-button>
          <wa-button id="bs-vault-import-btn" variant="neutral" appearance="outlined" size="small">Restore Backup…</wa-button>
        </div>
        <p id="bs-vault-status" class="bs-studio-note" aria-live="polite"></p>
      </div>
      <div slot="footer" class="bs-card-actions">
        <wa-button variant="neutral" appearance="outlined" size="small" href="/favorites">Open Full Favorites Page</wa-button>
        <wa-button id="bs-vault-close" variant="brand" size="small">Done</wa-button>
      </div>
    </wa-dialog>

    <!-- Install App Guide (<wa-dialog>) -->
    <wa-dialog id="bs-ios-install-dialog" label="Install RaggieSoft Backstage" light-dismiss>
      <div class="bs-studio-stack">
        <p class="bs-studio-note">
          Install <strong>RaggieSoft Backstage</strong> alongside <strong>RaggieSoft Book Reader</strong> and <strong>RaggieSoft Engine Room</strong> for instant offline reading:
        </p>
        <wa-callout variant="brand">
          <strong>On iPhone or iPad:</strong> Tap <strong>Share</strong> in Safari, then choose <strong>Add to Home Screen</strong>.
        </wa-callout>
        <wa-callout variant="neutral">
          <strong>On Mac or Windows:</strong> Use your browser&rsquo;s <strong>Add to Dock / Install App</strong> option or install via <strong>RaggieSoft Launcher</strong>.
        </wa-callout>
      </div>
      <div slot="footer" class="bs-card-actions">
        <wa-button id="bs-close-ios-install" variant="brand" size="small">Got It</wa-button>
      </div>
    </wa-dialog>

    <!-- About Backstage & Fiction Notice (<wa-dialog>) -->
    <wa-dialog id="bs-about-dialog" class="bs-dialog-width" label="About RaggieSoft Backstage" light-dismiss>
      <div class="bs-studio-stack">
        <p class="bs-studio-note">
          <strong>RaggieSoft Backstage</strong> is the official behind-the-scenes companion to <strong>RaggieSoft Book Reader</strong> and <strong>RaggieSoft Engine Room</strong>—gathering off-camera bonus scenes, in-universe letters, album liner notes, studio console archives, track stories, and campus field guides in one spoiler-shielded home.
        </p>
        <p class="bs-studio-note">
          All characters, bands, schools, corporations, transit agencies, filings, and events are <strong>100% works of fiction</strong> by Michael P. Ragsdale.
        </p>
      </div>
      <div slot="footer" class="bs-card-actions">
        <wa-button id="bs-close-about" variant="brand" size="small">Close</wa-button>
      </div>
    </wa-dialog>

    <input id="bs-vault-import-file" type="file" accept="application/json,.json" hidden />
    ${extraBottomJsonHtml}
    <script src="/assets/backstage-client.js?v=${ASSET_VERSION}" defer></script>
    <script src="https://assets.raggiesoft.com/common/js/raggiesoft-network.js?v=${ASSET_VERSION}" defer></script>
  </body>
</html>`;
}

/**
 * Renders the Editorial Home Page (`/index.html`) inspired directly by `https://raggiesoft.com`:
 *   - Calm Editorial Masthead + Instant Search Bar
 *   - Twin Flagship Marquee Doors (`Books & Story Arcs` + `Music Liner Notes & Shared Worlds`)
 *   - Shelf 1: Bonus Features by Novel (`2:3` Vertical Book Jackets, 6 flagship + View All 11)
 *   - Shelf 2: Music Liner Notes & Studio Vaults (`1:1` Square Album Covers, 6 flagship + View All 40)
 *   - Shelf 3: Director's Cut Story Arcs (`16:9` Widescreen 3-Column Grid)
 *   - Shelf 4: Spoiler-Free World & Campus Spotlights (`16:9` Widescreen 3-Column Grid)
 *   - Shelf 5: Latest Dispatches from Cloudbrook Hollow
 */
export function renderHomePage({ items, groups, musicCatalog, dispatches, booksMap }) {
  const topBooks = groups.bookCollections.slice(0, 6);

  // Pick 6 diverse flagship albums across Engine Room Records that carry rich liner notes & song stories
  const preferredAlbumKeys = [
    'the-stardust-engine/1987-electric-color',
    'the-stardust-engine/1990-live-in-chicago',
    'fractured-prisms/1983-carnaby-street',
    'crimson-node/2002-crimson-node',
    'the-paper-wall/2003-eleventh-child-book-2',
    'the-arctic-symphony-project/1989-solstice'
  ];
  const featuredAlbums = [];
  for (const key of preferredAlbumKeys) {
    const hit = musicCatalog.albums.find((a) => `${a.artistSlug}/${a.albumSlug}` === key);
    if (hit) featuredAlbums.push(hit);
  }
  for (const alb of musicCatalog.albums) {
    if (featuredAlbums.length >= 6) break;
    if (!featuredAlbums.includes(alb) && alb.linerNotesHtml) featuredAlbums.push(alb);
  }

  const featuredArcs = (groups.storyArcs || []).slice(0, 3);

  // 3 guaranteed spoiler-free entry spotlights across Campus, Band Origins, and Early Book Corridor
  const spotlightSlugs = [
    'locations/cpi',
    'music/stardust-engine-origins',
    'books/rachel/the-wingman-briefing-ashley-and-bonnie'
  ];
  const spotlightItems = spotlightSlugs
    .map((sl) => items.find((i) => i.slug === sl))
    .filter(Boolean);

  const dispatchesHtml =
    dispatches.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="bs-home-updates-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="bs-home-updates-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="newspaper" aria-hidden="true"></wa-icon>
              Latest Dispatches from Cloudbrook Hollow
            </h2>
            <p class="bs-shelf-lead">Recent story, music, and platform notes from Hallie &amp; Jonah&rsquo;s dispatch desk.</p>
          </div>
          <wa-button variant="neutral" appearance="outlined" size="small" href="https://updates.raggiesoft.com" target="_blank" rel="noopener">
            All Studio Updates ↗
          </wa-button>
        </div>
        <div class="bs-grid">
          ${dispatches
            .map(
              (d) => `
            <wa-card class="bs-card">
              <div>
                <div class="bs-card-meta">
                  <wa-badge variant="neutral" appearance="filled-outlined" pill>${escapeHtml(d.date)}</wa-badge>
                </div>
                <h3 class="bs-card-title"><a href="${escapeHtml(d.url)}" target="_blank" rel="noopener">${escapeHtml(d.title)}</a></h3>
                <p class="bs-card-summary">${escapeHtml(d.summary)}</p>
              </div>
              <div class="bs-card-actions">
                <wa-button size="small" variant="neutral" appearance="outlined" href="${escapeHtml(d.url)}" target="_blank" rel="noopener">
                  Read Dispatch ↗
                </wa-button>
              </div>
            </wa-card>`
            )
            .join('\n')}
        </div>
      </section>`
      : '';

  const bodyHtml = `
    <section class="bs-ed-hero" aria-labelledby="bs-home-hero-heading">
      <div class="bs-container">
        <div id="bs-home-continue" class="bs-continue-strip" hidden>
          <div>
            <span id="bs-home-continue-kicker" style="display:block;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--bs-primary);">
              Continue Exploring
            </span>
            <a id="bs-home-continue-title" href="/" style="font-weight:800;font-size:1.05rem;color:var(--bs-text);text-decoration:none;"></a>
          </div>
          <wa-button id="bs-home-continue-btn" variant="brand" size="small" href="/">
            Resume Reading
          </wa-button>
        </div>

        <span class="bs-ed-kicker">
          <wa-icon family="duotone" name="clapperboard-play" aria-hidden="true"></wa-icon>
          Behind the Curtain • Bonus Scenes, Liner Notes &amp; World Guides
        </span>

        <h1 id="bs-home-hero-heading" class="bs-ed-hero-title">
          The Bonus Features Companion to Our Books &amp; Music
        </h1>

        <p class="bs-ed-hero-lead">
          Explore what unfolded outside each narrator&rsquo;s point of view across <strong>Ocean View Archives</strong> and behind the studio console at <strong>Engine Room Records</strong>—organized by book and album with automatic Spoiler Shield protection for new readers.
        </p>

        <div class="bs-hero-bar">
          <wa-button variant="brand" href="/books">
            <wa-icon slot="start" family="duotone" name="books" aria-hidden="true"></wa-icon>
            Browse by Book (${groups.bookCollections.length})
          </wa-button>
          <wa-button variant="brand" appearance="filled-outlined" href="/music">
            <wa-icon slot="start" family="duotone" name="compact-disc" aria-hidden="true"></wa-icon>
            Music &amp; Liner Notes (${musicCatalog.totals.albumCount})
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/arcs">
            <wa-icon slot="start" family="duotone" name="timeline" aria-hidden="true"></wa-icon>
            Story Arcs (${groups.counts.storyArcs})
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/worlds">
            <wa-icon slot="start" family="duotone" name="globe" aria-hidden="true"></wa-icon>
            Worlds &amp; Places
          </wa-button>

          <form action="/search" method="get" class="bs-hero-search-form" role="search" aria-label="Search RaggieSoft Backstage">
            <wa-input name="q" type="search" pill placeholder="Search bonus scenes, liner notes, or guides…">
              <wa-icon slot="start" family="duotone" name="magnifying-glass" aria-hidden="true"></wa-icon>
            </wa-input>
            <wa-button type="submit" variant="neutral" appearance="outlined">Search</wa-button>
          </form>
        </div>

        <!-- Twin Flagship Marquee Doors (Matching raggiesoft.com!) -->
        <div class="bs-marquee-grid">
          <article class="bs-marquee-card" aria-labelledby="bs-door-books-title">
            <div class="bs-marquee-media">
              <img
                src="https://assets.raggiesoft.com/raggiesoft-books/images/og/oceanview-archives.jpg"
                alt="Ocean View Archives — Book Bonus Features and Story Arcs"
                width="1200"
                height="630"
                fetchpriority="high"
              />
            </div>
            <div class="bs-marquee-body">
              <wa-badge variant="brand" appearance="filled-outlined" pill>Ocean View Archives Companion</wa-badge>
              <h2 id="bs-door-books-title" class="bs-marquee-title">Novel Bonus Scenes, Letters &amp; Story Arcs</h2>
              <p class="bs-marquee-desc">
                Pick the novel you are reading to explore off-camera hallway conversations, institutional correspondence, and chronological Director&rsquo;s Cut playlists—with late-book plot twists veiled automatically until you are ready.
              </p>
              <div class="bs-marquee-doors">
                <a href="/books" class="bs-marquee-door">
                  <span class="bs-marquee-door-left">
                    <wa-icon family="duotone" name="books" aria-hidden="true" style="font-size:1.3rem;color:var(--bs-primary);"></wa-icon>
                    <span>
                      <strong>Explore Bonus Features by Novel</strong>
                      <span class="bs-marquee-door-sub">All ${groups.bookCollections.length} book collections with chapter-by-chapter Spoiler Shield</span>
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
                <a href="/arcs" class="bs-marquee-door">
                  <span class="bs-marquee-door-left">
                    <wa-icon family="duotone" name="timeline" aria-hidden="true" style="font-size:1.3rem;color:var(--bs-primary);"></wa-icon>
                    <span>
                      <strong>Director&rsquo;s Cut Story Arc Playlists</strong>
                      <span class="bs-marquee-door-sub">${groups.counts.storyArcs} chronological reading playlists weaving chapters &amp; bonus scenes</span>
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
                <a href="/formats/correspondence" class="bs-marquee-door">
                  <span class="bs-marquee-door-left">
                    <wa-icon family="duotone" name="envelope-open-text" aria-hidden="true" style="font-size:1.3rem;color:var(--bs-primary);"></wa-icon>
                    <span>
                      <strong>In-Universe Letters, Memos &amp; Filings</strong>
                      <span class="bs-marquee-door-sub">${groups.counts.correspondence} campus dispatches, school records &amp; legislative notes</span>
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>

          <article class="bs-marquee-card" aria-labelledby="bs-door-music-title">
            <div class="bs-marquee-media">
              <img
                src="https://assets.raggiesoft.com/engine-room-records/images/og/listening-room-og.jpg"
                alt="Engine Room Records — Album Liner Notes, Studio Vaults and Shared Worlds"
                width="1200"
                height="630"
              />
            </div>
            <div class="bs-marquee-body">
              <wa-badge variant="warning" appearance="filled-outlined" pill>Engine Room Records &amp; Shared Worlds</wa-badge>
              <h2 id="bs-door-music-title" class="bs-marquee-title">Album Liner Notes, Studio Vaults &amp; World Guides</h2>
              <p class="bs-marquee-desc">
                Go behind the mixing desk across ${musicCatalog.totals.artistCount} original story bands and ${musicCatalog.totals.albumCount} albums—reading full liner booklets, studio console notes, and ${musicCatalog.totals.trackStoriesCount} song-by-song origin stories alongside illustrated campus and transit field guides.
              </p>
              <div class="bs-marquee-doors">
                <a href="/music" class="bs-marquee-door">
                  <span class="bs-marquee-door-left">
                    <wa-icon family="duotone" name="compact-disc" aria-hidden="true" style="font-size:1.3rem;color:var(--bs-primary);"></wa-icon>
                    <span>
                      <strong>Album Liner Notes &amp; Studio Console Vaults</strong>
                      <span class="bs-marquee-door-sub">${musicCatalog.totals.artistCount} bands • ${musicCatalog.totals.albumCount} albums • ${musicCatalog.totals.trackStoriesCount} song stories</span>
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
                <a href="/worlds" class="bs-marquee-door">
                  <span class="bs-marquee-door-left">
                    <wa-icon family="duotone" name="building-columns" aria-hidden="true" style="font-size:1.3rem;color:var(--bs-primary);"></wa-icon>
                    <span>
                      <strong>Campuses, Regional Transit &amp; Shared Worlds</strong>
                      <span class="bs-marquee-door-sub">CPI Blacksburg campus guide, multi-agency transit passes &amp; lore atlases</span>
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
                <a href="/stats" class="bs-marquee-door">
                  <span class="bs-marquee-door-left">
                    <wa-icon family="duotone" name="chart-column" aria-hidden="true" style="font-size:1.3rem;color:var(--bs-primary);"></wa-icon>
                    <span>
                      <strong>Archive by the Numbers &amp; Full Index</strong>
                      <span class="bs-marquee-door-sub">Interactive timeline charts, collection breakdown &amp; sortable ledger</span>
                    </span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <div class="bs-container bs-stage-body" style="padding-block-start:0;">
      <!-- SHELF 1: BONUS FEATURES BY NOVEL (2:3 VERTICAL BOOK COVERS!) -->
      <section class="bs-shelf-section" aria-labelledby="bs-shelf-books-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="bs-shelf-books-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="books" aria-hidden="true"></wa-icon>
              Explore Bonus Features by Novel
            </h2>
            <p class="bs-shelf-lead">Choose a book cover to open its chronological bonus scenes, letters, and Story Arcs.</p>
          </div>
          <wa-button variant="neutral" appearance="outlined" size="small" href="/books">
            View All ${groups.bookCollections.length} Books →
          </wa-button>
        </div>
        <div class="bs-jacket-grid is-six-col">
          ${topBooks.map((bc) => renderBookJacketCard(bc)).join('\n')}
        </div>
      </section>

      <!-- SHELF 2: MUSIC LINER NOTES & STUDIO VAULTS (1:1 SQUARE ALBUM COVERS!) -->
      <section class="bs-shelf-section" aria-labelledby="bs-shelf-music-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="bs-shelf-music-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="compact-disc" aria-hidden="true"></wa-icon>
              Album Liner Notes &amp; Studio Console Vaults
            </h2>
            <p class="bs-shelf-lead">Original albums featuring digital liner booklets, recording studio notes, and track-by-track song stories.</p>
          </div>
          <wa-button variant="neutral" appearance="outlined" size="small" href="/music">
            All ${musicCatalog.totals.artistCount} Bands &amp; ${musicCatalog.totals.albumCount} Albums →
          </wa-button>
        </div>
        <div class="bs-album-grid is-six-col">
          ${featuredAlbums.map((alb) => renderAlbumSleeveCard(alb)).join('\n')}
        </div>
      </section>

      <!-- SHELF 3: DIRECTOR'S CUT STORY ARCS (16:9 WIDESCREEN CARDS) -->
      <section class="bs-shelf-section" aria-labelledby="bs-shelf-arcs-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="bs-shelf-arcs-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="timeline" aria-hidden="true"></wa-icon>
              Director&rsquo;s Cut Story Arc Playlists
            </h2>
            <p class="bs-shelf-lead">Follow a continuous storyline weaving RaggieSoft Book Reader chapters together with Backstage bonus scenes.</p>
          </div>
          <wa-button variant="neutral" appearance="outlined" size="small" href="/arcs">
            View All ${groups.counts.storyArcs} Story Arcs →
          </wa-button>
        </div>
        <div class="bs-grid">
          ${featuredArcs.map((arc) => renderStoryArcCard(arc)).join('\n')}
        </div>
      </section>

      <!-- SHELF 4: SPOILER-FREE WORLD & ORIGIN SPOTLIGHTS -->
      <section class="bs-shelf-section" aria-labelledby="bs-shelf-worlds-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="bs-shelf-worlds-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="compass-drafting" aria-hidden="true"></wa-icon>
              Spoiler-Free World &amp; Origin Spotlights
            </h2>
            <p class="bs-shelf-lead">Great starting points for brand-new readers—no late-book twists revealed.</p>
          </div>
          <wa-button variant="neutral" appearance="outlined" size="small" href="/worlds">
            Explore Worlds &amp; Field Guides →
          </wa-button>
        </div>
        <div class="bs-grid">
          ${spotlightItems.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>

      ${dispatchesHtml}
    </div>`;

  return renderBackstageShell({
    title: 'RaggieSoft Backstage | Bonus Scenes, Liner Notes & Worlds',
    description:
      'Behind-the-scenes bonus scenes, spoiler-shielded novel companions, album liner notes, track stories, and world guides for RaggieSoft Books and Music.',
    canonicalPath: '/',
    ogImage: `${OG_CDN_BASE}/backstage-hub-og.jpg`,
    groups,
    musicCatalog,
    bodyHtml
  });
}

/**
 * Renders `/books/index.html` — All 11 auto-discovered novels in a tactile `2:3` Book Jacket Grid!
 */
export function renderBooksShelfPage({ groups, musicCatalog }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Bonus Features by Book (${groups.bookCollections.length})</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="brand" appearance="filled" pill>
            <wa-icon family="duotone" name="books" aria-hidden="true"></wa-icon>&nbsp;Ocean View Archives Companion Shelf
          </wa-badge>
          <wa-tag size="small" pill>${groups.bookCollections.length} Novels • Spoiler Shield Enabled</wa-tag>
        </div>
        <h1 class="bs-title">Explore Bonus Features by Novel</h1>
        <p class="bs-subtitle">
          Select any novel below to browse its off-camera bonus scenes, letters, field guides, and Story Arc playlists in reading order. Mid- and late-story summaries stay veiled automatically unless you mark a book finished.
        </p>
        <div class="bs-action-row">
          <wa-button variant="brand" href="https://books.raggiesoft.com/library" target="_blank" rel="noopener" data-bs-companion="books" data-bs-companion-slug="">
            <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
            Open Full Library in Book Reader ↗
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/arcs">
            <wa-icon slot="start" family="duotone" name="timeline" aria-hidden="true"></wa-icon>
            Director&rsquo;s Cut Story Arcs (${groups.counts.storyArcs})
          </wa-button>
        </div>
      </div>

      <section class="bs-shelf-section" aria-labelledby="all-book-jackets-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="all-book-jackets-heading" class="bs-shelf-title">All ${groups.bookCollections.length} Book Bonus Collections</h2>
            <p class="bs-shelf-lead">Every Ocean View Archives and Story Crossroads volume with behind-the-scenes material.</p>
          </div>
        </div>
        <div class="bs-jacket-grid is-six-col">
          ${groups.bookCollections.map((bc) => renderBookJacketCard(bc)).join('\n')}
        </div>
      </section>
    </div>`;

  return renderBackstageShell({
    title: 'Bonus Features by Book | RaggieSoft Backstage',
    description:
      'Browse behind-the-scenes bonus scenes, correspondence, and field guides across all Ocean View Archives novels with automatic Spoiler Shield protection.',
    canonicalPath: '/books',
    ogImage: 'https://assets.raggiesoft.com/raggiesoft-books/images/og/oceanview-archives.jpg',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/books/<book-slug>/index.html` for EVERY one of the 11 novels:
 *   - Co-branded header with `2:3` book jacket cover + synopsis + Book Reader CTA
 *   - Interactive Per-Book Spoiler Shield switch ("I've Finished This Book — Show All Summaries")
 *   - Matching Story Arcs for this novel
 *   - Chronologically grouped Early / Mid / Late chapters!
 */
export function renderBookCollectionPage({ collection, groups, musicCatalog, booksMap }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item href="/books">By Book (${groups.bookCollections.length})</wa-breadcrumb-item>
          <wa-breadcrumb-item>${escapeHtml(collection.title)}</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const openingAndEarly = collection.items.filter((i) => i.spoilerTier === 'none' || i.spoilerTier === 'early');
  const midItems = collection.items.filter((i) => i.spoilerTier === 'mid');
  const lateItems = collection.items.filter((i) => i.spoilerTier === 'late');
  const hasTieredSplits = collection.items.length >= 5 && (midItems.length > 0 || lateItems.length > 0);

  const renderActGroup = (id, title, lead, arr) =>
    arr.length === 0
      ? ''
      : `
      <section class="bs-shelf-section" aria-labelledby="${id}">
        <div class="bs-shelf-header">
          <div>
            <h2 id="${id}" class="bs-shelf-title">${escapeHtml(title)} (${arr.length})</h2>
            <p class="bs-shelf-lead">${escapeHtml(lead)}</p>
          </div>
        </div>
        <div class="bs-grid">
          ${arr.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>`;

  const cardsHtml = hasTieredSplits
    ? [
        renderActGroup(
          'act-early',
          'Opening & Early Chapters',
          'Safe entry points and early-story behind-the-scenes moments.',
          openingAndEarly
        ),
        renderActGroup(
          'act-mid',
          'Mid-Story Companion Items',
          'Summaries are veiled by default until you reveal them or mark this book finished.',
          midItems
        ),
        renderActGroup(
          'act-late',
          'Late Story, Epilogue & Alternate Explorations',
          'Late-book turning points and post-story records protected by Spoiler Shield.',
          lateItems
        )
      ].join('\n')
    : renderActGroup(
        'act-all',
        `All Bonus Features for ${collection.title}`,
        'Ordered chronologically along the novel’s storyline.',
        collection.items
      );

  const arcsHtml =
    collection.storyArcs.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="book-arcs-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="book-arcs-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="timeline" aria-hidden="true"></wa-icon>
              Director&rsquo;s Cut Story Arcs (${collection.storyArcs.length})
            </h2>
            <p class="bs-shelf-lead">Chronological playlists uniting ${escapeHtml(collection.title)} chapters with these bonus scenes.</p>
          </div>
        </div>
        <div class="bs-grid">
          ${collection.storyArcs.map((arc) => renderStoryArcCard(arc)).join('\n')}
        </div>
      </section>`
      : '';

  const hubIntroHtml =
    collection.hubItem && !collection.hubItem.synthesizedHub && collection.hubItem.html
      ? `<wa-details summary="About the ${escapeHtml(collection.title)} Companion Collection" style="margin-block-end:1.75rem;">
          <div class="bs-article-prose" style="padding-block:0.5rem;">${collection.hubItem.html}</div>
        </wa-details>`
      : '';

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-book-header-card">
        <img
          src="${escapeHtml(collection.cover2x3)}"
          alt="${escapeHtml(collection.title)} book cover"
          width="280"
          height="420"
          fetchpriority="high"
          class="bs-book-header-cover"
        />
        <div>
          <div class="bs-badge-strip">
            <wa-badge variant="${escapeHtml(collection.badgeVariant)}" appearance="filled" pill>
              <wa-icon family="duotone" name="${escapeHtml(collection.iconName)}" aria-hidden="true"></wa-icon>&nbsp;Book Bonus Collection
            </wa-badge>
            <wa-tag size="small" pill>${collection.dossierCount} ${collection.dossierCount === 1 ? 'Bonus Item' : 'Bonus Items'}</wa-tag>
            ${collection.storyArcCount > 0 ? `<wa-tag size="small" pill>${collection.storyArcCount} Story ${collection.storyArcCount === 1 ? 'Arc' : 'Arcs'}</wa-tag>` : ''}
          </div>
          <h1 class="bs-title">${escapeHtml(collection.title)}</h1>
          <p class="bs-subtitle">${escapeHtml(collection.shortDescription)}</p>

          <div class="bs-action-row">
            <wa-button variant="brand" href="${escapeHtml(collection.bookReaderUrl)}" target="_blank" rel="noopener" data-bs-companion="books" data-bs-companion-slug="${escapeHtml(collection.bookSlug)}">
              <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
              Read ${escapeHtml(collection.title)} in Book Reader ↗
            </wa-button>
            <wa-button variant="neutral" appearance="outlined" href="/books">
              All ${groups.bookCollections.length} Books
            </wa-button>
          </div>

          <div class="bs-spoiler-bar">
            <div class="bs-spoiler-bar-info">
              <wa-icon family="duotone" name="shield-check" aria-hidden="true" style="color:var(--bs-primary);font-size:1.15rem;"></wa-icon>
              <span><strong>Spoiler Shield:</strong> Mid- and late-book plot summaries are veiled until you reveal them.</span>
            </div>
            <wa-switch data-bs-finish-book-switch="${escapeHtml(collection.bookSlug)}">
              I&rsquo;ve finished this book — show all summaries
            </wa-switch>
          </div>
        </div>
      </div>

      ${hubIntroHtml}
      ${arcsHtml}
      ${cardsHtml}
    </div>`;

  return renderBackstageShell({
    title: `${collection.title} — Bonus Features | RaggieSoft Backstage`,
    description: collection.shortDescription,
    canonicalPath: collection.routePath,
    ogImage: collection.coverOg,
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/music/index.html` — The Complete Engine Room Records Music Backstage Hub!
 * Showcases `1:1` Square Band & Album Covers across all 8 bands and 40 albums plus
 * standalone music Backstage dossiers!
 */
export function renderMusicVaultHubPage({ groups, musicCatalog, booksMap }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Music &amp; Album Liner Notes (${musicCatalog.totals.albumCount} Albums)</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="warning" appearance="filled" pill>
            <wa-icon family="duotone" name="compact-disc" aria-hidden="true"></wa-icon>&nbsp;Engine Room Records Backstage Vault
          </wa-badge>
          <wa-tag size="small" pill>${musicCatalog.totals.artistCount} Bands • ${musicCatalog.totals.albumCount} Albums • ${musicCatalog.totals.trackStoriesCount} Song Stories</wa-tag>
        </div>
        <h1 class="bs-title">Music Liner Notes, Studio Vaults &amp; Tour Press Kits</h1>
        <p class="bs-subtitle">
          Step behind the studio console across all ${musicCatalog.totals.artistCount} original bands on <strong>Engine Room Records</strong>—featuring full digital album liner booklets, behind-the-desk production notes, live concert transcripts, and track-by-track stories behind the songs.
        </p>
        <div class="bs-action-row">
          <wa-button variant="brand" href="https://music.raggiesoft.com" target="_blank" rel="noopener" data-bs-companion="music" data-bs-companion-slug="">
            <wa-icon slot="start" family="duotone" name="headphones" aria-hidden="true"></wa-icon>
            Open RaggieSoft Engine Room ↗
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" href="https://music.raggiesoft.com/story-cinema" target="_blank" rel="noopener" data-bs-companion="music" data-bs-companion-slug="story-cinema">
            <wa-icon slot="start" family="duotone" name="film" aria-hidden="true"></wa-icon>
            Watch Story Cinema ↗
          </wa-button>
        </div>
      </div>

      <!-- 1. Standalone Featured Music Dossiers (1986 Origins & Live in Chicago Press Kits) -->
      <section class="bs-shelf-section" aria-labelledby="music-dossiers-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="music-dossiers-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="clapperboard-play" aria-hidden="true"></wa-icon>
              Featured Band Origin &amp; Tour Press Kit Dossiers (${groups.musicVaultPrimary.length})
            </h2>
            <p class="bs-shelf-lead">Deep-dive historical features on Progress Street NE and the 1989 Midwest Horizon Arena concert.</p>
          </div>
        </div>
        <div class="bs-grid">
          ${groups.musicVaultPrimary.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>

      <!-- 2. Browse by Band (All 8 Bands in 1:1 Square Cards!) -->
      <section class="bs-shelf-section" aria-labelledby="music-bands-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="music-bands-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="users" aria-hidden="true"></wa-icon>
              Explore by Band (${musicCatalog.artists.length} Bands)
            </h2>
            <p class="bs-shelf-lead">Select any band to explore every album cover, liner booklet, and studio note in their catalog.</p>
          </div>
        </div>
        <div class="bs-album-grid is-four-col">
          ${musicCatalog.artists.map((art) => renderBandSquareCard(art)).join('\n')}
        </div>
      </section>

      <!-- 3. All 40 1:1 Square Album Liner-Note & Track-Story Editions -->
      <section class="bs-shelf-section" aria-labelledby="music-all-albums-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="music-all-albums-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="record-vinyl" aria-hidden="true"></wa-icon>
              All ${musicCatalog.albums.length} Album Liner Booklets &amp; Studio Vaults
            </h2>
            <p class="bs-shelf-lead">Select any album cover to read its liner notes, studio production archives, and song-by-song stories.</p>
          </div>
        </div>
        <div class="bs-album-grid is-six-col">
          ${musicCatalog.albums.map((alb) => renderAlbumSleeveCard(alb)).join('\n')}
        </div>
      </section>
    </div>`;

  return renderBackstageShell({
    title: 'Music Liner Notes & Studio Vaults | RaggieSoft Backstage',
    description:
      'Explore album liner notes, behind-the-console studio archives, tour press kits, and song-by-song origin stories across all 8 Engine Room Records bands.',
    canonicalPath: '/music',
    ogImage: 'https://assets.raggiesoft.com/engine-room-records/images/og/listening-room-og.jpg',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/music/<artist-slug>/index.html` for each of the 8 Engine Room Records bands,
 * displaying their complete `1:1` square album discography and companion dossiers.
 */
export function renderBandBackstagePage({ artist, items, groups, musicCatalog, booksMap }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item href="/music">Music &amp; Albums</wa-breadcrumb-item>
          <wa-breadcrumb-item>${escapeHtml(artist.name)}</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  // Match any Backstage dossiers mentioning this artist
  const relatedDossiers = items.filter(
    (it) =>
      !it.isCollectionHub &&
      ((it.slug.startsWith('music/') && (artist.artistSlug === 'the-stardust-engine' || it.slug.includes(artist.artistSlug))) ||
        (Array.isArray(it.companionSongs) && it.companionSongs.some((s) => s.artistSlug === artist.artistSlug)))
  );

  const relatedHtml =
    relatedDossiers.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="band-dossiers-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="band-dossiers-heading" class="bs-shelf-title">Connected Story &amp; Tour Dossiers (${relatedDossiers.length})</h2>
            <p class="bs-shelf-lead">Behind-the-scenes features and novel chapters featuring ${escapeHtml(artist.name)}.</p>
          </div>
        </div>
        <div class="bs-grid">
          ${relatedDossiers.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>`
      : '';

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-album-header-card">
        <img
          src="${escapeHtml(artist.cover1x1)}"
          alt="${escapeHtml(artist.name)} album artwork"
          width="352"
          height="352"
          fetchpriority="high"
          class="bs-album-header-cover"
        />
        <div>
          <div class="bs-badge-strip">
            <wa-badge variant="warning" appearance="filled" pill>
              <wa-icon family="duotone" name="compact-disc" aria-hidden="true"></wa-icon>&nbsp;Engine Room Records Artist
            </wa-badge>
            <wa-tag size="small" pill>${artist.albumCount} ${artist.albumCount === 1 ? 'Album' : 'Albums'}</wa-tag>
            ${artist.linerCount > 0 ? `<wa-tag size="small" pill>${artist.linerCount} Liner Booklets</wa-tag>` : ''}
            ${artist.trackNotesCount > 0 ? `<wa-tag size="small" pill>${artist.trackNotesCount} Song Stories</wa-tag>` : ''}
          </div>
          <h1 class="bs-title">${escapeHtml(artist.name)}</h1>
          <p class="bs-subtitle">
            Explore every album cover, liner-notes booklet, studio console archive, and track-by-track song story in ${escapeHtml(artist.name)}&rsquo;s catalog—or stream the music directly in <strong>RaggieSoft Engine Room</strong>.
          </p>
          <div class="bs-action-row">
            <wa-button variant="brand" href="${escapeHtml(artist.listeningRoomUrl)}" target="_blank" rel="noopener" data-bs-companion="music" data-bs-companion-slug="${escapeHtml(artist.artistSlug)}">
              <wa-icon slot="start" family="duotone" name="headphones" aria-hidden="true"></wa-icon>
              Stream ${escapeHtml(artist.name)} in RaggieSoft Engine Room ↗
            </wa-button>
            <wa-button variant="neutral" appearance="outlined" href="/music">
              All ${musicCatalog.artists.length} Bands
            </wa-button>
          </div>
        </div>
      </div>

      <section class="bs-shelf-section" aria-labelledby="band-albums-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="band-albums-heading" class="bs-shelf-title">Album Liner Booklets &amp; Studio Vaults (${artist.albums.length})</h2>
            <p class="bs-shelf-lead">Select any album sleeve to read its liner notes and track-by-track song stories.</p>
          </div>
        </div>
        <div class="bs-album-grid is-six-col">
          ${artist.albums.map((alb) => renderAlbumSleeveCard(alb)).join('\n')}
        </div>
      </section>

      ${relatedHtml}
    </div>`;

  return renderBackstageShell({
    title: `${artist.name} — Liner Notes & Vault | RaggieSoft Backstage`,
    description: `Explore ${artist.name} album liner notes, studio production archives, and song-by-song stories on RaggieSoft Backstage.`,
    canonicalPath: artist.routePath,
    ogImage: artist.socialPreview || 'https://assets.raggiesoft.com/engine-room-records/images/og/listening-room-og.jpg',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/music/<artist-slug>/<album-slug>/index.html` for all 40 albums:
 *   - Tactile `1:1` square album cover (clickable for full-screen Lightbox Zoom!)
 *   - Digital Liner Notes Booklet
 *   - Behind-the-Console Studio Archives
 *   - Live Stage Transcript (when present)
 *   - Track-by-Track Story Behind the Songs with 1-click "Play Song ↗" buttons!
 */
export function renderAlbumBackstagePage({ album, artist, items = [], groups, musicCatalog, booksMap = {} }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item href="/music">Music &amp; Albums</wa-breadcrumb-item>
          <wa-breadcrumb-item href="${escapeHtml(artist.routePath)}">${escapeHtml(album.artistName)}</wa-breadcrumb-item>
          <wa-breadcrumb-item>${escapeHtml(album.title)}</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const linerHtml = album.linerNotesHtml
    ? `
      <section class="bs-shelf-section" aria-labelledby="album-liner-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="album-liner-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="book-open" aria-hidden="true"></wa-icon>
              Album Liner Notes
            </h2>
          </div>
        </div>
        <wa-card class="bs-article-card">
          <article class="bs-article-prose">
            ${album.linerNotesHtml}
          </article>
        </wa-card>
      </section>`
    : '';

  const studioHtml =
    album.studioArchives && album.studioArchives.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="album-studio-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="album-studio-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="sliders" aria-hidden="true"></wa-icon>
              Behind the Console — Studio Production Archives (${album.studioArchives.length})
            </h2>
          </div>
        </div>
        <div class="bs-grid">
          ${album.studioArchives
            .map(
              (sa) => `
            <wa-card class="bs-card">
              <div>
                <div class="bs-card-meta">
                  <wa-badge variant="warning" appearance="filled-outlined" pill>
                    <wa-icon family="duotone" name="${escapeHtml(sa.icon || 'sliders')}" aria-hidden="true"></wa-icon>&nbsp;Studio Note
                  </wa-badge>
                </div>
                <h3 class="bs-card-title">${escapeHtml(sa.title)}</h3>
                <div class="bs-card-summary">${sa.contentHtml}</div>
              </div>
            </wa-card>`
            )
            .join('\n')}
        </div>
      </section>`
      : '';

  const liveTranscriptHtml = album.liveTranscript
    ? `
      <section class="bs-shelf-section" aria-labelledby="album-live-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="album-live-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="microphone-lines" aria-hidden="true"></wa-icon>
              ${escapeHtml(album.liveTranscript.title)}
            </h2>
            ${album.liveTranscript.venue ? `<p class="bs-shelf-lead">${escapeHtml(album.liveTranscript.venue)}</p>` : ''}
          </div>
        </div>
        <wa-card class="bs-article-card">
          <article class="bs-article-prose">
            ${album.liveTranscript.paragraphsHtml}
          </article>
        </wa-card>
      </section>`
    : '';

  const tracksHtml =
    album.tracks && album.tracks.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="album-tracks-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="album-tracks-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="list-music" aria-hidden="true"></wa-icon>
              Track-by-Track Song Stories &amp; Credits (${album.tracks.length} Tracks)
            </h2>
            <p class="bs-shelf-lead">Read the story behind each track or jump straight to that song with sing-along lyrics in RaggieSoft Engine Room.</p>
          </div>
        </div>
        <div class="bs-track-story-list">
          ${album.tracks
            .map(
              (tr) => `
            <article class="bs-track-story-card">
              <div class="bs-track-story-head">
                <div>
                  <span style="font-size:0.76rem;font-weight:800;color:var(--bs-muted);font-variant-numeric:tabular-nums;">
                    ${album.tracks.some((x) => x.disc > 1) ? `Disc ${tr.disc} • ` : ''}Track ${tr.track}${tr.duration ? ` • ${escapeHtml(tr.duration)}` : ''}
                  </span>
                  <h3 style="margin:0.15rem 0 0;font-size:1.06rem;font-weight:800;">
                    ${escapeHtml(tr.title)}${tr.version ? ` <span style="font-weight:600;color:var(--bs-muted);">(${escapeHtml(tr.version)})</span>` : ''}
                  </h3>
                </div>
                <div class="bs-card-actions" style="margin:0;">
                  ${tr.hasStoryCinema ? `<wa-badge variant="brand" appearance="filled-outlined" pill>Story Cinema</wa-badge>` : ''}
                  <wa-button size="small" variant="brand" appearance="filled-outlined" href="${escapeHtml(tr.listeningRoomUrl)}" target="_blank" rel="noopener" data-bs-companion="music" data-bs-companion-slug="${escapeHtml(`${album.artistSlug}/${album.albumSlug}/${tr.slug}`)}">
                    <wa-icon slot="start" family="duotone" name="play" aria-hidden="true"></wa-icon>
                    Play Song ↗
                  </wa-button>
                </div>
              </div>
              ${tr.loreNoteHtml ? `<div class="bs-track-story-body">${tr.loreNoteHtml}</div>` : ''}
            </article>`
            )
            .join('\n')}
        </div>
      </section>`
      : '';

  const albumKey = `${album.artistSlug}/${album.albumSlug}`;
  const albumDossiers = items.filter(
    (it) =>
      !it.isCollectionHub &&
      (it.relatedAlbum === albumKey ||
        (it.slug.startsWith('music/') &&
          !it.relatedAlbum &&
          Array.isArray(it.companionSongs) &&
          it.companionSongs.some((s) => s.artistSlug === album.artistSlug && s.albumSlug === album.albumSlug)))
  );

  const albumDossiersHtml =
    albumDossiers.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="album-dossiers-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="album-dossiers-heading" class="bs-shelf-title">
              <wa-icon family="duotone" name="folder-open" aria-hidden="true"></wa-icon>
              Behind the Album — Extended Backstage Dossiers (${albumDossiers.length})
            </h2>
            <p class="bs-shelf-lead">Deep-dive archival studio stories, tour documents, and historical exhibits connected to <em>${escapeHtml(album.title)}</em>.</p>
          </div>
        </div>
        <div class="bs-grid">
          ${albumDossiers.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>`
      : '';

  const loreLinksHtml =
    album.loreLinks && album.loreLinks.length > 0
      ? `
      <section class="bs-shelf-section" aria-labelledby="album-companions-heading">
        <div class="bs-shelf-header">
          <h2 id="album-companions-heading" class="bs-shelf-title">Connected Novels &amp; Story Links</h2>
        </div>
        <div class="bs-grid">
          ${album.loreLinks
            .map((ll) => {
              const isInternalBackstage = /^https:\/\/backstage\.raggiesoft\.com\//i.test(ll.url || '');
              const resolvedHref = isInternalBackstage
                ? ll.url.replace(/^https:\/\/backstage\.raggiesoft\.com/i, '') || '/'
                : ll.url;
              const targetAttrs = isInternalBackstage ? '' : ' target="_blank" rel="noopener"';
              const arrowGlyph = isInternalBackstage ? '→' : '↗';
              return `
            <wa-card class="bs-card">
              <div>
                <h3 class="bs-card-title"><a href="${escapeHtml(resolvedHref)}"${targetAttrs}>${escapeHtml(ll.label)} ${arrowGlyph}</a></h3>
                ${ll.description ? `<p class="bs-card-summary">${escapeHtml(ll.description)}</p>` : ''}
              </div>
            </wa-card>`;
            })
            .join('\n')}
        </div>
      </section>`
      : '';

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-album-header-card">
        <div
          class="bs-lightbox-trigger"
          role="button"
          tabindex="0"
          style="background:transparent;inline-size:176px;"
          data-bs-lightbox-src="${escapeHtml(album.cover1x1)}"
          data-bs-lightbox-alt="${escapeHtml(album.title)} by ${escapeHtml(album.artistName)} — Album Cover"
          aria-label="Enlarge album cover for ${escapeHtml(album.title)}"
        >
          <img
            src="${escapeHtml(album.cover1x1)}"
            alt="${escapeHtml(album.title)} album cover"
            width="352"
            height="352"
            fetchpriority="high"
            class="bs-album-header-cover"
          />
        </div>

        <div>
          <div class="bs-badge-strip">
            <wa-badge variant="warning" appearance="filled" pill>
              <wa-icon family="duotone" name="record-vinyl" aria-hidden="true"></wa-icon>&nbsp;${escapeHtml(album.albumTypeLabel)}
            </wa-badge>
            ${album.year ? `<wa-tag size="small" pill>${escapeHtml(album.year)}</wa-tag>` : ''}
            ${album.genre ? `<wa-tag size="small" pill>${escapeHtml(album.genre)}</wa-tag>` : ''}
            <wa-tag size="small" pill>${album.totalTracks} Tracks</wa-tag>
          </div>
          <h1 class="bs-title">${escapeHtml(album.title)}</h1>
          <p class="bs-subtitle" style="font-weight:700;color:var(--bs-primary);margin-bottom:0.4rem;">
            ${escapeHtml(album.artistName)}${album.subtitle ? ` — ${escapeHtml(album.subtitle)}` : ''}
          </p>
          ${album.description ? `<p class="bs-subtitle">${escapeHtml(album.description)}</p>` : ''}

          <div class="bs-action-row">
            <wa-button variant="brand" href="${escapeHtml(album.listeningRoomUrl)}" target="_blank" rel="noopener" data-bs-companion="music" data-bs-companion-slug="${escapeHtml(`${album.artistSlug}/${album.albumSlug}`)}">
              <wa-icon slot="start" family="duotone" name="headphones" aria-hidden="true"></wa-icon>
              Play Album in RaggieSoft Engine Room ↗
            </wa-button>
            <wa-button variant="neutral" appearance="outlined" href="${escapeHtml(artist.routePath)}">
              More by ${escapeHtml(album.artistName)} (${artist.albumCount})
            </wa-button>
          </div>
        </div>
      </div>

      ${linerHtml}
      ${studioHtml}
      ${albumDossiersHtml}
      ${liveTranscriptHtml}
      ${tracksHtml}
      ${loreLinksHtml}
    </div>`;

  return renderBackstageShell({
    title: `${album.title} — ${album.artistName} Liner Notes | Backstage`,
    description: album.description || `Album liner notes, studio production archives, and song stories for ${album.title} by ${album.artistName}.`,
    canonicalPath: album.routePath,
    ogImage: album.socialPreview || 'https://assets.raggiesoft.com/engine-room-records/images/og/listening-room-og.jpg',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/worlds/index.html` — Campuses, Regional Transit & Shared Universe Field Guides.
 */
export function renderWorldsHubPage({ groups, musicCatalog, booksMap }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Worlds, Campuses &amp; Field Guides</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="success" appearance="filled" pill>
            <wa-icon family="duotone" name="globe" aria-hidden="true"></wa-icon>&nbsp;Worlds, Campuses &amp; Transit Atlases
          </wa-badge>
        </div>
        <h1 class="bs-title">Shared Story Worlds, Campuses &amp; Field Guides</h1>
        <p class="bs-subtitle">
          Explore the fictional universities, multi-agency public transit networks, architectural floorplans, and cross-series traditions shared across the RaggieSoft story worlds. All locations and institutions depicted here exist in our fictional narrative universe and are explored online.
        </p>
      </div>

      <section class="bs-shelf-section" aria-labelledby="worlds-shared-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="worlds-shared-heading" class="bs-shelf-title">Campuses, Transit Networks &amp; Shared Canon (${groups.worldSharedGuides.length})</h2>
            <p class="bs-shelf-lead">Cross-series guides spanning Blacksburg, Puget Sound, Tidewater, Seonduwon, and Grand Concourse Zero.</p>
          </div>
        </div>
        <div class="bs-grid">
          ${groups.worldSharedGuides.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>

      <section class="bs-shelf-section" aria-labelledby="worlds-book-guides-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="worlds-book-guides-heading" class="bs-shelf-title">Architectural, Linguistic &amp; Engineering Field Guides (${groups.bookFieldGuides.length})</h2>
            <p class="bs-shelf-lead">Floorplans, Valdauràn rail &amp; language references, structural mechanics, and system blueprints from individual novels.</p>
          </div>
        </div>
        <div class="bs-grid">
          ${groups.bookFieldGuides.map((it) => renderBonusCard(it, booksMap)).join('\n')}
        </div>
      </section>
    </div>`;

  return renderBackstageShell({
    title: 'Worlds, Campuses & Field Guides | RaggieSoft Backstage',
    description:
      'Explore Commonwealth Polytechnic Institute (CPI), regional public transit guides, architectural floorplans, and shared lore across the RaggieSoft universe.',
    canonicalPath: '/worlds',
    ogImage: `${OG_CDN_BASE}/cpi-campus-og.jpg`,
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/formats/<slug>/index.html` (`/formats/scenes`, `/formats/correspondence`, `/formats/guides`, `/formats/music`).
 */
export function renderFormatBrowsePage({ formatSlug, formatTitle, formatLead, formatIcon, itemsList, groups, musicCatalog, booksMap }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>${escapeHtml(formatTitle)} (${itemsList.length})</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const navPills = [
    { slug: 'scenes', label: `Bonus Scenes (${groups.counts.scenes})` },
    { slug: 'correspondence', label: `Letters & Filings (${groups.counts.correspondence})` },
    { slug: 'guides', label: `World & Field Guides (${groups.counts.guides})` },
    { slug: 'music', label: `Music-Linked Features (${groups.counts.musicConnected})` }
  ]
    .map(
      (p) =>
        `<wa-button size="small" variant="${p.slug === formatSlug ? 'brand' : 'neutral'}" appearance="${p.slug === formatSlug ? 'accent' : 'outlined'}" href="/formats/${p.slug}">${escapeHtml(p.label)}</wa-button>`
    )
    .join('\n');

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="brand" appearance="filled" pill>
            <wa-icon family="duotone" name="${escapeHtml(formatIcon)}" aria-hidden="true"></wa-icon>&nbsp;Browse by Format
          </wa-badge>
          <wa-tag size="small" pill>${itemsList.length} Items • Spoiler Shield Active</wa-tag>
        </div>
        <h1 class="bs-title">${escapeHtml(formatTitle)}</h1>
        <p class="bs-subtitle">${escapeHtml(formatLead)}</p>
        <div class="bs-action-row">${navPills}</div>
      </div>

      <div class="bs-grid">
        ${itemsList.map((it) => renderBonusCard(it, booksMap)).join('\n')}
      </div>
    </div>`;

  return renderBackstageShell({
    title: `${formatTitle} | RaggieSoft Backstage`,
    description: formatLead,
    canonicalPath: `/formats/${formatSlug}`,
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/arcs/index.html` — Story Arcs Hub.
 */
export function renderStoryArcsHubPage({ storyArcs, groups, musicCatalog }) {
  const totalChapters = storyArcs.reduce((sum, a) => sum + Number(a.part_count || 0), 0);
  const totalBonus = storyArcs.reduce((sum, a) => sum + Number(a.backstage_count || 0), 0);
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Story Arc Playlists (${storyArcs.length})</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="brand" appearance="filled" pill>
            <wa-icon family="duotone" name="timeline" aria-hidden="true"></wa-icon>&nbsp;Director&rsquo;s Cut Reading Playlists
          </wa-badge>
          <wa-tag size="small" pill>${storyArcs.length} Story Arcs • ${totalChapters} Chapters • ${totalBonus} Bonus Scenes</wa-tag>
        </div>
        <h1 class="bs-title">Follow a Story Arc Across Books &amp; Backstage</h1>
        <p class="bs-subtitle">
          Every Story Arc works like a chronological reading playlist—uniting key book chapters on <strong>RaggieSoft Book Reader</strong> with the behind-the-scenes bonus scenes that unfolded off-camera here on <strong>RaggieSoft Backstage</strong>.
        </p>
        <div class="bs-action-row">
          <wa-button variant="brand" href="https://books.raggiesoft.com/arcs" target="_blank" rel="noopener">
            <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
            Open Story Arcs in Book Reader ↗
          </wa-button>
        </div>
      </div>

      <div class="bs-grid">
        ${storyArcs.map((arc) => renderStoryArcCard(arc)).join('\n')}
      </div>
    </div>`;

  return renderBackstageShell({
    title: 'Story Arcs & Reading Playlists | RaggieSoft Backstage',
    description:
      'Follow curated Director’s Cut Story Arc playlists uniting Ocean View Archives chapters with behind-the-scenes RaggieSoft Backstage scenes.',
    canonicalPath: '/arcs',
    ogImage: `${OG_CDN_BASE}/katie-collection-og.jpg`,
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/arcs/<playlist-slug>/index.html` — Individual Story Arc Director's Cut page.
 */
export function renderStoryArcDetailPage({ arc, groups, musicCatalog }) {
  const rawImg = String(arc.image || '');
  const heroImgSrc = rawImg.startsWith('http')
    ? rawImg
    : `https://assets.raggiesoft.com/${rawImg.replace(/^\/+/, '')}`;
  const startBookUrl = `https://books.raggiesoft.com${arc.start_url || `/${arc.series_slug}`}`;
  const readTimeLabel =
    Number(arc.reading_hours || 0) >= 1
      ? `~${Number(arc.reading_hours).toFixed(1)} hours`
      : `~${Number(arc.reading_minutes || 1)} minutes`;
  const stops = Array.isArray(arc.stops) ? arc.stops : [];

  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item href="/arcs">Story Arcs (${groups.counts.storyArcs})</wa-breadcrumb-item>
          <wa-breadcrumb-item>${escapeHtml(arc.title)}</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const stopsHtml = stops
    .map((stop) => {
      const isBs = stop.kind === 'backstage';
      const bookStopUrl = `https://books.raggiesoft.com${stop.arc_url || stop.url || ''}`;
      const bsLocalPath = stop.backstage_slug ? `/${stop.backstage_slug}` : stop.url;
      return `
        <article class="bs-arc-stop-card ${isBs ? 'is-backstage' : 'is-part'}">
          <div class="bs-arc-stop-main">
            <span class="bs-arc-stop-num">${Number(stop.stop_num || 0)}</span>
            <div>
              <div class="bs-card-meta">
                <wa-badge variant="${isBs ? 'warning' : 'brand'}" appearance="filled-outlined" pill>
                  <wa-icon family="duotone" name="${isBs ? 'clapperboard-play' : 'book-open-cover'}" aria-hidden="true"></wa-icon>&nbsp;${isBs ? 'Bonus Scene' : 'Book Chapter'}
                </wa-badge>
                ${stop.date ? `<wa-tag size="small" pill>${escapeHtml(stop.date)}</wa-tag>` : ''}
                <wa-tag size="small" pill>~${Number(stop.reading_minutes || 1)} min</wa-tag>
              </div>
              <h3 class="bs-arc-stop-title">${escapeHtml(stop.title)}</h3>
              ${stop.excerpt ? `<p class="bs-arc-stop-excerpt">${escapeHtml(stop.excerpt)}</p>` : ''}
            </div>
          </div>
          <div class="bs-arc-stop-actions">
            ${
              isBs
                ? `<wa-button variant="brand" size="small" href="${escapeHtml(bsLocalPath)}">Read Bonus Scene</wa-button>`
                : `<wa-button variant="brand" appearance="filled-outlined" size="small" href="${escapeHtml(bookStopUrl)}" target="_blank" rel="noopener">Read Chapter ↗</wa-button>`
            }
          </div>
        </article>`;
    })
    .join('\n');

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="brand" appearance="filled" pill>${escapeHtml(arc.series_title)} • Story Arc</wa-badge>
          <wa-tag size="small" pill>${Number(arc.part_count || 0)} Chapters • ${Number(arc.backstage_count || 0)} Bonus Scenes • ${escapeHtml(readTimeLabel)}</wa-tag>
        </div>
        <h1 class="bs-title">${escapeHtml(arc.title)}</h1>
        ${arc.subtitle ? `<p class="bs-subtitle">${escapeHtml(arc.subtitle)}</p>` : ''}
        <p class="bs-subtitle">${escapeHtml(arc.description || '')}</p>
        <div class="bs-action-row">
          <wa-button variant="brand" href="${escapeHtml(startBookUrl)}" target="_blank" rel="noopener">
            <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
            Start Story Arc in Book Reader ↗
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/books/${escapeHtml(arc.series_slug)}">
            ${escapeHtml(arc.series_title)} Bonus Hub
          </wa-button>
        </div>
      </div>

      <figure class="bs-dossier-hero">
        <img src="${escapeHtml(heroImgSrc)}" alt="${escapeHtml(arc.title)}" width="1408" height="768" fetchpriority="high" class="bs-dossier-hero-img" />
      </figure>

      <div class="bs-arc-stop-stack">${stopsHtml}</div>
    </div>`;

  return renderBackstageShell({
    title: `${arc.title} — Story Arc | RaggieSoft Backstage`,
    description: arc.description || arc.subtitle || arc.title,
    canonicalPath: `/arcs/${arc.backstage_playlist_slug}`,
    ogImage: resolveOgImageForSlug(`books/${arc.series_slug}`),
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/favorites/index.html` — Dedicated Saved Favorites, Offline Archive & Portable Backup Page.
 */
export function renderFavoritesPage({ ledgerRows, groups, musicCatalog }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Saved Favorites &amp; Offline Backup</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="brand" appearance="filled" pill>
            <wa-icon family="duotone" name="bookmark" aria-hidden="true"></wa-icon>&nbsp;Personal Reading Vault
          </wa-badge>
        </div>
        <h1 class="bs-title">Saved Favorites, Offline Reading &amp; Portable Backup</h1>
        <p class="bs-subtitle">
          Everything you save stays private on your own device with zero accounts required. Save the complete archive for airplane or offline reading, or export a single portable backup file to carry your favorites, finished-book Spoiler Shield settings, and reading fonts across devices.
        </p>
        <div class="bs-action-row">
          <wa-button variant="brand" data-bs-save-offline="true">
            <wa-icon slot="start" family="duotone" name="cloud-arrow-down" aria-hidden="true"></wa-icon>
            Save Complete Archive Offline
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" data-bs-export-backup="true">
            <wa-icon slot="start" family="duotone" name="file-export" aria-hidden="true"></wa-icon>
            Export Backup File
          </wa-button>
          <wa-button variant="neutral" appearance="outlined" data-bs-import-backup-trigger="true">
            <wa-icon slot="start" family="duotone" name="file-import" aria-hidden="true"></wa-icon>
            Restore Backup File…
          </wa-button>
        </div>
        <p data-bs-backup-status="true" class="bs-studio-note" style="margin-top:0.75rem;font-weight:700;" aria-live="polite"></p>
      </div>

      <section class="bs-shelf-section" aria-labelledby="saved-favs-heading">
        <div class="bs-shelf-header">
          <h2 id="saved-favs-heading" class="bs-shelf-title">Your Saved Favorite Items</h2>
        </div>
        <div data-bs-favorites-list="true" class="bs-arc-stop-stack"></div>
      </section>
    </div>`;

  return renderBackstageShell({
    title: 'Saved Favorites & Offline Backup | RaggieSoft Backstage',
    description: 'Manage your saved favorite Backstage bonus scenes, save the archive for offline reading, or export a portable backup.',
    canonicalPath: '/favorites',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml,
    extraBottomJsonHtml: `<script id="bs-archive-dataset" type="application/json">${safeJsonForScript(ledgerRows)}</script>`
  });
}

/**
 * Renders `/search/index.html` — Dedicated Spoiler-Safe Search across all bonus scenes, letters, guides, and music vaults!
 */
export function renderSearchPage({ groups, musicCatalog, booksMap }) {
  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Spoiler-Safe Search</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const bookOptions = groups.bookCollections
    .map((bc) => `<option value="${escapeHtml(bc.bookSlug)}">${escapeHtml(bc.title)} (${bc.dossierCount})</option>`)
    .join('\n');

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <h1 class="bs-title">Search RaggieSoft Backstage</h1>
        <p class="bs-subtitle">
          Filter bonus scenes, letters, music features, and campus field guides by keyword, novel, or format—while Spoiler Shield keeps mid- and late-story plot summaries veiled automatically.
        </p>

        <div class="bs-filter-toolbar" style="margin-block:1rem 0;">
          <wa-input id="bs-search-page-input" type="search" pill with-clear placeholder="Filter by character, place, date, or title…" style="flex:1 1 260px;">
            <wa-icon slot="start" family="duotone" name="magnifying-glass" aria-hidden="true"></wa-icon>
          </wa-input>

          <select id="bs-search-book-filter" aria-label="Filter by book" style="padding:0.52rem 0.75rem;border-radius:999px;border:1px solid var(--bs-border);background:var(--bs-surface);color:var(--bs-text);font-weight:650;">
            <option value="">All Books &amp; Shared Worlds</option>
            ${bookOptions}
          </select>

          <select id="bs-search-format-filter" aria-label="Filter by format" style="padding:0.52rem 0.75rem;border-radius:999px;border:1px solid var(--bs-border);background:var(--bs-surface);color:var(--bs-text);font-weight:650;">
            <option value="">All Formats</option>
            <option value="scene">Bonus Scenes</option>
            <option value="correspondence">Letters &amp; Filings</option>
            <option value="guide">World &amp; Field Guides</option>
            <option value="music">Music Vault</option>
          </select>

          <wa-switch data-bs-global-spoiler-switch="true" checked>Spoiler Shield</wa-switch>
        </div>
      </div>

      <div class="bs-shelf-header">
        <h2 id="bs-search-results-count" class="bs-shelf-title" aria-live="polite">
          ${groups.readableItems.length} matching bonus items
        </h2>
      </div>

      <div class="bs-grid">
        ${groups.readableItems.map((it) => renderBonusCard(it, booksMap, { isSearchCard: true })).join('\n')}
      </div>
    </div>`;

  return renderBackstageShell({
    title: 'Search Bonus Features & Guides | RaggieSoft Backstage',
    description: 'Search across all RaggieSoft Backstage bonus scenes, letters, music features, and world guides with automatic Spoiler Shield protection.',
    canonicalPath: '/search',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml
  });
}

/**
 * Renders `/stats/index.html` — Dedicated Web Awesome Pro "By the Numbers & Raw Explorer" Page!
 * Houses `<wa-sparkline>`, `<wa-bar-chart>`, `<wa-doughnut-chart>`, `<wa-data-grid>`,
 * `<wa-tree>`, and the accessible text data table on their own clean destination.
 */
export function renderStatsPage({ items, ledgerRows, groups, musicCatalog, booksMap }) {
  const { counts, eras, sparklines, bookCollections } = groups;
  const defaultTreeItem = groups.readableItems[0] || items[0];

  const barChartConfig = {
    data: {
      labels: eras.map((e) => e.label),
      datasets: [{ label: 'Bonus Items by Story Era', data: eras.map((e) => e.count) }]
    }
  };

  const doughnutChartConfig = {
    data: {
      labels: [
        ...bookCollections.slice(0, 6).map((b) => `${b.title} (${b.dossierCount})`),
        `Other Novels & Shared Worlds (${counts.dossiers - bookCollections.slice(0, 6).reduce((s, b) => s + b.dossierCount, 0)})`
      ],
      datasets: [
        {
          label: 'Items by Collection',
          data: [
            ...bookCollections.slice(0, 6).map((b) => b.dossierCount),
            Math.max(0, counts.dossiers - bookCollections.slice(0, 6).reduce((s, b) => s + b.dossierCount, 0))
          ]
        }
      ]
    }
  };

  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item>Archive by the Numbers &amp; Full Index</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  const treeGroupsHtml = bookCollections
    .map(
      (bc, bIdx) => `
      <wa-tree-item ${bIdx < 2 ? 'expanded' : ''}>
        <wa-icon family="duotone" name="${escapeHtml(bc.iconName)}" aria-hidden="true"></wa-icon>
        ${escapeHtml(bc.title)} (${bc.dossierCount})
        ${bc.items
          .map(
            (it, idx) =>
              `<wa-tree-item data-slug="${escapeHtml(it.slug)}"${bIdx === 0 && idx === 0 ? ' selected' : ''}>${escapeHtml(it.date ? `${it.date} — ${it.title}` : it.title)}</wa-tree-item>`
          )
          .join('\n')}
      </wa-tree-item>`
    )
    .join('\n');

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <div class="bs-badge-strip">
          <wa-badge variant="brand" appearance="filled" pill>
            <wa-icon family="duotone" name="chart-column" aria-hidden="true"></wa-icon>&nbsp;By the Numbers &amp; Raw Explorer
          </wa-badge>
        </div>
        <h1 class="bs-title">RaggieSoft Backstage by the Numbers</h1>
        <p class="bs-subtitle">
          Live counts, chronological story-era charts (1872–2044), sortable table views, and hierarchical folder trees compiled across ${counts.dossiers} narrative bonus items, ${counts.booksWithBonus} novel collections, and ${musicCatalog.totals.albumCount} Engine Room Records albums.
        </p>
      </div>

      <!-- 1. KPI Metric Cards + <wa-sparkline> -->
      <section class="bs-shelf-section" aria-labelledby="stats-pulse-heading">
        <div class="bs-shelf-header">
          <h2 id="stats-pulse-heading" class="bs-shelf-title">Archive Totals at a Glance</h2>
        </div>
        <div class="bs-pulse-grid">
          <wa-card>
            <div class="bs-pulse-top">
              <div>
                <span class="bs-pulse-title">Narrative Bonus Items</span>
                <span class="bs-pulse-value">${counts.dossiers}</span>
              </div>
              <wa-badge variant="brand" appearance="filled" pill>${counts.booksWithBonus} Books</wa-badge>
            </div>
            <wa-sparkline data="${sparklines.total}" appearance="gradient" curve="natural" trend="positive" label="Distribution across five narrative eras"></wa-sparkline>
            <p class="bs-pulse-caption">${counts.scenes} Bonus Scenes • ${counts.correspondence} Letters • ${counts.guides} Field Guides</p>
          </wa-card>

          <wa-card>
            <div class="bs-pulse-top">
              <div>
                <span class="bs-pulse-title">Album Liner Vaults</span>
                <span class="bs-pulse-value">${musicCatalog.totals.albumCount} Albums</span>
              </div>
              <wa-badge variant="warning" appearance="filled-outlined" pill>${musicCatalog.totals.artistCount} Bands</wa-badge>
            </div>
            <wa-sparkline data="${sparklines.formats}" appearance="gradient" curve="natural" trend="positive" label="Music booklets and song stories"></wa-sparkline>
            <p class="bs-pulse-caption">${musicCatalog.totals.linerNotesAlbums} Liner Booklets • ${musicCatalog.totals.trackStoriesCount} Song Stories</p>
          </wa-card>

          <wa-card>
            <div class="bs-pulse-top">
              <div>
                <span class="bs-pulse-title">Story Arc Playlists</span>
                <span class="bs-pulse-value">${counts.storyArcs} Arcs</span>
              </div>
              <wa-badge variant="success" appearance="filled-outlined" pill>Director&rsquo;s Cut</wa-badge>
            </div>
            <wa-sparkline data="${sparklines.books}" appearance="gradient" curve="natural" trend="positive" label="Top book collection sizes"></wa-sparkline>
            <p class="bs-pulse-caption">Chronological reading playlists spanning books and Backstage.</p>
          </wa-card>
        </div>
      </section>

      <!-- 2. <wa-bar-chart> & <wa-doughnut-chart> + Accessible HTML Data Table -->
      <section class="bs-shelf-section" aria-labelledby="stats-charts-heading">
        <div class="bs-shelf-header">
          <h2 id="stats-charts-heading" class="bs-shelf-title">Story Timeline &amp; Collection Breakdown</h2>
        </div>
        <div class="bs-charts-grid">
          <wa-card>
            <figure class="bs-chart-figure">
              <wa-bar-chart
                label="Backstage Items by Story Era"
                description="Bar chart comparing items across five narrative eras from 1872 through 2044."
                x-label="Story Era"
                y-label="Items"
                legend-position="top"
              >
                <script type="application/json">${safeJsonForScript(barChartConfig)}</script>
              </wa-bar-chart>
              <figcaption class="bs-chart-caption">In-universe chronological distribution from 1872 CPI founding to 2044.</figcaption>
            </figure>
          </wa-card>

          <wa-card>
            <figure class="bs-chart-figure">
              <wa-doughnut-chart
                label="Backstage Items by Novel Collection"
                description="Doughnut chart showing proportional items across novels and shared worlds."
                legend-position="bottom"
              >
                <script type="application/json">${safeJsonForScript(doughnutChartConfig)}</script>
              </wa-doughnut-chart>
              <figcaption class="bs-chart-caption">Distribution across all ${counts.booksWithBonus} novels and shared world guides.</figcaption>
            </figure>
          </wa-card>
        </div>

        <wa-details summary="View all counts as an accessible text table">
          <div class="bs-table-wrapper">
            <table class="bs-data-table">
              <caption>RaggieSoft Backstage Items by Story Era, Novel, and Music Band</caption>
              <thead>
                <tr><th scope="col">Category</th><th scope="col">Collection / Era</th><th scope="col">Count</th></tr>
              </thead>
              <tbody>
                ${eras.map((e) => `<tr><td>Story Era</td><td>${escapeHtml(e.label)}</td><td>${e.count}</td></tr>`).join('\n')}
                ${bookCollections.map((b) => `<tr><td>Novel</td><td><a href="${escapeHtml(b.routePath)}" class="bs-link">${escapeHtml(b.title)}</a></td><td>${b.dossierCount}</td></tr>`).join('\n')}
                ${musicCatalog.artists.map((a) => `<tr><td>Music Band</td><td><a href="${escapeHtml(a.routePath)}" class="bs-link">${escapeHtml(a.name)}</a></td><td>${a.albumCount} albums (${a.trackNotesCount} song stories)</td></tr>`).join('\n')}
              </tbody>
            </table>
          </div>
        </wa-details>
      </section>

      <!-- 3. Sortable <wa-data-grid> Full Index -->
      <section class="bs-shelf-section" aria-labelledby="stats-grid-heading">
        <div class="bs-shelf-header">
          <div>
            <h2 id="stats-grid-heading" class="bs-shelf-title">Sortable Full Index</h2>
            <p class="bs-shelf-lead">Sort by story date, group by collection, resize columns, or export as a table.</p>
          </div>
          <div class="bs-ledger-actions">
            <wa-button id="bs-ledger-group" variant="neutral" appearance="outlined" size="small">Group by Book / World</wa-button>
            <wa-button id="bs-ledger-fit" variant="neutral" appearance="outlined" size="small">Fit Columns</wa-button>
            <wa-button id="bs-ledger-reset" variant="neutral" appearance="outlined" size="small">Reset</wa-button>
            <wa-button id="bs-ledger-csv" variant="brand" appearance="filled-outlined" size="small">Download CSV</wa-button>
          </div>
        </div>
        <wa-data-grid
          id="bs-ledger-grid"
          label="RaggieSoft Backstage Full Index"
          row-key="slug"
          with-search
          with-columns-menu
          with-column-menu
          resizable
          reorderable
          pinnable
          striped
          paginate
          page-size="15"
        ></wa-data-grid>
      </section>

      <!-- 4. Hierarchical <wa-tree> Folder Explorer -->
      <section class="bs-shelf-section" aria-labelledby="stats-tree-heading">
        <div class="bs-shelf-header">
          <h2 id="stats-tree-heading" class="bs-shelf-title">Folder Tree Explorer</h2>
        </div>
        <div class="bs-explorer-split">
          <wa-card class="bs-tree-pane">
            <wa-tree id="bs-archive-tree" selection="leaf" aria-label="Backstage Folders">
              ${treeGroupsHtml}
            </wa-tree>
          </wa-card>

          <wa-card>
            <div class="bs-card-meta">
              <wa-badge id="bs-tree-collection" variant="brand" appearance="filled-outlined" pill>
                ${escapeHtml(describeCollection(defaultTreeItem, booksMap).label)}
              </wa-badge>
              <wa-tag id="bs-tree-date" size="small" pill>${escapeHtml(defaultTreeItem.readAfterLabel || defaultTreeItem.date || 'Bonus Item')}</wa-tag>
            </div>
            <h3 id="bs-tree-title" class="bs-card-title">${escapeHtml(defaultTreeItem.title)}</h3>
            <p id="bs-tree-summary" class="bs-card-summary">${escapeHtml(defaultTreeItem.summary)}</p>
            <div class="bs-action-row">
              <wa-button id="bs-tree-open" variant="brand" size="small" href="${escapeHtml(defaultTreeItem.routePath)}">Open Full Page</wa-button>
            </div>
          </wa-card>
        </div>
      </section>
    </div>`;

  return renderBackstageShell({
    title: 'Archive by the Numbers & Full Index | RaggieSoft Backstage',
    description: 'Interactive timeline charts, collection counts, sortable ledger, and folder explorer across RaggieSoft Backstage.',
    canonicalPath: '/stats',
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml,
    extraBottomJsonHtml: `<script id="bs-archive-dataset" type="application/json">${safeJsonForScript(ledgerRows)}</script>`
  });
}

/**
 * Renders an individual Backstage bonus scene, letter/filing, music dossier, or world guide (`/<slug>/index.html`):
 *   - Format badge + Chapter Reading-Spot badge + Return-to-Chapter bar
 *   - Clickable 16:9 Hero Illustration with full-screen Lightbox Zoom
 *   - Inline "Listen in RaggieSoft Engine Room" Companion Songs box (whenever songs are referenced!)
 *   - Literary reading typography honoring all 6 fonts & 6 reading palettes
 *   - Previous / Next Bonus Feature stepper cards within the same book/collection!
 */
export function renderItemPage({ item, allItems, groups, musicCatalog, booksMap }) {
  // If this item is one of the 11 `/books/<slug>` hubs, delegate directly to `renderBookCollectionPage`!
  if (item.isCollectionHub && item.slug.startsWith('books/')) {
    const bSlug = item.slug.slice('books/'.length);
    const matchingCol = groups.bookCollections.find((c) => c.bookSlug === bSlug);
    if (matchingCol) {
      return renderBookCollectionPage({ collection: matchingCol, groups, musicCatalog, booksMap });
    }
  }

  const col = describeCollection(item, booksMap);

  const metaBlocks = [];
  if (item.date) {
    metaBlocks.push(`
      <div class="bs-meta-item">
        <span class="bs-meta-label"><wa-icon family="duotone" name="calendar-day" aria-hidden="true"></wa-icon> Story Date &amp; Time</span>
        <strong>${escapeHtml(item.date)}${item.time ? ` • ${escapeHtml(item.time)}` : ''}</strong>
      </div>`);
  }
  if (item.location) {
    metaBlocks.push(`
      <div class="bs-meta-item">
        <span class="bs-meta-label"><wa-icon family="duotone" name="location-dot" aria-hidden="true"></wa-icon> Setting</span>
        <strong>${escapeHtml(item.location)}</strong>
      </div>`);
  }
  if (item.sender) {
    metaBlocks.push(`
      <div class="bs-meta-item">
        <span class="bs-meta-label"><wa-icon family="duotone" name="user-pen" aria-hidden="true"></wa-icon> From</span>
        <strong>${escapeHtml(item.sender)}</strong>
      </div>`);
  }
  if (item.recipient) {
    metaBlocks.push(`
      <div class="bs-meta-item">
        <span class="bs-meta-label"><wa-icon family="duotone" name="users" aria-hidden="true"></wa-icon> Addressed To</span>
        <strong>${escapeHtml(item.recipient)}</strong>
      </div>`);
  }

  // Sibling list for Previous / Next Bonus Feature navigation at bottom of page
  const siblings = allItems.filter((other) => {
    if (other.isCollectionHub) return false;
    if (item.bookSlug) return other.bookSlug === item.bookSlug;
    if (item.slug.startsWith('music/')) return other.slug.startsWith('music/');
    return !other.bookSlug && !other.slug.startsWith('music/');
  });
  const curIdx = siblings.findIndex((s) => s.slug === item.slug);
  const prevItem = curIdx > 0 ? siblings[curIdx - 1] : null;
  const nextItem = curIdx >= 0 && curIdx < siblings.length - 1 ? siblings[curIdx + 1] : null;

  const stepperHtml =
    prevItem || nextItem
      ? `
      <nav class="bs-stepper-grid" aria-label="Collection pagination">
        ${
          prevItem
            ? `<a href="${escapeHtml(prevItem.routePath)}" class="bs-stepper-card">
                <span class="bs-stepper-kicker">← Previous in ${escapeHtml(col.label)}</span>
                <strong>${escapeHtml(prevItem.title)}</strong>
              </a>`
            : '<div></div>'
        }
        ${
          nextItem
            ? `<a href="${escapeHtml(nextItem.routePath)}" class="bs-stepper-card" style="text-align:end;">
                <span class="bs-stepper-kicker">Next in ${escapeHtml(col.label)} →</span>
                <strong>${escapeHtml(nextItem.title)}</strong>
              </a>`
            : ''
        }
      </nav>`
      : '';

  // Reverse-lookup Story Arc membership
  const matchingDossierArcs = (groups.storyArcs || [])
    .map((arc) => {
      const stopIdx = (arc.stops || []).findIndex(
        (st) => st.kind === 'backstage' && st.backstage_slug === item.slug
      );
      if (stopIdx === -1) return null;
      const stop = arc.stops[stopIdx];
      let nextPartArcUrl = '';
      for (let f = stopIdx + 1; f < arc.stops.length; f++) {
        if (arc.stops[f].kind === 'part') {
          nextPartArcUrl = `https://books.raggiesoft.com${arc.stops[f].arc_url || arc.stops[f].url}`;
          break;
        }
      }
      return {
        arc,
        stopNum: stop.stop_num,
        totalStops: arc.stop_count || arc.stops.length,
        nextPartArcUrl
      };
    })
    .filter(Boolean);

  // Inline Companion Songs Card ("Listen in RaggieSoft Engine Room")
  const companionSongsHtml =
    Array.isArray(item.companionSongs) && item.companionSongs.length > 0
      ? `
      <section class="bs-music-companion-box" aria-label="Referenced Songs in RaggieSoft Engine Room">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
          <strong style="font-size:0.9rem;">
            <wa-icon family="duotone" name="headphones" aria-hidden="true" style="color:var(--bs-primary);"></wa-icon>
            Music Referenced in This Feature (${item.companionSongs.length})
          </strong>
          <a href="/music" class="bs-link" style="font-size:0.82rem;font-weight:700;">Explore Album Liner Notes →</a>
        </div>
        <div class="bs-music-song-grid">
          ${item.companionSongs
            .map(
              (song) => `
            <a
              href="${escapeHtml(song.url)}"
              target="_blank"
              rel="noopener"
              class="bs-music-song-pill"
              data-bs-companion="music"
              data-bs-companion-slug="${escapeHtml([song.artistSlug, song.albumSlug, song.trackSlug].filter(Boolean).join('/'))}"
            >
              <span><wa-icon family="duotone" name="music" aria-hidden="true" style="color:var(--bs-primary);"></wa-icon> ${escapeHtml(song.label)}</span>
              <span style="font-size:0.78rem;color:var(--bs-primary);">Listen ↗</span>
            </a>`
            )
            .join('\n')}
        </div>
      </section>`
      : '';

  const heroCaptionText = item.imageAlt || item.subtitle || item.title;
  const heroMediaHtml = item.image
    ? `
      <figure class="bs-dossier-hero">
        <div
          class="bs-lightbox-trigger"
          role="button"
          tabindex="0"
          data-bs-lightbox-src="${escapeHtml(item.image)}"
          data-bs-lightbox-alt="${escapeHtml(heroCaptionText)}"
          aria-label="Enlarge illustration for ${escapeHtml(item.title)}"
        >
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(heroCaptionText)}"
            fetchpriority="high"
            decoding="async"
            class="bs-dossier-hero-img"
          />
          <span class="bs-zoom-pill" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i> Inspect</span>
        </div>
        ${heroCaptionText ? `<figcaption class="bs-dossier-hero-caption">${escapeHtml(heroCaptionText)}</figcaption>` : ''}
      </figure>`
    : '';

  const tocItems = Array.isArray(item.toc) ? item.toc : [];
  const hasAside = !item.isCollectionHub;

  const asideHtml = hasAside
    ? `
      <aside class="bs-aside-rail" aria-label="Reading Companion Tools">
        ${
          tocItems.length > 0
            ? `<wa-card>
                <h2 class="bs-aside-heading">
                  <wa-icon family="duotone" name="list-tree" aria-hidden="true"></wa-icon>
                  On This Page
                </h2>
                <ul class="bs-toc-list">
                  ${tocItems.map((h) => `<li><a href="#${escapeHtml(h.id)}" class="bs-toc-link">${escapeHtml(h.text)}</a></li>`).join('\n')}
                </ul>
              </wa-card>`
            : ''
        }
        <wa-card>
          <h2 class="bs-aside-heading">
            <wa-icon family="duotone" name="compass" aria-hidden="true"></wa-icon>
            Story Companion
          </h2>
          <div class="bs-studio-stack" style="gap:0.55rem;">
            ${
              item.bookCover2x3
                ? `<a href="/books/${escapeHtml(item.bookSlug)}" style="display:flex;align-items:center;gap:0.65rem;text-decoration:none;color:var(--bs-text);padding:0.4rem;border-radius:0.55rem;background:var(--bs-elevated);">
                    <img src="${escapeHtml(item.bookCover2x3)}" alt="" width="36" height="54" style="border-radius:0.3rem;object-fit:cover;" />
                    <span style="font-size:0.84rem;font-weight:750;line-height:1.3;">${escapeHtml(col.label)}<span style="display:block;font-size:0.75rem;font-weight:600;color:var(--bs-muted);">All Bonus Features →</span></span>
                  </a>`
                : ''
            }
            <wa-button variant="neutral" appearance="outlined" size="small" data-bs-fav-slug="${escapeHtml(item.slug)}" aria-pressed="false">
              <wa-icon slot="start" family="duotone" name="bookmark" aria-hidden="true"></wa-icon>
              <span class="bs-fav-btn-label">Save to Favorites</span>
            </wa-button>
            <wa-button variant="neutral" appearance="outlined" size="small" data-bs-open-appearance="true">
              <wa-icon slot="start" family="duotone" name="sliders" aria-hidden="true"></wa-icon>
              Font &amp; Reading Palette
            </wa-button>
            ${
              item.relatedBookUrl
                ? `<wa-button variant="brand" size="small" href="${escapeHtml(item.relatedBookUrl)}" target="_blank" rel="noopener">
                    <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
                    ${escapeHtml(item.relatedBookLabel)} ↗
                  </wa-button>`
                : ''
            }
            ${matchingDossierArcs
              .map(
                (m) => `
              <wa-divider></wa-divider>
              <div style="font-size:0.76rem;font-weight:800;color:var(--bs-primary);">Story Arc • Stop ${m.stopNum} of ${m.totalStops}</div>
              <div style="font-size:0.86rem;font-weight:750;">${escapeHtml(m.arc.title)}</div>
              <wa-button variant="neutral" appearance="outlined" size="small" href="/arcs/${escapeHtml(m.arc.backstage_playlist_slug)}">Full Story Arc</wa-button>
              ${m.nextPartArcUrl ? `<wa-button variant="brand" appearance="filled-outlined" size="small" href="${escapeHtml(m.nextPartArcUrl)}" target="_blank" rel="noopener">Next Chapter in Arc ↗</wa-button>` : ''}`
              )
              .join('\n')}
            <div class="bs-qr-panel" style="padding-top:0.35rem;">
              <wa-qr-code value="${escapeHtml(item.canonicalUrl)}" label="QR code to continue reading on mobile" size="116"></wa-qr-code>
              <p class="bs-qr-caption">Scan to read on phone or tablet.</p>
            </div>
          </div>
        </wa-card>
      </aside>`
    : '';

  const subheaderHtml = `
    <div class="bs-subheader">
      <div class="bs-container bs-subheader-inner">
        <wa-breadcrumb label="Backstage Path">
          <wa-breadcrumb-item href="/">Backstage Home</wa-breadcrumb-item>
          <wa-breadcrumb-item href="${escapeHtml(col.hubPath)}">${escapeHtml(col.label)}</wa-breadcrumb-item>
          <wa-breadcrumb-item>${escapeHtml(item.title)}</wa-breadcrumb-item>
        </wa-breadcrumb>
      </div>
    </div>`;

  // If this is `/universal` hub, append its child universal guides cleanly below the prose
  const universalChildrenHtml =
    item.slug === 'universal'
      ? `<div class="bs-grid">${groups.universalDossiers.map((u) => renderBonusCard(u, booksMap)).join('\n')}</div>`
      : '';

  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div id="bs-return-chapter-bar" class="bs-continue-strip" hidden>
        <span><strong>Reading Companion:</strong> Finished this behind-the-scenes feature?</span>
        <wa-button id="bs-return-chapter-btn" variant="brand" size="small" href="https://books.raggiesoft.com">
          ← Return to Your Chapter
        </wa-button>
      </div>

      <div class="bs-reading-layout${hasAside ? ' has-aside' : ''}">
        <div style="min-inline-size:0;">
          <div class="bs-hero">
            <div class="bs-badge-strip">
              <wa-badge variant="${escapeHtml(item.formatBadgeVariant || 'brand')}" appearance="filled" pill>
                <wa-icon family="duotone" name="${escapeHtml(item.formatIcon || 'clapperboard-play')}" aria-hidden="true"></wa-icon>&nbsp;${escapeHtml(item.formatLabel || 'Bonus Feature')}
              </wa-badge>
              <wa-tag size="small" pill>${escapeHtml(col.label)}</wa-tag>
              ${item.readAfterLabel ? `<wa-tag size="small" pill>${escapeHtml(item.readAfterLabel)}</wa-tag>` : ''}
            </div>

            <h1 class="bs-title">${escapeHtml(item.title)}</h1>
            ${item.subtitle ? `<p class="bs-subtitle">${escapeHtml(item.subtitle)}</p>` : ''}

            <div class="bs-action-row">
              ${
                item.relatedBookUrl
                  ? `<wa-button variant="brand" size="small" href="${escapeHtml(item.relatedBookUrl)}" target="_blank" rel="noopener">
                      <wa-icon slot="start" family="duotone" name="book-open-cover" aria-hidden="true"></wa-icon>
                      ${escapeHtml(item.relatedBookLabel)} ↗
                    </wa-button>`
                  : ''
              }
              <wa-button variant="neutral" appearance="outlined" size="small" href="${escapeHtml(col.hubPath)}">
                More in ${escapeHtml(col.label)}
              </wa-button>
              <span class="bs-copy-pill">
                <span>Copy Link:</span>
                <wa-copy-button value="${escapeHtml(item.canonicalUrl)}"></wa-copy-button>
              </span>
            </div>

            ${metaBlocks.length > 0 ? `<div class="bs-meta-grid">${metaBlocks.join('')}</div>` : ''}
          </div>

          ${heroMediaHtml}
          ${companionSongsHtml}

          <wa-card class="bs-article-card" data-bs-format="${escapeHtml(item.formatKind || 'scene')}">
            <article class="bs-article-prose" aria-label="${escapeHtml(item.title)}">
              ${item.html}
            </article>
          </wa-card>

          ${universalChildrenHtml}
          ${stepperHtml}
        </div>

        ${asideHtml}
      </div>
    </div>`;

  return renderBackstageShell({
    title: `${item.title} | RaggieSoft Backstage`,
    description: item.summary,
    canonicalPath: item.routePath,
    ogImage: item.ogImage || resolveOgImageForSlug(item.slug),
    ogImageAlt: item.imageAlt || item.summary || item.title,
    groups,
    musicCatalog,
    subheaderHtml,
    bodyHtml,
    extraBottomJsonHtml: `<script id="bs-current-dossier-meta" type="application/json">${safeJsonForScript({
      slug: item.slug,
      routePath: item.routePath,
      title: item.title,
      collection: col.label,
      isCollectionHub: Boolean(item.isCollectionHub)
    })}</script>`
  });
}

/**
 * Renders `/404.html`.
 */
export function renderNotFoundPage({ groups, musicCatalog }) {
  const bodyHtml = `
    <div class="bs-container bs-stage-body">
      <div class="bs-hero">
        <h1 class="bs-title">We Could Not Find That Backstage Page</h1>
        <p class="bs-subtitle">
          The bonus scene, album liner booklet, or world guide you followed may have moved. Choose a shelf below to continue exploring.
        </p>
        <div class="bs-action-row">
          <wa-button variant="brand" href="/">Backstage Home</wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/books">By Book (${groups.bookCollections.length})</wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/music">Music &amp; Liner Notes (${musicCatalog.totals.albumCount})</wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/arcs">Story Arcs (${groups.counts.storyArcs})</wa-button>
          <wa-button variant="neutral" appearance="outlined" href="/search">Search</wa-button>
        </div>
      </div>
    </div>`;

  return renderBackstageShell({
    title: 'Page Not Found | RaggieSoft Backstage',
    description: 'The requested RaggieSoft Backstage bonus scene, liner booklet, or world guide could not be found.',
    canonicalPath: '/404',
    noindex: true,
    groups,
    musicCatalog,
    bodyHtml
  });
}
