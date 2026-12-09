# Changelog

## v3.0 · 2026-12-09 (preview)

Editorial redesign: "Making complex cybersecurity assurance understandable,
credible, and human." One design system for the home page and all six case
studies (assets/site.css, assets/site.js; no dependencies).

### From the Awwwards references (studied in the browser, 9 Dec)
- Lusion: staggered second line in the hero headline; registration "+" marks on the
  Fig. 0 rule
- Carmelo Bisignano portfolio (WebGL nominee, 9 Dec): one-line proof under the
  claim (CMVP #5493 / #4931 / 2 modules in review / CC FortiProxy 7.4)

### Design system
- Palette: near-black and grey neutrals with ONE accent, ice blue #9dc3e6
  (Comet's choice, 9 Dec); no other hue anywhere
- Type: Newsreader (editorial serif headlines), IBM Plex Sans (body),
  JetBrains Mono (labels and data); all self-hosted, no Google Fonts call
- 12-column grid, fluid type scale, one easing curve, reduced-motion support

### Sections
- Hero: serif headline, security-print rosette drawn live in WebGL (one
  fragment shader, no libraries, SVG fallback), Fig. 0
  validation journey (Requirements → Algorithms → Testing → Evidence →
  Certification) that plays once, replays, and responds to hover/focus
- Work: three programmes as numbered editorial spreads, each separating
  "The certificate" from "My contribution", with its own technical figure;
  Common Criteria FortiProxy 7.4 kept; proof ledger
- How validation works: six-stage explainer wired to the Fig. 1 trace graph
  (who does each stage, where Sanjeev comes in)
- Projects: three flagship spreads (Problem / Solution / Built with) with
  per-project illustrations, plus a personal and community index
- About: statement headline, story, three-part approach, facts, path
- Beyond work: cricket field drawing and 2025 season record; portrait
  removed
- Contact: large email link, Email me button, channels; footer shows the
  page's SHA-256 computed in the browser

### Also
- Vercel Web Analytics restored on the home page
- Build resolves references relative to the referencing file
- Old v2 files (styles.css, script.js, life.js) stay in the repo but are no
  longer published

## v2.0 · 2026-12-04

The home page is redesigned as Sanjeev's own non-proprietary Security
Policy, the document he writes for every Fortinet FIPS 140-3 module, so the
page is one designed document instead of separate parts.

### New
- Document frame: running header with the current section and page
  number, contents rail on desktop, numbered sections §1-§8
- Page counter opens the contents on phones and tablets (Esc closes)
- §2 Boundary: diagram of what Sanjeev owns (Security Policy, FSM, VE
  document, assertion map, SP 800-90B entropy, lab comment resolution),
  inputs from Engineering, QA and Product, outputs to the lab, NIST CMVP
  and CCCS, plus an interfaces table
- §3 Validation records: CMVP #5493 and #4931 with NIST links, two
  FortiProxy modules in CMVP review, FortiProxy 7.4 Common Criteria
  (AISEP); cmvp.check 2 of 2
- §6 cricket retitled "A different boundary. On the field."

### Kept from v1
- Fig. 1 traceability graph, now beside the headline
- Evidence-loop flowchart (§4 Method), scroll-pinned on desktop, vertical
  on phones, with Hands-on chips
- Project flowcharts for ForkCast, Crypto Lab Chip and What-The-Fabric
- Charcoal & Ice palette, VT323 accent word, hex-scramble section numbers,
  proof stat row, reduced-motion support

### Polish
- Three typefaces (Chakra Petch, Plex Sans, JetBrains Mono)
- Drawn SVG arrow icons replace unicode glyphs
- Themed scrollbar and caret; tabular numerals in data
- Boundary diagram plays reliably on phones

## v1.x

Previous design (Charcoal & Ice restyle, Fig. 1 trace hero, scroll-pinned evidence loop). Last commit 8495dba.
