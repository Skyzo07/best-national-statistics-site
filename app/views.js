// StatNusa — views.js
// One render function per page. Each page is built from data.js and drawn
// with charts.js; nothing here fetches anything, so the site works fully
// offline. All numbers on a page carry a small source tag (S1…S14) that
// points at the Sources page.

import * as D from './data.js';
import { lineChart, barChart, hbarChart, donutChart } from './charts.js';

const fmtID = (n, d = 0) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtM = (thousands) => fmtID(thousands / 1000, 2) + ' jt';
const src = (id) => `<a class="srctag" href="#/sources" title="Lihat sumber ${id}">${id}</a>`;

function card(title, body, extra = '') {
  const el = document.createElement('section');
  el.className = 'panel ' + extra;
  el.innerHTML = `<h2>${title}</h2>${body}`;
  return el;
}

function kpi(value, label, sub) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div></div>`;
}

function note(text) {
  return `<p class="note">${text}</p>`;
}

// ---------------------------------------------------------------- overview
export function viewOverview(root) {
  const years = [2022, 2023, 2024];
  let year = 2024;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="hero">
      <h1>Indonesia dalam angka</h1>
      <p class="lede">Penduduk, ekonomi, pekerjaan, dan kualitas hidup — 38 provinsi, satu
      halaman awal. Semua angka di situs ini berasal dari publikasi resmi dan
      selalu disertai sumber serta tahunnya.</p>
      <div class="year-pills" role="group" aria-label="Pilih tahun data utama"></div>
    </div>
    <div class="kpi-grid"></div>
    <div class="grid-2"></div>
    <div class="grid-2b"></div>`;
  const pills = wrap.querySelector('.year-pills');
  const kpis = wrap.querySelector('.kpi-grid');
  function renderKpis() {
    pills.querySelectorAll('button').forEach((b) => b.classList.toggle('active', Number(b.dataset.year) === year));
    kpis.innerHTML =
      kpi(fmtID(D.HEADLINE.population[year] / 1000, 2) + ' jt', 'Penduduk', `BPS, pertengahan ${year} ${src('S1')}`) +
      kpi('Rp' + fmtID(D.HEADLINE.gdpNominal[year], 1) + ' T', 'PDB harga berlaku', `BPS ${year} ${src('S4')}`) +
      kpi(fmtID(D.HEADLINE.growth[year], 2) + '%', 'Pertumbuhan ekonomi', `BPS ${year} ${src('S4')}`) +
      kpi(fmtID(D.HEADLINE.unemploymentAug2024, 2) + '%', 'Pengangguran terbuka', `BPS, Agu 2024 ${src('S5')}`) +
      kpi(fmtID(D.HEADLINE.povertySep2024, 2) + '%', 'Penduduk miskin', `BPS, Sep 2024 ${src('S6')}`) +
      kpi(fmtID(D.HEADLINE.inflation2024, 2) + '%', 'Inflasi tahunan', `BPS, Des 2024 ${src('S7')}`);
  }
  years.forEach((y) => {
    const b = document.createElement('button');
    b.textContent = y;
    b.dataset.year = y;
    b.addEventListener('click', () => { year = y; renderKpis(); });
    pills.appendChild(b);
  });
  renderKpis();
  const g2 = wrap.querySelector('.grid-2');
  const popCard = card('Penduduk 2010–2024 (juta jiwa)',
    `<div class="chart-slot"></div>${note('Sensus 2010 dan 2020, SUPAS 2015, lalu estimasi pertengahan tahun BPS. Laju tumbuh 2010–2020 rata-rata 1,25% per tahun. ' + src('S1') + ' ' + src('S2') + ' ' + src('S3'))}`);
  popCard.querySelector('.chart-slot').appendChild(lineChart(
    D.POP_TREND.map((p) => ({ x: String(p.year), y: p.pop })), { decimals: 2, label: 'Jumlah penduduk Indonesia 2010 sampai 2024' }));
  const gdpCard = card('Pertumbuhan ekonomi (% y-on-y)',
    `<div class="chart-slot"></div>${note('Kontraksi 2020 (−2,07%) lalu pulih di atas 5% pada 2022–2024. Tahun 2021 tidak ditampilkan: rilis yang dirujuk situs ini tidak menyebutkannya. ' + src('S4'))}`);
  gdpCard.querySelector('.chart-slot').appendChild(barChart(
    D.GROWTH.map((g) => ({ x: String(g.year), y: g.growth })), { decimals: 2, suffix: '%', label: 'Pertumbuhan PDB riil' }));
  g2.append(popCard, gdpCard);
  const g2b = wrap.querySelector('.grid-2b');
  const islCard = card('Di mana penduduk tinggal? (Semester I 2024)',
    `<div class="chart-slot"></div>${note('Jawa menampung 55,93% penduduk di atas ±7% luas daratan. Data register Dukcapil; totalnya 282,48 juta jiwa, sedikit di atas estimasi BPS 281,60 juta. ' + src('S10'))}`);
  islCard.querySelector('.chart-slot').appendChild(hbarChart(
    D.ISLANDS.map((i) => ({ label: i.island, value: i.share, text: fmtID(i.share, 2) + '% · ' + fmtID(i.pop, 2) + ' jt' })), { decimals: 2, suffix: '%' }));
  const hdiCard = card('Kualitas hidup membaik',
    `<div class="hdi-big"><span class="hdi-num">${fmtID(D.HDI[2024], 2)}</span><span class="hdi-cap">Indeks Pembangunan Manusia 2024 — kategori tinggi (70–80). Naik dari ${fmtID(D.HDI[2023], 2)} pada 2023. ${src('S8')}</span></div>
     <ul class="facts">
       <li><b>${fmtID(D.HDI.lifeExpectancy[2024], 2)} tahun</b> — umur harapan hidup saat lahir (2023: ${fmtID(D.HDI.lifeExpectancy[2023], 2)})</li>
       <li><b>${fmtID(D.HDI.meanSchooling[2024], 2)} tahun</b> — rata-rata lama sekolah penduduk 25 tahun ke atas</li>
       <li><b>${fmtID(D.HDI.expectedSchooling[2024], 2)} tahun</b> — harapan lama sekolah</li>
       <li><b>Rp${fmtID(D.HDI.realExpenditure[2024], 2)} juta</b> — pengeluaran riil per kapita per tahun</li>
     </ul>
     <p><a class="btn" href="#/people">Lihat halaman Manusia →</a></p>`);
  g2b.append(islCard, hdiCard);
  root.appendChild(wrap);
}

