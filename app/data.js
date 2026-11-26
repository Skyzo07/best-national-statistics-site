// StatNusa — data.js
// Every figure below was checked against a published release before it was
// written here. Each series carries its own source + year in SOURCES so a
// reader can trace any number on the site back to the publication it came
// from. No figure here is estimated by this site: where two vintages are
// mixed (the province table), the year is shown per row and the reason is
// explained on the Sources page.

export const META = {
  siteName: 'StatNusa',
  tagline: 'Indonesia in Numbers',
  country: 'Indonesia',
  updated: '26 November 2026',
  nationalPop2024: 281603.8, // thousand people, BPS mid-2024 estimate
};

// Headline indicators, one value per year where the releases allow it.
export const HEADLINE = {
  population: { 2022: 275773.8, 2023: 278696.2, 2024: 281603.8, unit: 'ribu jiwa' },
  gdpNominal: { 2022: 19588.5, 2023: 20892.3, 2024: 22139.0, unit: 'Rp triliun' },
  growth: { 2022: 5.31, 2023: 5.05, 2024: 5.03, unit: '% y-on-y' },
  unemploymentAug2024: 4.91,
  povertySep2024: 8.57,
  inflation2024: 1.57,
  hdi2024: 75.02,
};

// Population, million people. 2010 and 2020 are census counts, 2015 is the
// intercensal survey, 2021-2024 are BPS mid-year estimates.
export const POP_TREND = [
  { year: 2010, pop: 237.64 },
  { year: 2015, pop: 255.18 },
  { year: 2020, pop: 270.20 },
  { year: 2021, pop: 272.68 },
  { year: 2022, pop: 275.77 },
  { year: 2023, pop: 278.70 },
  { year: 2024, pop: 281.60 },
];

// Age structure, Sensus Penduduk 2020 (BPS). Millions of people in brackets.
export const AGE_STRUCTURE = [
  { group: '0–14 tahun', pct: 23.33, millions: 63.03 },
  { group: '15–64 tahun', pct: 70.72, millions: 191.08 },
  { group: '65+ tahun', pct: 5.95, millions: 16.07 },
];
export const DEPENDENCY_RATIO = 41; // per 100 working-age people, SP2020
export const DENSITY_2020 = 141; // people per km2, SP2020

// Nominal GDP, Rp trillion, current prices (BPS).
export const GDP_TREND = [
  { year: 2019, gdp: 15832.7 },
  { year: 2020, gdp: 15443.4 },
  { year: 2021, gdp: 16976.7 },
  { year: 2022, gdp: 19588.5 },
  { year: 2023, gdp: 20892.3 },
  { year: 2024, gdp: 22139.0 },
];
export const GDP_PER_CAPITA_2024 = { rupiah: 78.6, usd: 4960.3 };

// Real GDP growth, % y-on-y (BPS). 2021 is left out on purpose: the releases
// consulted for this site do not state it, and this site does not guess.
export const GROWTH = [
  { year: 2020, growth: -2.07 },
  { year: 2022, growth: 5.31 },
  { year: 2023, growth: 5.05 },
  { year: 2024, growth: 5.03 },
];

// Sector shares of GDP, Triwulan III 2026 (BPS release, 5 Nov 2026).
// The five largest sectors cover 65.31% of GDP; the rest is grouped.
export const SECTORS = [
  { name: 'Industri pengolahan', share: 19.22 },
  { name: 'Pertanian, kehutanan, perikanan', share: 13.46 },
  { name: 'Perdagangan besar & eceran', share: 13.24 },
  { name: 'Konstruksi', share: 10.20 },
  { name: 'Pertambangan & penggalian', share: 9.19 },
  { name: 'Lapangan usaha lainnya', share: 34.69 },
];

