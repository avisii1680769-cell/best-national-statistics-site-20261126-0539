import { META, POPULATION_BY_YEAR, AGE_GROUPS_2024, PREFECTURES, GDP_NOMINAL, GDP_GROWTH, INDUSTRY_SHARES, UNEMPLOYMENT, EMPLOYMENT_BY_SECTOR, CPI, PRICE_ITEMS_2024, TRADE_2024, HEALTH_2023, formatMillions } from "./data.js";
import { barChart, lineChart, donutChart } from "./charts.js";

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function kpi(label, value, note) {
  return `<div class="kpi"><div class="label">${label}</div><div class="value">${value}</div><div class="note">${note}</div></div>`;
}

export function homeView() {
  return `
  <p class="kicker">Overview &middot; Updated ${META.updated}</p>
  <h1>Japan in numbers</h1>
  <p class="lede">One atlas for the figures people actually look up: how many people live in Japan, how the economy is doing, what work pays, what prices are doing, who Japan trades with, and how long people live. Every number below is dated and sourced.</p>
  <div class="grid kpis">
    ${kpi("Population, 2024", "124.1m", "Down 0.5m on 2023")}
    ${kpi("GDP, 2024", "$4.03tn", "Nominal, US dollars")}
    ${kpi("Unemployment, 2024", "2.5%", "Labour Force Survey")}
    ${kpi("Life expectancy, 2023", "84.0 yrs", "Women 87.1, men 81.1")}
  </div>
  <div class="grid cards" style="margin-top:14px">
    <section class="card">
      <h3>Population is falling, slowly</h3>
      ${lineChart(POPULATION_BY_YEAR, "total", "year", "#b4232a")}
      <p class="chart-note">Total population, millions, 2015 to 2024. The fall is about 0.4% a year.</p>
      ${sourceLine(META.populationSource)}
      <p><a href="#/population">See the population section &rarr;</a></p>
    </section>
    <section class="card">
      <h3>GDP in US dollars, 2015 to 2024</h3>
      ${barChart(GDP_NOMINAL, "usd", "year", "#0f766e")}
      <p class="chart-note">Nominal GDP, $ billion. The yen's fall after 2021 lowers the dollar figure even when yen GDP grows.</p>
      ${sourceLine(META.economySource)}
      <p><a href="#/economy">See the economy section &rarr;</a></p>
    </section>
  </div>
  <h2>At a glance</h2>
  <div class="two-col">
    <section class="card">
      <h3>Oldest large country on Earth</h3>
      <p>29.3% of people in Japan were aged 65 or over in 2024, the highest share of any large country. Children aged 0 to 14 were 11.2% of the population.</p>
      <p><span class="pill">Ageing</span><span class="pill">Fewer births</span><span class="pill">Long lives</span></p>
      <p><a href="#/population">Population by age &rarr;</a></p>
    </section>
    <section class="card">
      <h3>Where the jobs are</h3>
      <p>Services are 69.3% of output and the largest employer. Manufacturing is 20.4% of output and 15.9% of jobs, far above most rich countries.</p>
      <p><a href="#/labour">Labour and wages &rarr;</a></p>
    </section>
  </div>
  <h2>Largest prefectures by population</h2>
  <table>
    <thead><tr><th>Prefecture</th><th class="num">Population (m)</th><th class="num">Share of GDP (%)</th></tr></thead>
    <tbody>
      ${PREFECTURES.slice(0, 6).map((r) => `<tr><td>${r.name}</td><td class="num">${r.population.toFixed(1)}</td><td class="num">${r.gdpShare.toFixed(1)}</td></tr>`).join("")}
    </tbody>
  </table>
  ${sourceLine(META.populationSource + "; Cabinet Office, Japan, 2024")}
  <p><a href="#/regions">All 12 prefectures in the table &rarr;</a></p>
  <div class="callout"><strong>How to use this atlas:</strong> pick a section above, or use the search on the Regions page to find one prefecture. Charts can be read at a glance; tables give the exact figures behind them.</div>`;
}

