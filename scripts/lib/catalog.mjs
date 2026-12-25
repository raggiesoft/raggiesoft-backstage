/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/lib/catalog.mjs (RaggieSoft Backstage)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS MODULE DOES):
 *   This module builds the complete, auto-discovered data model for
 *   **RaggieSoft Backstage** across all three platforms (Web/PWA, Windows
 *   `Backstage.exe`, and Apple `Backstage.app` on macOS/iOS/iPadOS/visionOS).
 *
 *   Previously, Backstage hardcoded only 4 books (`rachel`, `katie`, `casey`,
 *   `aubrie`) and lumped 7 other novels into a generic "Worldbuilding" bucket
 *   with zero spoiler protection. This module fixes both problems at the root:
 *
 *     1. **100% Auto-Discovered Book Collections (`books/<slug>/*`)**:
 *        Scans every `books/<slug>/` folder inside `/raggiesoft-narratives/backstage/`
 *        and joins it with `raggiesoft-books/books/catalog.json` so EVERY novel
 *        with Backstage bonus items (*Katie & Nathaniel*, *The Rachel Narrative*,
 *        *The Eleventh Child*, *The Caretakers*, *Samantha*, *The Uncharted
 *        Waystation*, *Beyond Words*, *The Keys to Pieralta*, *Nichole*,
 *        *Crimson Node*, *Luna & Leo*, and any future book!) automatically gets
 *        its official `2:3` book jacket cover, spoiler-safe synopsis, and
 *        dedicated `/books/<slug>` hub page—even if no `index.md` file was written!
 *
 *     2. **4 Distinct Bonus Formats (`formatKind`)**:
 *        Classifies every item into one of four warm, Criterion-style media formats
 *        instead of calling everything a FOIA "dossier":
 *          - `'scene'`          -> **Bonus Scene** (dramatized off-camera scenes)
 *          - `'correspondence'` -> **Letters & Filings** (emails, memos, official records)
 *          - `'guide'`          -> **World & Field Guide** (campuses, transit, physics, language)
 *          - `'music'`          -> **Music Vault** (band origins & tour press kits)
 *
 *     3. **Chapter-Anchored Automatic Spoiler Shield (`spoilerTier` & `readAfterLabel`)**:
 *        Cross-references each record's `relatedBookUrl`, `relatedBookLabel`, and
 *        `date` against that novel's `toc.json` chapter order (`1..N`) to assign:
 *          - `'none'`  -> **Spoiler-Free / Opening** (safe for brand-new readers)
 *          - `'early'` -> **Early Chapters** (`<= 33%` into the novel)
 *          - `'mid'`   -> **Mid-Story** (`34%–70%` into the novel; summary veiled by default)
 *          - `'late'`  -> **Late Story & Epilogue** (`> 70%` or alternate "What-If" routes;
 *                         summary veiled by default)
 *
 *     4. **Remote Droplet Snapshot Resilience**:
 *        Saves clean JSON snapshots in `src/data/*.json` during workstation builds
 *        so production DigitalOcean Droplet builds succeed identically even when
 *        private narrative vaults are not mounted on the web server.
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  canonicalizeRaggieSoftUrlsInText,
  extractCompanionSongsFromMarkdown,
  parseFrontmatter,
  renderMarkdownToHtml,
  resolveCdnUrl,
  stripMarkdownPlain
} from './markdown.mjs';

export const OG_CDN_BASE = 'https://assets.raggiesoft.com/raggiesoft-backstage/images/og';

/**
 * Recursively enumerates all `.md` files inside `dir`, returning forward-slash
 * relative paths sorted alphabetically for deterministic cross-OS builds.
 *
 * @param {string} dir
 * @param {string} [baseDir]
 * @returns {string[]}
 */
function walkMarkdownFiles(dir, baseDir = dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(path.relative(baseDir, full).replace(/\\/g, '/'));
    }
  }
  return results.sort();
}

/**
 * Resolves the `1200x630` OpenGraph JPEG social preview card for any Backstage route.
 *
 * @param {string} slug
 * @param {string} [explicitOg]
 * @returns {string}
 */
