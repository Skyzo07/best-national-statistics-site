// StatNusa — charts.js
// Small hand-rolled SVG charts. No library, no network: every chart is drawn
// from the numbers in data.js into an inline <svg>. All charts scale to the
// width of their card and keep their labels readable on a 390px phone.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function fmtNum(n, decimals = 0) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// Line chart with labelled points. points: [{x: label, y: number}]
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 14, padT = 18, padB = 34;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min || 1;
  min -= span * 0.12; max += span * 0.12;
  const X = (i) => padL + (i * (w - padL - padR)) / Math.max(points.length - 1, 1);
  const Y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik garis' });
  svg.classList.add('chart');
  // gridlines + y labels (4 steps)
  for (let g = 0; g <= 3; g++) {
    const v = min + ((max - min) * g) / 3;
    const y = Y(v);
    svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: w - padR, y2: y, class: 'grid' }));
    const t = svgEl('text', { x: padL - 8, y: y + 4, class: 'axis', 'text-anchor': 'end' });
    t.textContent = fmtNum(v, opts.decimals ?? 0);
    svg.appendChild(t);
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: path, class: 'line', fill: 'none' }));
  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: X(i), cy: Y(p.y), r: 4.5, class: 'dot' }));
    // Edge labels anchor inward so they are never clipped by the svg edge.
    const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle';
    const lx = i === 0 ? X(i) + 6 : i === points.length - 1 ? X(i) - 6 : X(i);
    const t = svgEl('text', { x: lx, y: Y(p.y) - 10, class: 'val', 'text-anchor': anchor });
    t.textContent = fmtNum(p.y, opts.decimals ?? 0) + (opts.suffix || '');
    svg.appendChild(t);
    const xl = svgEl('text', { x: X(i), y: h - 10, class: 'axis', 'text-anchor': 'middle' });
    xl.textContent = p.x;
    svg.appendChild(xl);
  });
  return svg;
}

// Vertical bar chart. bars: [{x: label, y: number}]
export function barChart(bars, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 14, padT = 26, padB = 34;
  const values = bars.map((b) => b.y);
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const span = (hi - lo) || 1;
  const Y = (v) => padT + (1 - (v - lo) / span) * (h - padT - padB);
  const slot = (w - padL - padR) / bars.length;
  const bw = Math.min(54, slot * 0.62);
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik batang' });
  svg.classList.add('chart');
  svg.appendChild(svgEl('line', { x1: padL, y1: Y(0), x2: w - padR, y2: Y(0), class: 'grid' }));
  bars.forEach((b, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const yTop = Y(Math.max(b.y, 0));
    const yBot = Y(Math.min(b.y, 0));
    const rect = svgEl('rect', {
      x: x.toFixed(1), y: yTop.toFixed(1), width: bw.toFixed(1),
      height: Math.max(yBot - yTop, 2).toFixed(1),
      class: b.y < 0 ? 'bar-neg' : 'bar',
    });
    svg.appendChild(rect);
    const t = svgEl('text', { x: x + bw / 2, y: (b.y < 0 ? yBot + 16 : yTop - 8), class: 'val', 'text-anchor': 'middle' });
    t.textContent = fmtNum(b.y, opts.decimals ?? 0) + (opts.suffix || '');
    svg.appendChild(t);
    const xl = svgEl('text', { x: x + bw / 2, y: h - 10, class: 'axis', 'text-anchor': 'middle' });
    xl.textContent = b.x;
    svg.appendChild(xl);
  });
  return svg;
}

// Horizontal bar list — best for ranked items like provinces or islands.
export function hbarChart(rows, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'hbars';
  const max = Math.max(...rows.map((r) => r.value));
  rows.forEach((r) => {
    const row = document.createElement('div');
    row.className = 'hbar-row';
    const lab = document.createElement('div');
    lab.className = 'hbar-label';
    lab.textContent = r.label;
    const track = document.createElement('div');
    track.className = 'hbar-track';
    const fill = document.createElement('div');
    fill.className = 'hbar-fill' + (r.accent ? ' accent' : '');
    fill.style.width = `${Math.max((r.value / max) * 100, 2)}%`;
    track.appendChild(fill);
    const val = document.createElement('div');
    val.className = 'hbar-value';
    val.textContent = r.text ?? fmtNum(r.value, opts.decimals ?? 0) + (opts.suffix || '');
    row.append(lab, track, val);
    wrap.appendChild(row);
  });
  return wrap;
}

// Donut chart with a centre total and a legend list beside it.
export function donutChart(slices, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'donut-wrap';
  const size = 220, r = 84, cx = size / 2, cy = size / 2;
  const total = slices.reduce((a, s) => a + s.value, 0);
  const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts.label || 'Diagram lingkaran' });
  svg.classList.add('donut');
  let acc = 0;
  const palette = ['#0e7c6b', '#e8a13a', '#3f6fb5', '#7a5aa6', '#c65b4e', '#8a9ba8'];
  slices.forEach((s, i) => {
    const frac = s.value / total;
    const a0 = acc * Math.PI * 2 - Math.PI / 2;
    const a1 = (acc + frac) * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const d = `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
    const path = svgEl('path', { d, fill: palette[i % palette.length] });
    path.classList.add('slice');
    svg.appendChild(path);
  });
  const hole = svgEl('circle', { cx, cy, r: 52, class: 'donut-hole' });
  svg.appendChild(hole);
  const c1 = svgEl('text', { x: cx, y: cy - 4, class: 'donut-centre', 'text-anchor': 'middle' });
  c1.textContent = opts.centre || fmtNum(total, 0) + '%';
  svg.appendChild(c1);
  const c2 = svgEl('text', { x: cx, y: cy + 16, class: 'donut-sub', 'text-anchor': 'middle' });
  c2.textContent = opts.centreSub || 'dari PDB';
  svg.appendChild(c2);
  wrap.appendChild(svg);
  const legend = document.createElement('ul');
  legend.className = 'donut-legend';
  slices.forEach((s, i) => {
    const li = document.createElement('li');
    const sw = document.createElement('span');
    sw.className = 'swatch';
    sw.style.background = palette[i % palette.length];
    li.append(sw, document.createTextNode(` ${s.label} — ${fmtNum(s.value, 2)}%`));
    legend.appendChild(li);
  });
  wrap.appendChild(legend);
  return wrap;
}