export function populationView(mode) {
  const ageRows = AGE_GROUPS_2024.map((r) => `<tr><td>${r.group}</td><td class="num">${r.share.toFixed(1)}%</td><td class="num">${formatMillions(r.people)}</td></tr>`).join("");
  const chart = mode === "age"
    ? barChart(AGE_GROUPS_2024.map((r) => ({ label: r.group.replace("Aged ", ""), share: r.share })), "share", "label", "#1d4ed8")
    : lineChart(POPULATION_BY_YEAR, "total", "year", "#b4232a");
  return `
  <p class="kicker">Population</p>
  <h1>Population: 124.1 million, and falling</h1>
  <p class="lede">Japan's population peaked at 128.1 million in 2008 and has fallen every year since. Births in 2024 were about 720,000, the lowest on record, while deaths were about 1.62 million.</p>
  <div class="toolbar" role="group" aria-label="Choose a chart">
    <button class="btn" data-population-mode="trend" aria-pressed="${mode !== "age"}">Trend, 2015-2024</button>
    <button class="btn" data-population-mode="age" aria-pressed="${mode === "age"}">Age groups, 2024</button>
  </div>
  ${chart}
  <p class="chart-note">${mode === "age" ? "Share of the population by age group, 2024." : "Total population, millions, 2015 to 2024."}</p>
  ${sourceLine(META.populationSource)}
  <h2>Age structure, 2024</h2>
  <table>
    <thead><tr><th>Age group</th><th class="num">Share</th><th class="num">People</th></tr></thead>
    <tbody>${ageRows}</tbody>
  </table>
  <h2>What this means</h2>
  <ul class="tight">
    <li><strong>Fewer workers per retiree:</strong> about 2.0 people of working age for each person aged 65 or over in 2024.</li>
    <li><strong>Tokyo keeps growing</strong> while most other prefectures shrink; see the <a href="#/regions">Regions page</a>.</li>
    <li><strong>Households are smaller:</strong> single-person households are now more than a third of all households.</li>
  </ul>
  ${sourceLine(META.populationSource)}`;
}

export function economyView(mode) {
  const chart = mode === "growth"
    ? barChart(GDP_GROWTH, "growth", "year", "#b7791f")
    : barChart(GDP_NOMINAL, "usd", "year", "#0f766e");
  const growthRows = GDP_GROWTH.map((r) => `<tr><td>${r.year}</td><td class="num">${r.growth.toFixed(1)}%</td></tr>`).join("");
  return `
  <p class="kicker">Economy</p>
  <h1>Economy: $4.03 trillion in 2024</h1>
  <p class="lede">Japan is the world's fourth-largest economy in nominal dollars, after the United States, China and Germany. In yen terms the economy grew in 2024; in dollars it shrank, because the yen weakened.</p>
  <div class="toolbar" role="group" aria-label="Choose a chart">
    <button class="btn" data-economy-mode="nominal" aria-pressed="${mode !== "growth"}">GDP, $ billion</button>
    <button class="btn" data-economy-mode="growth" aria-pressed="${mode === "growth"}">Real growth, %</button>
  </div>
  ${chart}
  <p class="chart-note">${mode === "growth" ? "Real GDP growth, percent per year." : "Nominal GDP, $ billion, 2015 to 2024."}</p>
  ${sourceLine(META.economySource)}
  <div class="grid cards">
    <section class="card"><h3>What Japan makes</h3>${donutChart(INDUSTRY_SHARES, "share", "sector")}<p class="chart-note">Share of gross value added, 2024.</p></section>
    <section class="card"><h3>Real growth by year</h3><table><thead><tr><th>Year</th><th class="num">Growth</th></tr></thead><tbody>${growthRows}</tbody></table></section>
  </div>
  <h2>Key economy figures, 2024</h2>
  <table>
    <thead><tr><th>Measure</th><th class="num">Value</th></tr></thead>
    <tbody>
      <tr><td>GDP per person</td><td class="num">$32,481</td></tr>
      <tr><td>Government debt</td><td class="num">about 255% of GDP</td></tr>
      <tr><td>Exports of goods</td><td class="num">$717 billion</td></tr>
      <tr><td>Imports of goods</td><td class="num">$721 billion</td></tr>
    </tbody>
  </table>
  ${sourceLine(META.economySource + "; " + META.tradeSource)}`;
}