export function resolveOgImageForSlug(slug, explicitOg = '') {
  if (explicitOg) return resolveCdnUrl(explicitOg);
  const exactMap = {
    '': `${OG_CDN_BASE}/backstage-hub-og.jpg`,
    'books/rachel': `${OG_CDN_BASE}/rachel-collection-og.jpg`,
    'books/rachel/the-bug-and-bear-dynamic-and-base-camp-protocols': `${OG_CDN_BASE}/rachel-collection-og.jpg`,
    'books/rachel/the-wingman-briefing-ashley-and-bonnie': `${OG_CDN_BASE}/rachel-wingman-og.jpg`,
    'books/rachel/david-miller-precinct-interview-and-warehouse-raid': `${OG_CDN_BASE}/rachel-david-miller-og.jpg`,
    'books/rachel/confidential-school-nurse-briefing-and-tiered-iep-addenda': `${OG_CDN_BASE}/rachel-nurse-iep-og.jpg`,
    'books/rachel/seonduwon-diplomatic-shield-and-pamyun-verdict': `${OG_CDN_BASE}/rachel-seonduwon-og.jpg`,
    'books/rachel/sloanes-punishment-and-the-brigadoon-rumor-sabotage': `${OG_CDN_BASE}/rachel-sloane-brigadoon-og.jpg`,
    'books/rachel/black-friday-1999-and-toms-two-am-christmas-drop': `${OG_CDN_BASE}/rachel-black-friday-christmas-og.jpg`,
    'books/rachel/the-quantum-dossier-jessica-progman-and-william-keswick': `${OG_CDN_BASE}/rachel-quantum-og.jpg`,
    'books/rachel/canadian-arch-sanctuary-anchor-rotation-and-lynnhaven-seondu': `${OG_CDN_BASE}/rachel-canadian-arch-og.jpg`,
    'books/rachel/code-susquehanna-and-the-bear-and-bug-vault': `${OG_CDN_BASE}/rachel-susquehanna-og.jpg`,
    'books/katie': `${OG_CDN_BASE}/katie-collection-og.jpg`,
    'books/katie/dirksen-room-511-sterling-and-cross-panic': `${OG_CDN_BASE}/katie-dirksen-room-511-og.jpg`,
    'books/quantum-directive-3-casey': `${OG_CDN_BASE}/casey-collection-og.jpg`,
    'books/quantum-directive-3-casey/catalyst-judging-room-and-the-disabled-486-rig': `${OG_CDN_BASE}/casey-1996-catalyst-og.jpg`,
    'books/quantum-directive-3-casey/twenty-one-day-firewall-and-mount-hope-reveillon-permit': `${OG_CDN_BASE}/casey-reveillon-og.jpg`,
    'books/quantum-directive-3-casey/milepost-138-threat-dossier-and-form-709-clean-ledger': `${OG_CDN_BASE}/casey-ruby-mountain-og.jpg`,
    'books/quantum-directive-3-casey/eighteen-minutes-in-building-33-and-the-orange-badge-override': `${OG_CDN_BASE}/casey-2014-bellevue-og.jpg`,
    'books/quantum-directive-3-casey/meridian-obsidian-ruby-mountain-airlift-and-courtyard-protocol': `${OG_CDN_BASE}/casey-2014-keswick-og.jpg`,
    'books/quantum-directive-3-casey/k-street-motorcade-meltdown-and-the-fenwick-bridge-bypass': `${OG_CDN_BASE}/casey-2014-senate-og.jpg`,
    'books/aubrie': `${OG_CDN_BASE}/aubrie-collection-og.jpg`,
    'books/samantha/zero-fulcrum-torque-and-the-fern-lake-cellar': `${OG_CDN_BASE}/samantha-cellar-physics-og.jpg`,
    'books/samantha/nine-hours-east-extraction-shifts-and-sanctuary-protocols': `${OG_CDN_BASE}/samantha-night-flight-og.jpg`,
    'books/samantha/number-one-in-the-city-why-heron-lakes-panicked': `${OG_CDN_BASE}/samantha-magnet-showdown-og.jpg`,
    'books/samantha/the-forty-two-thousand-dollar-flagpole-truth-stranger-than-fiction': `${OG_CDN_BASE}/samantha-flagpole-truth-og.jpg`,
    'books/samantha/critic-free-hypocrisy-the-brute-siren-and-fairlawn-sanctuary': `${OG_CDN_BASE}/samantha-galaxy-fairlawn-og.jpg`,
    'books/rebecca': `${OG_CDN_BASE}/rebecca-collection-og.jpg`,
    'books/rebecca/beanstalk-traction-hoistway-and-smart-light-architecture': `${OG_CDN_BASE}/rebecca-beanstalk-architecture-og.jpg`,
    'books/rebecca/ssa-oig-zero-dollar-fraud-and-rcw-11-130-filings': `${OG_CDN_BASE}/rebecca-ssa-oig-guardianship-og.jpg`,
    'books/rebecca/august-2024-leaving-meridian-and-the-pobox-firewall': `${OG_CDN_BASE}/rebecca-august-walkout-pobox-og.jpg`,
    'books/rebecca/august-24-2024-the-other-side-of-the-wire-grate': `${OG_CDN_BASE}/dougan-wire-grate-pov-og.jpg`,
    'books/rebecca/dougan-llc-lease-termination-and-dshs-paternity-cascade': `${OG_CDN_BASE}/dougan-lease-termination-dshs-og.jpg`,
    'books/ashley-tower': `${OG_CDN_BASE}/ashley-tower-collection-og.jpg`,
    'books/ashley-tower/sterling-plaza-135-story-bundled-tube-and-day-one-elevators': `${OG_CDN_BASE}/ashley-tower-collection-og.jpg`,
    'locations/mount-horeb-to-milepost-124': `${OG_CDN_BASE}/milepost-124-outpost-og.jpg`,
    'locations/eldridge-county-emta-and-sterling-plaza': `${OG_CDN_BASE}/emta-sterling-plaza-og.jpg`,
    'locations/cpi': `${OG_CDN_BASE}/cpi-campus-og.jpg`,
    'music/stardust-engine-origins': `${OG_CDN_BASE}/stardust-origins-og.jpg`,
    'corporations/vectron-question-the-rules': `${OG_CDN_BASE}/vectron-archive-og.jpg`,
    'universal': `${OG_CDN_BASE}/cpi-campus-og.jpg`
  };
  if (exactMap[slug]) return exactMap[slug];
  if (slug.startsWith('universal/')) return `${OG_CDN_BASE}/cpi-campus-og.jpg`;
  if (slug.startsWith('books/rachel/')) return `${OG_CDN_BASE}/rachel-collection-og.jpg`;
  if (slug.startsWith('books/katie/')) return `${OG_CDN_BASE}/katie-collection-og.jpg`;
  if (slug.startsWith('books/quantum-directive-3-casey/')) return `${OG_CDN_BASE}/casey-collection-og.jpg`;
  if (slug.startsWith('books/aubrie/')) return `${OG_CDN_BASE}/aubrie-collection-og.jpg`;
  if (slug.startsWith('music')) return `${OG_CDN_BASE}/stardust-origins-og.jpg`;
  const bookMatch = slug.match(/^books\/([a-z0-9-]+)(?:\/|$)/);
  if (bookMatch) {
    return `https://assets.raggiesoft.com/raggiesoft-books/images/covers/og/${bookMatch[1]}.jpg`;
  }
  return `${OG_CDN_BASE}/backstage-hub-og.jpg`;
}

/**
 * Classifies a Backstage record into one of the 4 Criterion-style Bonus Formats:
 *   - `'music'`          -> Music Vault
 *   - `'correspondence'` -> Letters & Filings
 *   - `'guide'`          -> World & Field Guide
 *   - `'scene'`          -> Bonus Scene
 *
 * @param {Record<string, any>} rawItem
 * @returns {{ kind: 'scene' | 'correspondence' | 'guide' | 'music', label: string, pluralLabel: string, icon: string, badgeVariant: string }}
 */
export function classifyBonusFormat(rawItem) {
  const slug = String(rawItem.slug || '').toLowerCase();
  const prop = String(rawItem.property || '').toLowerCase();
  const md = String(rawItem.markdown || '');
  const titleLower = String(rawItem.title || '').toLowerCase();

  if (slug.startsWith('music/') || prop === 'music') {
    return {
      kind: 'music',
      label: 'Music Vault',
      pluralLabel: 'Music Vaults',
      icon: 'compact-disc',
      badgeVariant: 'warning'
    };
  }

  const hasEmailQuote = />\s*\*\*(?:To|From|Subject|Reference|Reference No\.):\*\*/i.test(md);
  const hasCorrespondenceMeta = Boolean(rawItem.sender || rawItem.recipient || rawItem.subject);
  const isFilingSlug =
    slug.includes('/correspondence/') ||
    /(?:staff-file|marshals-file|iep-addenda|form-709|reveillon-permit|precinct-interview|postmortem|complaint|accord)/.test(
      slug
    );

  if (hasCorrespondenceMeta || hasEmailQuote || isFilingSlug) {
    return {
      kind: 'correspondence',
      label: 'Letters & Filings',
      pluralLabel: 'Letters & Filings',
      icon: 'envelope-open-text',
      badgeVariant: 'neutral'
    };
  }

  const isWorldFolder =
    slug.startsWith('universal/') || slug.startsWith('locations/') || slug.startsWith('corporations/');
  const isFieldGuideSlug =
    /(?:floorplan|architecture|field-guide|compiler-guide|lexicon|zero-fulcrum-torque|anatomia|base-camp-protocols|origin-from-)/.test(
      slug
    ) || /(?:floor plan|field guide|architecture|structural physics|lexicon)/.test(titleLower);

  if (isWorldFolder || isFieldGuideSlug) {
    return {
      kind: 'guide',
      label: 'World & Field Guide',
      pluralLabel: 'World & Field Guides',
      icon: 'compass-drafting',
      badgeVariant: 'success'
    };
  }

  return {
    kind: 'scene',
    label: 'Bonus Scene',
    pluralLabel: 'Bonus Scenes',
    icon: 'clapperboard-play',
    badgeVariant: 'brand'
  };
}

/**
 * Loads book catalog metadata (`title`, `shortDescription`, `cover2x3`, `coverOg`)
 * AND flattens every book's `toc.json` chapter tree (including Story Crossroads
 * branch segments) so we can map any Backstage dossier to its exact chapter position!
 *
 * Persists `src/data/books-catalog-snapshot.json` when building locally so remote
 * Droplet deployments have 100% identical book covers and chapter indices.
 *
 * @param {string} projectRoot
 * @returns {Record<string, { slug: string, title: string, shortDescription: string, description: string, cover2x3: string, coverOg: string, totalChapters: number, chapters: Array<{ idx: number, urlPath: string, date: string, label: string }> }>}
 */
