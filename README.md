# StatNusa — Indonesia in Numbers

A national statistics site for Indonesia, built from published official
figures — mostly Badan Pusat Statistik (BPS) releases — with every number
carrying its source and year.

## Pages (all reached by links in the nav)

- **Beranda** — dashboard: 6 KPI cards with a working year selector
  (2022/2023/2024), population-trend chart, growth chart, island shares,
  HDI summary.
- **Penduduk** — population trend 2010–2024, age structure (Sensus 2020),
  top-7 provinces, density table.
- **Ekonomi** — nominal GDP trend, real growth, sector donut, unemployment
  series, inflation, poverty.
- **Daerah** — searchable, sortable table of all 38 provinces; click a row
  for a detail panel; compare up to 3 provinces; CSV export.
- **Manusia** — HDI 2024 (75.02) and its four components, provincial HDI
  extremes, labour market (Aug 2024).
- **Sumber & metode** — methodology notes and the full source list (S1–S14).

## Data honesty

- No figure is estimated by this site. Where a table mixes vintages (the
  province table: BPS 2024 estimates for 7 provinces + the 4 new Papua
  provinces, BPS 2022 for the rest), the year is shown per row and the
  reason is explained on the Sources page.
- Growth 2021 is deliberately omitted: the releases consulted do not state
  it, and this site does not guess.
- BPS national estimate (281.60m, mid-2024) vs Dukcapil register (282.48m,
  Sem I 2024) are both shown and the difference is explained.

## Tech

- Static files under `app/` — no framework, no library, no build step, no
  network at runtime (no CDN, no webfonts; system font stack only).
- Hand-rolled SVG charts in `app/charts.js`; hash routing in `app/main.js`;
  pages in `app/views.js`; all data in `app/data.js`.
- Serve locally: `node serve.ts` → http://localhost:8080

## Improvement round (v2)

After v1 worked, one substantial round added: province comparison mode on
the Daerah page (checkbox up to 3 provinces → side-by-side bar chart +
comparison table), a CSV export button for the full province table, and a
clear-comparison control. All three were re-verified in the browser.

## Build

`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `app/` and
`screenshots/` to `out/` and writes `out/dossier.json`.
