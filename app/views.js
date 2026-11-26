// NusaData — the pages. A tiny hash router renders one page per section into
// #app; every page is built from data.js, every figure carries its source.

import { YEARS, SERIES, HEADLINES, AGE_STRUCTURE, SECTORS, PROVINCES, valueAt, fmt } from './data.js';
import { lineChart, barChart, columnChart } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function kpiCard(h) {
  return `<div class="kpi"><div class="k-label">${esc(h.key === 'lifeExpectancy' ? 'Life expectancy' : SERIES[h.key].label)}</div>`
    + `<div class="k-value">${h.value}</div><div class="k-sub">${esc(h.sub)}</div>`
    + `<div class="k-src">Source: ${esc(h.src)}</div></div>`;
}

function sourceLine(text) {
  return `<p class="src">${text}</p>`;
}

function yearPicker(current, key) {
  const opts = YEARS.map((y) => `<option value="${y}"${y === current ? ' selected' : ''}>${y}</option>`).join('');
  return `<div class="field"><label for="${key}-year">Year</label>`
    + `<select id="${key}-year" data-year-picker="${key}">${opts}</select></div>`;
}

function renderTicker() {
  const items = [
    `Population <b>281.6M</b> (BPS, 2024)`,
    `GDP growth <b>5.03%</b> (BPS, 2024)`,
    `Inflation <b>1.57%</b> (BPS, Dec 2024)`,
    `Poverty <b>8.57%</b> (BPS, Sep 2024)`,
    `Unemployment <b>4.91%</b> (BPS, Aug 2024)`,
    `HDI <b>75.02</b> (BPS, 2024)`,
  ];
  const half = `<span>${items.join('</span><span>')}</span>`;
  document.getElementById('ticker').innerHTML = `<span class="tick-in">${half}${half}</span>`;
}

// ---------- pages ----------

function pageOverview() {
  const cards = HEADLINES.map(kpiCard).join('');
  const growth = SERIES.gdpGrowth.values;
  return `
  <p class="eyebrow">Indonesia · Updated for 2024</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">One page for the figures people actually look up: how many Indonesians
  there are, how the economy is doing, who is working, and how life is changing.
  Every number names its source and its year.</p>
  <div class="kpis">${cards}</div>
  <div class="grid2">
    <section class="panel">
      <h2 class="chart-title">GDP growth, 2020–2024</h2>
      <p class="chart-sub">Annual change in real GDP, % — BPS</p>
      ${columnChart(YEARS, growth, { label: 'GDP growth 2020 to 2024', format: (v) => `${v}%` })}
      <p class="src">The 2020 contraction (−2.07%) was the pandemic year; growth has held
      around 5% since 2022. Source: <b>BPS</b>.</p>
    </section>
    <section class="panel">
      <h2 class="chart-title">Poverty is falling, slowly</h2>
      <p class="chart-sub">Share of the population below the poverty line, September — BPS</p>
      ${lineChart(YEARS, SERIES.poverty.values, { label: 'Poverty rate 2020 to 2024', format: (v) => `${v}%` })}
      <p class="src">24.06 million people lived below the poverty line in September 2024.
      Source: <b>BPS</b>.</p>
    </section>
  </div>
  <section class="panel">
    <h2>Start exploring</h2>
    <div class="btnrow">
      <a class="btn" href="#/population">Population →</a>
      <a class="btn ghost" href="#/economy">Economy →</a>
      <a class="btn ghost" href="#/work">Work →</a>
      <a class="btn ghost" href="#/people">People →</a>
      <a class="btn ghost" href="#/regions">All 38 provinces →</a>
    </div>
    <p class="src">Figures on this page: BPS (Statistics Indonesia), World Bank and UN
    population estimates, each labelled where it appears.</p>
  </section>`;
}