export function loadBooksMetadataMap(projectRoot) {
  const snapshotFile = path.join(projectRoot, 'src', 'data', 'books-catalog-snapshot.json');
  const assetsCandidates = [
    path.resolve(projectRoot, '../../../raggiesoft-assets/raggiesoft-books'),
    path.resolve(projectRoot, '../../raggiesoft-assets/raggiesoft-books')
  ];

  let booksAssetsDir = null;
  for (const cand of assetsCandidates) {
    if (fs.existsSync(path.join(cand, 'books', 'catalog.json'))) {
      booksAssetsDir = cand;
      break;
    }
  }

  if (booksAssetsDir) {
    const rawCatalog = JSON.parse(fs.readFileSync(path.join(booksAssetsDir, 'books', 'catalog.json'), 'utf-8'));
    const map = {};

    for (const entry of Array.isArray(rawCatalog) ? rawCatalog : []) {
      const slug = String(entry.slug || '').trim();
      if (!slug) continue;
      const cover2x3 = resolveCdnUrl(entry.image || `/raggiesoft-books/images/covers/2x3/${slug}.jpg`);
      const coverOg = resolveCdnUrl(entry.og_image || `/raggiesoft-books/images/covers/og/${slug}.jpg`);

      const tocPath = path.join(booksAssetsDir, 'books', slug, 'toc.json');
      const chapters = [];
      if (fs.existsSync(tocPath)) {
        try {
          const toc = JSON.parse(fs.readFileSync(tocPath, 'utf-8'));
          const seenUrls = new Set();
          const pushChaptersFromEras = (erasList) => {
            for (const era of Array.isArray(erasList) ? erasList : []) {
              const eraTitle = stripMarkdownPlain(era.title || '');
              for (const ch of Array.isArray(era.chapters) ? era.chapters : []) {
                const chTitle = stripMarkdownPlain(ch.title || '');
                for (const pt of Array.isArray(ch.parts) ? ch.parts : []) {
                  const u = String(pt.url || '').replace(/\/+$/, '');
                  if (!u || seenUrls.has(u)) continue;
                  seenUrls.add(u);
                  chapters.push({
                    idx: chapters.length + 1,
                    urlPath: u,
                    date: String(pt.date || '').slice(0, 10),
                    label: [eraTitle, chTitle].filter(Boolean).slice(0, 2).join(' • ') || stripMarkdownPlain(pt.title || '')
                  });
                }
              }
            }
          };

          // 1. Walk mainline eras/episodes
          pushChaptersFromEras(toc.eras || toc.episodes || []);

          // 2. Also walk Story Crossroads branch segments/paths if present
          if (toc.segments && typeof toc.segments === 'object') {
            for (const seg of Object.values(toc.segments)) {
              if (seg && typeof seg === 'object') {
                pushChaptersFromEras(seg.eras || seg.episodes || []);
              }
            }
          }
          if (toc.paths && typeof toc.paths === 'object') {
            for (const pObj of Object.values(toc.paths)) {
              if (pObj && typeof pObj === 'object') {
                pushChaptersFromEras(pObj.eras || pObj.episodes || []);
              }
            }
          }
        } catch {
          // Safe fallback if a toc.json cannot be parsed
        }
      }

      map[slug] = {
        slug,
        title: String(entry.title || entry.series_title || slug),
        shortDescription: String(entry.short_description || entry.series_short_description || entry.description || ''),
        description: String(entry.description || entry.series_description || entry.short_description || ''),
        cover2x3,
        coverOg,
        totalChapters: chapters.length,
        chapters
      };
    }

    fs.mkdirSync(path.dirname(snapshotFile), { recursive: true });
    fs.writeFileSync(snapshotFile, JSON.stringify(map, null, 2), 'utf-8');
    return map;
  }

  if (fs.existsSync(snapshotFile)) {
    return JSON.parse(fs.readFileSync(snapshotFile, 'utf-8'));
  }

  return {};
}

/**
 * Computes deterministic chapter position and Spoiler Shield tier for a Backstage item.
 *
 * 4-Tier Cascade:
 *   1. Exact `relatedBookUrl` match against any chapter URL in `toc.json` (or target series).
 *   2. Fuzzy tail slug match (handles renamed Episode folder slugs in `katie`, `rachel`, `nichole`).
 *   3. In-universe ISO `date` (`YYYY-MM-DD`) position relative to dated chapters in `toc.json`.
 *   4. Series-level world/architecture reference fallback (`spoilerTier: 'none'`).
 *
 * @param {Record<string, any>} item
 * @param {Record<string, any>} booksMap
 */
function computeSpoilerMetadata(item, booksMap) {
  const slug = String(item.slug || '');
  const bookMatch = slug.match(/^books\/([a-z0-9-]+)\/(.+)$/);
  if (!bookMatch) {
    return {
      bookSlug: '',
      bookTitle: '',
      bookCover2x3: '',
      chapterIndex: 0,
      totalChapters: 0,
      chapterProgressPct: 0,
      spoilerTier: 'none',
      readAfterLabel: 'Spoiler-Free Guide'
    };
  }

  const bookSlug = bookMatch[1];
  const leafSlug = bookMatch[2];
  const bookMeta = booksMap[bookSlug];
  const bookTitle = bookMeta?.title || bookSlug;
  const bookCover2x3 =
    bookMeta?.cover2x3 || `https://assets.raggiesoft.com/raggiesoft-books/images/covers/2x3/${bookSlug}.jpg`;
  const chapters = bookMeta?.chapters || [];
  const totalChapters = chapters.length;

  const isWhatIf = /\bwhat-if\b/i.test(leafSlug) || /\bwhat if\b/i.test(item.title || '');
  const rawRelUrl = String(item.relatedBookUrl || '').trim();
  const relPath = rawRelUrl.replace(/^https?:\/\/books\.raggiesoft\.com/i, '').split('?')[0].replace(/\/+$/, '');
  const relLabel = stripMarkdownPlain(item.relatedBookLabel || '');

  // Clean concise label helper ("Episode 4, Chapter 1" from "Episode 4, Chapter 1: Long Title...")
  const conciseChapterBadge = (rawLbl) => {
    const clean = String(rawLbl || '')
      .replace(/^Read\s+/i, '')
      .replace(/^Return to\s+/i, '')
      .trim();
    const epChap = clean.match(/^((?:Episode|Book|Era|Act)\s+\d+(?:,\s*(?:Chapter|Part|Scene)\s+\d+)*)/i);
    if (epChap) return `Best after ${epChap[1]}`;
    if (clean && !/book reader|full novel|overview/i.test(clean) && clean.length <= 44) {
      return `Best after ${clean}`;
    }
    return '';
  };

  let matchedIdx = 0;

  // Pass 1: Exact URL match in this book's `toc.json` (or cross-book `toc.json` if `relPath` starts with `/heather/` etc.)
  if (relPath && relPath.split('/').filter(Boolean).length >= 2) {
    const exact = chapters.find((c) => c.urlPath.toLowerCase() === relPath.toLowerCase());
    if (exact) {
      matchedIdx = exact.idx;
    } else {
      // Pass 2: Match by final part slug segment (survives parent episode folder renames!)
      const leafSeg = relPath.split('/').filter(Boolean).pop()?.toLowerCase() || '';
      if (leafSeg && leafSeg.length > 6) {
        const tailHit = chapters.find((c) => c.urlPath.toLowerCase().endsWith(`/${leafSeg}`));
        if (tailHit) matchedIdx = tailHit.idx;
      }
    }
  }

  // Pass 3: Compare ISO `YYYY-MM-DD` story date against dated chapters in `toc.json`
  const isoDate = String(item.date || '').slice(0, 10);
  if (matchedIdx === 0 && /^\d{4}-\d{2}-\d{2}$/.test(isoDate) && totalChapters > 0) {
    const datedChapters = chapters.filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.date));
    if (datedChapters.length >= 3) {
      let lastOnOrBefore = 0;
      for (const dc of datedChapters) {
        if (dc.date <= isoDate) {
          lastOnOrBefore = dc.idx;
        }
      }
      // If the dossier predates Chapter 1 (e.g. a 1995/1996 prequel background file),
      // only mark it spoiler-free if `relPath` points to the root/early chapters and it's not a late twist.
      if (lastOnOrBefore > 0) {
        matchedIdx = lastOnOrBefore;
      }
    }
  }

  const pct = totalChapters > 0 && matchedIdx > 0 ? Math.round((matchedIdx / totalChapters) * 100) : 0;

  let spoilerTier = 'none';
  if (isWhatIf) {
    spoilerTier = 'late';
  } else if (matchedIdx === 0) {
    spoilerTier = 'none';
  } else if (matchedIdx <= 3 || pct <= 12) {
    spoilerTier = 'none';
  } else if (pct <= 36) {
    spoilerTier = 'early';
  } else if (pct <= 72) {
    spoilerTier = 'mid';
  } else {
    spoilerTier = 'late';
  }

  let readAfterLabel = conciseChapterBadge(relLabel);
  if (!readAfterLabel) {
    if (isWhatIf) {
      readAfterLabel = 'Alternate "What-If" Exploration';
    } else if (spoilerTier === 'none') {
      readAfterLabel = 'Spoiler-Free Entry Point';
    } else if (spoilerTier === 'early') {
      readAfterLabel = 'Early-Book Companion';
    } else if (spoilerTier === 'mid') {
      readAfterLabel = 'Mid-Book Companion';
    } else {
      readAfterLabel = 'Late-Book Companion';
    }
  }

  return {
    bookSlug,
    bookTitle,
    bookCover2x3,
    chapterIndex: matchedIdx,
    totalChapters,
    chapterProgressPct: pct,
    spoilerTier,
    readAfterLabel
  };
}