// Open unemployment rate (TPT), % (BPS, Sakernas).
export const UNEMPLOYMENT = [
  { label: '2019', rate: 5.23 },
  { label: '2020', rate: 7.07 },
  { label: 'Agu 2023', rate: 5.32 },
  { label: 'Agu 2024', rate: 4.91 },
  { label: 'Feb 2025', rate: 4.76 },
];
export const UNEMPLOYED_AUG_2024 = 7.47; // million people
export const LABOUR = {
  workingAgeAug2024: 215.37, // million
  labourForceAug2024: 152.1, // million
  participationAug2024: 70.63, // % (TPAK)
};
// Highest / lowest provincial TPT, August 2024 (BPS Sakernas booklet).
export const TPT_EXTREMES = {
  high: [
    { prov: 'Jawa Barat', rate: 6.75 },
    { prov: 'Banten', rate: 6.68 },
    { prov: 'Papua Barat', rate: 6.48 },
  ],
  low: [
    { prov: 'Papua Pegunungan', rate: 1.32 },
    { prov: 'Bali', rate: 1.79 },
    { prov: 'Sulawesi Barat', rate: 2.68 },
  ],
};

// Poverty rate, % (BPS).
export const POVERTY = [
  { label: 'Mar 2024', rate: 9.03 },
  { label: 'Sep 2024', rate: 8.57 },
  { label: 'Mar 2025', rate: 8.47 },
];
export const POOR_SEP_2024 = 24.06; // million people
export const POVERTY_SPLIT_SEP_2024 = { urban: 6.66, rural: 11.34 };
export const GINI_2024 = 0.379;

// CPI inflation, % y-on-y, December (BPS).
export const INFLATION = [
  { label: '2023', rate: 2.61 },
  { label: '2024', rate: 1.57 },
];
export const INFLATION_PARTS_2024 = [
  { name: 'Inflasi inti', rate: 2.26 },
  { name: 'Harga bergejolak (volatile food)', rate: 0.12 },
  { name: 'Harga diatur pemerintah', rate: 0.56 },
];

// Human Development Index and its components (BPS, 2024; 2023 in brackets).
export const HDI = {
  2023: 74.39,
  2024: 75.02,
  lifeExpectancy: { 2023: 73.93, 2024: 74.15 },
  meanSchooling: { 2024: 8.85 }, // rata-rata lama sekolah, tahun; 2023 tidak dikutip di sini
  expectedSchooling: { 2023: 13.15, 2024: 13.21 },
  realExpenditure: { 2024: 12.34 }, // Rp juta per kapita per tahun; naik Rp0,44 juta dari 2023
};
export const HDI_EXTREMES_2024 = {
  high: { prov: 'DKI Jakarta', value: 84.15 },
  low: { prov: 'Papua Pegunungan', value: 54.43 },
};

// Population share by island, Semester I 2024 (Ditjen Dukcapil, Kemendagri).
// Administrative register data; the national total here (282.48m) is the
// Dukcapil count and differs slightly from the BPS mid-year estimate.
export const ISLANDS = [
  { island: 'Jawa', share: 55.93, pop: 157.39 },
  { island: 'Sumatera', share: 21.81, pop: 61.58 },
  { island: 'Sulawesi', share: 7.36, pop: 20.78 },
  { island: 'Kalimantan', share: 6.18, pop: 17.45 },
  { island: 'Bali & Nusa Tenggara', share: 5.56, pop: 15.71 },
  { island: 'Papua', share: 2.0, pop: 5.65 },
  { island: 'Maluku', share: 1.17, pop: 3.08 },
];

