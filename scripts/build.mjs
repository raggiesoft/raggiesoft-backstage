#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/build.mjs (RaggieSoft Backstage)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS BUILD ORCHESTRATOR DOES):
 *   Welcome to `scripts/build.mjs` — the master zero-dependency Node.js
 *   Static Site Generator (SSG), Progressive Web App (PWA) packager, and
 *   Cross-Platform JSON Companion API builder for **RaggieSoft Backstage**
 *   (`https://backstage.raggiesoft.com`).
 *
 *   Rather than stuffing 98 records, 10 tabs, charts, and a data grid onto a
 *   single cluttered homepage, this orchestrator delegates to four clean
 *   modules in `scripts/lib/` (`markdown.mjs`, `catalog.mjs`, `styles.mjs`,
 *   `client.mjs`, and `pages.mjs`) to compile a multi-page application:
 *
 *     1. `/`                             -> `raggiesoft.com`-inspired Editorial Home
 *     2. `/books` & `/books/<book-slug>` -> All 11 Novels (`2:3` vertical covers + Spoiler Shield)
 *     3. `/music`, `/music/<artist>`,    -> All 8 Bands & 40 Albums (`1:1` square covers,
 *        `/music/<artist>/<album>`          Liner Notes, Studio Archives & Song Stories!)
 *     4. `/arcs` & `/arcs/<slug>`        -> Director's Cut Story Arc Playlists
 *     5. `/worlds`                       -> Campuses, Transit & Shared Field Guides
 *     6. `/formats/<kind>`               -> Browse by Format (Scenes, Letters, Guides, Music)
 *     7. `/favorites`                    -> Saved Favorites, Offline Save & Portable Backup
 *     8. `/search`                       -> Dedicated Spoiler-Safe Search
 *     9. `/stats`                        -> Dedicated Web Awesome Pro "By the Numbers" Page
 *    10. `/<slug>`                       -> Individual Bonus Scene / Letter / Guide Pages
 *    11. `/api/v1/*.json`                -> Enriched Static CORS JSON API mirrored to
 *                                           `raggiesoft-assets/raggiesoft-backstage/api/v1/`
 *                                           for 1:1:1 Apple SwiftUI & Book Reader parity!
 * ============================================================================
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  computeArchiveGroups,
  describeCollection,
  loadBackstageItems,
  loadBooksMetadataMap,
  loadCloudbrookDispatches,
  loadMusicBackstageCatalog,
  loadStoryArcs
} from './lib/catalog.mjs';
import { buildBackstageClientJs } from './lib/client.mjs';
import { escapeHtml } from './lib/markdown.mjs';
import {
  ASSET_VERSION,
  renderAlbumBackstagePage,
  renderBandBackstagePage,
  renderBookCollectionPage,
  renderBooksShelfPage,
  renderFavoritesPage,
  renderFormatBrowsePage,
  renderHomePage,
  renderItemPage,
  renderMusicVaultHubPage,
  renderNotFoundPage,
  renderSearchPage,
  renderStatsPage,
  renderStoryArcDetailPage,
  renderStoryArcsHubPage,
  renderWorldsHubPage
} from './lib/pages.mjs';
import { buildBackstageCss } from './lib/styles.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');
const distDir = path.join(projectRoot, 'dist');

/**
 * Writes a UTF-8 file inside `./dist/`, creating parent folders automatically.
 *
 * @param {string} relPath
 * @param {string} content
 */