/**
 * Provides human-friendly collection badge & Font Awesome Pro+ icon metadata
 * for any Backstage record across all 11+ novels, music, and shared world folders.
 *
 * @param {Record<string, any>} item
 * @param {Record<string, any>} [booksMap]
 */
export function describeCollection(item, booksMap = {}) {
  const slug = String(item.slug || '');
  if (slug.startsWith('universal')) {
    return {
      key: 'universal',
      label: 'Shared Universe Guide',
      hubPath: '/worlds',
      badgeVariant: 'brand',
      iconFamily: 'duotone',
      iconName: 'globe'
    };
  }
  if (slug.startsWith('music')) {
    return {
      key: 'music',
      label: 'Engine Room Records',
      hubPath: '/music',
      badgeVariant: 'warning',
      iconFamily: 'duotone',
      iconName: 'compact-disc'
    };
  }
  if (slug.startsWith('locations')) {
    return {
      key: 'worlds',
      label: 'Campuses & Places',
      hubPath: '/worlds',
      badgeVariant: 'success',
      iconFamily: 'duotone',
      iconName: 'building-columns'
    };
  }
  if (slug.startsWith('corporations')) {
    return {
      key: 'worlds',
      label: 'Institutions & Archives',
      hubPath: '/worlds',
      badgeVariant: 'neutral',
      iconFamily: 'duotone',
      iconName: 'scale-balanced'
    };
  }

  const bookMatch = slug.match(/^books\/([a-z0-9-]+)(?:\/|$)/);
  if (bookMatch) {
    const bSlug = bookMatch[1];
    const bookIcons = {
      rachel: { icon: 'shield-heart', variant: 'success' },
      katie: { icon: 'wheelchair-move', variant: 'brand' },
      'quantum-directive-3-casey': { icon: 'microchip', variant: 'warning' },
      aubrie: { icon: 'book-open', variant: 'brand' },
      samantha: { icon: 'shield-halved', variant: 'brand' },
      waystation: { icon: 'compass', variant: 'warning' },
      'alex-chloe': { icon: 'signs-post', variant: 'brand' },
      pieralta: { icon: 'chess-rook', variant: 'brand' },
      nichole: { icon: 'compass-drafting', variant: 'brand' },
      'crimson-node': { icon: 'sliders', variant: 'danger' },
      'luna-leo': { icon: 'people-roof', variant: 'brand' },
      rebecca: { icon: 'seedling', variant: 'success' },
      'bare-rock': { icon: 'mountain', variant: 'warning' },
      'ashley-tower': { icon: 'building', variant: 'brand' }
    };
    const meta = booksMap[bSlug];
    const style = bookIcons[bSlug] || { icon: 'book-open-cover', variant: 'brand' };
    return {
      key: bSlug,
      label: meta?.title || item.bookTitle || bSlug,
      hubPath: `/books/${bSlug}`,
      badgeVariant: style.variant,
      iconFamily: 'duotone',
      iconName: style.icon
    };
  }

  return {
    key: 'worlds',
    label: 'World & Field Guides',
    hubPath: '/worlds',
    badgeVariant: 'brand',
    iconFamily: 'duotone',
    iconName: 'compass'
  };
}

/**
 * Loads all Backstage Markdown dossiers, enforces the Immutable September 11, 2001
 * Zero-Images Fatal Guardrail, enriches every record with format & spoiler metadata,
 * synthesizes missing `/books/<slug>` collection hub records (`waystation`, `luna-leo`,
 * and any future novel!), and persists `src/data/backstage-snapshot.json`.
 *
 * @param {string} projectRoot
 * @param {Record<string, any>} booksMap
 */
