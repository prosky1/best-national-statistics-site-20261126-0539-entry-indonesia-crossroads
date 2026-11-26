// Hand-rolled SVG charts. Every builder returns an SVG string with
// role="img", an aria-label and a <title> so the chart is readable
// without sight. No libraries, no network, no namespace attribute (inline SVG).

const TEAL = "#0c5b66";
const TEAL_DEEP = "#083f47";
const GOLD = "#c79a2b";
const BRICK = "#b3402a";
const GRID = "#e3d9c4";
const AXIS_TEXT = "#43554f";
const DONUT_PALETTE = ["#0c5b66", "#2a9d8f", "#c79a2b", "#7fb3a8", "#8a6d1f", "#5b7c8d", "#a3b18a", "#d9c07a"];

export function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function fmt(n, decimals = 0) {
  return Number(n).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function ticks(min, max, count = 4) {
  const out = [];
  for (let i = 0; i <= count; i += 1) out.push(min + ((max - min) * i) / count);
  return out;
}

function frame(width, height, ariaLabel, title) {
  return {
    open: `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(ariaLabel)}"><title>${esc(title)}</title>`,
    close: "</svg>",
  };
}

export function lineChart(points, opts = {}) {
  const width = opts.width || 560;
  const height = opts.height || 300;
  const decimals = opts.decimals ?? 0;
  const color = opts.color || TEAL;
  const pad = { top: 18, right: 16, bottom: 34, left: 52 };
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (opts.yMin !== undefined) min = opts.yMin;
  const span = max - min || 1;
  min -= span * 0.08;
  max += span * 0.12;
  const x = (i) => pad.left + (i * (width - pad.left - pad.right)) / Math.max(points.length - 1, 1);
  const y = (v) => pad.top + ((max - v) * (height - pad.top - pad.bottom)) / (max - min);
  const f = frame(width, height, opts.ariaLabel || opts.title || "Line chart", opts.title || "Line chart");
  let s = f.open;
  for (const t of ticks(min, max)) {
    const yy = y(t);
    s += `<line x1="${pad.left}" y1="${yy.toFixed(1)}" x2="${width - pad.right}" y2="${yy.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${pad.left - 7}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${AXIS_TEXT}">${fmt(t, decimals)}</text>`;
  }
  const line = points.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  s += `<polyline points="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.4" fill="${color}"/>`;
    const every = points.length > 8 ? 2 : 1;
    if (i % every === 0 || i === points.length - 1) {
      s += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${AXIS_TEXT}">${p.year}</text>`;
    }
  });
  const last = points[points.length - 1];
  const labelDecimals = opts.labelDecimals ?? decimals;
  s += `<text x="${x(points.length - 1).toFixed(1)}" y="${(y(last.value) - 10).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="bold" fill="${TEAL_DEEP}">${opts.prefix || ""}${fmt(last.value, labelDecimals)}</text>`;
  s += f.close;
  return s;
}