// -------------------------------------------------------------- population
export function viewPopulation(root) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `<h1>Penduduk</h1>
    <p class="lede">281,60 juta jiwa pada pertengahan 2024 — negara keempat terpadat di dunia — dengan laju tumbuh yang terus melambat.</p>`;
  const trend = card('Jumlah penduduk 2010–2024 (juta jiwa)',
    `<div class="chart-slot"></div>${note('SP2010: 237,64 · SUPAS 2015: 255,18 · SP2020: 270,20 · estimasi BPS 2021–2024. ' + src('S1') + ' ' + src('S2') + ' ' + src('S3'))}`);
  trend.querySelector('.chart-slot').appendChild(lineChart(
    D.POP_TREND.map((p) => ({ x: String(p.year), y: p.pop })), { decimals: 2, label: 'Tren jumlah penduduk' }));
  const age = card('Struktur umur, Sensus 2020',
    `<div class="chart-slot"></div>${note('191,08 juta jiwa (70,72%) berada pada usia produktif 15–64 tahun. Rasio ketergantungan 41: setiap 100 penduduk produktif menanggung 41 penduduk non-produktif. ' + src('S2'))}`);
  age.querySelector('.chart-slot').appendChild(hbarChart(
    D.AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.pct, text: fmtID(a.pct, 2) + '% · ' + fmtID(a.millions, 2) + ' jt jiwa' })), { decimals: 2, suffix: '%' }));
  const top = card('Provinsi terpadat, 2024',
    `<div class="chart-slot"></div>${note('Tiga provinsi di Jawa menampung hampir setengah penduduk nasional. ' + src('S1'))}`);
  const top7 = [...D.PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 7);
  top.querySelector('.chart-slot').appendChild(hbarChart(
    top7.map((p) => ({ label: p.name, value: p.pop, text: fmtM(p.pop) + ' jiwa' }))));
  const dens = card('Kepadatan: Jawa jauh di atas rata-rata',
    `<table class="mini"><thead><tr><th>Wilayah</th><th>Kepadatan (jiwa/km²)</th></tr></thead><tbody>
      <tr><td>DKI Jakarta</td><td>16.165</td></tr>
      <tr><td>Jawa Barat</td><td>1.359</td></tr>
      <tr><td>Banten</td><td>1.329</td></tr>
      <tr><td>DI Yogyakarta</td><td>1.193</td></tr>
      <tr><td>Jawa Tengah</td><td>1.104</td></tr>
      <tr><td>Jawa Timur</td><td>870</td></tr>
      <tr><td>Indonesia (SP2020)</td><td>141</td></tr>
    </tbody></table>${note('Kepadatan provinsi 2024 (BPS); rata-rata nasional dari Sensus 2020. ' + src('S14') + ' ' + src('S2'))}`);
  wrap.append(trend, age, top, dens);
  root.appendChild(wrap);
}