export function loadBackstageItems(projectRoot, booksMap) {
  const snapshotPath = path.join(projectRoot, 'src', 'data', 'backstage-snapshot.json');
  const candidates = [
    path.resolve(projectRoot, '../../../raggiesoft-novels/backstage'),
    path.resolve(projectRoot, '../../raggiesoft-novels/backstage'),
    path.resolve(projectRoot, '../raggiesoft-novels/backstage'),
    path.resolve(projectRoot, '../../../raggiesoft-narratives/backstage'),
    path.resolve(projectRoot, '../../raggiesoft-narratives/backstage'),
    path.resolve(projectRoot, '../raggiesoft-narratives/backstage')
  ];

  let narrativesDir = null;
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isDirectory()) {
      narrativesDir = c;
      break;
    }
  }

  let rawItems = [];

  if (narrativesDir) {
    const relFiles = walkMarkdownFiles(narrativesDir);
    rawItems = relFiles.map((relFile) => {
      const raw = fs.readFileSync(path.join(narrativesDir, relFile), 'utf-8');
      const { frontmatter, body: rawBody } = parseFrontmatter(raw);

      // IMMUTABLE SEPTEMBER 11, 2001 ZERO-IMAGES FATAL GUARDRAIL
      const rawDateStr = String(frontmatter.date || '').trim();
      if (
        /(?:\b2001-0?9-11\b|\b0?9[/-]11[/-]2001\b|\bSept(?:ember)?\.?\s+11(?:th)?,?\s+2001\b|\b11\s+Sept(?:ember)?\.?,?\s+2001\b)/i.test(
          rawDateStr
        )
      ) {
        const hasFmImg = Boolean(
          (Array.isArray(frontmatter.image) ? frontmatter.image.length : String(frontmatter.image || '').trim()) ||
            (Array.isArray(frontmatter.images) ? frontmatter.images.length : String(frontmatter.images || '').trim()) ||
            String(frontmatter.ogImage || '').trim() ||
            String(frontmatter.og_image || '').trim()
        );
        const rawNoFences = String(rawBody || '').replace(/```[\s\S]*?```/g, '');
        const hasInlineImg = /!\[[^\]]*\]\([^)]+\)|<img\b/i.test(rawNoFences);
        if (hasFmImg || hasInlineImg) {
          console.error(
            `\n🛑 FATAL GUARDRAIL ERROR [IMMUTABLE SEPTEMBER 11, 2001 ZERO-IMAGES RULE]:\n` +
              `   Dossier: ${path.join(narrativesDir, relFile)}\n` +
              `   Date: ${rawDateStr}\n` +
              `   September 11, 2001 sections MUST NEVER contain rendered images. Aborting Backstage build.\n`
          );
          process.exit(1);
        }
      }

      const body = canonicalizeRaggieSoftUrlsInText(rawBody);
      let slug = relFile.replace(/\.md$/, '');
      if (slug.endsWith('/index')) {
        slug = slug.slice(0, -'/index'.length);
      }

      const image = resolveCdnUrl(frontmatter.image || '');
      const ogImage = resolveOgImageForSlug(slug, frontmatter.ogImage || frontmatter.og_image || '');
      const toc = [];
      const mediaMeta = {};
      const html = renderMarkdownToHtml(body, toc, image, mediaMeta);
      const imageAlt =
        frontmatter.imageCaption ||
        frontmatter.image_caption ||
        frontmatter.caption ||
        frontmatter.imageAlt ||
        frontmatter.image_alt ||
        mediaMeta.suppressedHeroCaption ||
        frontmatter.subtitle ||
        frontmatter.title ||
        '';

      return {
        slug,
        routePath: `/${slug}`,
        canonicalUrl: `https://backstage.raggiesoft.com/${slug}`,
        apiUrl: `https://backstage.raggiesoft.com/api/v1/${slug}.json`,
        title: frontmatter.title || slug,
        subtitle: frontmatter.subtitle || '',
        category: frontmatter.category || 'RaggieSoft Backstage',
        property: frontmatter.property || 'general',
        date: frontmatter.date || '',
        time: frontmatter.time || '',
        location: frontmatter.location || '',
        sender: frontmatter.sender || '',
        recipient: frontmatter.recipient || '',
        subject: frontmatter.subject || '',
        relatedAlbum: String(frontmatter.relatedAlbum || '').trim(),
        relatedBookUrl: canonicalizeRaggieSoftUrlsInText(frontmatter.relatedBookUrl || ''),
        relatedBookLabel: frontmatter.relatedBookLabel || 'Open Companion Chapter in Book Reader',
        image,
        imageAlt,
        ogImage,
        summary: frontmatter.summary || frontmatter.subtitle || frontmatter.title || '',
        toc,
        markdown: body,
        html
      };
    });
  } else if (fs.existsSync(snapshotPath)) {
    rawItems = JSON.parse(fs.readFileSync(snapshotPath, 'utf-8'));
  } else {
    throw new Error('Could not locate raggiesoft-narratives/backstage or backstage-snapshot.json');
  }

  // Synthesize a clean `/books/<slug>` hub entry for any book folder that doesn't have an explicit `index.md`
  const existingSlugs = new Set(rawItems.map((it) => it.slug));
  const discoveredBookSlugs = new Set();
  for (const it of rawItems) {
    const m = String(it.slug || '').match(/^books\/([a-z0-9-]+)(?:\/|$)/);
    if (m) discoveredBookSlugs.add(m[1]);
  }

  for (const bSlug of discoveredBookSlugs) {
    const hubSlug = `books/${bSlug}`;
    if (!existingSlugs.has(hubSlug)) {
      const bMeta = booksMap[bSlug];
      const bTitle = bMeta?.title || bSlug;
      const bSynopsis =
        bMeta?.shortDescription ||
        `Behind-the-scenes bonus scenes, correspondence, and world guides for ${bTitle}.`;
      const introMd = `Explore behind-the-scenes bonus scenes, off-camera perspectives, and world guides connected to [***${bTitle}***](https://books.raggiesoft.com/${bSlug}) on **RaggieSoft Book Reader**.`;
      rawItems.push({
        slug: hubSlug,
        routePath: `/${hubSlug}`,
        canonicalUrl: `https://backstage.raggiesoft.com/${hubSlug}`,
        apiUrl: `https://backstage.raggiesoft.com/api/v1/${hubSlug}.json`,
        title: `${bTitle} — Bonus Features & Companion Archive`,
        subtitle: 'Behind-the-Scenes Scenes, Letters & Field Guides',
        category: `${bTitle} — Bonus Collection`,
        property: 'books',
        date: '',
        time: '',
        location: '',
        sender: '',
        recipient: '',
        subject: '',
        relatedBookUrl: `https://books.raggiesoft.com/${bSlug}`,
        relatedBookLabel: `Read ${bTitle} in Book Reader`,
        image: '',
        imageAlt: `${bTitle} Bonus Features`,
        ogImage: resolveOgImageForSlug(hubSlug),
        summary: bSynopsis,
        toc: [],
        markdown: introMd,
        html: renderMarkdownToHtml(introMd, [], ''),
        synthesizedHub: true
      });
      existingSlugs.add(hubSlug);
    }
  }

  // Enrich every item with `isCollectionHub`, `formatKind`, `spoilerTier`, `readAfterLabel`, and `companionSongs`
  const enriched = rawItems.map((it) => {
    const isCollectionHub = it.slug === 'universal' || /^books\/[a-z0-9-]+$/.test(it.slug);
    // Re-render HTML from `it.markdown` if present so duplicate hero suppression & lightbox triggers apply uniformly even on snapshot builds
    const toc = [];
    const mediaMeta = {};
    const normalizedImg = resolveCdnUrl(it.image || '');
    const html = it.markdown ? renderMarkdownToHtml(it.markdown, toc, normalizedImg, mediaMeta) : it.html;
    const resolvedImageAlt =
      it.imageAlt && it.imageAlt !== it.title
        ? it.imageAlt
        : mediaMeta.suppressedHeroCaption || it.imageAlt || it.subtitle || it.title || '';

    const fmt = classifyBonusFormat(it);
    const spoiler = isCollectionHub
      ? {
          bookSlug: it.slug.startsWith('books/') ? it.slug.slice('books/'.length) : '',
          bookTitle: booksMap[it.slug.slice('books/'.length)]?.title || it.title,
          bookCover2x3: it.slug.startsWith('books/')
            ? booksMap[it.slug.slice('books/'.length)]?.cover2x3 ||
              `https://assets.raggiesoft.com/raggiesoft-books/images/covers/2x3/${it.slug.slice('books/'.length)}.jpg`
            : '',
          chapterIndex: 0,
          totalChapters: booksMap[it.slug.slice('books/'.length)]?.totalChapters || 0,
          chapterProgressPct: 0,
          spoilerTier: 'none',
          readAfterLabel: 'Collection Overview'
        }
      : computeSpoilerMetadata(it, booksMap);

    const companionSongs = extractCompanionSongsFromMarkdown(it.markdown || '');

    return {
      ...it,
      image: normalizedImg,
      imageAlt: resolvedImageAlt,
      ogImage: resolveOgImageForSlug(it.slug, it.ogImage || ''),
      toc: toc.length > 0 ? toc : it.toc || [],
      html,
      isCollectionHub,
      formatKind: fmt.kind,
      formatLabel: fmt.label,
      formatIcon: fmt.icon,
      formatBadgeVariant: fmt.badgeVariant,
      ...spoiler,
      companionSongs
    };
  });

  // Sort deterministically: hubs first, then chapter index / chronological story date, then slug
  enriched.sort((a, b) => {
    if (a.isCollectionHub !== b.isCollectionHub) return a.isCollectionHub ? -1 : 1;
    if (a.bookSlug && a.bookSlug === b.bookSlug && a.chapterIndex !== b.chapterIndex && a.chapterIndex > 0 && b.chapterIndex > 0) {
      return a.chapterIndex - b.chapterIndex;
    }
    if (a.date && b.date && a.date !== b.date) return a.date.localeCompare(b.date);
    return a.slug.localeCompare(b.slug);
  });

  if (narrativesDir) {
    fs.mkdirSync(path.dirname(snapshotPath), { recursive: true });
    fs.writeFileSync(snapshotPath, JSON.stringify(enriched, null, 2), 'utf-8');
  }

  return enriched;
}

/**
 * Loads compiled Story Arc reading playlists (`story-arcs.json` from `paige.php`
 * or `src/data/story-arcs-snapshot.json` on the Droplet).
 *
 * @param {string} projectRoot
 * @returns {Record<string, any>[]}
 */