export function barChart(points, opts = {}) {
  const width = opts.width || 560;
  const height = opts.height || 300;
  const decimals = opts.decimals ?? 1;
  const pad = { top: 22, right: 14, bottom: 34, left: 46 };
  const values = points.map((p) => p.value);
  let min = Math.min(0, ...values);
  let max = Math.max(0, ...values);
  const span = max - min || 1;
  max += span * 0.14;
  if (min < 0) min -= span * 0.14;
  const plotW = width - pad.left - pad.right;
  const slot = plotW / points.length;
  const barW = Math.min(slot * 0.62, 44);
  const y = (v) => pad.top + ((max - v) * (height - pad.top - pad.bottom)) / (max - min);
  const zeroY = y(0);
  const f = frame(width, height, opts.ariaLabel || opts.title || "Bar chart", opts.title || "Bar chart");
  let s = f.open;
  for (const t of ticks(min, max)) {
    const yy = y(t);
    s += `<line x1="${pad.left}" y1="${yy.toFixed(1)}" x2="${width - pad.right}" y2="${yy.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${pad.left - 7}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${AXIS_TEXT}">${fmt(t, decimals)}</text>`;
  }
  s += `<line x1="${pad.left}" y1="${zeroY.toFixed(1)}" x2="${width - pad.right}" y2="${zeroY.toFixed(1)}" stroke="${AXIS_TEXT}" stroke-width="1.2"/>`;
  points.forEach((p, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const top = Math.min(y(p.value), zeroY);
    const h = Math.abs(y(p.value) - zeroY);
    const fill = p.value < 0 ? BRICK : (opts.color || TEAL);
    s += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="2" fill="${fill}"/>`;
    const labelY = p.value < 0 ? y(p.value) + 14 : y(p.value) - 5;
    s += `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="bold" fill="${TEAL_DEEP}">${fmt(p.value, opts.labelDecimals ?? decimals)}</text>`;
    const every = points.length > 8 ? 2 : 1;
    if (i % every === 0 || i === points.length - 1) {
      s += `<text x="${cx.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${AXIS_TEXT}">${p.year}</text>`;
    }
  });
  s += f.close;
  return s;
}

export function hBarChart(rows, opts = {}) {
  const width = opts.width || 560;
  const rowH = 34;
  const height = opts.height || rows.length * rowH + 46;
  const decimals = opts.decimals ?? 0;
  const pad = { top: 10, right: 56, bottom: 30, left: 168 };
  const max = Math.max(...rows.map((r) => r.value)) * 1.06;
  const x = (v) => pad.left + (v * (width - pad.left - pad.right)) / max;
  const f = frame(width, height, opts.ariaLabel || opts.title || "Bar chart", opts.title || "Bar chart");
  let s = f.open;
  for (const t of ticks(0, max)) {
    const xx = x(t);
    s += `<line x1="${xx.toFixed(1)}" y1="${pad.top}" x2="${xx.toFixed(1)}" y2="${height - pad.bottom}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${xx.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="${AXIS_TEXT}">${fmt(t, decimals)}</text>`;
  }
  rows.forEach((r, i) => {
    const yy = pad.top + i * rowH + 4;
    s += `<text x="${pad.left - 9}" y="${yy + 16}" text-anchor="end" font-size="12" fill="${AXIS_TEXT}">${esc(r.label)}</text>`;
    s += `<rect x="${pad.left}" y="${yy}" width="${Math.max(x(r.value) - pad.left, 2).toFixed(1)}" height="20" rx="3" fill="${opts.color || TEAL}"/>`;
    s += `<text x="${(x(r.value) + 7).toFixed(1)}" y="${yy + 15}" font-size="12.5" font-weight="bold" fill="${TEAL_DEEP}">${fmt(r.value, decimals)}</text>`;
  });
  s += f.close;
  return s;
}

export function donutChart(slices, opts = {}) {
  const size = opts.size || 300;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 8;
  const rInner = rOuter * 0.58;
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const f = frame(size, size, opts.ariaLabel || opts.title || "Donut chart", opts.title || "Donut chart");
  let s = f.open;
  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const frac = slice.value / total;
    const sweep = frac * Math.PI * 2;
    const a0 = angle;
    const a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    if (frac >= 0.999) {
      s += `<circle cx="${cx}" cy="${cy}" r="${((rOuter + rInner) / 2).toFixed(1)}" fill="none" stroke="${DONUT_PALETTE[i % DONUT_PALETTE.length]}" stroke-width="${(rOuter - rInner).toFixed(1)}"/>`;
    } else {
      s += `<path d="M ${p(rOuter, a0)} A ${rOuter} ${rOuter} 0 ${large} 1 ${p(rOuter, a1)} L ${p(rInner, a1)} A ${rInner} ${rInner} 0 ${large} 0 ${p(rInner, a0)} Z" fill="${DONUT_PALETTE[i % DONUT_PALETTE.length]}"/>`;
    }
  });
  if (opts.centerText) {
    s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="19" font-weight="bold" fill="${TEAL_DEEP}" font-family="Georgia, serif">${esc(opts.centerText)}</text>`;
    if (opts.centerSub) {
      s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11.5" fill="${AXIS_TEXT}">${esc(opts.centerSub)}</text>`;
    }
  }
  s += f.close;
  const legend = slices
    .map(
      (slice, i) =>
        `<li><span class="swatch" style="background:${DONUT_PALETTE[i % DONUT_PALETTE.length]}"></span>${esc(slice.label)} — <strong>${fmt(slice.value, opts.decimals ?? 1)}${opts.unit ? esc(opts.unit) : ""}</strong></li>`,
    )
    .join("");
  return `${s}<ul class="map-legend" aria-label="Chart legend">${legend}</ul>`;
}
