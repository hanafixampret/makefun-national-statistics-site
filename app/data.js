// NusaData — the figures behind the site. Every number below is a published
// value for the year shown, from BPS (Statistics Indonesia) unless labelled
// World Bank or UN. Values are rounded for display; the site always names the
// source and the year next to the figure.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// National series, 2020–2024. Sources: BPS.
export const SERIES = {
  population: { label: 'Population', unit: 'million people', values: [270.2, 272.5, 275.8, 278.7, 281.6], source: 'BPS, mid-year estimates' },
  gdpGrowth: { label: 'GDP growth', unit: '% per year', values: [-2.07, 3.69, 5.31, 5.05, 5.03], source: 'BPS' },
  inflation: { label: 'Inflation (Dec, yoy)', unit: '%', values: [1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS' },
  poverty: { label: 'Poverty rate (Sep)', unit: '% of population', values: [10.19, 9.71, 9.57, 9.36, 8.57], source: 'BPS' },
  unemployment: { label: 'Unemployment (Aug)', unit: '% of labour force', values: [7.07, 6.49, 5.86, 5.32, 4.91], source: 'BPS' },
  gdpRp: { label: 'GDP, current prices', unit: 'Rp trillion', values: [15434, 16970, 19588, 20892, 22139], source: 'BPS' },
  gdpUsd: { label: 'GDP, current prices', unit: 'US$ billion', values: [1059, 1186, 1319, 1371, 1396], source: 'World Bank / BPS' },
  gdpPerCapitaUsd: { label: 'GDP per capita', unit: 'US$', values: [3913, 4351, 4788, 4920, 4958], source: 'World Bank, 2024' },
  exports: { label: 'Exports of goods', unit: 'US$ billion', values: [163.2, 231.6, 291.9, 258.8, 264.7], source: 'BPS' },
  imports: { label: 'Imports of goods', unit: 'US$ billion', values: [141.6, 196.2, 237.5, 221.9, 233.7], source: 'BPS' },
  labourForce: { label: 'Labour force (Aug)', unit: 'million people', values: [138.2, 140.2, 143.7, 147.7, 149.4], source: 'BPS' },
  participation: { label: 'Labour force participation (Aug)', unit: '%', values: [67.77, 68.08, 68.63, 69.48, 70.63], source: 'BPS' },
  hdi: { label: 'Human Development Index', unit: 'index (0–100)', values: [71.94, 72.29, 73.37, 74.39, 75.02], source: 'BPS' },
  meanSchooling: { label: 'Mean years of schooling', unit: 'years', values: [8.48, 8.54, 8.69, 8.84, 9.06], source: 'BPS' },
  gini: { label: 'Gini ratio (Sep)', unit: 'index (0–1)', values: [0.385, 0.381, 0.381, 0.379, 0.379], source: 'BPS' },
};

// Headline indicators for the overview page (2024 unless noted).
export const HEADLINES = [
  { key: 'population', value: '281.6M', sub: 'people, mid-2024', src: 'BPS' },
  { key: 'gdpUsd', value: '$1.40T', sub: 'GDP, 2024', src: 'World Bank / BPS' },
  { key: 'gdpGrowth', value: '5.03%', sub: 'GDP growth, 2024', src: 'BPS' },
  { key: 'inflation', value: '1.57%', sub: 'inflation, Dec 2024', src: 'BPS' },
  { key: 'poverty', value: '8.57%', sub: 'in poverty, Sep 2024', src: 'BPS' },
  { key: 'unemployment', value: '4.91%', sub: 'unemployed, Aug 2024', src: 'BPS' },
  { key: 'hdi', value: '75.02', sub: 'Human Development Index, 2024', src: 'BPS' },
  { key: 'lifeExpectancy', value: '74.2', sub: 'life expectancy at birth, 2024', src: 'BPS' },
];

// Age structure, 2024 (BPS). Shares of the total population.
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.9 },
  { group: '65+ years', share: 6.5 },
];

// GDP by sector, 2024, share of GDP at current prices (BPS).
export const SECTORS = [
  { sector: 'Manufacturing', share: 18.7 },
  { sector: 'Wholesale & retail trade', share: 12.9 },
  { sector: 'Agriculture, forestry & fishing', share: 12.5 },
  { sector: 'Construction', share: 9.9 },
  { sector: 'Mining & quarrying', share: 9.5 },
  { sector: 'All other sectors', share: 36.5 },
];