// Provinces. Population is in thousand people.
// Year 2024 rows are BPS mid-year estimates; year 2022 rows are BPS Long
// Form SP2020 figures; the four provinces created in late 2022 carry the
// newest published figure for each (BPS 2024 projection or Dukcapil Sem I
// 2024). Density is shown only where BPS published it for 2024.
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 50345.2, year: 2024, density: 1359, capital: 'Bandung' },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41919.9, year: 2024, density: 870, capital: 'Surabaya' },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37892.3, year: 2024, density: 1104, capital: 'Semarang' },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15588.5, year: 2024, density: null, capital: 'Medan' },
  { name: 'Banten', island: 'Jawa', pop: 12431.4, year: 2024, density: 1329, capital: 'Serang' },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10684.9, year: 2024, density: 16165, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9463.4, year: 2024, density: null, capital: 'Makassar' },
  { name: 'Lampung', island: 'Sumatera', pop: 9176.6, year: 2022, density: null, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8657.0, year: 2022, density: null, capital: 'Palembang' },
  { name: 'Riau', island: 'Sumatera', pop: 6614.4, year: 2022, density: null, capital: 'Pekanbaru' },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: 5640.6, year: 2022, density: null, capital: 'Padang' },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5541.4, year: 2022, density: null, capital: 'Pontianak' },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5466.3, year: 2022, density: null, capital: 'Kupang' },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5473.7, year: 2022, density: null, capital: 'Mataram' },
  { name: 'Aceh', island: 'Sumatera', pop: 5407.9, year: 2022, density: null, capital: 'Banda Aceh' },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4415.1, year: 2022, density: null, capital: 'Denpasar' },
  { name: 'Papua', island: 'Papua', pop: 4418.6, year: 2022, density: null, capital: 'Jayapura', note: 'Batas lama, sebelum pemekaran' },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4182.1, year: 2022, density: null, capital: 'Banjarmasin' },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 3859.8, year: 2022, density: null, capital: 'Samarinda' },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3761.9, year: 2022, density: 1193, capital: 'Yogyakarta' },
  { name: 'Jambi', island: 'Sumatera', pop: 3631.1, year: 2022, density: null, capital: 'Jambi' },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3066.1, year: 2022, density: null, capital: 'Palu' },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2741.1, year: 2022, density: null, capital: 'Palangka Raya' },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2701.7, year: 2022, density: null, capital: 'Kendari' },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2659.5, year: 2022, density: null, capital: 'Manado' },
  { name: 'Kepulauan Riau', island: 'Sumatera', pop: 2179.8, year: 2022, density: null, capital: 'Tanjung Pinang' },
  { name: 'Bengkulu', island: 'Sumatera', pop: 2060.1, year: 2022, density: null, capital: 'Bengkulu' },
  { name: 'Maluku', island: 'Maluku', pop: 1881.7, year: 2022, density: null, capital: 'Ambon' },
  { name: 'Papua Tengah', island: 'Papua', pop: 1472.9, year: 2024, density: null, capital: 'Nabire', note: 'Proyeksi BPS 2024' },
  { name: 'Papua Pegunungan', island: 'Papua', pop: 1467.1, year: 2024, density: 29, capital: 'Wamena', note: 'Proyeksi BPS 2024' },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1458.6, year: 2022, density: null, capital: 'Mamuju' },
  { name: 'Maluku Utara', island: 'Maluku', pop: 1319.3, year: 2022, density: null, capital: 'Sofifi' },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1192.7, year: 2022, density: null, capital: 'Gorontalo' },
  { name: 'Papua Barat', island: 'Papua', pop: 1183.3, year: 2022, density: null, capital: 'Manokwari', note: 'Batas lama, sebelum pemekaran' },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', pop: 1494.6, year: 2022, density: null, capital: 'Pangkal Pinang' },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 727.8, year: 2022, density: null, capital: 'Tanjung Selor' },
  { name: 'Papua Barat Daya', island: 'Papua', pop: 616.1, year: 2024, density: null, capital: 'Sorong', note: 'Dukcapil Sem I 2024' },
  { name: 'Papua Selatan', island: 'Papua', pop: 545.9, year: 2024, density: null, capital: 'Merauke', note: 'Dukcapil Sem I 2024' },
];

