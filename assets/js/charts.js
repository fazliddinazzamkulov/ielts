/* SVG charts for Writing Task 1 (exam-like, clean) */
(function () {
  const COLORS = ['#0B0B0B', '#2F5BEA', '#9A9A95', '#E0791F', '#17803D'];
  const FONT = 'font-family="Arial, Helvetica, sans-serif"';
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function wrap(text, max) {
    const words = String(text).split(' '); const lines = []; let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; }
      else cur = (cur + ' ' + w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function textLines(x, y, lines, attrs = '', lh = 15) {
    const off = -((lines.length - 1) * lh) / 2;
    return `<text x="${x}" y="${y + off}" ${FONT} ${attrs}>` +
      lines.map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : lh}">${esc(l)}</tspan>`).join('') + '</text>';
  }
  function marker(kind, x, y, color) {
    if (kind === 1) return `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${color}"/>`;
    if (kind === 2) return `<path d="M${x} ${y - 5} L${x + 5} ${y + 4} L${x - 5} ${y + 4}Z" fill="${color}"/>`;
    if (kind === 3) return `<path d="M${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} L${x - 5} ${y}Z" fill="${color}"/>`;
    return `<circle cx="${x}" cy="${y}" r="4.2" fill="${color}"/>`;
  }
  function axes(W, H, L, R, T, B, yMax, yStep, yLabel) {
    const ph = H - T - B; let s = '';
    for (let v = 0; v <= yMax; v += yStep) {
      const y = T + ph - (v / yMax) * ph;
      s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="#E3E3E0"/>`;
      s += `<text x="${L - 10}" y="${y + 4}" text-anchor="end" font-size="14" fill="#444" ${FONT}>${v}</text>`;
    }
    s += `<line x1="${L}" x2="${L}" y1="${T}" y2="${T + ph}" stroke="#555"/>`;
    s += `<line x1="${L}" x2="${W - R}" y1="${T + ph}" y2="${T + ph}" stroke="#555"/>`;
    if (yLabel) s += `<text transform="translate(16 ${T + ph / 2}) rotate(-90)" text-anchor="middle" font-size="14" fill="#444" ${FONT}>${esc(yLabel)}</text>`;
    return s;
  }
  function legend(items, x, y) {
    return items.map((it, i) =>
      `<g transform="translate(${x} ${y + i * 24})"><rect width="14" height="14" y="-11" fill="${it.color}"/><text x="22" y="0" font-size="15" fill="#222" ${FONT}>${esc(it.name)}</text></g>`
    ).join('');
  }

  function line(d) {
    const W = 680, H = 380, L = 64, R = 140, T = 24, B = 46;
    const pw = W - L - R, ph = H - T - B;
    const xs = d.x.map((_, i) => L + (i / (d.x.length - 1)) * pw);
    const yv = (v) => T + ph - (v / d.yMax) * ph;
    let s = axes(W, H, L, R, T, B, d.yMax, d.yStep, d.yLabel);
    d.x.forEach((v, i) => { s += `<text x="${xs[i]}" y="${H - B + 24}" text-anchor="middle" font-size="14" fill="#444" ${FONT}>${v}</text>`; });
    const pIdx = d.projectedFrom ? d.x.indexOf(d.projectedFrom) : -1;
    if (pIdx >= 0) s += `<text x="${(xs[pIdx] + xs[xs.length - 1]) / 2}" y="${T + 12}" text-anchor="middle" font-size="11" fill="#777" ${FONT}>projected</text>`;
    d.series.forEach((se, si) => {
      const c = COLORS[si % COLORS.length];
      const pts = se.values.map((v, i) => [xs[i], yv(v)]);
      const solid = pIdx >= 0 ? pts.slice(0, pIdx + 1) : pts;
      s += `<polyline points="${solid.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
      if (pIdx >= 0) s += `<polyline points="${pts.slice(pIdx).map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="6 5"/>`;
      pts.forEach(p => { s += marker(si, p[0], p[1], c); });
    });
    s += legend(d.series.map((se, i) => ({ name: se.name, color: COLORS[i % COLORS.length] })), W - R + 22, T + 30);
    return `<svg class="wide" viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`;
  }

  function bar(d) {
    const W = 680, H = 380, L = 64, R = 110, T = 24, B = 50;
    const pw = W - L - R, ph = H - T - B;
    const n = d.categories.length, m = d.series.length;
    const gw = pw / n, bw = Math.min(34, (gw * 0.7) / m);
    let s = axes(W, H, L, R, T, B, d.yMax, d.yStep, d.yLabel);
    d.categories.forEach((c, ci) => {
      const gx = L + ci * gw + (gw - bw * m) / 2;
      d.series.forEach((se, si) => {
        const v = se.values[ci], h = (v / d.yMax) * ph;
        s += `<rect x="${gx + si * bw}" y="${T + ph - h}" width="${bw - 3}" height="${h}" fill="${COLORS[si % COLORS.length]}"/>`;
      });
      s += `<text x="${L + ci * gw + gw / 2}" y="${H - B + 24}" text-anchor="middle" font-size="14" fill="#333" ${FONT}>${esc(c)}</text>`;
    });
    s += legend(d.series.map((se, i) => ({ name: se.name, color: COLORS[i % COLORS.length] })), W - R + 24, T + 30);
    return `<svg class="wide" viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`;
  }

  function pie(d) {
    const PC = ['#0B0B0B', '#2F5BEA', '#9A9A95', '#E0791F', '#D6D6D2'];
    const r = 110, W = 600, H = 420; let s = '';
    d.pies.forEach((p, pi) => {
      const cx = 150 + pi * 300, cy = 135; let a0 = -Math.PI / 2;
      const total = p.values.reduce((a, b) => a + b, 0);
      p.values.forEach((v, i) => {
        const a1 = a0 + (v / total) * Math.PI * 2;
        const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const large = a1 - a0 > Math.PI ? 1 : 0;
        s += `<path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${large} 1 ${x1} ${y1}Z" fill="${PC[i]}" stroke="#fff" stroke-width="2"/>`;
        const am = (a0 + a1) / 2, lx = cx + r * 0.66 * Math.cos(am), ly = cy + r * 0.66 * Math.sin(am);
        s += `<text x="${lx}" y="${ly + 5}" text-anchor="middle" font-size="17" font-weight="700" fill="${i !== 4 ? '#fff' : '#111'}" ${FONT}>${v}%</text>`;
        a0 = a1;
      });
      s += `<text x="${cx}" y="${cy + r + 30}" text-anchor="middle" font-size="20" font-weight="700" fill="#111" ${FONT}>${esc(p.label)}</text>`;
    });
    d.categories.forEach((c, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      s += `<g transform="translate(${40 + col * 290} ${322 + row * 32})"><rect width="18" height="18" y="-15" fill="${PC[i]}" ${i === 4 ? 'stroke="#999"' : ''}/><text x="28" y="0" font-size="19" fill="#222" ${FONT}>${esc(c)}</text></g>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" style="max-width:600px">${s}</svg>`;
  }

  function table(d) {
    return `<table class="data-table"><thead><tr>${d.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>` +
      d.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
  }

  function process(d) {
    const bw = 138, bh = 70, gap = 36, per = 4, padX = 20, padY = 20;
    const W = padX * 2 + per * bw + (per - 1) * gap, rows = Math.ceil(d.steps.length / per);
    const H = padY * 2 + rows * bh + (rows - 1) * 54;
    const pos = d.steps.map((_, i) => {
      const r = Math.floor(i / per); let c = i % per; if (r % 2 === 1) c = per - 1 - c;
      return { x: padX + c * (bw + gap), y: padY + r * (bh + 54), r };
    });
    let s = `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#111"/></marker></defs>`;
    d.steps.forEach((st, i) => {
      const p = pos[i];
      if (i > 0) {
        const q = pos[i - 1];
        if (q.r === p.r) {
          const ltr = p.x > q.x;
          const x1 = ltr ? q.x + bw + 4 : q.x - 4, x2 = ltr ? p.x - 6 : p.x + bw + 6;
          s += `<line x1="${x1}" y1="${q.y + bh / 2}" x2="${x2}" y2="${p.y + bh / 2}" stroke="#111" stroke-width="1.6" marker-end="url(#ah)"/>`;
        } else {
          s += `<line x1="${q.x + bw / 2}" y1="${q.y + bh + 4}" x2="${p.x + bw / 2}" y2="${p.y - 6}" stroke="#111" stroke-width="1.6" marker-end="url(#ah)"/>`;
        }
      }
      s += `<rect x="${p.x}" y="${p.y}" width="${bw}" height="${bh}" rx="8" fill="#F5F5F3" stroke="#111" stroke-width="1.4"/>`;
      s += `<circle cx="${p.x + 14}" cy="${p.y + 14}" r="10" fill="#111"/><text x="${p.x + 14}" y="${p.y + 18}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" ${FONT}>${i + 1}</text>`;
      s += textLines(p.x + bw / 2 + 6, p.y + bh / 2 + 6, wrap(st, 15), 'text-anchor="middle" font-size="14" fill="#111"');
    });
    return `<svg class="wide" viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`;
  }

  function map(d) {
    const FILL = { river: '#B9D4F1', houses: '#D3D3CE', forest: '#BFD8AE', road: '#7A7A75', school: '#E7DDF3', farm: '#F2EACB', shop: '#FBD9B5', sport: '#CDE7E3', bridge: '#3D3D3A' };
    const MW = 300, MH = 220, gap = 40, W = MW * 2 + gap + 20, H = MH + 50;
    let s = '';
    d.maps.forEach((m, mi) => {
      const ox = 10 + mi * (MW + gap), oy = 34;
      s += `<text x="${ox + MW / 2}" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="#111" ${FONT}>${esc(m.label)}</text>`;
      s += `<rect x="${ox}" y="${oy}" width="${MW}" height="${MH}" fill="#FFFFFF" stroke="#111" stroke-width="1.2"/>`;
      m.features.forEach(f => {
        s += `<rect x="${ox + f.x}" y="${oy + f.y}" width="${f.w}" height="${f.h}" fill="${FILL[f.k] || '#ddd'}" ${f.k === 'road' || f.k === 'river' || f.k === 'bridge' ? '' : 'stroke="#555" stroke-width=".8"'}/>`;
      });
      m.features.forEach(f => {
        if (!f.t) return;
        if (f.k === 'river') { s += `<text transform="translate(${ox + f.x + f.w / 2 + 4} ${oy + 190}) rotate(-90)" font-size="11" fill="#1F4E8C" ${FONT}>${esc(f.t)}</text>`; return; }
        if (f.k === 'road') { s += `<text x="${ox + 30}" y="${oy + f.y + 11}" font-size="10" fill="#fff" ${FONT}>${esc(f.t)}</text>`; return; }
        s += textLines(ox + f.x + f.w / 2, oy + f.y + f.h / 2 + 4, wrap(f.t, 14), 'text-anchor="middle" font-size="11.5" fill="#111"', 13);
      });
      s += `<g transform="translate(${ox + MW - 16} ${oy + 20})"><path d="M0 -12 L5 4 L0 0 L-5 4Z" fill="#111"/><text y="16" text-anchor="middle" font-size="10" font-weight="700" ${FONT}>N</text></g>`;
    });
    return `<svg class="wide" viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`;
  }

  function render(task) {
    const d = task.data;
    switch (task.kind) {
      case 'line': return line(d);
      case 'bar': return bar(d);
      case 'pie': return pie(d);
      case 'table': return table(d);
      case 'process': return process(d);
      case 'map': return map(d);
    }
    return '';
  }

  /* Text version of the visual — sent to the AI examiner */
  function toText(task) {
    const d = task.data;
    switch (task.kind) {
      case 'line':
        return `Line graph. X axis: ${d.x.join(', ')}. Unit: ${d.unit}.` + (d.projectedFrom ? ` Values after ${d.projectedFrom} are projections.` : '') + '\n' +
          d.series.map(s => `${s.name}: ${s.values.join(', ')}`).join('\n');
      case 'bar':
        return `Bar chart (${d.yLabel}). Categories: ${d.categories.join(', ')}.\n` +
          d.series.map(s => `${s.name}: ${s.values.map((v, i) => d.categories[i] + ' ' + v).join('; ')}`).join('\n');
      case 'pie':
        return 'Pie charts (percentages).\n' + d.pies.map(p => `${p.label}: ` + p.values.map((v, i) => `${d.categories[i]} ${v}%`).join('; ')).join('\n');
      case 'table':
        return 'Table.\n' + [d.columns.join(' | ')].concat(d.rows.map(r => r.join(' | '))).join('\n');
      case 'process':
        return 'Process diagram, stages in order:\n' + d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
      case 'map':
        return 'Two maps.\n' + d.maps.map(m => `${m.label}: ` + m.features.filter(f => f.t).map(f => f.t + (f.k === 'river' ? ' (east side)' : '')).join(', ')).join('\n') +
          '\nLayout: houses in the north-west; the area in the north-east was forest in 2000 and new houses in 2025; main road runs west–east through the middle; the south was school + farmland in 2000, and a larger school, a supermarket and a sports centre in 2025. ' + (d.notes || '');
    }
    return '';
  }

  window.Charts = { render, toText };
})();