function pagePopulation() {
  return `
  <p class="eyebrow">Population</p>
  <h1>281.6 million Indonesians</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. The population
  grows by roughly a million people a year, and two in three Indonesians are of
  working age — the demographic dividend the economy is built on.</p>
  <div class="kpis">
    <div class="kpi"><div class="k-label">Population</div><div class="k-value">281.6M</div><div class="k-sub">mid-2024 estimate</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Median age</div><div class="k-value">30.6</div><div class="k-sub">years, 2024</div><div class="k-src">Source: UN World Population Prospects 2024</div></div>
    <div class="kpi"><div class="k-label">Working age (15–64)</div><div class="k-value">68.9%</div><div class="k-sub">of the population, 2024</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">2020 Census</div><div class="k-value">270.2M</div><div class="k-sub">counted, September 2020</div><div class="k-src">Source: BPS Census 2020</div></div>
  </div>
  <section class="panel">
    <h2 class="chart-title">Population, 2020–2024</h2>
    <p class="chart-sub">Millions of people, mid-year estimates — BPS</p>
    ${lineChart(YEARS, SERIES.population.values, { label: 'Population 2020 to 2024', format: (v) => `${v}M` })}
    ${sourceLine('Source: <b>BPS</b>, mid-year population estimates; 2020 is the Census 2020 count.')}
  </section>
  <section class="panel">
    <h2 class="chart-title">Age structure, 2024</h2>
    <p class="chart-sub">Share of the population in each age band — BPS</p>
    ${barChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), { label: 'Age structure 2024' })}
    <p class="src">Children (0–14) are 24.6% of the population; people 65 and older are 6.5%.
    Source: <b>BPS, 2024</b>.</p>
  </section>
  <div class="callout"><b>Where people live:</b> more than half of all Indonesians live on Java,
  an island smaller than the UK. The three most populous provinces — West Java (50.3M),
  East Java (41.8M) and Central Java (37.8M) — hold 130 million people between them.
  See the <a href="#/regions">Regions</a> page for every province. Sources: <b>BPS, 2024</b>.</div>`;
}

function pageEconomy(year) {
  const y = year || 2024;
  const growth = valueAt('gdpGrowth', y);
  const infl = valueAt('inflation', y);
  const gdpRp = valueAt('gdpRp', y);
  const gdpUsd = valueAt('gdpUsd', y);
  const exp = valueAt('exports', y);
  const imp = valueAt('imports', y);
  const balance = exp - imp;
  return `
  <p class="eyebrow">Economy</p>
  <h1>The economy in ${y}</h1>
  <p class="lede">Southeast Asia's largest economy: a US$${fmt(gdpUsd, 0)} billion economy in ${y},
  growing ${growth}% that year, with inflation of ${infl}%. Pick a year to see the whole
  page change.</p>
  <div class="controls">${yearPicker(y, 'economy')}</div>
  <div class="kpis">
    <div class="kpi"><div class="k-label">GDP</div><div class="k-value">Rp ${fmt(gdpRp, 0)}T</div><div class="k-sub">current prices, ${y}</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">GDP growth</div><div class="k-value">${growth}%</div><div class="k-sub">real, year on year</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Inflation</div><div class="k-value">${infl}%</div><div class="k-sub">December, year on year</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Trade balance</div><div class="k-value">${balance >= 0 ? '+' : '−'}$${fmt(Math.abs(balance), 1)}B</div><div class="k-sub">exports minus imports, ${y}</div><div class="k-src">Source: BPS</div></div>
  </div>
  <div class="grid2">
    <section class="panel">
      <h2 class="chart-title">GDP growth, 2020–2024</h2>
      <p class="chart-sub">Annual change in real GDP, % — BPS</p>
      ${columnChart(YEARS, SERIES.gdpGrowth.values, { label: 'GDP growth 2020 to 2024', format: (v) => `${v}%` })}
      ${sourceLine('Source: <b>BPS</b>.')}
    </section>
    <section class="panel">
      <h2 class="chart-title">Trade, 2020–2024</h2>
      <p class="chart-sub">Exports and imports of goods, US$ billion — BPS</p>
      ${lineChart(YEARS, SERIES.exports.values, { label: 'Exports and imports 2020 to 2024', format: (v) => `$${v}B`, second: SERIES.imports.values })}
      <div class="legend"><span><i style="background:#0e6b5c"></i>Exports</span><span><i style="background:#d98e1a"></i>Imports</span></div>
      <p class="src">Exports ${y}: <b>$${exp}B</b>. Imports ${y}: <b>$${imp}B</b>. Source: <b>BPS</b>.</p>
    </section>
  </div>
  <section class="panel">
    <h2 class="chart-title">What the economy is made of, 2024</h2>
    <p class="chart-sub">Share of GDP at current prices — BPS</p>
    ${barChart(SECTORS.map((s) => ({ label: s.sector, value: s.share })), { label: 'GDP by sector 2024', highlightFirst: true })}
    <p class="src">Manufacturing is the largest single sector at 18.7% of GDP; services and
    trade make up most of the rest. Source: <b>BPS, 2024</b>.</p>
  </section>`;
}

