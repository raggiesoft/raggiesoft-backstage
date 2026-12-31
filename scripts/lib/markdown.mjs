/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/lib/markdown.mjs (RaggieSoft Backstage)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS MODULE DOES):
 *   This module is the text-processing and Markdown-to-HTML engine for
 *   **RaggieSoft Backstage** (`https://backstage.raggiesoft.com`).
 *
 *   Whenever an author writes a behind-the-scenes bonus scene, an in-universe
 *   letter, or a campus field guide as a plain-text `.md` file inside
 *   `/raggiesoft-narratives/backstage/`, this module:
 *     1. Reads the `---` YAML frontmatter metadata block at the top of the file
 *        (`parseFrontmatter`) without needing any third-party npm packages.
 *     2. Upgrades legacy book/music URLs into modern single-hop routes on
 *        `books.raggiesoft.com` and `music.raggiesoft.com`
 *        (`canonicalizeRaggieSoftUrlsInText`).
 *     3. Scans Markdown links to automatically discover any Engine Room Records
 *        songs or albums referenced in the text (`extractCompanionSongsFromMarkdown`)
 *        so we can render one-click "Listen in RaggieSoft Engine Room" cards!
 *     4. Converts Markdown prose, tables, email blockquotes, and custom
 *        RaggieSoft tags (`<aac>`, `<pa>`, `<led>`, `<shout>`, `<caps>`, `<say>`)
 *        into accessible HTML5 (`renderMarkdownToHtml`)—while automatically
 *        suppressing duplicate hero illustrations when an author placed the
 *        same image in both YAML `image:` and paragraph 1!
 *
 * INPUTS & OUTPUTS:
 *   - Input:  Raw UTF-8 Markdown strings from `/raggiesoft-narratives/backstage/`.
 *   - Output: Clean metadata objects, companion song arrays, Table-of-Contents
 *             heading arrays, and semantic HTML5 ready for Web, Windows
 *             `Backstage.exe`, Apple `Backstage.app`, and Book Reader drawers.
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Locate `raggiesoft-servers/raggiesoft-assets/` on disk at build time so `resolveCdnUrl()`
// can stamp a deterministic base-36 `filemtime` (`?v=<mtime36>`) onto every local CDN image!
// Why base-36 `mtime`? Unchanged images keep their exact same `?v=` string for 100% instant
// browser/PWA cache hits, while any image regenerated in place automatically gets a fresh
// `?v=` value that busts Safari PWA Service Worker (`IMAGE_CACHE`), HTTP disk cache, and CDN edge cache!
const __mdFilename = fileURLToPath(import.meta.url);
const __mdDirname = path.dirname(__mdFilename);
const LOCAL_ASSETS_ROOT = path.resolve(__mdDirname, '../../../../../raggiesoft-assets');
const assetMtimeCache = new Map();

/**
 * Looks up a deterministic base-36 modification timestamp (`?v=...`) for a relative path
 * inside `raggiesoft-assets/` (caching `fs.statSync` lookups in `assetMtimeCache`).
 *
 * @param {string} relAssetPath
 * @returns {string}
 */
