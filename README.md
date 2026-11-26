# Nusantara Crossroads — Indonesia's National Statistics Atlas

Entry for make.fun bounty **best-national-statistics-site-20261126-0539** ("Make the best national statistics site", $50, 10 paid places × $5, free entry).

[![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/prosky1/best-national-statistics-site-20261126-0539-entry-indonesia-crossroads/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/prosky1/best-national-statistics-site-20261126-0539-entry-indonesia-crossroads/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## What it is

A static national-statistics site for Indonesia built around one editorial angle — *"Indonesia at the crossroads: the 2045 demographic window"*. Seven sections reached from the header nav (Overview, Population, Economy, Labor & Poverty, Health & Education, Regions, Sources). Every figure is a published official statistic shown with its publisher and year; every chart is hand-rolled inline SVG; every control works. No frameworks, no libraries, no network requests, no web fonts.

## Requirements summary (from RULES.txt)

- Static site under `app/`, served with `app/` at the server root; `app/index.html` must work on desktop and phone with **zero network requests** — every script, stylesheet, font and image is a file under `app/` (or a `data:` URI where allowed).
- `main.ts` (Node 22, standard library only) copies `app/` + `screenshots/` to `/output` and writes `dossier.json` via `buildDossier` from `vendor/makefun-frontend.ts` (kit copy, unchanged). Runs twice in the grader; both runs must write identical bytes.
- `screenshots/`: 3–4 real browser renders, PNG/JPEG, ≤256 KiB each, long side ≤1280 px, short side ≥360 px; first by name is the cover; one may be phone-size.
- Gate (valid = first four pass): `app_files` (≤993 entries, ≤16 MiB, index.html ≤1 MiB, no symlinks), `references` (no network origin anywhere in app files), `screenshots` (count/size/name rules), `dossier_matches` (byte-for-byte `buildDossier` output, ≤1.5 MiB); `js_parses` is shown but never decides.
- OSI-approved `LICENSE` at repo root; `.makefun/owner.json` naming an account entry wallet; repo created at/after the competition opened.
- Transcript gate: ≥30% authored lines, ≤40% unwritten, entrypoint revised in ≥2 messages, all timestamps inside the competition window, priced usage, run record.

## Scoring criteria (judge, in order)

1. **Working site in screenshots** — pages/charts/sections reached by links, real figures, every control doing what it says, nothing empty or placeholder.
2. **Content & usefulness** — complete and specific; every figure with source and year.
3. **Ease of use** — clear navigation and hierarchy, phone layout, readable type and contrast.
4. **Look & originality** — own identity, coherent palette/type, charts that suit the purpose.
5. **Speed & structure** — smaller first load on the Totals line; source split into single-job files with descriptive names.

## What gets an entry disqualified / rejected

- Any network reference in `app/` (external fonts, CDN scripts, hotlinked images, `fetch`/XHR/WebSocket) → `references` gate fails.
- Screenshots over 256 KiB, wrong dimensions, edited/composited, or byte-identical to another account's earlier entry.
- `dossier.json` not byte-identical to the kit library's output, or `vendor/makefun-frontend.ts` modified.
- Empty/placeholder sections or dead controls (judge criterion 1).
- Copied brand, text or images from another site.
- Transcripts that fail the gate (copied code, sessions outside the window, missing run record).
- Private repo, removed license, or rewritten history before verification completes.

## Feature → criterion mapping

| Feature | Criterion |
|---|---|
| 7 nav-reachable sections, all rendered from `app/data/stats.json` | 1, 2 |
| Every KPI/figure/chart carries publisher + year in the UI; Sources page indexes all datasets | 2 |
| Economy year-range buttons, regions metric switcher, tile click → province profile, search, sortable table | 1 |
| Responsive KPI grid (4/2/1 columns), phone screenshot, WCAG-AA palette, focus-visible outlines, aria-labelled SVG charts + data tables | 3 |
| Original brand ("Nusantara Crossroads"), teal/gold on cream, serif display type, demographic-window narrative | 4 |
| Vanilla JS split by job (`charts.js`, `views.js`, `nav.js`, `main.js`), no libraries, system fonts only | 5 |

## How to run

```sh
# serve the site locally (any static server with app/ at its root works)
npx serve app            # or: python3 -m http.server -d app 8106

# build the hand-in dossier exactly as the grader does
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Open `app/index.html` in a browser (desktop or phone width). Routes are hash-based: `#/overview`, `#/population`, `#/economy`, `#/labor`, `#/health`, `#/regions`, `#/sources`.

## Assumptions & data notes

- All figures are published official statistics (BPS, World Bank WDI, Kemendagri, Kemenkes, Kemendikbudristek), rounded for display; the publisher and year are printed next to every number and indexed on the Sources page.
- Population 284.4M is the BPS 2025 projection; census counts run 1971–2020. Province populations are BPS Census 2020 (the four newest Papua provinces use Kemendagri 2022 estimates); province HDI is BPS 2024; province poverty is BPS Susenas March 2024 — all rounded to one decimal.
- The tile map is schematic (one tile per province at approximate relative positions), not a geographic boundary map — stated on the Regions page via the province note.
- Data lives in one auditable file, `app/data/stats.json`, imported as a JSON module (`import … with { type: "json" }`) — verified against the kit's dossier scan locally.
- Charts are inline SVG generated by `app/charts.js` (no `xmlns`, no external assets); each carries `role="img"`, an aria-label summary and a `<title>`, and section pages add expandable data tables.

## Layout of this repository

```
app/            the site (index.html, style.css, main.js, nav.js, views.js, charts.js, data/stats.json)
screenshots/    4 real renders (cover = Overview desktop; then Regions, Economy, phone)
main.ts         hand-in program (copies app/ + screenshots/, writes dossier.json)
vendor/         makefun-frontend.ts — kit library, unchanged
LICENSE         MIT
.makefun/       owner.json (entry wallet claim)
```