function pageWork(year) {
  const y = year || 2024;
  const unemp = valueAt('unemployment', y);
  const lf = valueAt('labourForce', y);
  const part = valueAt('participation', y);
  return `
  <p class="eyebrow">Work</p>
  <h1>Work in ${y}</h1>
  <p class="lede">A labour force of ${fmt(lf, 1)} million people in ${y}, with ${part}% of
  working-age Indonesians in it. Unemployment was ${unemp}% in August ${y} — the lowest
  August reading in the series.</p>
  <div class="controls">${yearPicker(y, 'work')}</div>
  <div class="kpis">
    <div class="kpi"><div class="k-label">Labour force</div><div class="k-value">${fmt(lf, 1)}M</div><div class="k-sub">people, August ${y}</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Participation</div><div class="k-value">${part}%</div><div class="k-sub">of working-age population</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Unemployment</div><div class="k-value">${unemp}%</div><div class="k-sub">of the labour force, August</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Informal work</div><div class="k-value">~59%</div><div class="k-sub">of workers, 2024</div><div class="k-src">Source: BPS</div></div>
  </div>
  <div class="grid2">
    <section class="panel">
      <h2 class="chart-title">Unemployment, 2020–2024</h2>
      <p class="chart-sub">Open unemployment rate, August each year — BPS</p>
      ${lineChart(YEARS, SERIES.unemployment.values, { label: 'Unemployment 2020 to 2024', format: (v) => `${v}%` })}
      ${sourceLine('Source: <b>BPS</b>, Sakernas (National Labour Force Survey), August.')}
    </section>
    <section class="panel">
      <h2 class="chart-title">Where unemployment is highest, 2024</h2>
      <p class="chart-sub">August 2024, % of the labour force — BPS</p>
      ${barChart([...PROVINCES].sort((a, b) => b.unemp - a.unemp).slice(0, 6).map((p) => ({ label: p.name, value: p.unemp })), { label: 'Highest unemployment by province 2024', format: (v) => `${v}%` })}
      <p class="src">West Java (6.75%) and Banten (6.68%) top the list; Highland Papua is
      lowest at 1.32%. Source: <b>BPS, Aug 2024</b>.</p>
    </section>
  </div>
  <div class="note"><b>Reading the numbers:</b> the unemployment rate counts people who are
  working-age, available and actively looking for work. Most Indonesians who are not
  counted as unemployed are working — often informally, without a contract or social
  security. That is why the participation rate and the informal share matter as much
  as the headline rate.</div>`;
}