// ----------------------------------------------------------------- economy
export function viewEconomy(root) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `<h1>Ekonomi</h1>
    <p class="lede">PDB Rp22.139 triliun pada 2024 — Rp78,6 juta (US$4.960) per kapita — tumbuh 5,03%.</p>`;
  const gdp = card('PDB harga berlaku (Rp triliun)',
    `<div class="chart-slot"></div>${note('PDB 2020 sempat menyusut ke Rp15.443 triliun saat pandemi, lalu naik tiga tahun berturut-turut. ' + src('S4'))}`);
  gdp.querySelector('.chart-slot').appendChild(lineChart(
    D.GDP_TREND.map((g) => ({ x: String(g.year), y: g.gdp })), { decimals: 1, label: 'PDB nominal 2019 sampai 2024' }));
  const growth = card('Pertumbuhan PDB riil (% y-on-y)',
    `<div class="chart-slot"></div>${note('2021 tidak ditampilkan — lihat catatan di halaman Beranda. ' + src('S4'))}`);
  growth.querySelector('.chart-slot').appendChild(barChart(
    D.GROWTH.map((g) => ({ x: String(g.year), y: g.growth })), { decimals: 2, suffix: '%', label: 'Pertumbuhan ekonomi' }));
  const sec = card('Lima lapangan usaha terbesar (Triwulan III 2026)',
    `<div class="chart-slot"></div>${note('Kelima sektor ini mencakup 65,31% PDB. Industri pengolahan tetap yang terbesar. ' + src('S13'))}`);
  sec.querySelector('.chart-slot').appendChild(donutChart(
    D.SECTORS.map((s) => ({ label: s.name, value: s.share })), { centre: '65,31%', centreSub: 'lima sektor terbesar', label: 'Kontribusi sektor terhadap PDB' }));
  const jobs = card('Pasar kerja, Agustus 2024',
    `<div class="chart-slot"></div>${note('TPT turun 0,41 poin dari Agustus 2023 (5,32%). Penganggur terbanyak di Jawa Barat (6,75%); terendah di Papua Pegunungan (1,32%). ' + src('S5'))}`);
  jobs.querySelector('.chart-slot').appendChild(barChart(
    D.UNEMPLOYMENT.map((u) => ({ x: u.label, y: u.rate })), { decimals: 2, suffix: '%', label: 'Tingkat pengangguran terbuka' }));
  const inf = card('Inflasi IHK (% y-on-y, Desember)',
    `<div class="chart-slot"></div>
     <ul class="facts">
       <li><b>Inflasi inti 2,26%</b> — komponen terbesar, didorong emas perhiasan, minyak goreng, kopi bubuk</li>
       <li><b>Harga bergejolak 0,12%</b> — pangan relatif stabil sepanjang 2024</li>
       <li><b>Harga diatur pemerintah 0,56%</b> — penyesuaian tarif terbatas</li>
     </ul>${note('Inflasi 2024 (1,57%) adalah yang terendah dalam dua dekade dan berada dalam sasaran 2,5% ±1%. ' + src('S7'))}`);
  inf.querySelector('.chart-slot').appendChild(barChart(
    D.INFLATION.map((i) => ({ x: i.label, y: i.rate })), { decimals: 2, suffix: '%', label: 'Inflasi tahunan' }));
  const pov = card('Kemiskinan terus turun',
    `<div class="chart-slot"></div>
     <ul class="facts">
       <li><b>24,06 juta jiwa</b> miskin pada September 2024</li>
       <li><b>6,66%</b> di kota, <b>11,34%</b> di desa — kesenjangan kota-desa masih lebar</li>
       <li><b>Gini 0,379</b> (2024) — ketimpangan relatif stabil</li>
     </ul>${note(src('S6'))}`);
  pov.querySelector('.chart-slot').appendChild(barChart(
    D.POVERTY.map((p) => ({ x: p.label, y: p.rate })), { decimals: 2, suffix: '%', label: 'Tingkat kemiskinan' }));
  wrap.append(gdp, growth, sec, jobs, inf, pov);
  root.appendChild(wrap);
}