export function loadStoryArcs(projectRoot) {
  const storyArcsSnapshotPath = path.join(projectRoot, 'src', 'data', 'story-arcs-snapshot.json');
  const candidates = [
    path.resolve(projectRoot, '../../../raggiesoft-assets/raggiesoft-books/json/story-arcs.json'),
    path.resolve(projectRoot, '../../raggiesoft-assets/raggiesoft-books/json/story-arcs.json'),
    path.resolve(projectRoot, '../books/data/story-arcs.json')
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      const parsed = JSON.parse(fs.readFileSync(candidate, 'utf-8'));
      const arcs = Array.isArray(parsed?.arcs) ? parsed.arcs : [];
      fs.mkdirSync(path.dirname(storyArcsSnapshotPath), { recursive: true });
      fs.writeFileSync(storyArcsSnapshotPath, JSON.stringify(arcs, null, 2), 'utf-8');
      return arcs;
    }
  }

  if (fs.existsSync(storyArcsSnapshotPath)) {
    return JSON.parse(fs.readFileSync(storyArcsSnapshotPath, 'utf-8'));
  }

  return [];
}

/**
 * Loads the 3 most recent Cloudbrook Hollow dispatches from `subdomains/updates/dist/feed.json`
 * at build time (`< 1ms` local disk read, zero runtime HTTP fetch!), matching `raggiesoft.com` Hub!
 *
 * @param {string} projectRoot
 * @returns {Array<{ title: string, summary: string, url: string, date: string, image: string }>}
 */
export function loadCloudbrookDispatches(projectRoot) {
  const snapshotFile = path.join(projectRoot, 'src', 'data', 'updates-snapshot.json');
  const feedCandidates = [
    path.resolve(projectRoot, '../updates/dist/feed.json'),
    path.resolve(projectRoot, '../../updates.raggiesoft.com/feed.json')
  ];

  for (const candidate of feedCandidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      try {
        const parsed = JSON.parse(fs.readFileSync(candidate, 'utf-8'));
        if (Array.isArray(parsed?.items) && parsed.items.length > 0) {
          const topThree = parsed.items.slice(0, 3).map((item) => {
            let niceDate = '';
            if (item.date_published) {
              const dt = new Date(item.date_published);
              if (!Number.isNaN(dt.getTime())) {
                niceDate = dt.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  timeZone: 'America/New_York'
                });
              }
            }
            return {
              title: String(item.title || 'Cloudbrook Hollow Dispatch'),
              summary: String(item.summary || ''),
              url: String(item.url || 'https://updates.raggiesoft.com'),
              date: niceDate || String(item.date_published || '').slice(0, 10),
              image: String(item.image || '')
            };
          });
          fs.mkdirSync(path.dirname(snapshotFile), { recursive: true });
          fs.writeFileSync(snapshotFile, JSON.stringify(topThree, null, 2), 'utf-8');
          return topThree;
        }
      } catch {
        // Fall through to snapshot
      }
    }
  }

  if (fs.existsSync(snapshotFile)) {
    try {
      return JSON.parse(fs.readFileSync(snapshotFile, 'utf-8'));
    } catch {
      // Fall through
    }
  }

  return [];
}

/**
 * Sanitizes ingested music liner notes, studio console notes, and track stories
 * so real-world instrument trademarks and banned AI sparkle shorthand are
 * replaced with RaggieSoft's canonical copyright-safe studio terms.
 *
 * @param {unknown} raw
 * @returns {string}
 */
export function sanitizeMusicBackstageText(raw) {
  return canonicalizeRaggieSoftUrlsInText(String(raw ?? ''))
    .replace(/\u2728/g, '')
    .replace(/\bOberheim\s+OB-Xa\b/gi, 'vintage 1984 analog polysynth')
    .replace(/\bOB-Xa\b/gi, '1984 analog polysynth')
    .replace(/\bOberheim\b/gi, 'vintage analog polysynth')
    .replace(/\bMoog\s+Taurus\b/gi, 'analog bass synth pedals')
    .replace(/\bMinimoog\b/gi, 'vintage analog lead monosynth')
    .replace(/\bMoog\b/gi, 'vintage analog synth')
    .replace(/\bRickenbacker\b/gi, 'vintage maple-body electric bass')
    .replace(/\bGibson\s+Les\s+Paul\b/gi, 'cherry-sunburst electric guitar')
    .replace(/\bLes\s+Paul\b/gi, 'cherry-sunburst electric guitar')
    .replace(/\bGibson\b/gi, 'vintage electric guitar')
    .replace(/\bFender\s+Stratocaster\b/gi, 'contoured solid-body electric guitar')
    .replace(/\bFender\s+Telecaster\b/gi, 'twangy solid-body electric guitar')
    .replace(/\bStratocaster\b/gi, 'solid-body electric guitar')
    .replace(/\bTelecaster\b/gi, 'solid-body electric guitar')
    .replace(/\bFender\b/gi, 'vintage electric')
    .replace(/\bRoland\s+Jupiter-8\b/gi, 'flagship dual-oscillator analog polysynth')
    .replace(/\bJupiter-8\b/gi, 'dual-oscillator analog polysynth')
    .replace(/\bJuno-106\b/gi, 'chorus-rich analog polysynth')
    .replace(/\bRoland\s+D-50\b/gi, 'late-80s digital linear synth')
    .replace(/\bD-50\b/gi, 'late-80s digital synth')
    .replace(/\bRoland\b/gi, 'studio hardware')
    .replace(/\bHammond\s+B3\b/gi, 'tonewheel drawbar organ')
    .replace(/\bHammond\b/gi, 'tonewheel organ')
    .replace(/\bLeslie\b/gi, 'rotary speaker')
    .replace(/\bLinnDrum\b/gi, 'vintage digital drum machine')
    .replace(/\bMarshall\b/gi, 'high-gain British tube stack')
    .replace(/\bAmpeg\b/gi, 'all-tube bass stack')
    .replace(/\bSteinway\b/gi, 'concert grand piano')
    .replace(/\bYamaha\b/gi, 'studio console')
    .replace(/\bGuild\b/gi, 'acoustic twelve-string');
}

/**
 * Normalizes a Font Awesome icon name from `studioArchives` and replaces any
 * banned sparkle/wand shorthand with concrete studio domain icons (`sliders`).
 *
 * @param {unknown} rawIcon
 * @returns {string}
 */
function sanitizeMusicArchiveIcon(rawIcon) {
  const clean = String(rawIcon ?? '')
    .trim()
    .toLowerCase()
    .replace(/^fa-(?:solid|duotone|regular|light)\s+/, '')
    .replace(/^fa-/, '');
  if (!clean || /sparkle|wand|stars/.test(clean)) {
    return 'sliders';
  }
  return clean;
}

/**
 * Loads all 40 Engine Room Records albums and 8 original bands from
 * `raggiesoft-assets/engine-room-records/catalog.json`—preserving their 1:1
 * square album covers (`cover1x1`), liner notes, behind-the-console studio
 * archives, live concert transcripts, and track-by-track song stories!
 *
 * Persists a sanitized `src/data/music-catalog-snapshot.json` for Droplet builds
 * and powers `/music`, `/music/<artist>`, `/music/<artist>/<album>`, and
 * `/api/v1/music-backstage.json` across Web, Windows, and Apple apps.
 *
 * @param {string} projectRoot
 */