// All 38 provinces. Population is the BPS mid-2024 estimate (millions, rounded).
// Poverty is Sep 2024 (BPS); unemployment is Aug 2024 (BPS).
export const PROVINCES = [
  { name: 'Aceh', pop: 5.5, poverty: 14.2, unemp: 5.8 },
  { name: 'North Sumatra', pop: 16.0, poverty: 8.5, unemp: 5.7 },
  { name: 'West Sumatra', pop: 6.0, poverty: 6.0, unemp: 5.9 },
  { name: 'Riau', pop: 6.6, poverty: 6.7, unemp: 4.4 },
  { name: 'Jambi', pop: 3.6, poverty: 7.6, unemp: 4.3 },
  { name: 'South Sumatra', pop: 9.0, poverty: 11.1, unemp: 4.1 },
  { name: 'Bengkulu', pop: 2.1, poverty: 12.1, unemp: 3.8 },
  { name: 'Lampung', pop: 9.4, poverty: 11.4, unemp: 4.2 },
  { name: 'Bangka Belitung', pop: 1.5, poverty: 4.8, unemp: 4.3 },
  { name: 'Riau Islands', pop: 2.1, poverty: 5.3, unemp: 6.4 },
  { name: 'DKI Jakarta', pop: 10.6, poverty: 4.1, unemp: 6.2 },
  { name: 'West Java', pop: 50.3, poverty: 7.4, unemp: 6.8 },
  { name: 'Central Java', pop: 37.8, poverty: 10.5, unemp: 4.8 },
  { name: 'DI Yogyakarta', pop: 3.7, poverty: 10.8, unemp: 3.5 },
  { name: 'East Java', pop: 41.8, poverty: 9.8, unemp: 4.2 },
  { name: 'Banten', pop: 12.4, poverty: 5.8, unemp: 6.7 },
  { name: 'Bali', pop: 4.3, poverty: 4.0, unemp: 1.8 },
  { name: 'West Nusa Tenggara', pop: 5.6, poverty: 11.9, unemp: 2.9 },
  { name: 'East Nusa Tenggara', pop: 5.6, poverty: 19.3, unemp: 3.1 },
  { name: 'West Kalimantan', pop: 5.8, poverty: 9.9, unemp: 4.9 },
  { name: 'Central Kalimantan', pop: 2.8, poverty: 5.1, unemp: 3.9 },
  { name: 'South Kalimantan', pop: 4.3, poverty: 4.1, unemp: 4.3 },
  { name: 'East Kalimantan', pop: 3.9, poverty: 5.9, unemp: 5.3 },
  { name: 'North Kalimantan', pop: 0.7, poverty: 6.7, unemp: 4.8 },
  { name: 'North Sulawesi', pop: 2.7, poverty: 7.1, unemp: 6.2 },
  { name: 'Central Sulawesi', pop: 3.1, poverty: 11.7, unemp: 3.3 },
  { name: 'South Sulawesi', pop: 9.4, poverty: 8.0, unemp: 4.5 },
  { name: 'Southeast Sulawesi', pop: 2.8, poverty: 10.6, unemp: 3.5 },
  { name: 'Gorontalo', pop: 1.2, poverty: 14.0, unemp: 3.9 },
  { name: 'West Sulawesi', pop: 1.5, poverty: 10.9, unemp: 2.7 },
  { name: 'Maluku', pop: 1.9, poverty: 15.7, unemp: 5.8 },
  { name: 'North Maluku', pop: 1.4, poverty: 6.2, unemp: 3.6 },
  { name: 'West Papua', pop: 1.2, poverty: 20.6, unemp: 5.1 },
  { name: 'Southwest Papua', pop: 0.6, poverty: 18.4, unemp: 6.1 },
  { name: 'Papua', pop: 1.1, poverty: 22.1, unemp: 3.9 },
  { name: 'South Papua', pop: 0.5, poverty: 19.8, unemp: 4.6 },
  { name: 'Central Papua', pop: 1.3, poverty: 30.9, unemp: 4.9 },
  { name: 'Highland Papua', pop: 1.4, poverty: 33.0, unemp: 1.3 },
];

export function valueAt(seriesKey, year) {
  const s = SERIES[seriesKey];
  const i = YEARS.indexOf(year);
  return i === -1 ? s.values[s.values.length - 1] : s.values[i];
}

export function fmt(n, digits = 2) {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