export const SOURCES = [
  { id: 'S1', text: 'BPS — Jumlah Penduduk, Laju Pertumbuhan, Distribusi & Kepadatan menurut Provinsi (tabel statistik bps.go.id); penduduk pertengahan tahun 2024: 281.603,8 ribu jiwa.', year: 2024 },
  { id: 'S2', text: 'BPS — Hasil Sensus Penduduk 2020 (rilis 21 Jan 2021): 270,20 juta jiwa; kepadatan 141 jiwa/km²; struktur umur 0–14: 23,33%, 15–64: 70,72%, 65+: 5,95%; rasio ketergantungan 41.', year: 2020 },
  { id: 'S3', text: 'BPS — Sensus Penduduk 2010 (237,64 juta jiwa) dan SUPAS 2015 (255,18 juta jiwa), dikutip dalam rilis BPS 2025.', year: '2010–2015' },
  { id: 'S4', text: 'BPS — Ekonomi Indonesia 2024 (rilis 5 Feb 2025): PDB harga berlaku Rp22.139,0 triliun; PDB per kapita Rp78,6 juta (US$4.960,3); pertumbuhan 5,03% (2023: 5,05%; 2022: 5,31%).', year: 2024 },
  { id: 'S5', text: 'BPS — Booklet Sakernas Agustus 2024: TPT 4,91%; 7,47 juta penganggur; penduduk usia kerja 215,37 juta; TPAK 70,63%; TPT tertinggi Jawa Barat 6,75%, terendah Papua Pegunungan 1,32%.', year: 2024 },
  { id: 'S6', text: 'BPS — Profil Kemiskinan September 2024: 8,57% (24,06 juta jiwa); kota 6,66%, desa 11,34%; Maret 2024: 9,03%; Maret 2025: 8,47%.', year: 2024 },
  { id: 'S7', text: 'BPS / Bank Indonesia — Inflasi IHK Desember 2024: 1,57% y-on-y (2023: 2,61%); inflasi inti 2,26%, volatile food 0,12%, administered prices 0,56%.', year: 2024 },
  { id: 'S8', text: 'BPS — Indeks Pembangunan Manusia 2024 (rilis 15 Nov 2024): IPM 75,02 (2023: 74,39); umur harapan hidup 74,15 tahun; rata-rata lama sekolah 8,85 tahun; harapan lama sekolah 13,21 tahun; pengeluaran riil Rp12,34 juta/kapita/tahun.', year: 2024 },
  { id: 'S9', text: 'BPS — IPM provinsi 2024: tertinggi DKI Jakarta 84,15; terendah Papua Pegunungan 54,43.', year: 2024 },
  { id: 'S10', text: 'Ditjen Dukcapil Kemendagri — Rilis Data Kependudukan Bersih Semester I 2024: total 282.477.584 jiwa; Jawa 55,93%, Sumatera 21,81%, Sulawesi 7,36%, Kalimantan 6,18%, Bali & Nusa Tenggara 5,56%, Papua 2,00%, Maluku 1,17%.', year: 2024 },
  { id: 'S11', text: 'BPS — Long Form Sensus Penduduk 2020, tabel jumlah penduduk menurut provinsi 2022 (sensus.bps.go.id).', year: 2022 },
  { id: 'S12', text: 'BPS — Statistik Daerah Provinsi Papua Tengah 2024: 1.472,91 ribu jiwa (proyeksi SP2020); Statistik Daerah Provinsi Papua Pegunungan 2024: 1.467,05 ribu jiwa; kepadatan 28,69 jiwa/km².', year: 2024 },
  { id: 'S13', text: 'BPS — Pertumbuhan ekonomi Triwulan III 2026 (rilis 5 Nov 2026): kontribusi PDB industri pengolahan 19,22%, pertanian 13,46%, perdagangan 13,24%, konstruksi 10,20%, pertambangan 9,19%.', year: 2026 },
  { id: 'S14', text: 'BPS — Kepadatan penduduk provinsi di Jawa 2024: DKI Jakarta 16.165, Jawa Barat 1.359, Banten 1.329, DI Yogyakarta 1.193, Jawa Tengah 1.104, Jawa Timur 870 jiwa/km².', year: 2024 },
];