// ------------------------------------------------------------------ regions
export function viewRegions(root) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `<h1>Daerah</h1>
    <p class="lede">38 provinsi. Ketik untuk mencari, klik judul kolom untuk mengurutkan, klik baris untuk detail. Centang hingga tiga provinsi untuk membandingkannya.</p>
    <div class="toolbar">
      <input id="q" type="search" placeholder="Cari provinsi atau ibu kota…" aria-label="Cari provinsi">
      <select id="island" aria-label="Saring menurut pulau">
        <option value="">Semua pulau</option>
        ${[...new Set(D.PROVINCES.map((p) => p.island))].map((i) => `<option>${i}</option>`).join('')}
      </select>
      <button id="csv" class="btn small" type="button">Unduh CSV</button>
      <button id="clearCmp" class="btn small ghost" type="button">Bersihkan perbandingan</button>
    </div>
    <div id="compare" class="compare" hidden></div>
    <div class="table-wrap"><table class="prov">
      <thead><tr>
        <th data-k="cmp" title="Bandingkan">⇄</th>
        <th data-k="name">Provinsi ↕</th>
        <th data-k="island">Pulau ↕</th>
        <th data-k="pop">Penduduk ↕</th>
        <th data-k="share">Pangsa ↕</th>
        <th data-k="year">Tahun ↕</th>
        <th data-k="density">Kepadatan ↕</th>
      </tr></thead>
      <tbody></tbody>
    </table></div>
    <p class="note" id="count"></p>
    <div id="detail" class="detail" hidden></div>
    <div class="grid-2"><div id="islCard"></div></div>`;
  const tbody = wrap.querySelector('tbody');
  const q = wrap.querySelector('#q');
  const islandSel = wrap.querySelector('#island');
  const countEl = wrap.querySelector('#count');
  const detail = wrap.querySelector('#detail');
  const compareBox = wrap.querySelector('#compare');
  let sortKey = 'pop', sortDir = -1;
  const picked = new Set();
  const shareOf = (p) => (p.pop / D.META.nationalPop2024) * 100;
  const rows = () => D.PROVINCES.map((p) => ({ ...p, share: shareOf(p) }));

  function renderCompare() {
    if (picked.size === 0) { compareBox.hidden = true; compareBox.innerHTML = ''; return; }
    compareBox.hidden = false;
    const sel = rows().filter((r) => picked.has(r.name));
    compareBox.innerHTML = `<h2>Bandingkan ${sel.length} provinsi</h2><div class="chart-slot"></div>
      <table class="mini"><thead><tr><th></th>${sel.map((s) => `<th>${s.name}</th>`).join('')}</tr></thead><tbody>
      <tr><td>Penduduk</td>${sel.map((s) => `<td>${fmtM(s.pop)} jiwa</td>`).join('')}</tr>
      <tr><td>Pangsa nasional</td>${sel.map((s) => `<td>${fmtID(s.share, 2)}%</td>`).join('')}</tr>
      <tr><td>Ibu kota</td>${sel.map((s) => `<td>${s.capital}</td>`).join('')}</tr>
      <tr><td>Kepadatan</td>${sel.map((s) => `<td>${s.density ? fmtID(s.density) + '/km²' : '—'}</td>`).join('')}</tr>
      </tbody></table>`;
    compareBox.querySelector('.chart-slot').appendChild(hbarChart(
      sel.map((s) => ({ label: s.name, value: s.pop, text: fmtM(s.pop) + ' jiwa' }))));
  }

  function render() {
    const term = q.value.trim().toLowerCase();
    let list = rows().filter((r) =>
      (!term || r.name.toLowerCase().includes(term) || r.capital.toLowerCase().includes(term)) &&
      (!islandSel.value || r.island === islandSel.value));
    list.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
    });
    tbody.innerHTML = '';
    list.forEach((r) => {
      const tr = document.createElement('tr');
      tr.tabIndex = 0;
      tr.innerHTML = `
        <td><input type="checkbox" aria-label="Bandingkan ${r.name}" ${picked.has(r.name) ? 'checked' : ''}></td>
        <td><b>${r.name}</b><br><span class="sub">Ibu kota: ${r.capital}</span></td>
        <td>${r.island}</td>
        <td>${fmtID(r.pop)} ribu</td>
        <td>${fmtID(r.share, 2)}%</td>
        <td>${r.year}${r.note ? ` <span class="sub">(${r.note})</span>` : ''}</td>
        <td>${r.density ? fmtID(r.density) + '/km²' : '—'}</td>`;
      tr.querySelector('input').addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (ev.target.checked) {
          if (picked.size >= 3) { ev.target.checked = false; alert('Perbandingan dibatasi tiga provinsi. Lepas centang satu provinsi dulu.'); return; }
          picked.add(r.name);
        } else picked.delete(r.name);
        renderCompare();
      });
      const show = () => showDetail(r);
      tr.addEventListener('click', show);
      tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') show(); });
      tbody.appendChild(tr);
    });
    countEl.textContent = `Menampilkan ${list.length} dari 38 provinsi. Pangsa dihitung terhadap penduduk nasional 281,60 juta jiwa (BPS 2024). ${D.PROVINCES.filter((p) => p.year === 2022).length} baris memakai angka BPS 2022 karena estimasi 2024 per provinsi belum semuanya terbit saat situs ini disusun — tahun tercantum di tiap baris.`;
  }

  function showDetail(r) {
    detail.hidden = false;
    detail.innerHTML = `<h2>${r.name}</h2>
      <p><b>Ibu kota:</b> ${r.capital} · <b>Pulau:</b> ${r.island}</p>
      <p><b>Penduduk:</b> ${fmtID(r.pop)} ribu jiwa (${fmtM(r.pop)} jiwa) — ${fmtID(r.share, 2)}% dari penduduk nasional.</p>
      <p><b>Tahun data:</b> ${r.year}${r.note ? ` — ${r.note}` : ''}. ${r.density ? `<b>Kepadatan:</b> ${fmtID(r.density)} jiwa/km² (BPS 2024).` : 'Kepadatan 2024 belum diterbitkan BPS untuk provinsi ini.'}</p>
      <p class="note">Sumber: ${src('S1')} ${src('S11')} ${src('S12')}</p>
      <button class="btn small" type="button">Tutup</button>`;
    detail.querySelector('button').addEventListener('click', () => { detail.hidden = true; });
    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  wrap.querySelectorAll('th[data-k]').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.k;
      if (k === 'cmp') return;
      if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = k === 'name' || k === 'island' ? 1 : -1; }
      // Show the sort direction on the active header so the control's state
      // is visible, not just felt.
      wrap.querySelectorAll('th[data-k]').forEach((h) => {
        const base = h.textContent.replace(/[ ↕▲▼]+$/, '').trim();
        h.textContent = h.dataset.k === 'cmp' ? '⇄' : base + (h.dataset.k === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : ' ↕');
      });
      render();
    });
  });
  q.addEventListener('input', render);
  islandSel.addEventListener('change', render);
  wrap.querySelector('#clearCmp').addEventListener('click', () => { picked.clear(); renderCompare(); render(); });
  wrap.querySelector('#csv').addEventListener('click', () => {
    const head = 'Provinsi,Pulau,Ibu kota,Penduduk (ribu jiwa),Pangsa (%),Tahun,Kepadatan (jiwa/km2)\n';
    const body = rows().map((r) => [r.name, r.island, r.capital, r.pop, fmtID(r.share, 2).replace(',', '.'), r.year, r.density ?? ''].join(',')).join('\n');
    const blob = new Blob([head + body], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'statnusa-provinsi.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  const islCard = card('Penduduk menurut pulau (Semester I 2024)',
    `<div class="chart-slot"></div>${note('Register Dukcapil — total 282,48 juta jiwa. ' + src('S10'))}`);
  islCard.querySelector('.chart-slot').appendChild(hbarChart(
    D.ISLANDS.map((i) => ({ label: i.island, value: i.share, text: fmtID(i.share, 2) + '%' })), { decimals: 2, suffix: '%' }));
  wrap.querySelector('#islCard').appendChild(islCard);
  render();
  root.appendChild(wrap);
}

// ------------------------------------------------------------------- people
export function viewPeople(root) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `<h1>Manusia</h1>
    <p class="lede">Kesehatan, pendidikan, dan pekerjaan: manusia di balik angka-angka nasional.</p>`;
  const hdi = card('Indeks Pembangunan Manusia',
    `<div class="hdi-big"><span class="hdi-num">${fmtID(D.HDI[2024], 2)}</span><span class="hdi-cap">IPM 2024 — kategori tinggi. Naik 0,85% dari ${fmtID(D.HDI[2023], 2)} pada 2023, didorong perbaikan di keempat komponen. ${src('S8')}</span></div>
     <div class="chart-slot"></div>${note('Perbandingan IPM 2023–2024. ' + src('S8'))}`);
  hdi.querySelector('.chart-slot').appendChild(barChart([
    { x: '2023', y: D.HDI[2023] }, { x: '2024', y: D.HDI[2024] },
  ], { decimals: 2, label: 'IPM 2023 dan 2024' }));
  const comp = card('Empat komponen IPM 2024',
    `<ul class="facts">
      <li><b>${fmtID(D.HDI.lifeExpectancy[2024], 2)} tahun</b> — umur harapan hidup saat lahir (2023: ${fmtID(D.HDI.lifeExpectancy[2023], 2)})</li>
      <li><b>${fmtID(D.HDI.expectedSchooling[2024], 2)} tahun</b> — harapan lama sekolah (2023: ${fmtID(D.HDI.expectedSchooling[2023], 2)})</li>
      <li><b>${fmtID(D.HDI.meanSchooling[2024], 2)} tahun</b> — rata-rata lama sekolah</li>
      <li><b>Rp${fmtID(D.HDI.realExpenditure[2024], 2)} juta/tahun</b> — pengeluaran riil per kapita, naik Rp0,44 juta dari 2023</li>
    </ul>
    <h3>Jurang antarprovinsi</h3>
    <ul class="facts">
      <li><b>Tertinggi: ${D.HDI_EXTREMES_2024.high.prov} — ${fmtID(D.HDI_EXTREMES_2024.high.value, 2)}</b></li>
      <li><b>Terendah: ${D.HDI_EXTREMES_2024.low.prov} — ${fmtID(D.HDI_EXTREMES_2024.low.value, 2)}</b> (tumbuh 1,83% pada 2024, tertinggi nasional)</li>
    </ul>${note(src('S8') + ' ' + src('S9'))}`);
  const work = card('Dunia kerja, Agustus 2024',
    `<ul class="facts">
      <li><b>${fmtID(D.LABOUR.workingAgeAug2024, 2)} juta</b> penduduk usia kerja (15 tahun ke atas)</li>
      <li><b>${fmtID(D.LABOUR.labourForceAug2024, 1)} juta</b> angkatan kerja; TPAK ${fmtID(D.LABOUR.participationAug2024, 2)}% — tertinggi dalam belasan tahun</li>
      <li><b>${fmtID(D.UNEMPLOYED_AUG_2024, 2)} juta</b> penganggur (TPT ${fmtID(D.HEADLINE.unemploymentAug2024, 2)}%)</li>
      <li><b>17,32%</b> pengangguran usia muda (15–24 tahun) — hampir satu dari lima angkatan kerja muda</li>
    </ul>${note(src('S5'))}`);
  wrap.append(hdi, comp, work);
  root.appendChild(wrap);
}

