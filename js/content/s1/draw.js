// Secondary 1 drawing helpers. Re-exports the primary helpers (svg, T, INK, numberLine …).
import { svg, T, INK } from '../p6/draw.js';
export * from '../p6/draw.js';

// Points on a straight segment: pts = [{ x: 0..1 position, label, below? }]; optional brace notes.
export function segLine(pts, { width = 420, label = 'A line segment with labelled points', ticks = true, notes = [] } = {}) {
  const L = 24, R = width - 24, y = 40;
  const sx = p => L + p * (R - L);
  let g = `<path d="M${L} ${y} H${R}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  pts.forEach(p => {
    const x = sx(p.x);
    if (ticks) g += `<path d="M${x.toFixed(1)} ${y - 7} v14" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(x, p.below === false ? y - 14 : y + 28, p.label, { size: 17, font: 'Baloo 2, sans-serif', fill: p.color || INK });
  });
  notes.forEach(({ from, to, text, color = '#4b4fc9' }) => {
    const x1 = sx(from), x2 = sx(to);
    g += `<path d="M${x1} ${y - 10} v-8 H${x2} v8" fill="none" stroke="${color}" stroke-width="2"/>` + T((x1 + x2) / 2, y - 24, text, { size: 14, fill: color });
  });
  return svg(`0 ${notes.length ? -10 : 0} ${width} ${notes.length ? 86 : 76}`, g, label, `style="max-width:${width + 20}px"`);
}

// Flowchart: a row of boxes; a box can be { text, kind: 'io' | 'op' | 'test' }. Optional loop-back label.
export function flow(boxes, { label = 'Flowchart', loop = null, maxw = 640 } = {}) {
  const w = 104, gap = 26, H = 64;
  const W = boxes.length * w + (boxes.length - 1) * gap + 12;
  let g = '';
  boxes.forEach((b, i) => {
    const x = 6 + i * (w + gap), cx = x + w / 2;
    const fill = b.kind === 'io' ? '#ffc94a' : b.kind === 'test' ? '#e8e3ff' : '#cdeffd';
    if (b.kind === 'test') g += `<path d="M${cx} 8 L${x + w} ${H / 2 + 8} L${cx} ${H + 8} L${x} ${H / 2 + 8}Z" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>`;
    else g += `<rect x="${x}" y="14" width="${w}" height="${H - 12}" rx="${b.kind === 'io' ? 24 : 8}" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(cx, H / 2 + 14, b.text, { size: 14 });
    if (i < boxes.length - 1) g += `<path d="M${x + w + 3} ${H / 2 + 8} h${gap - 8} m-6 -6 l6 6 l-6 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (b.yes) g += T(x + w + gap / 2, H / 2 - 2, b.yes, { size: 12, fill: '#0b7a73' });
  });
  let h = H + 24;
  if (loop) {
    const [from, to, txt] = loop;
    const x1 = 6 + from * (w + gap) + w / 2, x2 = 6 + to * (w + gap) + w / 2;
    g += `<path d="M${x1} ${H + 8} V${H + 34} H${x2} V${H + 10}" fill="none" stroke="#d6453a" stroke-width="2.5"/><path d="M${x2 - 6} ${H + 18} L${x2} ${H + 10} L${x2 + 6} ${H + 18}" fill="none" stroke="#d6453a" stroke-width="2.5"/>` + T((x1 + x2) / 2, H + 50, txt, { size: 13, fill: '#d6453a' });
    h = H + 60;
  }
  return svg(`0 0 ${W} ${h}`, g, label, `style="max-width:${Math.min(maxw, W)}px"`);
}

// A strip of paper folded/cut on a number line is drawn with numberLine; this marks a crease.
export function crease(x, y1, y2) { return `<path d="M${x} ${y1} V${y2}" stroke="#d6453a" stroke-width="2.5" stroke-dasharray="6 5"/>`; }