function lookupLocalAssetVersion(relAssetPath) {
  const cleanRel = String(relAssetPath ?? '').replace(/^\/+/, '').replace(/[?#].*$/, '');
  if (!cleanRel) return '';
  if (assetMtimeCache.has(cleanRel)) {
    return assetMtimeCache.get(cleanRel);
  }
  let ver = '';
  try {
    const fullDiskPath = path.join(LOCAL_ASSETS_ROOT, cleanRel);
    if (fs.existsSync(fullDiskPath)) {
      const st = fs.statSync(fullDiskPath);
      if (st.isFile() && st.mtimeMs > 0) {
        ver = Math.floor(st.mtimeMs / 1000).toString(36);
      }
    }
  } catch {
    ver = '';
  }
  assetMtimeCache.set(cleanRel, ver);
  return ver;
}

/**
 * Escapes the 5 HTML special characters (`&`, `<`, `>`, `"`, `'`) into safe
 * HTML character entities so punctuation-heavy titles, quotes inside `alt="..."`,
 * or `<` comparisons in prose never break HTML tags or introduce XSS risks.
 *
 * 100-Level Tip: Always replace `&` FIRST! If you replaced `<` -> `&lt;` first,
 * a later `&` replacement would turn `&lt;` into `&amp;lt;` (double-escaping).
 *
 * @param {unknown} str
 * @returns {string}
 */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Serializes a JavaScript value into JSON that is 100% safe to embed directly
 * inside an HTML `<script type="application/json">` or `<script type="application/ld+json">`
 * block.
 *
 * 100-Level Concept — Why raw `JSON.stringify()` isn't enough inside `<script>`:
 *   Browsers tokenize raw HTML *before* running JavaScript. If a JSON string
 *   happened to contain `</script>`, the HTML parser would close the `<script>`
 *   element early! Replacing `<`, `>`, and `&` with standard JSON Unicode
 *   escapes (`\u003c`, `\u003e`, `\u0026`) produces the exact same parsed
 *   JavaScript object while making `</script>` impossible in raw HTML.
 *
 * @param {unknown} value
 * @returns {string}
 */
export function safeJsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

/**
 * Clamps text cleanly at a natural word boundary within `maxLen` characters
 * (used to keep `<title>` / `og:title` <= 60 characters and `<meta name="description">`
 * / `og:description` <= 155 characters for search and social cards).
 *
 * @param {unknown} str
 * @param {number} maxLen
 * @returns {string}
 */
export function clampMetaText(str, maxLen) {
  const clean = String(str ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:—–-]+$/, '')}…`;
}

/**
 * Converts a raw Markdown heading string (e.g. `"4. The Poly Pass & Transit"`)
 * into a deterministic URL-safe anchor slug (`"4-the-poly-pass-transit"`).
 *
 * @param {unknown} raw
 * @returns {string}
 */
export function slugifyHeading(raw) {
  const stripped = String(raw ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~[\]()]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return stripped || 'section';
}

/**
 * Normalizes an image URL down to its lowercase pathname tail (stripping
 * `https://assets.raggiesoft.com`, `{{CDN}}`, and `?v=...` query strings)
 * so we can reliably check whether two image URLs point to the exact same file.
 *
 * @param {unknown} rawUrl
 * @returns {string}
 */
export function normalizeImageComparableKey(rawUrl) {
  return String(rawUrl ?? '')
    .trim()
    .replace(/[?#].*$/, '')
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\{\{(?:CDN|cms)\}\}/i, '')
    .replace(/^\/+/, '')
    .toLowerCase();
}

/**
 * Expands `{{CDN}}` or root-relative `/raggiesoft-...` asset paths into full
 * `https://assets.raggiesoft.com/...` URLs, automatically stamping a deterministic
 * `?v=<mtime36>` cache-buster whenever the asset exists in local `raggiesoft-assets/`
 * so regenerated illustrations immediately bust Safari PWA and CDN caches.
 *
 * @param {unknown} rawUrl
 * @returns {string}
 */
export function resolveCdnUrl(rawUrl) {
  const trimmed = String(rawUrl ?? '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:')) return trimmed;

  const hashIdx = trimmed.indexOf('#');
  const withoutHash = hashIdx === -1 ? trimmed : trimmed.slice(0, hashIdx);
  const hashSuffix = hashIdx === -1 ? '' : trimmed.slice(hashIdx);

  let expanded = withoutHash
    .replace(/\{\{CDN\}\}/g, 'https://assets.raggiesoft.com')
    .replace(/\{\{cms\}\}/g, 'https://assets.raggiesoft.com');
  if (!/^https?:\/\//i.test(expanded)) {
    expanded = `https://assets.raggiesoft.com/${expanded.replace(/^\/+/, '')}`;
  }

  // Append `?v=<mtime36>` to `https://assets.raggiesoft.com/...` image URLs that do not
  // already carry an explicit `?v=` parameter.
  const cdnPrefix = 'https://assets.raggiesoft.com/';
  if (
    expanded.toLowerCase().startsWith(cdnPrefix) &&
    !/[?&]v=/i.test(expanded) &&
    /\.(?:jpe?g|png|webp|gif|svg|avif)(?:\?|$)/i.test(expanded)
  ) {
    const relPath = expanded.slice(cdnPrefix.length);
    const ver = lookupLocalAssetVersion(relPath);
    if (ver) {
      const sep = expanded.includes('?') ? '&' : '?';
      expanded = `${expanded}${sep}v=${ver}`;
    }
  }

  return `${expanded}${hashSuffix}`;
}

/**
 * Zero-dependency YAML frontmatter parser for `.md` files.
 * Splits a Markdown document into `{ frontmatter, body }` by reading the
 * opening `--- ... ---` block at line 1 and supporting strings and `- ` lists.
 *
 * @param {string} rawMd
 * @returns {{ frontmatter: Record<string, any>, body: string }}
 */
export function parseFrontmatter(rawMd) {
  const normalized = String(rawMd ?? '').replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\s*\n([\s\S]*?)\n---\s*\n+/);
  if (!match) {
    return { frontmatter: {}, body: normalized };
  }
  const fmText = match[1];
  const body = normalized.slice(match[0].length);
  const frontmatter = {};
  let currentArrayKey = null;

  for (const line of fmText.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (trimmed.startsWith('- ') && currentArrayKey) {
      let val = trimmed.slice(2).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      frontmatter[currentArrayKey].push(val);
    } else {
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx !== -1) {
        const key = trimmed.slice(0, colonIdx).trim();
        let val = trimmed.slice(colonIdx + 1).trim();
        if (val === '') {
          currentArrayKey = key;
          frontmatter[key] = [];
        } else {
          if (val.startsWith('"') && val.endsWith('"')) {
            try {
              val = JSON.parse(val);
            } catch {
              val = val.slice(1, -1);
            }
          } else if (val.startsWith("'") && val.endsWith("'")) {
            val = val.slice(1, -1);
          }
          frontmatter[key] = val;
          currentArrayKey = null;
        }
      }
    }
  }
  return { frontmatter, body };
}