// ------------------------------------------------------------------ sources
export function viewSources(root) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `<h1>Sumber &amp; metode</h1>
    <p class="lede">StatNusa bukan lembaga statistik. Situs ini menyusun ulang angka-angka
    yang sudah diterbitkan — terutama oleh Badan Pusat Statistik (BPS) — agar mudah
    dijelajahi. Angka tidak pernah diubah, dibulatkan ulang, atau ditebak.</p>`;
  const method = card('Cara situs ini bekerja',
    `<ul class="facts">
      <li><b>Satu angka, satu sumber.</b> Setiap kartu dan grafik mencantumkan kode sumber (S1–S14) yang merujuk ke daftar di bawah.</li>
      <li><b>Tahun selalu tercantum.</b> Bila dua tahun berbeda dipakai dalam satu tabel (halaman Daerah), tahun ditulis di tiap baris beserta alasannya.</li>
      <li><b>Dua angka nasional yang berbeda.</b> BPS memperkirakan 281,60 juta jiwa (pertengahan 2024); register Dukcapil mencatat 282,48 juta jiwa (Semester I 2024). Keduanya benar menurut metodenya masing-masing — situs ini memakai BPS sebagai angka utama dan menandai angka Dukcapil.</li>
      <li><b>Yang sengaja tidak ditampilkan.</b> Pertumbuhan ekonomi 2021 tidak dimuat karena rilis yang dirujuk tidak menyebutkannya. Situs ini tidak menebak angka yang hilang.</li>
      <li><b>Tanpa jaringan.</b> Semua data tersimpan di berkas situs sendiri; tidak ada permintaan ke server mana pun saat dibuka.</li>
    </ul>`);
  const list = card('Daftar sumber',
    `<ol class="sources">${D.SOURCES.map((s) => `<li><b>${s.id}</b> — ${s.text} <span class="sub">(${s.year})</span></li>`).join('')}</ol>
     <p class="note">Terakhir diperiksa: ${D.META.updated}. Bila BPS menerbitkan revisi, angka di sini mengikuti rilis yang tercantum — bukan revisi yang lebih baru.</p>`);
  wrap.append(method, list);
  root.appendChild(wrap);
}
