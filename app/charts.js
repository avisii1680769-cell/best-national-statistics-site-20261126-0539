function svgOpen(width, height, label) {
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">`;
}

function niceMax(values) {
  const top = Math.max(...values);
  if (top <= 5) return 5;
  if (top <= 10) return 10;
  if (top <= 50) return 50;
  if (top <= 100) return 100;
  if (top <= 500) return 500;
  if (top <= 1000) return 1000;
  return Math.ceil(top / 1000) * 1000;
}

export function barChart(rows, valueKey, labelKey, colour) {
  const width = 640, height = 300, pad = 44, bottom = 34;
  const max = niceMax(rows.map((r) => r[valueKey]));
  const step = (width - pad * 2) / rows.length;
  const barW = Math.min(42, step * 0.62);
  let bars = "";
  rows.forEach((row, i) => {
    const x = pad + i * step + (step - barW) / 2;
    const h = ((height - pad - bottom) * row[valueKey]) / max;
    const y = height - bottom - h;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${colour}" rx="3"></rect>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-family="Arial, sans-serif" fill="#16212e">${row[valueKey]}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 14}" text-anchor="middle" font-size="11" font-family="Arial, sans-serif" fill="#5b6b7d">${row[labelKey]}</text>`;
  });
  return svgOpen(width, height, "Bar chart") + `<line x1="${pad}" y1="${height - bottom}" x2="${width - pad}" y2="${height - bottom}" stroke="#94a3b8" stroke-width="1"></line>` + bars + "</svg>";
}

export function lineChart(rows, valueKey, labelKey, colour) {
  const width = 640, height = 300, pad = 48, bottom = 34;
  const values = rows.map((r) => r[valueKey]);
  const dataMin = Math.min(...values);
  const dataMax = Math.max(...values);
  const rangePad = (dataMax - dataMin) * 0.25 || 1;
  const max = dataMax + rangePad;
  const min = dataMin - rangePad;
  const span = max - min || 1;
  const step = (width - pad * 2) / (rows.length - 1);
  const point = (i, value) => {
    const x = pad + i * step;
    const y = height - bottom - ((value - min) / span) * (height - pad - bottom);
    return [x, y];
  };
  const path = rows.map((r, i) => {
    const [x, y] = point(i, r[valueKey]);
    return (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
  }).join(" ");
  let dots = "";
  rows.forEach((r, i) => {
    const [x, y] = point(i, r[valueKey]);
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${colour}"></circle>`;
    dots += `<text x="${x.toFixed(1)}" y="${(y - 9).toFixed(1)}" text-anchor="middle" font-size="11" font-family="Arial, sans-serif" fill="#16212e">${r[valueKey]}</text>`;
    dots += `<text x="${x.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" font-family="Arial, sans-serif" fill="#5b6b7d">${r[labelKey]}</text>`;
  });
  return svgOpen(width, height, "Line chart") +
    `<line x1="${pad}" y1="14" x2="${pad}" y2="${height - bottom}" stroke="#cbd5e1"></line>` +
    `<line x1="${pad}" y1="${height - bottom}" x2="${width - pad}" y2="${height - bottom}" stroke="#94a3b8"></line>` +
    `<path d="${path}" fill="none" stroke="${colour}" stroke-width="3"></path>` + dots + "</svg>";
}

export function donutChart(rows, valueKey, labelKey) {
  const colours = ["#b4232a", "#0f766e", "#b7791f", "#1d4ed8", "#7c3aed", "#475569"];
  const total = rows.reduce((sum, r) => sum + r[valueKey], 0);
  let offset = 25;
  let slices = "";
  let legend = "";
  rows.forEach((row, i) => {
    const frac = row[valueKey] / total;
    const dash = frac * 100;
    slices += `<circle cx="90" cy="90" r="64" fill="none" stroke="${colours[i % colours.length]}" stroke-width="30" stroke-dasharray="${dash.toFixed(1)} ${100 - dash.toFixed(1)}" stroke-dashoffset="${offset}"></circle>`;
    offset -= dash;
    legend += `<div><span style="display:inline-block;width:12px;height:12px;background:${colours[i % colours.length]};border-radius:3px;margin-right:6px"></span>${row[labelKey]}: <strong>${row[valueKey]}%</strong></div>`;
  });
  const svg = svgOpen(180, 180, "Donut chart") + slices + `<text x="90" y="86" text-anchor="middle" font-size="13" font-family="Arial, sans-serif" fill="#5b6b7d">Total</text><text x="90" y="104" text-anchor="middle" font-size="16" font-weight="bold" font-family="Arial, sans-serif" fill="#16212e">100%</text></svg>`;
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">${svg}<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.9">${legend}</div></div>`;
}