/**
 * Rewrites legacy `/books/<slug>` and `?track=<num>-<slug>` links inside
 * Markdown prose or frontmatter to canonical `books.raggiesoft.com` and
 * `music.raggiesoft.com` URLs so readers never hit extra redirects.
 *
 * @param {unknown} rawText
 * @returns {string}
 */
export function canonicalizeRaggieSoftUrlsInText(rawText) {
  return String(rawText ?? '')
    .replace(/\{\{CDN\}\}/g, 'https://assets.raggiesoft.com')
    .replace(/\{\{cms\}\}/g, 'https://assets.raggiesoft.com')
    .replace(/https:\/\/books\.raggiesoft\.com\/books\/([a-z0-9/-]+)/gi, 'https://books.raggiesoft.com/$1')
    .replace(
      'https://music.raggiesoft.com/the-paper-wall/2003-eleventh-child-book-2?track=1-02-an-80s-education',
      'https://music.raggiesoft.com/the-paper-wall/2003-eleventh-child-book-2/an-80s-education-the-brooks-mix'
    )
    .replace(
      /https:\/\/music\.raggiesoft\.com\/(?:artists\/)?([a-z0-9-]+)\/([a-z0-9-]+)\?track=([a-z0-9-]+)/gi,
      (_, art, alb, trk) => {
        const cleanSlug = String(trk)
          .toLowerCase()
          .replace(/^\d+-\d+-/, '')
          .replace(/^\d+-/, '');
        return `https://music.raggiesoft.com/${art.toLowerCase()}/${alb.toLowerCase()}/${cleanSlug}`;
      }
    );
}

/**
 * Strips Markdown formatting markers (`**`, `*`, `` ` ``, `[text](url)`, HTML tags)
 * so headings and labels can be displayed cleanly as plain text.
 *
 * @param {unknown} raw
 * @returns {string}
 */
export function stripMarkdownPlain(raw) {
  return String(raw ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\\([*_$|])/g, '$1')
    .replace(/^"+|"+$/g, '')
    .trim();
}

/**
 * Scans Markdown prose for inline links to `https://music.raggiesoft.com/<artist>/<album>[/<track>]`
 * and extracts a deduplicated list of companion Engine Room Records songs and albums.
 *
 * Why this matters for 1:1:1 parity:
 *   Previously, only macOS `BackstageContentView.swift` extracted companion music
 *   links. Extracting them at build time puts `companionSongs` into every dossier
 *   page AND `/api/v1/<slug>.json` so Web, Windows `Backstage.exe`, and Apple
 *   `Backstage.app` all render rich "Listen in RaggieSoft Engine Room" cards!
 *
 * @param {string} mdBody
 * @returns {Array<{ label: string, artistSlug: string, albumSlug: string, trackSlug: string, url: string }>}
 */
