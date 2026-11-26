# NusaData — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/rank/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward $50](https://make.fun/badge/reward/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaData is an original, offline national statistics site for Indonesia. It runs
entirely from static files in `app/` — no build step, no network request — in a
desktop browser and on a phone.

## What it shows

- **Overview** — the headline indicators for 2024 at a glance: population,
  GDP, growth, inflation, poverty, unemployment, HDI and life expectancy.
- **Population** — how many Indonesians there are, how fast the population
  grows, the age structure, and a 2020–2024 trend chart.
- **Economy** — GDP in rupiah and dollars, growth, inflation, trade and the
  sectors that make up the economy, with a year picker (2020–2024).
- **Work** — labour force, participation, unemployment by year and by
  province, and the formal/informal split.
- **People** — health and education: life expectancy, HDI, schooling years,
  literacy, and access to clean water and electricity.
- **Regions** — all 38 provinces in a searchable, sortable table: population,
  poverty rate and unemployment, with a province detail view.
- **About** — where every figure comes from (BPS — Statistics Indonesia,
  World Bank, UN) and the year each figure refers to.

## How to run it

Serve `app/` with any static server and open `index.html`, or run the
included dev server:

```sh
node serve.ts
# open http://localhost:8080
```

Every figure is labelled with its source and year. Figures are the published
BPS (Statistics Indonesia) values for the year shown; where a figure is an
international estimate it is labelled World Bank or UN.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with the kit's
`vendor/makefun-frontend.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots live in `screenshots/` (see `shots.json` for the view each one
was taken of).