export function loadMusicBackstageCatalog(projectRoot) {
  const snapshotFile = path.join(projectRoot, 'src', 'data', 'music-catalog-snapshot.json');
  const candidates = [
    path.resolve(projectRoot, '../../../raggiesoft-assets/engine-room-records/catalog.json'),
    path.resolve(projectRoot, '../../raggiesoft-assets/engine-room-records/catalog.json')
  ];

  let catalogFile = null;
  for (const cand of candidates) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
      catalogFile = cand;
      break;
    }
  }

  let albums = [];

  if (catalogFile) {
    const rawList = JSON.parse(fs.readFileSync(catalogFile, 'utf-8'));
    for (const entry of Array.isArray(rawList) ? rawList : []) {
      const artistSlug = String(entry.artistSlug || '').trim();
      const albumSlug = String(entry.slug || '').trim();
      if (!artistSlug || !albumSlug) continue;

      const cover1x1 = resolveCdnUrl(
        entry.artwork || `/engine-room-records/artists/${artistSlug}/${albumSlug}/album-art.jpg`
      );
      const socialPreview = resolveCdnUrl(
        entry.socialPreview || `/engine-room-records/artists/${artistSlug}/social-preview.jpg`
      );
      const cleanDesc = sanitizeMusicBackstageText(entry.description || '');
      const rawLinerNotes = Array.isArray(entry.linerNotes)
        ? entry.linerNotes.join('\n\n')
        : entry.linerNotes || '';
      const cleanLinerMd = sanitizeMusicBackstageText(rawLinerNotes);
      const linerNotesHtml = cleanLinerMd ? renderMarkdownToHtml(cleanLinerMd, null, '') : '';

      const studioArchives = (Array.isArray(entry.studioArchives) ? entry.studioArchives : []).map((sa) => {
        const cleanBody = sanitizeMusicBackstageText(sa?.content || '');
        return {
          title: sanitizeMusicBackstageText(sa?.title || 'Studio Production Note'),
          icon: sanitizeMusicArchiveIcon(sa?.icon),
          content: cleanBody,
          contentHtml: renderMarkdownToHtml(cleanBody, null, '')
        };
      });

      let liveTranscript = null;
      if (entry.liveTranscript && typeof entry.liveTranscript === 'object') {
        const paras = Array.isArray(entry.liveTranscript.paragraphs) ? entry.liveTranscript.paragraphs : [];
        liveTranscript = {
          title: sanitizeMusicBackstageText(entry.liveTranscript.title || 'Live Stage Transcript'),
          venue: sanitizeMusicBackstageText(entry.liveTranscript.venue || ''),
          paragraphsHtml: paras.map((p) => renderMarkdownToHtml(sanitizeMusicBackstageText(p), null, '')).join('\n')
        };
      }

      const loreLinks = (Array.isArray(entry.loreLinks) ? entry.loreLinks : [])
        .filter((ll) => ll && ll.url)
        .map((ll) => ({
          label: sanitizeMusicBackstageText(ll.label || 'Companion Story'),
          url: canonicalizeRaggieSoftUrlsInText(ll.url),
          description: sanitizeMusicBackstageText(ll.description || '')
        }));

      const tracks = (Array.isArray(entry.tracks) ? entry.tracks : []).map((tr, idx) => {
        const tSlug = String(tr.slug || tr.fileName || '').trim();
        const rawNote = sanitizeMusicBackstageText(tr.loreNote || tr.description || '');
        return {
          disc: Number(tr.disc || 1),
          track: Number(tr.track || idx + 1),
          slug: tSlug,
          title: sanitizeMusicBackstageText(tr.title || tSlug),
          version: sanitizeMusicBackstageText(tr.version || ''),
          duration: String(tr.duration || ''),
          hasStoryCinema: Boolean(tr.hasCustomStageProduction || (Array.isArray(tr.stageShows) && tr.stageShows.length > 0)),
          loreNote: rawNote,
          loreNoteHtml: rawNote ? renderMarkdownToHtml(rawNote, null, '') : '',
          listeningRoomUrl: tSlug
            ? `https://music.raggiesoft.com/${artistSlug}/${albumSlug}/${tSlug}`
            : `https://music.raggiesoft.com/${artistSlug}/${albumSlug}`
        };
      });

      const tracksWithNotesCount = tracks.filter((t) => Boolean(t.loreNote)).length;

      albums.push({
        artistSlug,
        artistName: String(entry.artist || artistSlug),
        albumSlug,
        routePath: `/music/${artistSlug}/${albumSlug}`,
        listeningRoomUrl: `https://music.raggiesoft.com/${artistSlug}/${albumSlug}`,
        title: sanitizeMusicBackstageText(entry.title || albumSlug),
        subtitle: sanitizeMusicBackstageText(entry.subtitle || ''),
        year: String(entry.year || ''),
        temporalCoverage: String(entry.temporalCoverage || entry.year || ''),
        genre: sanitizeMusicBackstageText(entry.genre || ''),
        isRockOpera: Boolean(entry.isRockOpera),
        albumTypeLabel: sanitizeMusicBackstageText(entry.albumTypeLabel || (entry.isRockOpera ? 'Rock Opera' : 'Studio Album')),
        cover1x1,
        socialPreview,
        description: cleanDesc,
        linerNotes: cleanLinerMd,
        linerNotesHtml,
        studioArchives,
        liveTranscript,
        loreLinks,
        totalTracks: tracks.length,
        tracksWithNotesCount,
        tracks
      });
    }

    fs.mkdirSync(path.dirname(snapshotFile), { recursive: true });
    fs.writeFileSync(snapshotFile, JSON.stringify(albums, null, 2), 'utf-8');
  } else if (fs.existsSync(snapshotFile)) {
    albums = JSON.parse(fs.readFileSync(snapshotFile, 'utf-8'));
  }

  // Group albums by artist (`artists`) sorted by album count descending, then artist name
  const artistMap = new Map();
  for (const alb of albums) {
    if (!artistMap.has(alb.artistSlug)) {
      artistMap.set(alb.artistSlug, {
        artistSlug: alb.artistSlug,
        name: alb.artistName,
        routePath: `/music/${alb.artistSlug}`,
        listeningRoomUrl: `https://music.raggiesoft.com/${alb.artistSlug}`,
        cover1x1: alb.cover1x1,
        socialPreview: alb.socialPreview,
        albums: []
      });
    }
    artistMap.get(alb.artistSlug).albums.push(alb);
  }

  const artists = Array.from(artistMap.values())
    .map((art) => {
      const linerCount = art.albums.filter((a) => Boolean(a.linerNotesHtml)).length;
      const studioCount = art.albums.reduce((s, a) => s + (a.studioArchives?.length || 0), 0);
      const trackNotesCount = art.albums.reduce((s, a) => s + (a.tracksWithNotesCount || 0), 0);
      // Prefer a flagship studio album cover as the band's representative 1:1 cover
      const heroAlbum = art.albums.find((a) => a.linerNotesHtml) || art.albums[0];
      return {
        ...art,
        cover1x1: heroAlbum?.cover1x1 || art.cover1x1,
        albumCount: art.albums.length,
        linerCount,
        studioCount,
        trackNotesCount
      };
    })
    .sort((a, b) => {
      if (b.albumCount !== a.albumCount) return b.albumCount - a.albumCount;
      return a.name.localeCompare(b.name);
    });

  return {
    artists,
    albums,
    totals: {
      artistCount: artists.length,
      albumCount: albums.length,
      linerNotesAlbums: albums.filter((a) => Boolean(a.linerNotesHtml)).length,
      studioArchiveEntries: albums.reduce((s, a) => s + (a.studioArchives?.length || 0), 0),
      trackStoriesCount: albums.reduce((s, a) => s + (a.tracksWithNotesCount || 0), 0)
    }
  };
}

/**
 * Aggregates all auto-discovered book collections, format shelves, music vaults,
 * shared world guides, and `/stats` sparklines/era counts from `items` and `storyArcs`.
 *
 * @param {Record<string, any>[]} items
 * @param {Record<string, any>[]} storyArcs
 * @param {Record<string, any>} booksMap
 */