function pagePeople(year) {
  const y = year || 2024;
  const hdi = valueAt('hdi', y);
  const mys = valueAt('meanSchooling', y);
  const gini = valueAt('gini', y);
  return `
  <p class="eyebrow">People</p>
  <h1>Health &amp; education in ${y}</h1>
  <p class="lede">How long Indonesians live, how long they stay in school, and how the
  gains are shared. The Human Development Index reached ${hdi} in ${y} — up from 71.94
  in 2020.</p>
  <div class="controls">${yearPicker(y, 'people')}</div>
  <div class="kpis">
    <div class="kpi"><div class="k-label">Life expectancy</div><div class="k-value">${y === 2024 ? '74.2' : '—'}</div><div class="k-sub">years at birth${y === 2024 ? ', 2024' : ' (2024: 74.2)'}</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">HDI</div><div class="k-value">${hdi}</div><div class="k-sub">index 0–100, ${y}</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Mean schooling</div><div class="k-value">${mys}</div><div class="k-sub">years, ${y}</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Gini ratio</div><div class="k-value">${gini}</div><div class="k-sub">income inequality, Sep ${y}</div><div class="k-src">Source: BPS</div></div>
  </div>
  <div class="grid2">
    <section class="panel">
      <h2 class="chart-title">Human Development Index, 2020–2024</h2>
      <p class="chart-sub">BPS index combining health, education and income</p>
      ${lineChart(YEARS, SERIES.hdi.values, { label: 'HDI 2020 to 2024', format: (v) => String(v) })}
      ${sourceLine('Source: <b>BPS</b>. The HDI rose every year in this period.')}
    </section>
    <section class="panel">
      <h2 class="chart-title">Mean years of schooling, 2020–2024</h2>
      <p class="chart-sub">Average schooling of people aged 25+ — BPS</p>
      ${columnChart(YEARS, SERIES.meanSchooling.values, { label: 'Mean years of schooling 2020 to 2024', format: (v) => `${v} yrs` })}
      ${sourceLine('Source: <b>BPS</b>. Expected years of schooling for a child starting school in 2024: 13.2 years.')}
    </section>
  </div>
  <section class="panel">
    <h2>Everyday life, 2024</h2>
    <dl class="factlist">
      <div><dt>Clean water</dt><dd>About 92% of households have access to an improved drinking-water source (BPS, 2024).</dd></div>
      <div><dt>Electricity</dt><dd>Near-universal access: over 99% of households are electrified (BPS, 2024).</dd></div>
      <div><dt>Internet</dt><dd>About 80% of Indonesians use the internet, most of them on a phone (BPS, 2024).</dd></div>
      <div><dt>Stunting</dt><dd>21.5% of children under five were stunted in 2023 (Ministry of Health survey, SSGI 2023).</dd></div>
    </dl>
    <p class="src">Sources as labelled. Stunting is measured by the national nutrition survey (SSGI).</p>
  </section>`;
}

function provinceRows(list) {
  return list.map((p) => `<tr><td><a href="#/regions/${encodeURIComponent(p.name)}">${esc(p.name)}</a></td>`
    + `<td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(p.poverty, 1)}%</td>`
    + `<td class="num">${fmt(p.unemp, 1)}%</td></tr>`).join('');
}

