// NusaData — small SVG chart builders. No libraries: each function takes a
// series and returns an SVG string the page drops into the document.

const TEAL = '#0e6b5c';
const AMBER = '#d98e1a';
const GREY = '#c9c2ab';

function svgOpen(w, h, label) {
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// A line chart for a yearly series. `years` is [2020..2024], `values` numbers.
export function lineChart(years, values, opts = {}) {
  const w = 640, h = 260, padL = 52, padR = 14, padT = 14, padB = 30;
  const all = opts.second ? [...values, ...opts.second] : values;
  const min = Math.min(...all), max = Math.max(...all);
  const span = (max - min) || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (h - padT - padB);
  const fmtV = opts.format || ((v) => String(v));
  let out = svgOpen(w, h, opts.label || 'Line chart');
  // gridlines + y labels (4 ticks)
  for (let t = 0; t <= 3; t++) {
    const v = lo + ((hi - lo) * t) / 3;
    const yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e5e0cf" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#6b7a74">${fmtV(Math.round(v * 10) / 10)}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${pts}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if (opts.second) {
    const pts2 = opts.second.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    out += `<polyline points="${pts2}" fill="none" stroke="${AMBER}" stroke-width="2.5" stroke-linejoin="round"/>`;
    opts.second.forEach((v, i) => {
      out += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="${AMBER}" stroke-width="2"/>`;
    });
  }
  values.forEach((v, i) => {
    out += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${AMBER}" stroke="#fff" stroke-width="1.5"/>`;
    out += `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14201d">${fmtV(v)}</text>`;
    out += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11.5" fill="#6b7a74">${years[i]}</text>`;
  });
  return out + '</svg>';
}

// A horizontal bar chart for labelled shares (sectors, age groups, provinces).
export function barChart(rows, opts = {}) {
  const w = 640, rowH = 34, padL = 190, padR = 64, padT = 6;
  const h = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const fmtV = opts.format || ((v) => `${v}%`);
  let out = svgOpen(w, h, opts.label || 'Bar chart');
  rows.forEach((r, i) => {
    const yTop = padT + i * rowH;
    const barW = Math.max(2, ((w - padL - padR) * r.value) / max);
    const color = i === 0 && opts.highlightFirst ? AMBER : TEAL;
    out += `<text x="${padL - 10}" y="${yTop + 20}" text-anchor="end" font-size="13" fill="#14201d">${r.label}</text>`;
    out += `<rect x="${padL}" y="${yTop + 6}" width="${barW}" height="18" rx="4" fill="${color}"/>`;
    out += `<text x="${padL + barW + 8}" y="${yTop + 20}" font-size="12.5" font-weight="700" fill="#14201d">${fmtV(r.value)}</text>`;
  });
  return out + '</svg>';
}

// A vertical bar chart for a yearly series (used where bars read better).
export function columnChart(years, values, opts = {}) {
  const w = 640, h = 260, padL = 52, padR = 14, padT = 22, padB = 30;
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const span = (max - min) || 1;
  const slot = (w - padL - padR) / years.length;
  const barW = Math.min(64, slot * 0.6);
  const y = (v) => padT + ((max - v) / span) * (h - padT - padB);
  const fmtV = opts.format || ((v) => String(v));
  let out = svgOpen(w, h, opts.label || 'Column chart');
  const zeroY = y(0);
  out += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="#14201d" stroke-width="1"/>`;
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(v, 0)), bot = y(Math.min(v, 0));
    const color = v < 0 ? '#b3372e' : (opts.color || TEAL);
    out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    const labelY = v < 0 ? (bot + 16).toFixed(1) : (top - 6).toFixed(1);
    out += `<text x="${cx}" y="${labelY}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14201d">${fmtV(v)}</text>`;
    out += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11.5" fill="#6b7a74">${years[i]}</text>`;
  });
  return out + '</svg>';
}

export { GREY };
