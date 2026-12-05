# Changelog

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
