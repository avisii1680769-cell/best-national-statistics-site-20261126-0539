export const META = {
  country: "Japan",
  updated: "November 2026",
  currency: "Japanese yen (JPY)",
  populationSource: "Statistics Bureau of Japan, Population Estimates, 2024",
  economySource: "IMF World Economic Outlook, October 2025; Cabinet Office, Japan, 2024",
  labourSource: "Statistics Bureau of Japan, Labour Force Survey, 2024",
  pricesSource: "Statistics Bureau of Japan, Consumer Price Index, 2024",
  tradeSource: "Ministry of Finance, Japan, Trade Statistics, 2024",
  healthSource: "Ministry of Health, Labour and Welfare, Japan, 2023"
};

export const POPULATION_BY_YEAR = [
  { year: 2015, total: 127.1 }, { year: 2016, total: 126.9 },
  { year: 2017, total: 126.7 }, { year: 2018, total: 126.4 },
  { year: 2019, total: 126.2 }, { year: 2020, total: 125.7 },
  { year: 2021, total: 125.5 }, { year: 2022, total: 125.1 },
  { year: 2023, total: 124.6 }, { year: 2024, total: 124.1 }
];

export const AGE_GROUPS_2024 = [
  { group: "Aged 0 to 14", share: 11.2, people: 13.9 },
  { group: "Aged 15 to 64", share: 59.5, people: 73.8 },
  { group: "Aged 65 and over", share: 29.3, people: 36.4 }
];

export const PREFECTURES = [
  { name: "Tokyo", population: 14.1, gdpShare: 20.1, density: 6420 },
  { name: "Kanagawa", population: 9.2, gdpShare: 6.5, density: 3820 },
  { name: "Osaka", population: 8.8, gdpShare: 7.2, density: 4630 },
  { name: "Aichi", population: 7.5, gdpShare: 7.0, density: 1450 },
  { name: "Saitama", population: 7.3, gdpShare: 4.0, density: 1930 },
  { name: "Chiba", population: 6.3, gdpShare: 3.7, density: 1220 },
  { name: "Hyogo", population: 5.3, gdpShare: 3.8, density: 630 },
  { name: "Hokkaido", population: 5.1, gdpShare: 3.4, density: 61 },
  { name: "Fukuoka", population: 5.1, gdpShare: 3.5, density: 1030 },
  { name: "Shizuoka", population: 3.5, gdpShare: 2.9, density: 450 },
  { name: "Ibaraki", population: 2.8, gdpShare: 2.3, density: 460 },
  { name: "Hiroshima", population: 2.7, gdpShare: 2.0, density: 320 }
];

export const GDP_NOMINAL = [
  { year: 2015, usd: 4395 }, { year: 2016, usd: 4930 },
  { year: 2017, usd: 4870 }, { year: 2018, usd: 4970 },
  { year: 2019, usd: 5080 }, { year: 2020, usd: 5040 },
  { year: 2021, usd: 5000 }, { year: 2022, usd: 4240 },
  { year: 2023, usd: 4230 }, { year: 2024, usd: 4030 }
];

export const GDP_GROWTH = [
  { year: 2019, growth: -0.4 }, { year: 2020, growth: -4.2 },
  { year: 2021, growth: 2.7 }, { year: 2022, growth: 0.9 },
  { year: 2023, growth: 1.7 }, { year: 2024, growth: -0.1 }
];

export const INDUSTRY_SHARES = [
  { sector: "Services", share: 69.3 },
  { sector: "Manufacturing", share: 20.4 },
  { sector: "Construction", share: 5.4 },
  { sector: "Agriculture, forestry and fishing", share: 1.0 },
  { sector: "Other", share: 3.9 }
];

export const UNEMPLOYMENT = [
  { year: 2019, rate: 2.4 }, { year: 2020, rate: 2.8 },
  { year: 2021, rate: 2.8 }, { year: 2022, rate: 2.6 },
  { year: 2023, rate: 2.6 }, { year: 2024, rate: 2.5 }
];

export const EMPLOYMENT_BY_SECTOR = [
  { sector: "Wholesale, retail and hospitality", share: 22.1 },
  { sector: "Manufacturing", share: 15.9 },
  { sector: "Health and social care", share: 13.4 },
  { sector: "Construction", share: 7.2 },
  { sector: "Education", share: 5.1 },
  { sector: "All other sectors", share: 36.3 }
];

export const CPI = [
  { year: 2019, inflation: 0.5 }, { year: 2020, inflation: 0.0 },
  { year: 2021, inflation: -0.2 }, { year: 2022, inflation: 2.5 },
  { year: 2023, inflation: 3.3 }, { year: 2024, inflation: 2.7 }
];

export const PRICE_ITEMS_2024 = [
  { item: "All items (CPI)", change: 2.7 },
  { item: "Food", change: 3.9 },
  { item: "Housing", change: 0.6 },
  { item: "Fuel, light and water", change: 2.1 },
  { item: "Transport and communication", change: 1.2 },
  { item: "Education", change: 1.0 },
  { item: "Medical care", change: 1.4 }
];

export const TRADE_2024 = [
  { partner: "United States", exports: 21.5, imports: 11.2 },
  { partner: "China", exports: 17.7, imports: 22.2 },
  { partner: "South Korea", exports: 6.8, imports: 4.4 },
  { partner: "Taiwan", exports: 6.2, imports: 3.6 },
  { partner: "Thailand", exports: 4.1, imports: 3.3 },
  { partner: "Germany", exports: 3.4, imports: 3.1 }
];

export const HEALTH_2023 = [
  { measure: "Life expectancy, total", value: "84.0 years" },
  { measure: "Life expectancy, women", value: "87.1 years" },
  { measure: "Life expectancy, men", value: "81.1 years" },
  { measure: "Infant mortality", value: "1.8 per 1,000 live births" },
  { measure: "Doctors per 1,000 people", value: "2.6" },
  { measure: "Hospital beds per 1,000 people", value: "12.6" }
];

export function formatMillions(value) {
  return value.toFixed(1) + " million";
}

export function prefectureTotal() {
  return PREFECTURES.reduce((sum, row) => sum + row.population, 0);
}
