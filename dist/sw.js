/**
 * @license MIT
 * ============================================================================
 * sw.js — Tiered Progressive Web App Service Worker for backstage.raggiesoft.com
 * ============================================================================
 */
const CACHE_NAME = 'raggiesoft-backstage-v20261221c';
const PRECACHE_URLS = [
  "/",
  "/books",
  "/music",
  "/arcs",
  "/worlds",
  "/favorites",
  "/search",
  "/stats",
  "/favicon.ico?v=20261221c",
  "/icons/icon.svg?v=20261221c",
  "/icons/icon-192.png?v=20261221c",
  "/icons/icon-512.png?v=20261221c",
  "/shell/raggiesoft-ui-shell.css?v=20261221c",
  "/shell/raggiesoft-ui-shell.js?v=20261221c",
  "/assets/backstage.css?v=20261221c",
  "/assets/backstage-client.js?v=20261221c",
  "/api/v1/index.json",
  "/api/v1/story-arcs.json",
  "/api/v1/music-backstage.json",
  "/books/katie",
  "/books/rachel",
  "/books/aubrie",
  "/books/rebecca",
  "/books/quantum-directive-3-casey",
  "/books/samantha",
  "/books/waystation",
  "/books/alex-chloe",
  "/books/pieralta",
  "/books/nichole",
  "/books/crimson-node",
  "/books/ashley-tower",
  "/books/luna-leo",
  "/music/the-stardust-engine",
  "/music/the-paper-wall",
  "/music/firelight",
  "/music/fractured-prisms",
  "/music/mana-canvas",
  "/music/the-arctic-symphony-project",
  "/music/crimson-node",
  "/music/the-hoshizora-ensemble",
  "/arcs/alex-chloe-alex-megan-chloe-foundations-and-sanctuary",
  "/arcs/alex-chloe-two-beanies-and-a-toque-cross-border-saga",
  "/arcs/alex-chloe-standing-tall-and-echo-bridge-axon",
  "/arcs/aubrie-room-214-and-isabels-firewall",
  "/arcs/aubrie-world-trek-and-zoes-architecture",
  "/arcs/heather-scales-tails-and-safe-people",
  "/arcs/katie-heather-wesley-and-virginia",
  "/arcs/katie-katie-political-career",
  "/arcs/katie-brittany-chelsea-and-the-four-person-sanctuary",
  "/arcs/katie-fishersville-twelve-days-and-twenty-years",
  "/arcs/pieralta-pieralta-directors-cut-complete",
  "/arcs/pieralta-major-luc-checkpoint-delta-and-three-stars",
  "/arcs/quantum-directive-3-casey-twenty-one-day-bridge-and-holiday-sanctuary",
  "/arcs/quantum-directive-3-casey-sovereign-ceo-and-senate-witness-table",
  "/arcs/rachel-bear-and-bug-to-code-susquehanna",
  "/arcs/rachel-open-roads-and-mountain-conferences",
  "/arcs/samantha-rueger-street-fortress-and-northwood-pit",
  "/arcs/stardust-engine-apex-records-to-engine-room-independence",
  "/arcs/stardust-engine-reignition-and-live-at-the-crucible",
  "/universal",
  "/locations/cpi",
  "/music/stardust-engine-origins",
  "/universal/seondu-and-the-seonduwon",
  "/music/neon-hearts-the-promise-and-cydele-worship-1989",
  "/music/live-in-chicago-opening-act-crowd-and-dual-editions",
  "/music/live-in-chicago-vip-skybox-press-kit-and-radio-directors",
  "/music/live-in-minneapolis-early-bowl-fill-and-compliance-reel",
  "/music/crash-of-1990-david-gideon-virginia-counsel-and-policy-limits",
  "/music/friction-1992-shuttle-reentry-cydele-rumors-and-shot-12",
  "/books/rachel/spring-1988-professional-place-and-the-lax-gate-intercept",
  "/books/rachel/the-bug-and-bear-dynamic-and-base-camp-protocols",
  "/books/rachel/david-miller-precinct-interview-and-warehouse-raid",
  "/books/rachel/confidential-school-nurse-briefing-and-tiered-iep-addenda",
  "/books/rachel/seonduwon-diplomatic-shield-and-pamyun-verdict",
  "/books/quantum-directive-3-casey/catalyst-judging-room-and-the-disabled-486-rig",
  "/music/american-dream-1996-daleville-quick-pick-and-fortress-trust",
  "/books/pieralta/sherbrooke-to-paris-the-thibault-bilingual-lexicon",
  "/books/samantha/zero-fulcrum-torque-and-the-fern-lake-cellar",
  "/books/samantha/nine-hours-east-extraction-shifts-and-sanctuary-protocols",
  "/books/rachel/the-wingman-briefing-ashley-and-bonnie",
  "/books/crimson-node/the-wire-eighty-two-t-shirts",
  "/books/alex-chloe/origin-from-luna-and-leo-to-beyond-words",
  "/books/rachel/sloanes-punishment-and-the-brigadoon-rumor-sabotage",
  "/books/rachel/black-friday-1999-and-toms-two-am-christmas-drop",
  "/books/samantha/number-one-in-the-city-why-heron-lakes-panicked",
  "/books/samantha/the-forty-two-thousand-dollar-flagpole-truth-stranger-than-fiction",
  "/books/samantha/critic-free-hypocrisy-the-brute-siren-and-fairlawn-sanctuary",
  "/books/waystation/from-monticello-to-pasco-why-there-were-no-family-restrooms",
  "/books/waystation/the-turned-off-meter-denises-cab-from-monticello-avenue",
  "/books/katie/sunward-tropics-divorce-and-maiden-name-order",
  "/corporations/vectron-question-the-rules",
  "/books/waystation/ray-halsteads-two-telephone-references-for-cchr",
  "/books/waystation/the-admiral-center-escalator-blindspot-and-section-18-2-387",
  "/books/waystation/the-paused-vcr-clock-and-two-world-time",
  "/books/katie/what-if-brittany-respected-no-company-new-years-2002",
  "/books/katie/wesley-blowout-at-heather-losing-his-friend-nate",
  "/books/katie/room-204-unhandled-exception-and-tylers-cousin-lie",
  "/books/pieralta/valdaura-tpv-rail-and-language-compiler-guide",
  "/books/nichole/shenandoah-farmhouse-floorplan-1990-2003-visits",
  "/books/katie/what-if-virginia-domicile-unbroken-trust-and-both-rescues",
  "/books/nichole/shenandoah-farmhouse-floorplan-west-pasture-wing",
  "/books/luna-leo/what-if-luna-threw-clarissa-out-during-sibling-weekend",
  "/books/pieralta/major-luc-thibault-cold-war-corridors-and-checkpoint-delta",
  "/books/pieralta/anatomia-de-la-tirania-and-three-stars-of-valbrun",
  "/books/katie/cbsa-windsor-tunnel-refusal-and-marshals-file",
  "/books/quantum-directive-3-casey/twenty-one-day-firewall-and-mount-hope-reveillon-permit",
  "/books/katie/christmas-2004-tonomy-hill-and-williamsburg-what-if",
  "/books/quantum-directive-3-casey/milepost-138-threat-dossier-and-form-709-clean-ledger",
  "/books/rachel/building-35-perimeter-alert-and-the-kent-extraction",
  "/books/rachel/the-quantum-dossier-jessica-progman-and-william-keswick",
  "/books/rachel/the-evolution-of-kristins-safe-hug",
  "/books/rachel/canadian-arch-sanctuary-anchor-rotation-and-lynnhaven-seondu",
  "/books/katie/rrc-staff-file-voc-eval-and-level-1-contract",
  "/books/katie/rrc-seasonal-closet-curfew-search",
  "/books/katie/what-if-rrc-unlocked-closet-ending-a-wesley-breaks-the-door",
  "/books/katie/what-if-rrc-unlocked-closet-ending-b-three-fifty-am",
  "/books/katie/what-if-rrc-unlocked-closet-ending-c-six-forty-am-stealth",
  "/books/katie/rrc-dorm-database-hack-and-coverup",
  "/books/katie/mayor-overton-newtown-road-and-2010-dietz-meltdown",
  "/books/alex-chloe/the-two-beanies-and-a-toque-cross-border-field-guide",
  "/music/from-plastic-sky-to-emancipation-and-2012-deluxe-editions",
  "/books/quantum-directive-3-casey/eighteen-minutes-in-building-33-and-the-orange-badge-override",
  "/books/quantum-directive-3-casey/meridian-obsidian-ruby-mountain-airlift-and-courtyard-protocol",
  "/universal/regional-public-transit-and-multi-agency-passes",
  "/books/quantum-directive-3-casey/k-street-motorcade-meltdown-and-the-fenwick-bridge-bypass",
  "/books/aubrie/correspondence/the-accommodation-file",
  "/books/aubrie/correspondence/the-counselors-note",
  "/books/aubrie/isabel-pov-notes",
  "/books/aubrie/correspondence/the-clerical-error-file",
  "/books/aubrie/correspondence/the-joint-administrative-complaint",
  "/books/aubrie/correspondence/the-good-faith-accord",
  "/books/aubrie/correspondence/the-bureaucratic-firewall",
  "/books/aubrie/correspondence/fifty-eight-seconds",
  "/music/submerging-the-iceberg-hollys-1992-to-2018-corporate-fortress",
  "/books/rebecca/august-2024-leaving-meridian-and-the-pobox-firewall",
  "/books/rebecca/august-24-2024-the-other-side-of-the-wire-grate",
  "/books/rebecca/august-2024-the-seven-week-step-back-and-too-late",
  "/books/rebecca/beanstalk-traction-hoistway-and-smart-light-architecture",
  "/books/alex-chloe/the-evolution-of-alex-millers-voice-and-echo-bridge-axon",
  "/books/alex-chloe/thanksgiving-in-lynnwood-and-operation-duplicate-schedule",
  "/books/aubrie/correspondence/early-check-in-rounds",
  "/books/aubrie/correspondence/the-fourteen-day-floor-reports",
  "/books/aubrie/correspondence/the-mitigating-factor",
  "/books/aubrie/zoe-logging-architecture",
  "/books/katie/hb-663-majority-leader-hawkins-postmortem",
  "/books/katie/room-518-house-page-triplets-and-uncle-richard",
  "/books/katie/hillside-court-six-oclock-news-and-holding-the-elevator",
  "/books/katie/wesley-sees-katie-on-tv-and-cautious-grid-request",
  "/books/katie/chelsea-and-wesley-at-the-turtle-lagoon",
  "/books/katie/north-lion-scales-and-tails-floorplan-and-animal-wings",
  "/books/katie/what-if-minnesota-marriage-and-the-unrescued-cousins",
  "/books/ashley-tower/sterling-plaza-135-story-bundled-tube-and-day-one-elevators",
  "/books/rebecca/ssa-oig-zero-dollar-fraud-and-rcw-11-130-filings",
  "/books/rebecca/maiden-name-restoration-and-aps-sunroom-fortress",
  "/books/rebecca/sister-brenda-vane-unloved-childhood-and-nursery-crowns",
  "/books/rebecca/dougan-llc-lease-termination-and-dshs-paternity-cascade",
  "/locations/eldridge-county-emta-and-sterling-plaza",
  "/locations/eldridge-county-highways-ghost-ramps-and-omnimaps",
  "/locations/mount-horeb-to-milepost-124",
  "/books/rachel/code-susquehanna-and-the-bear-and-bug-vault",
  "/universal/the-great-beyond-and-grand-concourse-zero",
  "/universal/rail-transit-modes-and-station-architecture",
  "/books/katie/dscc-holloway-primary-and-senate-wheelchair-caucus",
  "/books/katie/dirksen-room-511-sterling-and-cross-panic",
  "/books/katie/brenda-walsh-suite-756-and-the-2044-route-15-primary",
  "/books/katie/arthur-lawrence-fishersville-audit-and-five-oclock-resignations",
  "/books/katie/governor-langford-capitol-square-reckoning-with-sterling",
  "/books/katie/what-if-wesley-and-chelsea-two-in-law-suites"
];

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