export function computeArchiveGroups(items, storyArcs = [], booksMap = {}) {
  const readableItems = items.filter((i) => !i.isCollectionHub);
  const hubs = items.filter((i) => i.isCollectionHub);

  // Auto-discover all book collections (`books/<slug>/*`) sorted by bonus count descending, then title
  const bookBuckets = new Map();
  for (const item of items) {
    const m = String(item.slug || '').match(/^books\/([a-z0-9-]+)(?:\/(.+))?$/);
    if (!m) continue;
    const bSlug = m[1];
    const isLeaf = Boolean(m[2]);
    if (!bookBuckets.has(bSlug)) {
      bookBuckets.set(bSlug, { hub: null, items: [] });
    }
    const bucket = bookBuckets.get(bSlug);
    if (isLeaf) {
      bucket.items.push(item);
    } else {
      bucket.hub = item;
    }
  }

  const bookCollections = Array.from(bookBuckets.entries())
    .map(([bookSlug, bucket]) => {
      const meta = booksMap[bookSlug] || {};
      const colStyle = describeCollection({ slug: `books/${bookSlug}` }, booksMap);
      const matchingArcs = storyArcs.filter((a) => a.series_slug === bookSlug);
      const childItems = bucket.items;
      const formatTallies = {
        scene: childItems.filter((x) => x.formatKind === 'scene').length,
        correspondence: childItems.filter((x) => x.formatKind === 'correspondence').length,
        guide: childItems.filter((x) => x.formatKind === 'guide').length,
        music: childItems.filter((x) => x.formatKind === 'music').length
      };
      return {
        bookSlug,
        routePath: `/books/${bookSlug}`,
        bookReaderUrl: `https://books.raggiesoft.com/${bookSlug}`,
        title: meta.title || bucket.hub?.title?.replace(/\s*[—–-]\s*Bonus.*$/i, '') || bookSlug,
        shortDescription:
          meta.shortDescription ||
          bucket.hub?.summary ||
          `Behind-the-scenes bonus scenes and world guides for ${meta.title || bookSlug}.`,
        cover2x3:
          meta.cover2x3 || `https://assets.raggiesoft.com/raggiesoft-books/images/covers/2x3/${bookSlug}.jpg`,
        coverOg: resolveOgImageForSlug(`books/${bookSlug}`),
        iconName: colStyle.iconName,
        badgeVariant: colStyle.badgeVariant,
        hubItem: bucket.hub,
        items: childItems,
        dossierCount: childItems.length,
        storyArcs: matchingArcs,
        storyArcCount: matchingArcs.length,
        formatTallies
      };
    })
    .filter((bc) => bc.dossierCount > 0 || bc.hubItem)
    .sort((a, b) => {
      if (b.dossierCount !== a.dossierCount) return b.dossierCount - a.dossierCount;
      return a.title.localeCompare(b.title);
    });

  // Dedicated Music Vault items (`music/*` + any book item with companion songs!)
  const musicVaultPrimary = readableItems.filter((i) => i.slug.startsWith('music/') || i.formatKind === 'music');
  const musicConnectedBookItems = readableItems.filter(
    (i) => !i.slug.startsWith('music/') && Array.isArray(i.companionSongs) && i.companionSongs.length > 0
  );

  // Shared Worlds & Field Guides (`universal/*`, `locations/*`, `corporations/*`, plus book field guides)
  const universalDossiers = readableItems.filter((i) => i.slug.startsWith('universal/'));
  const campusAndCorporate = readableItems.filter(
    (i) => i.slug.startsWith('locations/') || i.slug.startsWith('corporations/')
  );
  const worldSharedGuides = [...campusAndCorporate, ...universalDossiers];
  const bookFieldGuides = readableItems.filter(
    (i) => i.slug.startsWith('books/') && i.formatKind === 'guide'
  );

  // Format-grouped lists across the entire archive
  const byFormat = {
    scene: readableItems.filter((i) => i.formatKind === 'scene'),
    correspondence: readableItems.filter((i) => i.formatKind === 'correspondence'),
    guide: readableItems.filter((i) => i.formatKind === 'guide'),
    music: [...musicVaultPrimary, ...musicConnectedBookItems.filter((x) => !musicVaultPrimary.includes(x))]
  };

  // Legacy shortcuts preserved for backward-compatible `/api/v1/index.json` consumers
  const findCol = (s) => bookCollections.find((c) => c.bookSlug === s)?.items || [];
  const rachelDossiers = findCol('rachel');
  const katieDossiers = findCol('katie');
  const caseyDossiers = findCol('quantum-directive-3-casey');
  const aubrieDossiers = findCol('aubrie');

  // Story Timeline eras (`1872–2044`) for the dedicated `/stats` Web Awesome Pro dashboard page
  const eras = [
    { label: 'Origins & 1990s (1872–2000)', test: (y) => y > 0 && y <= 2000, count: 0 },
    { label: '2001–2010 Era', test: (y) => y >= 2001 && y <= 2010, count: 0 },
    { label: '2011–2015 CPI Era', test: (y) => y >= 2011 && y <= 2015, count: 0 },
    { label: '2016–2020 Capitol Era', test: (y) => y >= 2016 && y <= 2020, count: 0 },
    { label: '2021–2044 Vault & Senate Era', test: (y) => y >= 2021, count: 0 }
  ];

  for (const item of readableItems) {
    const year = Number(String(item.date || '').slice(0, 4)) || 0;
    const bucket = eras.find((e) => e.test(year));
    if (bucket) bucket.count++;
  }

  const computeSeriesBuckets = (arr, ranges) =>
    ranges
      .map(([minY, maxY]) =>
        arr.filter((it) => {
          const y = Number(String(it.date || '').slice(0, 4)) || 0;
          return y >= minY && y <= maxY;
        }).length
      )
      .join(' ');

  const sparklines = {
    total: eras.map((e) => e.count).join(' '),
    books: bookCollections.slice(0, 6).map((b) => b.dossierCount).join(' '),
    rachel: computeSeriesBuckets(rachelDossiers, [
      [1995, 1995],
      [1999, 2000],
      [2005, 2007],
      [2026, 2030]
    ]),
    katie: computeSeriesBuckets(katieDossiers, [
      [2001, 2004],
      [2005, 2008],
      [2015, 2016],
      [2026, 2027],
      [2028, 2044]
    ]),
    formats: `${byFormat.scene.length} ${byFormat.correspondence.length} ${byFormat.guide.length} ${byFormat.music.length}`
  };

  return {
    readableItems,
    hubs,
    bookCollections,
    musicVaultPrimary,
    musicConnectedBookItems,
    universalDossiers,
    campusAndCorporate,
    worldSharedGuides,
    bookFieldGuides,
    byFormat,
    eras,
    sparklines,
    storyArcs,
    counts: {
      total: items.length,
      dossiers: readableItems.length,
      hubs: hubs.length,
      booksWithBonus: bookCollections.length,
      storyArcs: storyArcs.length,
      scenes: byFormat.scene.length,
      correspondence: byFormat.correspondence.length,
      guides: byFormat.guide.length,
      music: musicVaultPrimary.length,
      musicConnected: byFormat.music.length,
      worlds: worldSharedGuides.length,
      universal: universalDossiers.length + 1,
      universalDossiers: universalDossiers.length,
      rachel: rachelDossiers.length + 1,
      rachelDossiers: rachelDossiers.length,
      katie: katieDossiers.length + 1,
      katieDossiers: katieDossiers.length,
      casey: caseyDossiers.length + 1,
      caseyDossiers: caseyDossiers.length,
      aubrie: aubrieDossiers.length + 1,
      aubrieDossiers: aubrieDossiers.length,
      lore: worldSharedGuides.length + musicVaultPrimary.length
    }
  };
}