export function extractCompanionSongsFromMarkdown(mdBody) {
  const results = [];
  const seen = new Set();
  const nonArtistRoots = new Set([
    'artists',
    'discography',
    'story-cinema',
    'playlists',
    'radio',
    'settings',
    'behind-the-scenes',
    'privacy',
    'terms',
    'studio',
    'embed'
  ]);

  const linkRe = /\[([^\]]+)\]\((https:\/\/music\.raggiesoft\.com\/[^)\s]+)\)/gi;
  let m;
  while ((m = linkRe.exec(String(mdBody ?? ''))) !== null) {
    const rawLabel = stripMarkdownPlain(m[1]);
    const rawUrl = canonicalizeRaggieSoftUrlsInText(m[2].trim());
    try {
      const u = new URL(rawUrl);
      const segs = u.pathname.split('/').filter(Boolean);
      if (segs.length < 2) continue;
      const artistSlug = segs[0].toLowerCase();
      if (nonArtistRoots.has(artistSlug)) continue;
      const albumSlug = segs[1].toLowerCase();
      const trackSlug = (segs[2] || u.searchParams.get('track') || '').toLowerCase();
      const key = `${artistSlug}/${albumSlug}/${trackSlug}`;
      if (seen.has(key)) continue;
      seen.add(key);
      results.push({
        label: rawLabel || trackSlug || albumSlug,
        artistSlug,
        albumSlug,
        trackSlug,
        url: rawUrl
      });
    } catch {
      // Ignore malformed external URLs
    }
  }
  return results;
}

/**
 * Formats inline Markdown (`**bold**`, `*italic*`, `` `code` ``, `[label](href)`)
 * and RaggieSoft custom narrative tags (`<aac>`, `<pa>`, `<led>`, `<shout>`,
 * `<caps>`, `<say>`) using null-byte token stashing (`\u0000TOK0\u0000`) so
 * nested formatting and URLs with underscores never collide.
 *
 * @param {string} text
 * @param {{ tokens: string[] } | null} [sharedState]
 * @returns {string}
 */
