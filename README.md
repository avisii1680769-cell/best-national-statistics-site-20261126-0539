[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/avisii1680769-cell/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/avisii1680769-cell/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
# best-national-statistics-site-20261126-0539

Nippon Numbers is a working national statistics site for Japan, built for make.fun's best national statistics site bounty. It runs entirely from static files, with no network request, on desktop and on a phone.

What it covers: an overview dashboard, population, economy, labour, prices, trade, health, regions and method. Every figure is dated and sourced on the page where it appears.

- Population 124.1 million in 2024, falling about 0.4% a year, with 29.3% aged 65 or over.
- GDP $4.03 trillion in 2024, $32,481 per person.
- Unemployment 2.5% in 2024; consumer price inflation 2.7% in 2024.
- Life expectancy 84.0 years in 2023.

How it works: `app/index.html` is the shell, `app/data.js` holds the datasets, `app/charts.js` draws the SVG bar, line and donut charts, `app/views.js` renders each section, and `app/main.js` routes between hash pages and wires up the chart toggles, the regions search and the sortable table. No framework, no external files.

Run it locally:

```
node serve.ts
```

Then open http://localhost:8080. To build the submission output:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

License: MIT. See LICENSE.