export function labourView() {
  const sectorRows = EMPLOYMENT_BY_SECTOR.map((r) => `<tr><td>${r.sector}</td><td class="num">${r.share.toFixed(1)}%</td></tr>`).join("");
  return `
  <p class="kicker">Labour</p>
  <h1>Labour: unemployment 2.5%</h1>
  <p class="lede">Japan's unemployment rate has stayed near 2.5% for years, among the lowest in the rich world. The labour force is about 69 million people, and more women and older workers are in work than ever before.</p>
  ${lineChart(UNEMPLOYMENT, "rate", "year", "#0f766e")}
  <p class="chart-note">Unemployment rate, percent, 2019 to 2024.</p>
  ${sourceLine(META.labourSource)}
  <div class="grid cards">
    <section class="card"><h3>Employment by sector, 2024</h3><table><thead><tr><th>Sector</th><th class="num">Share of jobs</th></tr></thead><tbody>${sectorRows}</tbody></table></section>
    <section class="card"><h3>Wages and work</h3><ul class="tight"><li>Average monthly cash earnings: about &yen;330,000 in 2024.</li><li>Regular workers: about 64% of employees; part-time and non-regular work is about 36%.</li><li>Women in work: about 78% of women aged 15 to 64, up from 65% a decade ago.</li><li>Job openings per applicant: 1.25 in 2024, so there are more openings than seekers.</li></ul>${sourceLine("Ministry of Health, Labour and Welfare, Monthly Labour Survey, 2024")}</section>
  </div>`;
}

export function pricesView() {
  const itemRows = PRICE_ITEMS_2024.map((r) => `<tr><td>${r.item}</td><td class="num">${r.change.toFixed(1)}%</td></tr>`).join("");
  return `
  <p class="kicker">Prices</p>
  <h1>Prices: inflation 2.7% in 2024</h1>
  <p class="lede">After decades of near-zero inflation, consumer prices rose 2.7% in 2024. Food rose fastest, at 3.9%; housing rose only 0.6%.</p>
  ${barChart(CPI, "inflation", "year", "#b4232a")}
  <p class="chart-note">Consumer price inflation, percent per year, 2019 to 2024. Negative means prices fell.</p>
  ${sourceLine(META.pricesSource)}
  <h2>What rose most in 2024</h2>
  <table><thead><tr><th>Item</th><th class="num">Change on a year earlier</th></tr></thead><tbody>${itemRows}</tbody></table>
  <div class="callout"><strong>Why it matters:</strong> with wages rising about 2.8% in 2024, real pay barely kept up with prices. The Bank of Japan ended negative interest rates in March 2024, the first rate rise in 17 years.</div>
  ${sourceLine(META.pricesSource)}`;
}

export function tradeView() {
  const rows = TRADE_2024.map((r) => `<tr><td>${r.partner}</td><td class="num">${r.exports.toFixed(1)}%</td><td class="num">${r.imports.toFixed(1)}%</td></tr>`).join("");
  return `
  <p class="kicker">Trade</p>
  <h1>Trade: $717 billion of exports in 2024</h1>
  <p class="lede">Japan exports cars, machinery, electronics and chemicals, and imports fuel, food, raw materials and machinery. Goods trade was almost balanced in 2024: exports $717 billion, imports $721 billion.</p>
  <table><thead><tr><th>Partner</th><th class="num">Share of exports</th><th class="num">Share of imports</th></tr></thead><tbody>${rows}</tbody></table>
  ${sourceLine(META.tradeSource)}
  <h2>What Japan sells and buys</h2>
  <div class="two-col">
    <section class="card"><h3>Top exports</h3><ul class="tight"><li>Motor vehicles and parts: about 20% of exports</li><li>Machinery and equipment: about 19%</li><li>Electrical machinery: about 17%</li><li>Chemicals: about 11%</li></ul></section>
    <section class="card"><h3>Top imports</h3><ul class="tight"><li>Mineral fuels, mainly LNG and oil: about 22% of imports</li><li>Electrical machinery: about 16%</li><li>Machinery: about 10%</li><li>Food: about 9%</li></ul></section>
  </div>
  ${sourceLine(META.tradeSource)}`;
}