export function renderInlineMarkdown(text, sharedState = null) {
  const isRoot = sharedState === null;
  const state = sharedState ?? { tokens: [] };
  const stash = (html) => {
    const id = `\u0000TOK${state.tokens.length}\u0000`;
    state.tokens.push(html);
    return id;
  };

  let working = String(text ?? '');

  // 1. Preserve `<br>` line breaks inside in-universe email headers
  working = working.replace(/<br\s*\/?>/gi, () => stash('<br />'));

  // 2. Convert LaTeX arrow shorthand (`$\rightarrow$`) into crisp Unicode arrows
  working = working
    .replace(/\\?\$\\rightarrow\\?\$/g, '→')
    .replace(/\\?\$\\leftarrow\\?\$/g, '←')
    .replace(/\\?\$\\leftrightarrow\\?\$/g, '↔')
    .replace(/\\?\$\\updownarrow\\?\$/g, '↕')
    .replace(/\\?\$\\uparrow\\?\$/g, '↑')
    .replace(/\\?\$\\downarrow\\?\$/g, '↓')
    .replace(/\\?\$\\to\\?\$/g, '→');

  // 3. Stash inline code spans (`...`) first so punctuation inside code is untouched
  working = working.replace(/`([^`]+)`/g, (_, codeText) => {
    const cleanedCode = String(codeText).replace(/\\\$(?=\d)/g, '$');
    return stash(`<code class="bs-inline-code">${escapeHtml(cleanedCode)}</code>`);
  });

  // 4. Preserve CommonMark backslash-escaped punctuation (`\$`, `\*`, `\_`, `\|`, etc.)
  working = working.replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, (_, ch) => stash(escapeHtml(ch)));

  // 5. Custom accessible narrative tags (`<shout>`, `<caps>`, `<say>`, `<aac>`, `<pa>`, `<led>`)
  working = working.replace(/<shout>([\s\S]*?)<\/shout>/gi, (_, inner) =>
    stash(`<span class="text-shout">${renderInlineMarkdown(inner, state)}</span>`)
  );
  working = working.replace(/<caps>([\s\S]*?)<\/caps>/gi, (_, inner) =>
    stash(`<span class="text-caps">${renderInlineMarkdown(inner, state)}</span>`)
  );
  working = working.replace(/<say(?:\s+as|\s*)=\s*(?:"([^"]+)"|'([^']+)')\s*>([\s\S]*?)<\/say>/gi, (_, d1, d2, inner) => {
    const spoken = escapeHtml((d1 ?? d2 ?? '').trim());
    return stash(`<span class="say-as" role="text" aria-label="${spoken}">${renderInlineMarkdown(inner, state)}</span>`);
  });
  working = working.replace(/<aac>([\s\S]*?)<\/aac>/gi, (_, inner) =>
    stash(
      `<span class="bs-aac-chip" role="note" aria-label="Synthesized tablet speech"><i class="fa-solid fa-tablet-screen-button" aria-hidden="true"></i> ${escapeHtml(inner)}</span>`
    )
  );
  working = working.replace(/<pa>([\s\S]*?)<\/pa>/gi, (_, inner) =>
    stash(
      `<span class="bs-pa-chip"><i class="fa-solid fa-walkie-talkie" aria-hidden="true"></i> ${escapeHtml(inner)}</span>`
    )
  );
  working = working.replace(/<led\b([^>]*?)(?:\/>|>([\s\S]*?)<\/led>)/gi, (_, attrStr = '', inner = '') => {
    const attrs = {};
    for (const m of String(attrStr).matchAll(/([a-z0-9_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      attrs[m[1].toLowerCase()] = (m[2] ?? m[3] ?? '').trim();
    }
    const rawType = String(attrs.type ?? '').toLowerCase().trim();
    let typeMod = '';
    if (['flip-dot', 'flipdot', 'flip_dot'].includes(rawType)) typeMod = ' bs-led-sign--flip-dot';
    else if (['white', 'white-led', 'white_led'].includes(rawType)) typeMod = ' bs-led-sign--white';
    else if (['rollsign', 'roll-sign', 'roll_sign', 'curtain'].includes(rawType)) typeMod = ' bs-led-sign--rollsign';

    const defaultRoute = attrs.route ?? '';
    const hasMultiPipe = String(inner ?? '').includes('||');
    const screens = [];

    if (!hasMultiPipe && (attrs.line1 || attrs.line2)) {
      const attrLines = [];
      if (attrs.line1) attrLines.push(attrs.line1);
      if (attrs.line2) attrLines.push(attrs.line2);
      if (defaultRoute || attrLines.length) screens.push({ route: defaultRoute, lines: attrLines });
    } else {
      for (const rawFrame of String(inner ?? '').split('||')) {
        const parts = rawFrame
          .replace(/<br\s*\/?>|\r?\n/gi, '|')
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
        let route = defaultRoute;
        let lines = [];
        if (!route && parts.length >= 3) {
          route = parts[0];
          lines = [parts[1], parts.slice(2).join(' ')];
        } else if (parts.length >= 2) {
          lines = [parts[0], parts.slice(1).join(' ')];
        } else if (parts.length === 1) {
          lines = [parts[0]];
        }
        if (route || lines.length) screens.push({ route, lines });
      }
      if (!screens.length && defaultRoute) screens.push({ route: defaultRoute, lines: [] });
    }

    if (!screens.length) return '';

    const renderScreen = (sc, extraCls = '', extraAttrs = '') => {
      if (!sc.route && sc.lines.length <= 1) {
        return `<span class="bs-led-sign${typeMod}${extraCls}"${extraAttrs}><span class="bs-led-line-single">${escapeHtml(sc.lines[0] ?? '')}</span></span>`;
      }
      if (!sc.route) {
        return `<span class="bs-led-sign bs-led-sign--stacked${typeMod}${extraCls}"${extraAttrs}><span class="bs-led-lines"><span class="bs-led-line-top">${escapeHtml(sc.lines[0])}</span><span class="bs-led-line-bottom">${escapeHtml(sc.lines[1])}</span></span></span>`;
      }
      const rightHtml =
        sc.lines.length >= 2
          ? `<span class="bs-led-lines"><span class="bs-led-line-top">${escapeHtml(sc.lines[0])}</span><span class="bs-led-line-bottom">${escapeHtml(sc.lines[1])}</span></span>`
          : sc.lines.length === 1
            ? `<span class="bs-led-lines"><span class="bs-led-line-single">${escapeHtml(sc.lines[0])}</span></span>`
            : '';
      return `<span class="bs-led-sign bs-led-sign--split${typeMod}${extraCls}"${extraAttrs}><span class="bs-led-route">${escapeHtml(sc.route)}</span>${rightHtml}</span>`;
    };

    if (screens.length === 1) {
      return stash(renderScreen(screens[0]));
    }
    const groupHtml = screens
      .map((sc, idx) => renderScreen(sc, idx === 0 ? ' is-active' : '', ` data-led-screen="${idx}"`))
      .join('');
    return stash(`<span class="bs-led-sign-group" data-led-group="true">${groupHtml}</span>`);
  });

  // 6. Markdown links `[label](href)`
  working = working.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const cleanHref = href.trim();
    const isExternal = /^https?:\/\//i.test(cleanHref) && !cleanHref.includes('backstage.raggiesoft.com');
    const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return stash(
      `<a href="${escapeHtml(cleanHref)}" class="bs-link"${targetAttr}>${renderInlineMarkdown(label, state)}</a>`
    );
  });

  // 7. Escape remaining plain text before converting `*` / `**` emphasis
  working = escapeHtml(working);

  // 8. Multi-pass bold & italic conversion supporting nested `**bold *italic***`
  working = working.replace(/\*\*\*([^\n*]+?)\*\*\*/g, (_, inner) =>
    stash(`<strong><em>${inner}</em></strong>`)
  );
  working = working.replace(/\*\*\*([^\n*]+?)\*(?!\*)/g, (_, it) => `**${stash(`<em>${it}</em>`)}`);
  working = working.replace(/(?<!\*)\*([^\n*]+?)\*\*\*/g, (_, it) => `${stash(`<em>${it}</em>`)}**`);
  working = working.replace(/(?<!\*)\*(?!\*)([^\n*]+?)(?<!\*)\*(?!\*)/g, (_, inner) =>
    stash(`<em>${inner}</em>`)
  );
  working = working.replace(/\*\*([^\n*]+?)\*\*/g, (_, inner) =>
    stash(`<strong>${inner}</strong>`)
  );
  working = working.replace(/(?<!\*)\*(?!\*)([^\n*]+?)(?<!\*)\*(?!\*)/g, (_, inner) =>
    stash(`<em>${inner}</em>`)
  );

  // 9. Unpack all stashed HTML tokens at the root invocation
  if (isRoot) {
    let guard = 0;
    while (/\u0000TOK\d+\u0000/.test(working) && guard++ < 16) {
      working = working.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => state.tokens[Number(idx)] ?? '');
    }
  }

  return working;
}

/**
 * Splits a GitHub Flavored Markdown (GFM) pipe-table row into individual cell strings,
 * respecting backslash-escaped `\|` pipes inside cells.
 *
 * @param {string} line
 * @returns {string[]}
 */
function splitTableCells(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (/(?<!\\)\|$/.test(trimmed)) trimmed = trimmed.slice(0, -1);
  return trimmed.split(/(?<!\\)\|/g).map((cell) => cell.trim());
}

/**
 * Checks if `line` is a GFM table alignment separator row (`| :--- | :---: |`).
 *
 * @param {string} line
 * @returns {boolean}
 */
function isTableSeparatorLine(line) {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  const cells = splitTableCells(trimmed);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

/**
 * Checks whether `lines[idx]` starts a valid GFM table block.
 *
 * @param {string[]} lines
 * @param {number} idx
 * @returns {boolean}
 */
function isMarkdownTableStart(lines, idx) {
  if (idx + 1 >= lines.length) return false;
  const headerLine = lines[idx].trim();
  if (!headerLine || !headerLine.includes('|')) return false;
  if (!isTableSeparatorLine(lines[idx + 1])) return false;
  return splitTableCells(headerLine).length === splitTableCells(lines[idx + 1]).length;
}

/**
 * Converts a full Markdown body into semantic HTML5 blocks:
 *   - Strips internal `[Note to the AI: ...]` authoring notes if present.
 *   - Auto-deduplicates inline `![alt](src)` figures that repeat `heroImageToSuppress`
 *     so readers never see the same 16:9 illustration stacked twice in a row!
 *   - Wires every remaining inline figure with `data-bs-lightbox-src` so clicking
 *     any diagram, floorplan, or scene opens full-screen Lightbox Zoom.
 *   - Upgrades in-universe email (`> **To:**` / `> **From:**`) and institutional
 *     filings into `.bs-email-card` stationery blocks.
 *
 * @param {string} md
 * @param {{ id: string, text: string }[] | null} [tocOut]
 * @param {string} [heroImageToSuppress]
 * @param {{ suppressedHeroCaption?: string } | null} [mediaMetaOut]
 * @returns {string}
 */
export function renderMarkdownToHtml(md, tocOut = null, heroImageToSuppress = '', mediaMetaOut = null) {
  // Strip any internal `[Note to the AI: ...]` editorial notes before line parsing
  const cleanedMd = String(md ?? '')
    .replace(/\[Note to the AI:[\s\S]*?\]/gi, '')
    .replace(/\r\n/g, '\n');

  const heroKey = normalizeImageComparableKey(heroImageToSuppress);
  let suppressedDuplicateHero = false;

  const lines = cleanedMd.split('\n');
  const htmlBlocks = [];
  const usedIds = new Set();
  let lastHeadingPlain = '';
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // 1. Fenced code blocks (` ``` `)
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      i++;
      const codeLines = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      htmlBlocks.push(
        `<pre class="bs-code-block" tabindex="0" data-lang="${escapeHtml(lang || 'text')}"><code>${escapeHtml(
          codeLines.join('\n')
        )}</code></pre>`
      );
      continue;
    }

    // 2. Standalone Markdown image (`![alt](src)`) with duplicate-hero suppression & Lightbox Zoom
    //    NOTE: Uses `<div role="button" tabindex="0">` instead of `<button>` so Web Awesome's
    //    `native.css` form-control `button` height rules never squash or clip the illustration!
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const altText = imgMatch[1].trim();
      const imgSrc = resolveCdnUrl(imgMatch[2].trim());
      const imgKey = normalizeImageComparableKey(imgSrc);
      if (heroKey && imgKey === heroKey && !suppressedDuplicateHero) {
        suppressedDuplicateHero = true;
        if (altText && mediaMetaOut && !mediaMetaOut.suppressedHeroCaption) {
          mediaMetaOut.suppressedHeroCaption = altText;
        }
        i++;
        continue;
      }
      htmlBlocks.push(`
        <figure class="bs-inline-figure">
          <div
            class="bs-lightbox-trigger"
            role="button"
            tabindex="0"
            data-bs-lightbox-src="${escapeHtml(imgSrc)}"
            data-bs-lightbox-alt="${escapeHtml(altText || lastHeadingPlain || 'Illustration')}"
            aria-label="Enlarge illustration${altText ? `: ${escapeHtml(clampMetaText(altText, 80))}` : ''}"
          >
            <img
              src="${escapeHtml(imgSrc)}"
              alt="${escapeHtml(altText)}"
              loading="lazy"
              decoding="async"
              class="bs-inline-img"
            />
            <span class="bs-zoom-pill" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i> Inspect</span>
          </div>
          ${altText ? `<figcaption class="bs-inline-caption">${escapeHtml(altText)}</figcaption>` : ''}
        </figure>
      `);
      i++;
      continue;
    }

    // 3. Horizontal rule (`---` or `***`)
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      htmlBlocks.push('<hr class="bs-divider" />');
      i++;
      continue;
    }

    // 4. Headings clamped to `<h2>`..`<h4>` so every page keeps a single `<h1>`
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = Math.max(2, Math.min(headingMatch[1].length, 4));
      const text = headingMatch[2];
      const baseSlug = `sec-${slugifyHeading(text)}`;
      let uniqueId = baseSlug;
      let suffix = 2;
      while (usedIds.has(uniqueId)) {
        uniqueId = `${baseSlug}-${suffix++}`;
      }
      usedIds.add(uniqueId);

      const plainLabel = stripMarkdownPlain(text);
      lastHeadingPlain = plainLabel;

      if (tocOut && level === 2) {
        tocOut.push({ id: uniqueId, text: plainLabel });
      }

      htmlBlocks.push(
        `<h${level} id="${escapeHtml(uniqueId)}" class="bs-heading bs-h${level}">${renderInlineMarkdown(text)}</h${level}>`
      );
      i++;
      continue;
    }

    // 5. GitHub Flavored Markdown (GFM) pipe tables
    if (isMarkdownTableStart(lines, i)) {
      const headerCells = splitTableCells(lines[i]);
      const sepCells = splitTableCells(lines[i + 1]);
      const colCount = headerCells.length;
      const alignments = sepCells.map((sep) => {
        if (sep.startsWith(':') && sep.endsWith(':')) return 'center';
        if (sep.endsWith(':')) return 'end';
        return 'start';
      });

      i += 2;
      const bodyRows = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        lines[i].includes('|') &&
        !lines[i].trim().startsWith('#') &&
        !lines[i].trim().startsWith('```') &&
        !lines[i].trim().startsWith('>')
      ) {
        const rawCells = splitTableCells(lines[i]);
        const normalizedRow = Array.from({ length: colCount }, (_, colIdx) => rawCells[colIdx] ?? '');
        bodyRows.push(normalizedRow);
        i++;
      }

      const labelVars = headerCells
        .slice(1)
        .map((cell, idx) => {
          const cleanLabel = stripMarkdownPlain(cell).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
          return `--label-${idx + 2}: "${cleanLabel}"`;
        })
        .join('; ');

      const captionText = lastHeadingPlain
        ? `${lastHeadingPlain} — Reference Table`
        : 'Reference Table';

      const theadHtml = headerCells
        .map(
          (cell, colIdx) =>
            `<th scope="col" class="bs-cell-align-${alignments[colIdx]}">${renderInlineMarkdown(cell)}</th>`
        )
        .join('');

      const tbodyHtml = bodyRows
        .map((row) => {
          const cellsHtml = row
            .map((cell, colIdx) => {
              const alignClass = `bs-cell-align-${alignments[colIdx]}`;
              if (colIdx === 0) {
                return `<th scope="row" class="${alignClass}">${renderInlineMarkdown(cell)}</th>`;
              }
              return `<td class="${alignClass}">${renderInlineMarkdown(cell)}</td>`;
            })
            .join('');
          return `<tr>${cellsHtml}</tr>`;
        })
        .join('\n');

      const styleAttr = labelVars ? ` style="${escapeHtml(labelVars)}"` : '';
      htmlBlocks.push(
        `<div class="bs-table-wrapper"><table class="bs-table"${styleAttr}><caption class="visually-hidden">${escapeHtml(
          captionText
        )}</caption><thead><tr>${theadHtml}</tr></thead><tbody>${tbodyHtml}</tbody></table></div>`
      );
      continue;
    }

    // 6. Blockquotes (upgraded into `.bs-email-card` stationery when correspondence headers are present)
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const joinedQuote = quoteLines.join('\n');
      const isEmailHeader = /\*\*(To|From|Date|Subject|Reference|Reference No\.):\*\*/i.test(joinedQuote);
      const isEhsReport =
        /ENVIRONMENTAL HEALTH & SAFETY|OFFICIAL JOINT ADMINISTRATIVE COMPLAINT|OFFICIAL GOOD-FAITH REMEDIATION/i.test(
          joinedQuote
        );
      const innerHtml = renderMarkdownToHtml(joinedQuote, null, '');

      if (isEmailHeader || isEhsReport) {
        const badgeLabel = isEhsReport
          ? 'Official Institutional Filing'
          : 'In-Universe Mail Dispatch';
        const iconClass = isEhsReport ? 'fa-solid fa-file-shield' : 'fa-solid fa-envelope-open-text';
        htmlBlocks.push(`
          <div class="bs-email-card" role="group" aria-label="${escapeHtml(badgeLabel)}">
            <div class="bs-email-card-bar">
              <span class="bs-email-card-badge">
                <i class="${iconClass}" aria-hidden="true"></i> ${escapeHtml(badgeLabel)}
              </span>
              <span class="bs-email-card-seal"><i class="fa-solid fa-stamp" aria-hidden="true"></i> STORY DOCUMENT</span>
            </div>
            <div class="bs-email-card-body">
              ${innerHtml}
            </div>
          </div>
        `);
      } else {
        htmlBlocks.push(`<blockquote class="bs-blockquote">${innerHtml}</blockquote>`);
      }
      continue;
    }

    // 7. Unordered (`*` / `-`) and Ordered (`1.`) lists
    if (/^(\*|-|\d+\.)\s+/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const tag = isOrdered ? 'ol' : 'ul';
      const listItems = [];

      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (!curTrim) break;
        const itemMatch = curTrim.match(isOrdered ? /^\d+\.\s+(.+)$/ : /^(\*|-)\s+(.+)$/);
        if (itemMatch) {
          const itemText = isOrdered ? itemMatch[1] : itemMatch[2];
          listItems.push([itemText]);
          i++;
        } else if (listItems.length > 0 && (/^\s{2,}/.test(cur) || /^(\*|-)\s+/.test(curTrim))) {
          listItems[listItems.length - 1].push(curTrim.replace(/^(\*|-)\s+/, '• '));
          i++;
        } else {
          break;
        }
      }

      const lis = listItems
        .map((linesArr) => {
          const first = renderInlineMarkdown(linesArr[0]);
          const rest = linesArr
            .slice(1)
            .map((l) => `<div class="bs-list-subline">${renderInlineMarkdown(l)}</div>`)
            .join('');
          return `<li>${first}${rest}</li>`;
        })
        .join('\n');
      htmlBlocks.push(`<${tag} class="bs-list">${lis}</${tag}>`);
      continue;
    }

    // 8. Standard prose paragraphs
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !isMarkdownTableStart(lines, i) &&
      !/^!\[([^\]]*)\]\(([^)]+)\)$/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,})$/.test(lines[i].trim()) &&
      !/^(\*|-|\d+\.)\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    htmlBlocks.push(`<p>${renderInlineMarkdown(paraLines.join(' '))}</p>`);
  }

  return htmlBlocks.join('\n');
}