function writeDistFile(relPath, content) {
  const fullPath = path.join(distDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

/**
 * Copies static icons, favicons, and `<rs-ui-shell>` runtime files from `./public/` into `./dist/`.
 *
 * @param {string} srcDir
 * @param {string} destDir
 */
function copyDirectoryRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Emits `/manifest.json` and `/sw.js` pre-caching our multi-page navigation hubs,
 * stylesheets, UI shell, and JSON APIs for reliable offline PWA execution.
 */
function buildPwaAssets({ items, storyArcs, groups, musicCatalog }) {
  const manifest = {
    id: '/',
    name: 'RaggieSoft Backstage — Bonus Scenes, Liner Notes & Story Worlds',
    short_name: 'Backstage',
    description:
      'Spoiler-shielded behind-the-scenes bonus scenes, album liner booklets, track stories, and campus field guides for RaggieSoft Book Reader and RaggieSoft Engine Room.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    display_override: ['window-controls-overlay', 'standalone'],
    orientation: 'any',
    background_color: '#060913',
    theme_color: '#861f41',
    handle_links: 'preferred',
    launch_handler: {
      client_mode: ['navigate-existing', 'auto']
    },
    categories: ['books', 'entertainment', 'music'],
    icons: [
      { src: `/icons/icon-192.png?v=${ASSET_VERSION}`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `/icons/icon-512.png?v=${ASSET_VERSION}`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `/icons/icon-1024.png?v=${ASSET_VERSION}`, sizes: '1024x1024', type: 'image/png', purpose: 'any' },
      { src: `/icons/manifest-icon-192.maskable.png?v=${ASSET_VERSION}`, sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: `/icons/manifest-icon-512.maskable.png?v=${ASSET_VERSION}`, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ],
    shortcuts: [
      {
        name: 'Bonus Features by Book',
        short_name: 'By Book',
        description: 'Explore all 11 novel bonus collections with 2:3 book covers',
        url: '/books',
        icons: [{ src: `/icons/icon-192.png?v=${ASSET_VERSION}`, sizes: '192x192', type: 'image/png' }]
      },
      {
        name: 'Music & Album Liner Notes',
        short_name: 'Music',
        description: 'Explore 1:1 album liner booklets, studio archives, and song stories',
        url: '/music',
        icons: [{ src: `/icons/icon-192.png?v=${ASSET_VERSION}`, sizes: '192x192', type: 'image/png' }]
      },
      {
        name: 'Story Arc Playlists',
        short_name: 'Story Arcs',
        description: 'Follow chronological Director’s Cut reading playlists',
        url: '/arcs',
        icons: [{ src: `/icons/icon-192.png?v=${ASSET_VERSION}`, sizes: '192x192', type: 'image/png' }]
      },
      {
        name: 'Worlds & Field Guides',
        short_name: 'Worlds',
        description: 'CPI Blacksburg campus guide, regional transit, and shared worlds',
        url: '/worlds',
        icons: [{ src: `/icons/icon-192.png?v=${ASSET_VERSION}`, sizes: '192x192', type: 'image/png' }]
      }
    ]
  };

  const preCacheUrls = [
    '/',
    '/books',
    '/music',
    '/arcs',
    '/worlds',
    '/favorites',
    '/search',
    '/stats',
    `/favicon.ico?v=${ASSET_VERSION}`,
    `/icons/icon.svg?v=${ASSET_VERSION}`,
    `/icons/icon-192.png?v=${ASSET_VERSION}`,
    `/icons/icon-512.png?v=${ASSET_VERSION}`,
    `/shell/raggiesoft-ui-shell.css?v=${ASSET_VERSION}`,
    `/shell/raggiesoft-ui-shell.js?v=${ASSET_VERSION}`,
    `/assets/backstage.css?v=${ASSET_VERSION}`,
    `/assets/backstage-client.js?v=${ASSET_VERSION}`,
    '/api/v1/index.json',
    '/api/v1/story-arcs.json',
    '/api/v1/music-backstage.json',
    ...groups.bookCollections.map((bc) => bc.routePath),
    ...musicCatalog.artists.map((art) => art.routePath),
    ...storyArcs.map((arc) => `/arcs/${arc.backstage_playlist_slug}`),
    ...items.map((i) => i.routePath)
  ];

  const uniquePreCache = Array.from(new Set(preCacheUrls));

  const swJs = `/**
 * @license MIT
 * ============================================================================
 * sw.js — Tiered Progressive Web App Service Worker for backstage.raggiesoft.com
 * ============================================================================
 */
const CACHE_NAME = 'raggiesoft-backstage-v${ASSET_VERSION}';
const PRECACHE_URLS = ${JSON.stringify(uniquePreCache, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname === '/manifest.json' ||
    url.pathname === '/robots.txt' ||
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/404.html' ||
    url.pathname.endsWith('.txt')
  ) {
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((hit) => hit || caches.match('/')))
    );
    return;
  }

  if (url.pathname.startsWith('/api/v1/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkFetch = fetch(event.request)
          .then((response) => {
            if (response && response.status === 200 && response.type === 'basic') {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
`;

  writeDistFile('manifest.json', JSON.stringify(manifest, null, 2));
  writeDistFile('sw.js', swJs);
}

/**
 * Master build pipeline compiling all HTML pages, static assets, PWA bundles,
 * XML sitemaps, and Cross-Platform `/api/v1/*.json` payloads.
 */
function buildBackstageSite() {
  // 0. Sync fresh `<rs-ui-shell>` runtime from `raggiesoft-assets/common/` into `public/shell/` when locally available
  const commonShellCss = path.resolve(projectRoot, '../../../raggiesoft-assets/common/css/raggiesoft-ui-shell.css');
  const commonShellJs = path.resolve(projectRoot, '../../../raggiesoft-assets/common/js/raggiesoft-ui-shell.js');
  if (fs.existsSync(commonShellCss) && fs.existsSync(commonShellJs)) {
    fs.mkdirSync(path.join(publicDir, 'shell'), { recursive: true });
    fs.copyFileSync(commonShellCss, path.join(publicDir, 'shell', 'raggiesoft-ui-shell.css'));
    fs.copyFileSync(commonShellJs, path.join(publicDir, 'shell', 'raggiesoft-ui-shell.js'));
  }

  // 1. Ingest books metadata (`2:3` covers + `toc.json` chapter positions), Backstage Markdown, Story Arcs, Music (`1:1` albums), and Cloudbrook Updates
  const booksMap = loadBooksMetadataMap(projectRoot);
  const items = loadBackstageItems(projectRoot, booksMap);
  const storyArcs = loadStoryArcs(projectRoot);
  const musicCatalog = loadMusicBackstageCatalog(projectRoot);
  const dispatches = loadCloudbrookDispatches(projectRoot);
  const groups = computeArchiveGroups(items, storyArcs, booksMap);

  // Build compact ledger dataset used on `/stats` and `/favorites`
  const ledgerRows = groups.readableItems.map((item) => {
    const col = describeCollection(item, booksMap);
    return {
      slug: item.slug,
      routePath: item.routePath,
      date: item.date || '—',
      title: item.title,
      collection: col.label,
      formatLabel: item.formatLabel || 'Bonus Scene',
      readAfterLabel: item.readAfterLabel || 'Spoiler-Free',
      summary: item.summary
    };
  });

  // 2. Wipe stale `./dist/` and copy `./public/` icons + shell
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });
  copyDirectoryRecursive(publicDir, distDir);

  // 3. Emit `/assets/backstage.css`, `/assets/backstage-client.js`, `/manifest.json`, and `/sw.js`
  writeDistFile('assets/backstage.css', buildBackstageCss());
  writeDistFile('assets/backstage-client.js', buildBackstageClientJs());
  buildPwaAssets({ items, storyArcs, groups, musicCatalog });

  // 4. Emit Top-Level Multi-Page Hubs (`/`, `/books`, `/music`, `/arcs`, `/worlds`, `/favorites`, `/search`, `/stats`)
  writeDistFile('index.html', renderHomePage({ items, groups, musicCatalog, dispatches, booksMap }));
  writeDistFile('books/index.html', renderBooksShelfPage({ groups, musicCatalog }));
  writeDistFile('music/index.html', renderMusicVaultHubPage({ groups, musicCatalog, booksMap }));
  writeDistFile('arcs/index.html', renderStoryArcsHubPage({ storyArcs, groups, musicCatalog }));
  writeDistFile('worlds/index.html', renderWorldsHubPage({ groups, musicCatalog, booksMap }));
  writeDistFile('favorites/index.html', renderFavoritesPage({ ledgerRows, groups, musicCatalog }));
  writeDistFile('search/index.html', renderSearchPage({ groups, musicCatalog, booksMap }));
  writeDistFile('stats/index.html', renderStatsPage({ items, ledgerRows, groups, musicCatalog, booksMap }));

  // 5. Emit All 11 `/books/<book-slug>/index.html` Novel Bonus Collection Pages
  for (const collection of groups.bookCollections) {
    writeDistFile(
      `books/${collection.bookSlug}/index.html`,
      renderBookCollectionPage({ collection, groups, musicCatalog, booksMap })
    );
  }

  // 6. Emit All 8 `/music/<artist>/index.html` Band Pages & All 40 `/music/<artist>/<album>/index.html` Liner-Note Pages!
  for (const artist of musicCatalog.artists) {
    writeDistFile(
      `music/${artist.artistSlug}/index.html`,
      renderBandBackstagePage({ artist, items, groups, musicCatalog, booksMap })
    );
    for (const album of artist.albums) {
      writeDistFile(
        `music/${artist.artistSlug}/${album.albumSlug}/index.html`,
        renderAlbumBackstagePage({ album, artist, items, groups, musicCatalog, booksMap })
      );
    }
  }

  // 7. Emit `/formats/<kind>/index.html` Multi-Level Format Browse Pages
  const formatRoutes = [
    {
      slug: 'scenes',
      title: 'Off-Camera Bonus Scenes',
      lead: 'Dramatized hallway conversations, parallel moments, and alternate perspectives outside each novel’s primary point of view.',
      icon: 'clapperboard-play',
      list: groups.byFormat.scene
    },
    {
      slug: 'correspondence',
      title: 'In-Universe Letters, Memos & Institutional Filings',
      lead: 'Campus housing dispatches, accessibility records, school memos, and legislative notes from across the RaggieSoft universe.',
      icon: 'envelope-open-text',
      list: groups.byFormat.correspondence
    },
    {
      slug: 'guides',
      title: 'Worlds, Floorplans & Engineering Field Guides',
      lead: 'Illustrated campus guides, multi-agency regional transit references, structural mechanics breakdowns, and language lexicons.',
      icon: 'compass-drafting',
      list: groups.byFormat.guide
    },
    {
      slug: 'music',
      title: 'Music-Connected Story Features',
      lead: 'Origin dossiers, concert press kits, and novel bonus scenes tied directly to Engine Room Records songs and albums.',
      icon: 'compact-disc',
      list: groups.byFormat.music
    }
  ];

  for (const fr of formatRoutes) {
    writeDistFile(
      `formats/${fr.slug}/index.html`,
      renderFormatBrowsePage({
        formatSlug: fr.slug,
        formatTitle: fr.title,
        formatLead: fr.lead,
        formatIcon: fr.icon,
        itemsList: fr.list,
        groups,
        musicCatalog,
        booksMap
      })
    );
  }

  // 8. Emit All Individual `/arcs/<playlist-slug>/index.html` Pages
  for (const arc of storyArcs) {
    writeDistFile(
      `arcs/${arc.backstage_playlist_slug}/index.html`,
      renderStoryArcDetailPage({ arc, groups, musicCatalog })
    );
  }

  // 9. Emit All Individual `/<slug>/index.html` Dossier Pages + Enriched Static CORS JSON API (`/api/v1/*.json`)
  const apiIndex = {
    version: 2,
    generatedAt: new Date().toISOString(),
    siteName: 'RaggieSoft Backstage',
    baseUrl: 'https://backstage.raggiesoft.com',
    totalItems: items.length,
    counts: groups.counts,
    bookCollections: groups.bookCollections.map((bc) => ({
      bookSlug: bc.bookSlug,
      routePath: bc.routePath,
      bookReaderUrl: bc.bookReaderUrl,
      title: bc.title,
      shortDescription: bc.shortDescription,
      cover2x3: bc.cover2x3,
      coverOg: bc.coverOg,
      dossierCount: bc.dossierCount,
      storyArcCount: bc.storyArcCount
    })),
    musicTotals: musicCatalog.totals,
    items: {}
  };

  const sharedAssetsRoot = path.resolve(projectRoot, '../../../raggiesoft-assets/raggiesoft-backstage/api/v1');
  const canMirrorToAssets = fs.existsSync(path.resolve(projectRoot, '../../../raggiesoft-assets'));

  for (const item of items) {
    // Skip re-rendering `/books/<slug>` hubs that were already rendered in Step 5
    if (!(item.isCollectionHub && item.slug.startsWith('books/'))) {
      writeDistFile(`${item.slug}/index.html`, renderItemPage({ item, allItems: items, groups, musicCatalog, booksMap }));
    }

    const apiPayload = {
      slug: item.slug,
      routePath: item.routePath,
      canonicalUrl: item.canonicalUrl,
      title: item.title,
      subtitle: item.subtitle,
      category: item.category,
      property: item.property,
      date: item.date,
      time: item.time,
      location: item.location,
      sender: item.sender,
      recipient: item.recipient,
      subject: item.subject,
      relatedAlbum: item.relatedAlbum || '',
      relatedBookUrl: item.relatedBookUrl,
      relatedBookLabel: item.relatedBookLabel,
      image: item.image,
      imageAlt: item.imageAlt,
      ogImage: item.ogImage,
      summary: item.summary,
      isCollectionHub: Boolean(item.isCollectionHub),
      bookSlug: item.bookSlug || '',
      bookTitle: item.bookTitle || '',
      bookCover2x3: item.bookCover2x3 || '',
      formatKind: item.formatKind || 'scene',
      formatLabel: item.formatLabel || 'Bonus Scene',
      spoilerTier: item.spoilerTier || 'none',
      readAfterLabel: item.readAfterLabel || '',
      chapterIndex: item.chapterIndex || 0,
      totalChapters: item.totalChapters || 0,
      chapterProgressPct: item.chapterProgressPct || 0,
      companionSongs: item.companionSongs || [],
      markdownBody: item.markdown || '',
      html: item.html
    };

    const jsonStr = JSON.stringify(apiPayload, null, 2);
    writeDistFile(`api/v1/${item.slug}.json`, jsonStr);
    if (canMirrorToAssets) {
      const mirrorPath = path.join(sharedAssetsRoot, `${item.slug}.json`);
      fs.mkdirSync(path.dirname(mirrorPath), { recursive: true });
      fs.writeFileSync(mirrorPath, jsonStr, 'utf-8');
    }

    apiIndex.items[item.slug] = {
      slug: item.slug,
      routePath: item.routePath,
      title: item.title,
      subtitle: item.subtitle,
      category: item.category,
      date: item.date,
      time: item.time,
      sender: item.sender,
      recipient: item.recipient,
      subject: item.subject,
      relatedAlbum: item.relatedAlbum || '',
      relatedBookUrl: item.relatedBookUrl,
      relatedBookLabel: item.relatedBookLabel,
      image: item.image,
      imageAlt: item.imageAlt,
      ogImage: item.ogImage,
      summary: item.summary,
      isCollectionHub: Boolean(item.isCollectionHub),
      bookSlug: item.bookSlug || '',
      bookTitle: item.bookTitle || '',
      bookCover2x3: item.bookCover2x3 || '',
      formatKind: item.formatKind || 'scene',
      formatLabel: item.formatLabel || 'Bonus Scene',
      spoilerTier: item.spoilerTier || 'none',
      readAfterLabel: item.readAfterLabel || '',
      chapterIndex: item.chapterIndex || 0,
      totalChapters: item.totalChapters || 0,
      chapterProgressPct: item.chapterProgressPct || 0,
      canonicalUrl: item.canonicalUrl,
      apiUrl: item.apiUrl
    };
  }

  const indexJsonStr = JSON.stringify(apiIndex, null, 2);
  const storyArcsJsonStr = JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      siteName: 'RaggieSoft Backstage',
      arcCount: storyArcs.length,
      arcs: storyArcs
    },
    null,
    2
  );
  const musicBackstageJsonStr = JSON.stringify(
    {
      version: 1,
      generatedAt: new Date().toISOString(),
      siteName: 'RaggieSoft Backstage — Music Liner Notes & Studio Vaults',
      totals: musicCatalog.totals,
      artists: musicCatalog.artists.map((a) => ({
        artistSlug: a.artistSlug,
        name: a.name,
        routePath: a.routePath,
        listeningRoomUrl: a.listeningRoomUrl,
        cover1x1: a.cover1x1,
        albumCount: a.albumCount,
        linerCount: a.linerCount,
        studioCount: a.studioCount,
        trackNotesCount: a.trackNotesCount
      })),
      albums: musicCatalog.albums
    },
    null,
    2
  );

  writeDistFile('api/v1/index.json', indexJsonStr);
  writeDistFile('api/v1/story-arcs.json', storyArcsJsonStr);
  writeDistFile('api/v1/music-backstage.json', musicBackstageJsonStr);

  if (canMirrorToAssets) {
    fs.mkdirSync(sharedAssetsRoot, { recursive: true });
    fs.writeFileSync(path.join(sharedAssetsRoot, 'index.json'), indexJsonStr, 'utf-8');
    fs.writeFileSync(path.join(sharedAssetsRoot, 'story-arcs.json'), storyArcsJsonStr, 'utf-8');
    fs.writeFileSync(path.join(sharedAssetsRoot, 'music-backstage.json'), musicBackstageJsonStr, 'utf-8');
  }

  // 10. Emit `/404.html`, `/sitemap.xml`, `/robots.txt`, and IndexNow verification file
  writeDistFile('404.html', renderNotFoundPage({ groups, musicCatalog }));

  const today = new Date().toISOString().split('T')[0];
  const sitemapPaths = [
    '/',
    '/books',
    '/music',
    '/arcs',
    '/worlds',
    '/favorites',
    '/search',
    '/stats',
    ...formatRoutes.map((f) => `/formats/${f.slug}`),
    ...groups.bookCollections.map((bc) => bc.routePath),
    ...musicCatalog.artists.map((art) => art.routePath),
    ...musicCatalog.albums.map((alb) => alb.routePath),
    ...storyArcs.map((arc) => `/arcs/${arc.backstage_playlist_slug}`),
    ...items.map((i) => i.routePath)
  ];
  const uniqueUrls = Array.from(new Set(sitemapPaths)).map(
    (p) => `https://backstage.raggiesoft.com${p === '/' ? '/' : p}`
  );

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniqueUrls
    .map((u) => `  <url>\n    <loc>${escapeHtml(u)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join('\n')}\n</urlset>\n`;
  writeDistFile('sitemap.xml', sitemapXml);
  writeDistFile(
    'robots.txt',
    `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://backstage.raggiesoft.com/sitemap.xml\n`
  );
  writeDistFile('726167676965736f6674696e6465786e.txt', '726167676965736f6674696e6465786e\n');

  console.log(
    `✅ Built backstage.raggiesoft.com multi-page app in ${distDir}: ` +
      `${groups.counts.dossiers} bonus items across ${groups.bookCollections.length} novels (2:3 covers), ` +
      `${musicCatalog.totals.albumCount} albums across ${musicCatalog.totals.artistCount} bands (1:1 covers), ` +
      `and ${storyArcs.length} Story Arcs (${uniqueUrls.length} canonical routes).`
  );
}

buildBackstageSite();

// Optional zero-dependency preview server (`node scripts/build.mjs --serve`)
if (process.argv.includes('--serve')) {
  const port = Number(process.env.PORT || 4328);
  const server = http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    if (!fs.existsSync(filePath)) {
      filePath = path.join(distDir, '404.html');
    }
    const ext = path.extname(filePath);
    const mime =
      ext === '.css'
        ? 'text/css; charset=utf-8'
        : ext === '.js'
          ? 'application/javascript; charset=utf-8'
          : ext === '.json'
            ? 'application/json; charset=utf-8'
            : ext === '.xml'
              ? 'application/xml; charset=utf-8'
              : ext === '.svg'
                ? 'image/svg+xml'
                : ext === '.png'
                  ? 'image/png'
                  : ext === '.ico'
                    ? 'image/x-icon'
                    : 'text/html; charset=utf-8';
    res.writeHead(200, {
      'Content-Type': mime,
      'Access-Control-Allow-Origin': '*'
    });
    res.end(fs.readFileSync(filePath));
  });
  server.listen(port, () => {
    console.log(`🚀 RaggieSoft Backstage preview server running at http://localhost:${port}`);
  });
}