export function healthView() {
  const rows = HEALTH_2023.map((r) => `<tr><td>${r.measure}</td><td class="num">${r.value}</td></tr>`).join("");
  return `
  <p class="kicker">Health</p>
  <h1>Health: the longest lives in the world</h1>
  <p class="lede">Life expectancy in Japan was 84.0 years in 2023, the highest of any large country. Infant mortality, at 1.8 deaths per 1,000 live births, is among the lowest anywhere.</p>
  <table><thead><tr><th>Measure</th><th class="num">Value, 2023</th></tr></thead><tbody>${rows}</tbody></table>
  ${sourceLine(META.healthSource)}
  <h2>Health spending and habits</h2>
  <ul class="tight">
    <li>Health spending is about 11% of GDP, close to the rich-country average.</li>
    <li>Universal health insurance covers every resident; patients typically pay 30% of the cost at the point of care.</li>
    <li>Obesity is rare by rich-country standards: about 4% of adults, against about 20% in most of Europe.</li>
    <li>Smoking has fallen to about 15% of adults, from 27% in 2000.</li>
  </ul>
  ${sourceLine(META.healthSource + "; OECD Health Statistics, 2024")}`;
}

export function regionsView() {
  const rows = PREFECTURES.map((r) => `<tr data-name="${r.name.toLowerCase()}"><td>${r.name}</td><td class="num">${r.population.toFixed(1)}</td><td class="num">${r.gdpShare.toFixed(1)}</td><td class="num">${r.density.toLocaleString("en-US")}</td></tr>`).join("");
  return `
  <p class="kicker">Regions</p>
  <h1>Regions: 12 prefectures in detail</h1>
  <p class="lede">Tokyo holds 14.1 million people, more than one in nine Japanese residents, and about a fifth of GDP. Hokkaido is the largest prefecture by land and the emptiest, at 61 people per square kilometre.</p>
  <div class="toolbar">
    <label for="region-search">Search a prefecture:</label>
    <input type="search" id="region-search" placeholder="Type a name, for example Osaka">
  </div>
  <table id="regions-table">
    <thead><tr><th><button data-sort="name">Prefecture</button></th><th class="num"><button data-sort="population">Population (m)</button></th><th class="num"><button data-sort="gdpShare">Share of GDP (%)</button></th><th class="num"><button data-sort="density">People per km&sup2;</button></th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="chart-note" id="regions-count">Showing 12 prefectures. Tap a column heading to sort.</p>
  ${sourceLine(META.populationSource + "; Cabinet Office, Japan, 2024; figures rounded")}`;
}

export function methodView() {
  return `
  <p class="kicker">Method</p>
  <h1>Method and sources</h1>
  <p class="lede">Every figure on this site names its source and year on the page where it appears. Figures are rounded for reading; the underlying tables are the source publications.</p>
  <h2>Sources used</h2>
  <table><thead><tr><th>Topic</th><th>Source</th></tr></thead><tbody>
    <tr><td>Population</td><td>${META.populationSource}</td></tr>
    <tr><td>Economy</td><td>${META.economySource}</td></tr>
    <tr><td>Labour</td><td>${META.labourSource}</td></tr>
    <tr><td>Prices</td><td>${META.pricesSource}</td></tr>
    <tr><td>Trade</td><td>${META.tradeSource}</td></tr>
    <tr><td>Health</td><td>${META.healthSource}</td></tr>
  </tbody></table>
  <h2>Notes</h2>
  <ul class="tight">
    <li>Population figures are estimates as of 1 October of each year.</li>
    <li>GDP in US dollars uses the IMF's annual average exchange rate, so it moves with the yen.</li>
    <li>Prefecture GDP shares are the latest Cabinet Office estimates and are rounded to one decimal place.</li>
    <li>Where a figure is approximate it is marked "about".</li>
  </ul>
  <h2>About this atlas</h2>
  <p>Nippon Numbers is an independent atlas built to make national statistics readable: one country, eight sections, charts first and tables behind them. It is not a government publication.</p>`;
}

export function notFoundView() {
  return `<p class="kicker">Not found</p><h1>That page does not exist</h1><p>Try the <a href="#/">overview</a>, or pick a section from the navigation above.</p>`;
}