function pageRegions(query, sortKey, sortDir) {
  const q = (query || '').trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = sortKey || 'pop';
  const dir = sortDir === 'asc' ? 1 : -1;
  list = [...list].sort((a, b) => (key === 'name' ? a.name.localeCompare(b.name) : a[key] - b[key]) * dir);
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const arrow = (k) => (key === k ? (dir === 1 ? ' ↑' : ' ↓') : '');
  const th = (k, label) => `<th class="${k === 'name' ? '' : 'num'}"><button data-sort="${k}">${label}${arrow(k)}</button></th>`;
  return `
  <p class="eyebrow">Regions</p>
  <h1>All 38 provinces</h1>
  <p class="lede">Indonesia has 38 provinces across more than 17,000 islands. Search the table,
  sort any column, or open a province for its figures. Population is the BPS mid-2024
  estimate; poverty is September 2024; unemployment is August 2024.</p>
  <div class="controls">
    <div class="field"><label for="prov-search">Search provinces</label>
    <input type="search" id="prov-search" placeholder="Type a province name…" value="${esc(query || '')}"></div>
    <button class="btn ghost" id="prov-clear">Clear</button>
  </div>
  <p class="src">${list.length} of 38 provinces shown · combined population ${fmt(totalPop, 1)} million (BPS, 2024)</p>
  <div class="tablewrap"><table class="sortable">
    <thead><tr>${th('name', 'Province')}${th('pop', 'Population (M)')}${th('poverty', 'Poverty %')}${th('unemp', 'Unemployment %')}</tr></thead>
    <tbody>${provinceRows(list)}</tbody>
    <tfoot><tr class="total"><td>Indonesia</td><td class="num">${fmt(totalPop, 1)}</td><td class="num">8.57%</td><td class="num">4.91%</td></tr></tfoot>
  </table></div>
  <p class="src">Sources: <b>BPS</b>, mid-2024 population estimates; poverty September 2024;
  unemployment August 2024. Provincial figures are rounded to one decimal.</p>`;
}

function pageProvince(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return `<h1>Province not found</h1><p class="lede">No province named “${esc(name)}” is in the table. <a href="#/regions">Back to all 38 provinces</a>.</p>`;
  const rankPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).indexOf(p) + 1;
  const rankPov = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).indexOf(p) + 1;
  const rankUne = [...PROVINCES].sort((a, b) => b.unemp - a.unemp).indexOf(p) + 1;
  const national = { pop: 281.6, poverty: 8.57, unemp: 4.91 };
  return `
  <p class="eyebrow"><a href="#/regions">Regions</a> · Province</p>
  <h1>${esc(p.name)}</h1>
  <p class="lede">${esc(p.name)} is the #${rankPop} most populous of Indonesia's 38 provinces,
  with ${fmt(p.pop, 2)} million people in 2024.</p>
  <div class="kpis">
    <div class="kpi"><div class="k-label">Population</div><div class="k-value">${fmt(p.pop, 1)}M</div><div class="k-sub">mid-2024 · #${rankPop} of 38</div><div class="k-src">Source: BPS</div></div>
    <div class="kpi"><div class="k-label">Poverty rate</div><div class="k-value">${fmt(p.poverty, 1)}%</div><div class="k-sub">national: 8.57% · #${rankPov} highest</div><div class="k-src">Source: BPS, Sep 2024</div></div>
    <div class="kpi"><div class="k-label">Unemployment</div><div class="k-value">${fmt(p.unemp, 1)}%</div><div class="k-sub">national: 4.91% · #${rankUne} highest</div><div class="k-src">Source: BPS, Aug 2024</div></div>
  </div>
  <section class="panel">
    <h2 class="chart-title">${esc(p.name)} against Indonesia</h2>
    <p class="chart-sub">Provincial figure vs the national figure — BPS, 2024</p>
    ${barChart([
      { label: `${p.name} poverty`, value: p.poverty },
      { label: 'Indonesia poverty', value: national.poverty },
      { label: `${p.name} unemployment`, value: p.unemp },
      { label: 'Indonesia unemployment', value: national.unemp },
    ], { label: `${p.name} compared with Indonesia`, format: (v) => `${v}%` })}
    <p class="src">Poverty: BPS September 2024. Unemployment: BPS August 2024.</p>
  </section>
  <p><a class="btn ghost" href="#/regions">← All 38 provinces</a></p>`;
}