// Small HTML table helper.
export const table = (head, rows, cls = 'tbl') => `<table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// Number line showing solution sets: ranges = [{ from, to, lo: 'open'|'closed'|null, hi: ..., color, text, lift }]
// (from/to may be ±Infinity for rays). Marks = [{ v, label, color }] are labels above the line at given values.
export function rangeLine(a, b, { ranges = [], marks = [], dots = [], step = 1, width = 460, label = 'Number line', maxw = 520 } = {}) {
  const L = 24, R = width - 30, y = 92, sx = v => L + (v - a) * (R - L) / (b - a);
  let g = `<path d="M${L - 10} ${y} H${R + 18}" stroke="${INK}" stroke-width="3"/><path d="M${R + 10} ${y - 7} l9 7 l-9 7" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  for (let v = a; v <= b + 1e-9; v += step) {
    const x = sx(v); g += `<path d="M${x} ${y - 7} v14" stroke="${INK}" stroke-width="2.5"/>` + T(x, y + 28, String(Math.round(v * 100) / 100).replace('-', '−'), { size: 15, fill: v === 0 ? '#0b7a73' : INK });
  }
  ranges.forEach(({ from, to, lo = 'open', hi = 'open', color = '#4b4fc9', lift = 0 }) => {
    const h = y - 30 - lift, x1 = sx(Math.max(from, a - 0.4)), x2 = sx(Math.min(to, b + 0.4));
    g += `<path d="M${x1} ${h} H${x2}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
    [[from, lo, x1], [to, hi, x2]].forEach(([v, kind, xx]) => {
      if (!isFinite(v) || !kind) return;
      g += `<path d="M${xx} ${h} V${y}" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="${xx}" cy="${h}" r="6" fill="${kind === 'closed' ? color : '#fff'}" stroke="${color}" stroke-width="2.5"/>`;
    });
  });
  dots.forEach(({ v, color = '#3dbb6b' }) => { g += `<circle cx="${sx(v)}" cy="${y}" r="6" fill="${color}" stroke="${INK}" stroke-width="1.5"/>`; });
  marks.forEach(({ v, label: t, color = '#7b61ff', lift = 0 }) => { g += T(sx(v), y - 42 - lift, t, { size: 15, fill: color }); });
  return svg(`0 0 ${width} 132`, g, label, `style="max-width:${maxw}px"`);
}

// Cube net: cells = [{ c, r, t, fill }] on a square grid (c = column, r = row).
export function cubeNet(cells, { s = 46, label = 'A net of six squares', maxw = 300 } = {}) {
  const W = Math.max(...cells.map(q => q.c)) + 1, H = Math.max(...cells.map(q => q.r)) + 1;
  let g = '';
  cells.forEach(({ c, r, t = '', fill = '#fff', size = 20 }) => {
    g += `<rect x="${4 + c * s}" y="${4 + r * s}" width="${s}" height="${s}" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>`;
    if (t !== '') g += T(4 + c * s + s / 2, 4 + r * s + s / 2 + 7, t, { size, font: 'Baloo 2, sans-serif' });
  });
  return svg(`0 0 ${W * s + 8} ${H * s + 8}`, g, label, `style="max-width:${Math.min(maxw, W * s + 8)}px"`);
}

// Several small nets side by side, labelled A, B, C, … (for multiple-choice questions).
export function netChoices(nets, { s = 22, label = 'Four nets labelled A to D', names = 'ABCDEFGH' } = {}) {
  let x = 6, g = '';
  const H = Math.max(...nets.map(n => Math.max(...n.map(q => q[1])) + 1)) * s;
  nets.forEach((n, i) => {
    const W = (Math.max(...n.map(q => q[0])) + 1) * s;
    g += T(x + W / 2, 18, names[i], { size: 16 });
    n.forEach(([c, r, fill]) => { g += `<rect x="${x + c * s}" y="${28 + r * s}" width="${s}" height="${s}" fill="${fill || '#fff'}" stroke="${INK}" stroke-width="2"/>`; });
    x += W + 30;
  });
  return svg(`0 0 ${x - 24} ${H + 34}`, g, label, `style="max-width:${Math.min(620, x)}px"`);
}

// Rays from a point O. rays: [{ deg, label, len }] in maths degrees (0 = right, anticlockwise).
// arcs: [{ from, to, label, r, color }] angle marks between two directions (going anticlockwise from `from` to `to`).
export function fan({ rays = [], arcs = [], O = 'O', R = 120, label = 'Rays from a point O', right = [], maxw = 360, pad = 34 } = {}) {
  const rad = d => d * Math.PI / 180;
  const pts = rays.map(q => [Math.cos(rad(q.deg)) * (q.len || R), -Math.sin(rad(q.deg)) * (q.len || R)]);
  const xs = [0, ...pts.map(p => p[0])], ys = [0, ...pts.map(p => p[1])];
  const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, W = Math.max(...xs) - x0 + pad, H = Math.max(...ys) - y0 + pad;
  let g = '';
  arcs.forEach(({ from, to, label: t = '', r = 32, color = '#7b61ff' }) => {
    let a1 = from, a2 = to; while (a2 < a1) a2 += 360;
    const p1 = [Math.cos(rad(a1)) * r, -Math.sin(rad(a1)) * r], p2 = [Math.cos(rad(a2)) * r, -Math.sin(rad(a2)) * r];
    g += `<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="2.5"/>`;
    if (t) { const m = rad((a1 + a2) / 2), rr = r + 16; g += T(Math.cos(m) * rr, -Math.sin(m) * rr + 5, t, { size: 13, fill: color }); }
  });
  right.forEach(([d1, d2]) => {
    const s = 12, u = [Math.cos(rad(d1)), -Math.sin(rad(d1))], v = [Math.cos(rad(d2)), -Math.sin(rad(d2))];
    g += `<path d="M${(u[0] * s).toFixed(1)} ${(u[1] * s).toFixed(1)} L${((u[0] + v[0]) * s).toFixed(1)} ${((u[1] + v[1]) * s).toFixed(1)} L${(v[0] * s).toFixed(1)} ${(v[1] * s).toFixed(1)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  });
  rays.forEach((q, i) => {
    const [x, y] = pts[i];
    g += `<path d="M0 0 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${q.color || INK}" stroke-width="2.5" stroke-linecap="round" ${q.dash ? 'stroke-dasharray="6 5"' : ''}/>`;
    if (q.label) g += T(x * (1 + 16 / (q.len || R)), y * (1 + 16 / (q.len || R)) + 5, q.label, { size: 15, fill: q.color || INK });
  });
  g += `<circle cx="0" cy="0" r="3.5" fill="${INK}"/>` + (O ? T(-12, 18, O, { size: 15 }) : '');
  return svg(`${x0.toFixed(0)} ${y0.toFixed(0)} ${W.toFixed(0)} ${H.toFixed(0)}`, g, label, `style="max-width:${maxw}px"`);
}

// Two parallel horizontal lines with a bent path between them.
// path: [[x, y, label, dx, dy], …] in px (y down, top line at y = 0, bottom line at y = h); marks: [{ at: [x, y], text }].
export function parallels({ w = 360, h = 150, top = ['A', 'M'], bottom = ['B', 'N'], path = [], path2 = [], marks = [], label = 'Two parallel lines with a bent path between them', maxw = 380 } = {}) {
  const ox = 30, oy = 26;
  let g = `<path d="M${ox} ${oy} H${ox + w}" stroke="${INK}" stroke-width="2.5"/><path d="M${ox} ${oy + h} H${ox + w}" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<path d="M${ox + w / 2 - 6} ${oy - 5} l8 5 l-8 5 M${ox + w / 2 - 6} ${oy + h - 5} l8 5 l-8 5" fill="none" stroke="${INK}" stroke-width="2"/>`;
  if (top[1]) g += T(ox + w + 14, oy + 5, top[1], { size: 15 });
  if (bottom[1]) g += T(ox + w + 14, oy + h + 5, bottom[1], { size: 15 });
  if (path.length) g += `<path d="M${path.map(p => `${ox + p[0]} ${oy + p[1]}`).join(' L')}" fill="none" stroke="#4b4fc9" stroke-width="2.5" stroke-linejoin="round"/>`;
  if (path2.length) g += `<path d="M${path2.map(p => `${ox + p[0]} ${oy + p[1]}`).join(' L')}" fill="none" stroke="#d6453a" stroke-width="2.5" stroke-dasharray="7 5" stroke-linejoin="round"/>`;
  [...path, ...path2].forEach(([x, y, t, dx = 0, dy = 0]) => { g += `<circle cx="${ox + x}" cy="${oy + y}" r="3.5" fill="${INK}"/>` + (t ? T(ox + x + dx, oy + y + dy + 5, t, { size: 15 }) : ''); });
  marks.forEach(({ at: [x, y], text, color = '#d6453a' }) => { g += T(ox + x, oy + y + 5, text, { size: 13, fill: color }); });
  return svg(`0 0 ${w + ox + 34} ${h + oy + 30}`, g, label, `style="max-width:${maxw}px"`);
}