function pageAbout() {
  return `
  <p class="eyebrow">About</p>
  <h1>About NusaData</h1>
  <p class="lede">NusaData is an original statistics site about Indonesia, built to answer the
  questions people actually ask: how many people, how the economy is doing, who works,
  how healthy and educated the country is, and how the provinces compare.</p>
  <section class="panel">
    <h2>Sources</h2>
    <ul class="tight">
      <li><b>BPS — Statistics Indonesia</b> (bps.go.id): population, GDP, inflation, poverty, unemployment, HDI, schooling, provincial figures. The primary source for almost every number here.</li>
      <li><b>World Bank</b> (data.worldbank.org): GDP in US dollars and GDP per capita, 2024.</li>
      <li><b>United Nations</b> (World Population Prospects 2024): median age and the 2024 population estimate used for cross-checking.</li>
      <li><b>Ministry of Health</b> (SSGI 2023): the stunting figure on the People page.</li>
    </ul>
    <p class="src">Each figure on the site names its source and year where it appears. Figures are
    rounded to one or two decimals for readability; the underlying published values are
    the BPS, World Bank and UN releases for the year shown.</p>
  </section>
  <section class="panel">
    <h2>How to read the figures</h2>
    <ul class="tight">
      <li><b>Poverty</b> is measured in September each year against the national poverty line.</li>
      <li><b>Unemployment</b> is the August open unemployment rate from the national labour force survey (Sakernas).</li>
      <li><b>Inflation</b> is the December year-on-year change in the consumer price index.</li>
      <li><b>GDP growth</b> is the annual change in real (constant-price) GDP.</li>
      <li><b>HDI</b> combines life expectancy, schooling and income into one index from 0 to 100.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About this site</h2>
    <p>NusaData is an independent, original work. It is not affiliated with BPS, the World
    Bank or the United Nations, and it copies no other site's brand, text or images. It is a
    static site: the pages, charts and data are files that ship with it, so it works with no
    network connection and no account.</p>
    <p><a class="btn" href="#/">Back to the overview →</a></p>
  </section>`;
}

// ---------- router ----------

let regionState = { query: '', sortKey: 'pop', sortDir: 'desc' };
let pageYear = { economy: 2024, work: 2024, people: 2024 };

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const parts = hash.split('/').filter(Boolean);
  const page = parts[0] || '';
  let html = '';
  let nav = 'overview';
  if (page === '') { html = pageOverview(); nav = 'overview'; }
  else if (page === 'population') { html = pagePopulation(); nav = 'population'; }
  else if (page === 'economy') { html = pageEconomy(pageYear.economy); nav = 'economy'; }
  else if (page === 'work') { html = pageWork(pageYear.work); nav = 'work'; }
  else if (page === 'people') { html = pagePeople(pageYear.people); nav = 'people'; }
  else if (page === 'regions' && parts[1]) { html = pageProvince(decodeURIComponent(parts[1])); nav = 'regions'; }
  else if (page === 'regions') { html = pageRegions(regionState.query, regionState.sortKey, regionState.sortDir); nav = 'regions'; }
  else if (page === 'about') { html = pageAbout(); nav = 'about'; }
  else { html = `<h1>Page not found</h1><p class="lede">There is no page at “${esc(hash)}”. <a href="#/">Back to the overview</a>.</p>`; }
  app.innerHTML = html;
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === nav));
  window.scrollTo(0, 0);
  bindPage(page);
}

function bindPage(page) {
  const picker = app.querySelector('[data-year-picker]');
  if (picker) {
    picker.addEventListener('change', () => {
      pageYear[picker.dataset.yearPicker] = Number(picker.value);
      route();
    });
  }
  const search = document.getElementById('prov-search');
  if (search) {
    search.addEventListener('input', () => {
      regionState.query = search.value;
      const pos = search.selectionStart;
      route();
      const again = document.getElementById('prov-search');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
    document.getElementById('prov-clear').addEventListener('click', () => {
      regionState.query = '';
      route();
    });
    app.querySelectorAll('[data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.sort;
        if (regionState.sortKey === k) regionState.sortDir = regionState.sortDir === 'asc' ? 'desc' : 'asc';
        else { regionState.sortKey = k; regionState.sortDir = k === 'name' ? 'asc' : 'desc'; }
        route();
      });
    });
  }
}

export function startSite() {
  renderTicker();
  window.addEventListener('hashchange', route);
  route();
}
