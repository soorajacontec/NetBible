/* Net Bible device art: colourful SVG illustrations of network hardware with live, multi-colour animation
   (blinking port LEDs, Wi-Fi waves, packets running along cables, spinning fans, scanning radars).
   NBArt.svg(idOrKind, {still, label}) returns an <svg class="art"> string. NBArt.watch(root) pauses art that is off screen. */
window.NBArt = (() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LC = ['#22e36b', '#ffb020', '#3da5ff', '#ff5c7a', '#b07cff', '#22d3ee'];
  const G = '#22e36b', A = '#ffb020', BL = '#3da5ff', R = '#ff4d5e', V = '#b07cff', CY = '#22d3ee', P = '#ff5cb8';
  let uid = 0;
  const rnd = (a, b) => a + Math.random() * (b - a), f = n => +n.toFixed(2);

  function build(still) {
    const id = 'na' + (++uid), defs = []; let n = 0;
    const B = {
      still,
      g(c1, c2, v = 1) { const k = id + 'g' + (n++); defs.push(`<linearGradient id="${k}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`); return `url(#${k})` },
      rg(c1, c2) { const k = id + 'g' + (n++); defs.push(`<radialGradient id="${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`); return `url(#${k})` },
      rainbow() { const k = id + 'g' + (n++); defs.push(`<linearGradient id="${k}" x1="0" y1="0" x2="1" y2="0">${LC.map((c, i) => `<stop offset="${f(i / (LC.length - 1))}" stop-color="${c}"/>`).join('')}</linearGradient>`); return `url(#${k})` },
      defs: () => defs.join('')
    };
    return B;
  }
  /* ---------- primitives ---------- */
  const led = (x, y, c, o = {}) => `<circle class="led${o.s ? ' s' : ''}" cx="${f(x)}" cy="${f(y)}" r="${o.r || 1.8}" fill="${c}" style="animation-delay:-${f(o.dl ?? rnd(0, 2))}s;animation-duration:${f(o.d || rnd(.45, 1.5))}s"/>`;
  const halo = (x, y, c, r = 4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" opacity=".22"/>`;
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="JetBrains Mono,ui-monospace,monospace" font-size="${o.fs || 7}" font-weight="${o.w || 700}" fill="${o.c || '#e5e7eb'}" text-anchor="${o.a || 'start'}" letter-spacing=".4">${s}</text>`;
  const pc = () => Math.random() < .78 ? G : A;
  const cable = (d, c, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity=".35"/>`;
  const flow = (d, c, o = {}) => `<path class="flow" d="${d}" stroke="${c}" style="animation-delay:-${f(o.dl ?? rnd(0, 1))}s;animation-duration:${f(o.d || rnd(.7, 1.3))}s${o.rev ? ';animation-direction:reverse' : ''}"/>`;
  // a packet dot that rides along a path (SMIL), skipped in still art or reduced motion
  const pk = (B, d, c, o = {}) => { if (B.still || RM) return ''; const dl = f(o.dl ?? rnd(0, 2)), du = f((o.d || 2) * 1.6); return `<circle r="${o.r || 2.6}" fill="${c}" opacity="0"><animateMotion dur="${du}s" begin="-${dl}s" repeatCount="indefinite" path="${d}"${o.rev ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ''}/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="${du}s" begin="-${dl}s" repeatCount="indefinite"/></circle>` };
  const wire = (B, d, c, o = {}) => cable(d, c, o.w) + flow(d, c, o) + pk(B, d, c, o);
  function waves(cx, cy, dir = 'up', n = 3, r0 = 9, gap = 8, off = 0) {
    let s = ''; for (let i = 0; i < n; i++) {
      const r = r0 + i * gap, c = LC[(i + off) % LC.length]; let d;
      if (dir === 'up') d = `M${f(cx - r * .866)} ${f(cy - r * .5)}A${r} ${r} 0 0 1 ${f(cx + r * .866)} ${f(cy - r * .5)}`;
      else if (dir === 'down') d = `M${f(cx - r * .866)} ${f(cy + r * .5)}A${r} ${r} 0 0 0 ${f(cx + r * .866)} ${f(cy + r * .5)}`;
      else if (dir === 'right') d = `M${f(cx + r * .5)} ${f(cy - r * .866)}A${r} ${r} 0 0 1 ${f(cx + r * .5)} ${f(cy + r * .866)}`;
      else d = `M${f(cx - r * .5)} ${f(cy - r * .866)}A${r} ${r} 0 0 0 ${f(cx - r * .5)} ${f(cy + r * .866)}`;
      s += `<path class="wave" d="${d}" stroke="${c}" style="animation-delay:${f(i * .3)}s"/>`
    } return s
  }
  const floor = (w = 82, y = 112) => `<ellipse cx="100" cy="${y}" rx="${w}" ry="5" fill="#000" opacity=".16"/>`;
  function rack(B, y, h, c1, c2, x = 10, w = 180) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${B.g(c1, c2)}" stroke="#0007" stroke-width=".8"/><rect x="${x + 1}" y="${y + .8}" width="${w - 2}" height="2" rx="1" fill="#fff" opacity=".22"/>` +
      [x + 1.5, x + w - 7.5].map(ex => `<rect x="${ex}" y="${y + 2}" width="6" height="${h - 4}" rx="1" fill="#0004"/><circle cx="${ex + 3}" cy="${y + 5}" r="1.2" fill="#0007"/><circle cx="${ex + 3}" cy="${y + h - 5}" r="1.2" fill="#0007"/>`).join('')
  }
  function rj(x, y, lc) { return `<rect x="${f(x)}" y="${f(y)}" width="7" height="6" rx="1" fill="#0b0f15" stroke="#6b7685" stroke-width=".5"/><rect x="${f(x + 2)}" y="${f(y + 3.8)}" width="3" height="2" fill="#263241"/>` + led(x + 6, y - 1.3, lc || pc(), { r: 1.05 }) }
  function sfp(x, y, c = BL) { return `<rect x="${f(x)}" y="${f(y)}" width="9" height="5.5" rx=".8" fill="#11161d" stroke="#a5b0bd" stroke-width=".6"/>` + led(x + 4.5, y - 1.5, c, { r: 1.05 }) }
  const fan = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0f15" stroke="#4b5563" stroke-width=".8"/><g class="spin" style="transform-origin:${cx}px ${cy}px">${[0, 90, 180, 270].map(a => `<path d="M${cx} ${cy}q${f(r * .5)} -${f(r * .2)} ${f(r * .8)} ${f(r * .1)}" stroke="#94a3b8" stroke-width="${f(r * .32)}" stroke-linecap="round" fill="none" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${f(r * .22)}" fill="#64748b"/>`;
  function screen(B, x, y, w, h, o = {}) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#05080d" stroke="#334155" stroke-width=".6"/>`;
    if (o.label) s += txt(x + 3, y + h / 2 + 2.6, o.label, { c: o.c || CY, fs: o.fs || 6.5 });
    if (o.bars) { const n = o.bars; for (let i = 0; i < n; i++) { const bw = (w - 6) / n; s += `<rect class="eqb" x="${f(x + 3 + i * bw)}" y="${f(y + 2)}" width="${f(bw - 1.2)}" height="${f(h - 4)}" fill="${LC[i % LC.length]}" style="transform-origin:0 ${f(y + h - 2)}px;animation-delay:-${f(rnd(0, 1.2))}s;animation-duration:${f(rnd(.8, 1.6))}s"/>` } }
    return s
  }
  const ant = (x, y, a, len = 40, c = '#1f2937') => `<g transform="translate(${x},${y}) rotate(${a})"><rect x="-2.6" y="-${len}" width="5.2" height="${len}" rx="2.6" fill="${c}"/><rect x="-1" y="-${len - 2}" width="1.4" height="${len - 6}" rx=".7" fill="#fff" opacity=".18"/></g>`;
  const portRow = (x0, y, n, step) => Array.from({ length: n }, (_, i) => rj(x0 + i * step, y)).join('');
  function fanCables(B, xs, y, colors) { return xs.map((x, i) => { const dx = (x - 100) * .35; return wire(B, `M${x + 3.5} ${y}C${x + 3.5} ${y + 12} ${f(x + 3.5 + dx)} ${y + 10} ${f(x + 3.5 + dx)} 120`, colors[i % colors.length], { d: rnd(1.4, 2.4) }) }).join('') }

  /* ---------- devices ---------- */
  const K = {
    router(B, o) {
      const c1 = o.c1 || '#3b82f6', c2 = o.c2 || '#1e3a8a';
      let s = floor(84, 106) + ant(56, 64, -14) + ant(100, 62, 0, 44) + ant(144, 64, 14);
      s += waves(100, 18, 'up', 3, 8, 8);
      s += `<path d="M28 64h144l12 30H16z" fill="${B.g(c1, c2)}" stroke="#0006" stroke-width=".8"/><path d="M28 64h144l2 5H26z" fill="#fff" opacity=".28"/>`;
      s += [['PWR', G], ['WAN', BL], ['2.4', CY], ['5G', V], ['LAN', G], ['LAN', A], ['LAN', G]].map(([, c], i) => halo(48 + i * 17, 82, c, 3) + led(48 + i * 17, 82, c, { r: 1.9, s: i === 0 })).join('');
      if (o.cell) s += txt(30, 77, '5G', { c: '#fde68a', fs: 7 });
      s += fanCables(B, [56, 82, 108, 134], 94, [BL, G, A, P]);
      return s
    },
    switch(B, o) {
      const y = o.y ?? 44, h = 32;
      let s = floor(90, 112) + rack(B, y, h, o.c1 || '#3a4658', o.c2 || '#111827');
      s += txt(20, y + 12, o.label || 'SWITCH', { fs: 5.6, c: '#cbd5e1' }) + led(21, y + 22, G, { s: 1, r: 1.6 }) + led(27, y + 22, A, { r: 1.6 }) + led(33, y + 22, BL, { r: 1.6 });
      if (o.poe) s += `<path class="pulse" d="M40 ${y + 10}l-5 9h4l-2 8 7-11h-4l3-6z" fill="#fde047"/>`;
      const n = o.ports || 12, step = (o.sfp ? 112 : 128) / n;
      s += portRow(48, y + 7, n, step) + portRow(48, y + 19, n, step);
      if (o.sfp) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += sfp(164 + i * 11, y + 7 + j * 12, [BL, CY, V, G][i * 2 + j]);
      s += fanCables(B, [52, 70, 88, 106, 124, 142].slice(0, o.cables ?? 6), y + h, [BL, G, A, P, V, CY]);
      if (o.uplink) s += wire(B, `M174 ${y}C174 ${y - 14} 150 ${y - 18} 120 ${y - 30}`, CY, { d: 1.6 });
      return s
    },
    l3switch(B, o) { return K.switch(B, { ...o, c1: '#0f766e', c2: '#06302d', label: o.label || 'L3 SW', sfp: 1, uplink: 1 }) + `<g transform="translate(100,14)"><circle r="9" fill="#0f766e" stroke="#5eead4" stroke-width="1"/><path d="M-5 -2h8l-2-2.5M5 2h-8l2 2.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` },
    stack(B, o) {
      let s = floor(88, 112);
      [16, 46, 76].forEach((y, k) => { s += rack(B, y, 24, k === 0 ? '#475569' : '#334155', '#0f172a') + portRow(46, y + 5, 12, 9.8) + portRow(46, y + 14, 12, 9.8) + txt(19, y + 14, String(k + 1), { fs: 7 }) });
      s += wire(B, 'M190 28C200 28 200 58 190 58', CY, { w: 2.6 }) + wire(B, 'M190 58C200 58 200 88 190 88', V, { w: 2.6 }) + wire(B, 'M190 88C206 88 206 28 190 28', P, { w: 2.2 });
      if (o.label) s += txt(160, 13, o.label, { fs: 6.5, c: CY });
      return s
    },
    smallsw(B, o) {
      let s = floor(64, 98) + `<rect x="36" y="56" width="128" height="30" rx="4" fill="${B.g(o.c1 || '#9aa5b4', o.c2 || '#4b5563')}" stroke="#0006"/><rect x="37" y="57" width="126" height="2" rx="1" fill="#fff" opacity=".3"/>`;
      s += portRow(50, 70, 8, 13) + led(44, 68, G, { s: 1, r: 1.5 });
      s += fanCables(B, [50, 76, 102, 128], 86, [BL, G, P, A]);
      return s
    },
    hub(B) {
      let s = floor(64, 98) + `<rect x="36" y="56" width="128" height="30" rx="4" fill="${B.g('#d6c9a8', '#8f7f5a')}" stroke="#0006"/>` + txt(42, 66, 'HUB', { fs: 6, c: '#3f3a2a' });
      for (let i = 0; i < 8; i++) s += `<rect x="${50 + i * 13}" y="70" width="7" height="6" rx="1" fill="#0b0f15"/>` + led(56 + i * 13, 68.5, A, { r: 1.1, dl: 0, d: .6 });
      s += [50, 76, 102, 128].map(x => wire(B, `M${x + 3.5} 86C${x + 3.5} 98 ${f(x + 3.5 + (x - 100) * .3)} 100 ${f(x + 3.5 + (x - 100) * .3)} 120`, A, { dl: 0, d: 1 })).join('');
      return s
    },
    firewall(B, o) {
      let s = floor(90, 112) + rack(B, 62, 30, '#ef4444', '#7f1d1d');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x="${20 + c * 7 + (r % 2) * 3.5}" y="${66 + r * 6}" width="6" height="5" fill="#fca5a5" opacity="${.35 + .15 * ((r + c) % 2)}"/>`;
      s += `<path d="M58 68l9 3v6c0 5-4 8-9 10-5-2-9-5-9-10v-6z" fill="#fff" opacity=".9"/><path d="M54 77l3 3 5-6" stroke="#16a34a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      s += txt(72, 80, o.label || 'FIREWALL', { fs: 6 }) + portRow(118, 72, 7, 9.4);
      s += `<rect class="pulse" x="98" y="10" width="4" height="46" rx="2" fill="${B.g('#fb923c', '#ef4444')}"/>`;
      if (!B.still && !RM) {
        [[G, 0], [CY, .8], [G, 1.6], [BL, 2.4]].forEach(([c, d], i) => s += `<circle class="mv" cx="22" cy="${18 + i * 10}" r="3.2" fill="${c}" style="--dx:156px;animation-delay:-${d}s;animation-duration:3.2s"/>`);
        [[R, .4], [R, 2]].forEach(([c, d], i) => s += `<g class="mvb" style="--dx:68px;animation-delay:-${d}s;animation-duration:3.2s"><circle cx="22" cy="${23 + i * 20}" r="3.2" fill="${c}"/></g>`);
      }
      return s
    },
    ap(B, o) {
      let s = floor(62, 104) + waves(100, 52, 'up', 4, 10, 9);
      s += `<ellipse cx="100" cy="78" rx="62" ry="18" fill="${B.g('#e2e8f0', '#94a3b8')}"/><ellipse cx="100" cy="72" rx="62" ry="17" fill="${B.rg('#ffffff', '#cbd5e1')}" stroke="#94a3b8" stroke-width=".6"/>`;
      s += `<ellipse class="hue" cx="100" cy="72" rx="17" ry="4.6" fill="none" stroke="${B.rainbow()}" stroke-width="2.6"/>` + txt(100, 90, o.label || '', { a: 'middle', fs: 5.5, c: '#475569' });
      return s
    },
    mesh(B) {
      let s = floor(40, 104) + waves(74, 52, 'left', 3, 8, 8) + waves(126, 52, 'right', 3, 8, 8, 2);
      s += `<rect x="78" y="22" width="44" height="80" rx="18" fill="${B.g('#ffffff', '#cbd5e1')}" stroke="#94a3b8" stroke-width=".6"/><rect class="hue" x="92" y="88" width="16" height="3" rx="1.5" fill="${B.rainbow()}"/>`;
      return s
    },
    repeater(B) {
      let s = floor(40, 104) + waves(70, 60, 'left', 2, 8, 8, 4) + waves(130, 60, 'right', 3, 8, 8);
      s += `<rect x="72" y="32" width="56" height="64" rx="10" fill="${B.g('#ffffff', '#cbd5e1')}" stroke="#94a3b8" stroke-width=".6"/><rect x="84" y="96" width="5" height="10" fill="#9ca3af"/><rect x="111" y="96" width="5" height="10" fill="#9ca3af"/>`;
      s += [G, BL, CY].map((c, i) => halo(88 + i * 12, 46, c, 3) + led(88 + i * 12, 46, c)).join('') + `<path d="M90 64h20M90 70h20M90 76h20" stroke="#cbd5e1" stroke-width="2"/>`;
      return s
    },
    bridge(B) {
      let s = floor(80, 104) + wire(B, 'M10 70H66', BL, { d: 1.6 }) + wire(B, 'M134 70H190', V, { d: 1.6 }) + wire(B, 'M190 76H134', G, { d: 1.6, rev: 1 }) + wire(B, 'M66 76H10', A, { d: 1.6, rev: 1 });
      s += `<rect x="64" y="56" width="72" height="32" rx="4" fill="${B.g('#64748b', '#1e293b')}" stroke="#0006"/>` + txt(100, 66, 'BRIDGE', { a: 'middle', fs: 6 }) + rj(70, 72) + rj(123, 72);
      s += `<path d="M90 30h20M90 30l5-4M90 30l5 4M110 40H90M110 40l-5-4M110 40l-5 4" stroke="#94a3b8" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
      return s
    },
    gateway(B) {
      let s = floor(70, 104) + ant(70, 62, -10, 32) + ant(130, 62, 10, 32) + waves(70, 28, 'left', 2, 6, 7) + waves(130, 28, 'right', 2, 6, 7, 3);
      s += `<rect x="44" y="60" width="112" height="34" rx="6" fill="${B.g('#10b981', '#065f46')}" stroke="#0006"/><rect x="45" y="61" width="110" height="2" rx="1" fill="#fff" opacity=".3"/>`;
      s += [['ZIGBEE', A], ['BLE', BL], ['LoRa', P], ['IP', G]].map(([t, c], i) => `<rect x="${50 + i * 26}" y="70" width="23" height="9" rx="2" fill="${c}" opacity=".9"/>` + txt(61.5 + i * 26, 76.8, t, { a: 'middle', fs: 4.8, c: '#06121f' })).join('');
      s += [G, CY, A, V].map((c, i) => led(58 + i * 12, 87, c)).join('') + wire(B, 'M150 94C150 108 170 110 190 116', CY, { d: 1.8 });
      return s
    },
    modem(B, o) {
      let s = floor(36, 106) + `<rect x="78" y="16" width="44" height="86" rx="7" fill="${B.g('#f8fafc', '#94a3b8')}" stroke="#64748b" stroke-width=".6"/><rect x="80" y="18" width="8" height="82" rx="3" fill="#fff" opacity=".5"/>`;
      s += [['PWR', G], ['DS', BL], ['US', CY], ['ON', G], ['LAN', A]].map(([t, c], i) => halo(94, 30 + i * 12, c, 3) + led(94, 30 + i * 12, c, { s: i === 0 }) + txt(100, 32.4 + i * 12, t, { fs: 5, c: '#475569' })).join('');
      s += wire(B, `M100 102C100 112 70 112 40 120`, o.fiber ? '#fde047' : A, { d: 1.6 }) + wire(B, 'M110 102C110 112 140 112 170 120', BL, { d: 1.6 });
      return s
    },
    ont(B) {
      let s = floor(56, 100) + `<rect x="58" y="52" width="84" height="38" rx="6" fill="${B.g('#ffffff', '#cbd5e1')}" stroke="#94a3b8" stroke-width=".6"/>` + txt(66, 62, 'ONT', { fs: 6, c: '#334155' });
      s += [['PON', G], ['LOS', R], ['LAN', A], ['WiFi', BL]].map(([t, c], i) => led(70 + i * 16, 74, c, { s: t === 'LOS' }) + txt(70 + i * 16, 84, t, { a: 'middle', fs: 4.6, c: '#64748b' })).join('');
      s += cable('M10 71H58', '#facc15', 3.4) + flow('M10 71H58', '#fde047', { d: .6 }) + pk(B, 'M8 71H58', '#fff', { d: 1.1, r: 2 }) + pk(B, 'M8 71H58', '#fde047', { d: 1.1, r: 2, dl: .5 });
      s += wire(B, 'M142 71H192', BL, { d: 1.4 }) + txt(14, 64, 'FIBER', { fs: 5, c: '#ca8a04' });
      return s
    },
    lb(B, o) {
      let s = floor(90, 112) + rack(B, 80, 26, '#8b5cf6', '#3b0764') + txt(20, 96, o.label || 'LOAD BAL', { fs: 6 }) + portRow(110, 87, 7, 10);
      const ins = 'M10 40H70';
      s += wire(B, ins, '#e5e7eb', { d: 1 });
      [[22, G], [44, CY], [66, P]].forEach(([y, c]) => { const d = `M70 40C110 40 110 ${y} 150 ${y}`; s += wire(B, d, c, { d: 1.6 }) + `<rect x="152" y="${y - 7}" width="30" height="14" rx="2" fill="${B.g('#475569', '#1e293b')}"/>` + led(176, y, c, { r: 1.6 }) + `<path d="M156 ${y - 2}h14M156 ${y + 2}h14" stroke="#94a3b8" stroke-width="1"/>` });
      s += `<circle cx="70" cy="40" r="7" fill="#8b5cf6" stroke="#ddd6fe" stroke-width="1"/><path d="M66 40h8M71 37l3 3-3 3" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
      return s
    },
    ids(B, o) {
      let s = floor(90, 112) + rack(B, 60, 32, '#1f2937', '#030712') + `<circle cx="42" cy="76" r="12" fill="#03140a" stroke="#166534"/><circle cx="42" cy="76" r="7" fill="none" stroke="#166534" stroke-width=".6"/><path d="M30 76h24M42 64v24" stroke="#14532d" stroke-width=".5"/>`;
      s += `<g class="spin" style="transform-origin:42px 76px;animation-duration:2.4s"><path d="M42 76L54 76A12 12 0 0 0 50.5 67.5Z" fill="#22e36b" opacity=".55"/></g>` + led(48, 71, R, { r: 1.4, d: .7 });
      s += txt(60, 74, o.label || 'IDS / IPS', { fs: 6 }) + `<circle class="pulse" cx="66" cy="82" r="2.6" fill="${R}"/>` + txt(71, 84, 'ALERT', { fs: 4.8, c: '#fca5a5' }) + portRow(112, 70, 7, 9.8);
      s += wire(B, 'M10 26H190', BL, { d: 2.2 }) + wire(B, 'M100 26V58', V, { d: 1.2 }) + `<circle cx="100" cy="26" r="3" fill="${V}"/>`;
      return s
    },
    nic(B) {
      let s = floor(76, 104) + `<rect x="24" y="36" width="140" height="50" rx="3" fill="${B.g('#16a34a', '#14532d')}" stroke="#052e16"/>`;
      for (let i = 0; i < 18; i++) s += `<rect x="${46 + i * 5}" y="86" width="3.2" height="9" fill="#eab308"/>`;
      s += `<rect x="70" y="48" width="26" height="26" rx="2" fill="#0f172a"/>` + txt(83, 63, 'ETH', { a: 'middle', fs: 5.5, c: '#94a3b8' }) + `<path d="M34 46h20M34 52h28M110 46v30M118 44v32M126 46v28" stroke="#86efac" stroke-width=".6" opacity=".6"/>`;
      s += `<rect x="162" y="26" width="9" height="74" rx="1" fill="${B.g('#e5e7eb', '#9ca3af', 0)}"/>` + `<rect x="160" y="50" width="12" height="11" rx="1" fill="#0b0f15" stroke="#6b7685" stroke-width=".5"/>` + led(162, 47, G, { r: 1.2 }) + led(170, 47, A, { r: 1.2 });
      s += wire(B, 'M172 56C186 56 186 80 196 96', BL, { d: 1.4 });
      return s
    },
    server(B, o) {
      let s = floor(90, 112) + rack(B, 46, 46, '#4b5563', '#111827');
      for (let i = 0; i < 8; i++) { const x = 20 + i * 13; s += `<rect x="${x}" y="51" width="11" height="36" rx="1" fill="${B.g('#374151', '#1f2937')}" stroke="#0007" stroke-width=".5"/>` + led(x + 3, 55, i % 3 ? G : BL, { r: 1.2 }) + led(x + 8, 55, BL, { r: 1.2, d: rnd(.2, .5) }) + `<rect x="${x + 2}" y="62" width="7" height="20" rx=".5" fill="#0005"/>` }
      for (let i = 0; i < 9; i++) s += `<rect x="${128 + i * 5}" y="52" width="2.2" height="34" rx="1" fill="#0006"/>`;
      s += txt(128, 50, '', {}) + halo(178, 58, BL, 3.5) + led(178, 58, BL, { s: 1, r: 2 }) + (o.label ? `<rect x="126" y="64" width="54" height="12" rx="2" fill="#0b1220" stroke="#334155"/>` + txt(153, 72.6, o.label, { a: 'middle', fs: 6, c: CY }) : '');
      s += wire(B, 'M150 92C150 104 170 106 186 120', BL, { d: 1.6 }) + wire(B, 'M136 92C136 106 116 108 100 120', G, { d: 1.8 });
      return s
    },
    storage(B) {
      let s = floor(90, 112) + rack(B, 34, 60, '#334155', '#0f172a');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 22 + c * 40, y = 38 + r * 18; s += `<rect x="${x}" y="${y}" width="37" height="15" rx="1.5" fill="${B.g('#475569', '#1e293b')}" stroke="#0007" stroke-width=".5"/>` + led(x + 31, y + 5, G, { r: 1.2 }) + led(x + 31, y + 10, BL, { r: 1.2, d: rnd(.15, .4) }) + `<path d="M${x + 4} ${y + 5}h20M${x + 4} ${y + 9}h20" stroke="#0005" stroke-width="1.4"/>` }
      s += wire(B, 'M60 94C60 106 40 108 30 120', '#f97316', { d: 1.6 }) + wire(B, 'M140 94C140 106 160 108 170 120', '#f97316', { d: 1.6 });
      return s
    },
    nas(B) {
      let s = floor(40, 104) + `<rect x="68" y="18" width="64" height="84" rx="5" fill="${B.g('#374151', '#0b0f15')}" stroke="#0007"/>`;
      for (let i = 0; i < 4; i++) s += `<rect x="74" y="${24 + i * 15}" width="52" height="12" rx="1.5" fill="#1f2937" stroke="#4b5563" stroke-width=".5"/>` + led(120, 30 + i * 15, i % 2 ? G : BL, { r: 1.3 });
      s += halo(100, 94, BL, 4) + led(100, 94, BL, { s: 1, r: 2 }) + wire(B, 'M132 80C150 80 160 100 186 112', BL, { d: 1.6 });
      return s
    },
    chassis(B, o) {
      let s = floor(64, 112) + `<rect x="40" y="10" width="120" height="98" rx="3" fill="${B.g(o.c1 || '#374151', o.c2 || '#0b0f15')}" stroke="#0008"/>` + txt(46, 18.5, o.label || 'CHASSIS', { fs: 6, c: o.lc || CY });
      for (let i = 0; i < 5; i++) { const y = 22 + i * 14; s += `<rect x="44" y="${y}" width="112" height="12" rx="1" fill="#1f2937" stroke="#4b5563" stroke-width=".4"/>` + led(49, y + 6, i === 0 ? BL : G, { r: 1.2 }); for (let k = 0; k < 8; k++) s += i < 2 ? sfp(56 + k * 12, y + 3.5, LC[(k + i) % 6]) : `<rect x="${56 + k * 12}" y="${y + 3.5}" width="8" height="5" rx=".6" fill="#0b0f15"/>` + led(62 + k * 12, y + 2.5, pc(), { r: .9 }) }
      s += fan(64, 98, 6) + fan(84, 98, 6) + fan(104, 98, 6) + fan(124, 98, 6) + led(146, 98, G, { s: 1, r: 1.6 });
      s += wire(B, 'M160 30C176 30 180 20 196 18', CY, { d: 1.4 }) + wire(B, 'M160 44C178 44 184 54 196 60', P, { d: 1.6 }) + wire(B, 'M40 30C24 30 18 22 4 18', V, { d: 1.5, rev: 1 }) + wire(B, 'M40 44C24 44 16 56 4 60', A, { d: 1.7 });
      return s
    },
    appliance(B, o) {
      const c1 = o.c1 || '#1e40af', c2 = o.c2 || '#0b1a40';
      let s = floor(90, 112) + rack(B, 58, 30, c1, c2) + screen(B, 22, 64, 56, 18, { label: o.label || 'APPLIANCE', c: o.lc || CY, fs: (o.label || '').length > 8 ? 5.4 : 6.5 });
      s += `<g>${screen(B, 84, 64, 28, 18, { bars: 5 })}</g>` + portRow(120, 70, 6, 10) + led(118, 64, G, { s: 1, r: 1.2 });
      s += wire(B, 'M6 30C40 30 60 30 100 46', LC[(o.ci || 0) % 6], { d: 1.8 }) + wire(B, 'M100 46C140 30 160 30 194 30', LC[((o.ci || 0) + 2) % 6], { d: 1.8 }) + wire(B, 'M100 46V58', LC[((o.ci || 0) + 4) % 6], { d: .9 });
      if (o.glyph) s += `<g transform="translate(100,30)">${o.glyph}</g>`;
      return s
    },
    dwdm(B, o) {
      let s = floor(70, 112) + `<rect x="74" y="26" width="52" height="68" rx="3" fill="${B.g('#374151', '#0b0f15')}" stroke="#0008"/>` + txt(100, 36, o.label || 'DWDM', { a: 'middle', fs: 6, c: CY });
      [R, A, '#facc15', G, BL, V].forEach((c, i) => { const y = 30 + i * 12, d = `M4 ${y}C40 ${y} 50 60 74 60`; s += wire(B, d, c, { d: 1.6 + i * .1 }) });
      s += cable('M126 60H196', '#e5e7eb', 4) + [R, A, '#facc15', G, BL, V].map((c, i) => flow('M126 60H196', c, { dl: i * .16, d: 1 })).join('');
      s += [0, 1, 2].map(i => `<rect x="${82 + i * 13}" y="${48 + i * 10}" width="10" height="5" rx="1" fill="${LC[i * 2]}"/>`).join('');
      return s
    },
    tap(B) {
      let s = floor(60, 104) + wire(B, 'M6 50H80', BL, { d: 1.4 }) + wire(B, 'M120 50H194', BL, { d: 1.4 });
      s += `<rect x="78" y="38" width="44" height="26" rx="3" fill="${B.g('#64748b', '#1e293b')}" stroke="#0006"/>` + txt(100, 54, 'TAP', { a: 'middle', fs: 7 });
      s += wire(B, 'M92 64C92 84 60 86 50 104', V, { d: 1.4 }) + wire(B, 'M108 64C108 84 140 86 150 104', P, { d: 1.4 }) + `<rect x="36" y="100" width="28" height="12" rx="2" fill="#1e293b"/><rect x="136" y="100" width="28" height="12" rx="2" fill="#1e293b"/>`;
      return s
    },
    ptp(B) {
      const dish = (x, flip) => `<rect x="${x - 2}" y="50" width="4" height="58" fill="#64748b"/><g transform="translate(${x},44) scale(${flip ? -1 : 1},1)"><ellipse cx="6" cy="0" rx="6" ry="16" fill="${B.g('#f8fafc', '#94a3b8', 0)}" stroke="#64748b" stroke-width=".6"/><rect x="-6" y="-3" width="8" height="6" rx="1" fill="#475569"/></g>`;
      let s = floor(90, 110) + dish(30, 0) + dish(170, 1);
      [[-8, CY], [0, V], [8, P]].forEach(([dy, c], i) => s += wire(B, `M40 ${44 + dy}Q100 ${30 + dy} 160 ${44 + dy}`, c, { d: 1.4 + i * .2, w: 1.6, r: 2 }));
      return s
    },
    hotspot(B) {
      let s = floor(40, 100) + waves(100, 36, 'up', 3, 7, 7) + `<rect x="64" y="40" width="72" height="54" rx="12" fill="${B.g('#1f2937', '#030712')}" stroke="#4b5563"/>` + `<rect x="74" y="48" width="52" height="30" rx="3" fill="${B.g('#1d4ed8', '#7c3aed')}" class="hue"/>`;
      s += [0, 1, 2, 3].map(i => `<rect x="${80 + i * 5}" y="${70 - i * 4}" width="3" height="${4 + i * 4}" fill="#fff"/>`).join('') + txt(104, 66, '5G', { fs: 8 }) + led(100, 86, G);
      return s
    },
    tower(B) {
      let s = floor(40, 112) + `<path d="M100 14L76 110M100 14l24 96M84 78h32M88 60h24M92 42h16M84 78l28-18M88 60l20-18M80 94l36-16" stroke="#94a3b8" stroke-width="2" fill="none"/>`;
      s += [[-11, BL], [0, G], [11, V]].map(([dx, c]) => `<rect x="${96 + dx}" y="16" width="8" height="18" rx="1.5" fill="${B.g('#f8fafc', '#94a3b8')}"/>` + led(100 + dx, 20, c, { r: 1.2 })).join('') + halo(100, 12, R, 4) + led(100, 12, R, { d: 1.2, r: 2 });
      s += waves(86, 26, 'left', 4, 8, 9) + waves(114, 26, 'right', 4, 8, 9, 3);
      return s
    },
    sat(B) {
      let s = floor(40, 110) + `<path d="M84 108l12-30h8l12 30z" fill="#64748b"/><g transform="translate(100,72) rotate(-35)"><ellipse cx="0" cy="0" rx="34" ry="12" fill="${B.g('#f8fafc', '#94a3b8')}" stroke="#64748b"/><path d="M0 0L0 -26" stroke="#475569" stroke-width="2"/><circle cy="-27" r="3" fill="#334155"/></g>`;
      s += `<g class="pulse" transform="translate(166,20)"><rect x="-5" y="-5" width="10" height="10" fill="#cbd5e1"/><rect x="-24" y="-3" width="17" height="6" fill="${BL}"/><rect x="7" y="-3" width="17" height="6" fill="${BL}"/></g>`;
      [CY, V, A].forEach((c, i) => s += wire(B, `M${112 + i * 4} ${56 - i * 2}L${158 - i * 3} ${28 + i * 2}`, c, { d: 1.2 + i * .2, w: 1.5, r: 2, rev: i === 1 }));
      return s
    },
    cloud(B, o) {
      let s = floor(70, 112) + `<path d="M50 84a22 22 0 0 1 4-43a30 30 0 0 1 56-12a24 24 0 0 1 42 12a20 20 0 0 1-2 43z" fill="${B.g('#e0f2fe', '#7dd3fc')}" stroke="#0ea5e9" stroke-width="1"/>` + txt(100, 66, o.label || 'CLOUD', { a: 'middle', fs: 8, c: '#075985' });
      s += [[64, BL], [100, V], [136, G]].map(([x, c]) => wire(B, `M${x} 84V118`, c, { d: 1.2 }) + `<rect x="${x - 7}" y="104" width="14" height="9" rx="1.5" fill="#1e293b"/>` + led(x + 4, 108.5, c, { r: 1 })).join('');
      s += `<circle class="pulse" cx="100" cy="46" r="5" fill="${B.rainbow()}"/>`;
      return s
    },
    virtual(B, o) {
      let s = floor(70, 112);
      [[22, '#3b82f6'], [44, '#8b5cf6'], [66, '#14b8a6']].forEach(([y, c], i) => s += `<g transform="translate(0,${y})"><path d="M100 0l60 14-60 14-60-14z" fill="${c}" opacity=".26" stroke="${c}" stroke-width="1.4"/>${led(70, 14, LC[i * 2], { r: 1.6 })}${led(100, 8, LC[i * 2 + 1], { r: 1.6 })}${led(130, 14, LC[(i * 2 + 2) % 6], { r: 1.6 })}</g>`);
      s += wire(B, 'M70 36V80', CY, { d: 1.2 }) + wire(B, 'M130 36V80', P, { d: 1.4, rev: 1 }) + wire(B, 'M100 30V74', A, { d: 1.1 });
      s += txt(100, 16, o.label || 'VIRTUAL', { a: 'middle', fs: 7, c: '#64748b' });
      return s
    },
    pc(B, o) {
      let s = floor(80, 108) + `<rect x="30" y="16" width="108" height="70" rx="4" fill="#111827"/><rect x="35" y="21" width="98" height="58" rx="1.5" fill="${B.g('#1e3a8a', '#6d28d9')}"/>`;
      for (let i = 0; i < 6; i++) s += `<rect class="typ" x="40" y="${27 + i * 8}" width="${rnd(30, 80) | 0}" height="3" rx="1.5" fill="${LC[i % 6]}" style="animation-delay:-${f(rnd(0, 3))}s"/>`;
      s += `<path d="M74 86h20l4 16H70z" fill="#6b7280"/><rect x="62" y="100" width="44" height="4" rx="2" fill="#4b5563"/>`;
      if (!o.thin) s += `<rect x="148" y="26" width="34" height="78" rx="3" fill="${B.g('#374151', '#0b0f15')}"/>` + halo(165, 36, BL, 3) + led(165, 36, BL, { s: 1 }) + led(165, 44, A, { d: .3 }) + `<path d="M154 60h22M154 66h22M154 72h22" stroke="#0007" stroke-width="2"/>`;
      return s
    },
    monitor(B, o) {
      let s = floor(70, 108) + `<rect x="30" y="14" width="140" height="78" rx="4" fill="#111827"/><rect x="35" y="19" width="130" height="66" rx="1.5" fill="#05080d"/>` + txt(40, 27, o.label || 'DASHBOARD', { fs: 5.5, c: '#94a3b8' });
      for (let i = 0; i < 9; i++) s += `<rect class="eqb" x="${40 + i * 13}" y="34" width="9" height="46" rx="1" fill="${LC[i % 6]}" style="transform-origin:0 80px;animation-delay:-${f(rnd(0, 1.4))}s;animation-duration:${f(rnd(1, 2))}s"/>`;
      s += `<path d="M90 92h20l4 12H86z" fill="#6b7280"/>`;
      return s
    },
    laptop(B) {
      let s = floor(84, 108) + `<path d="M44 14h112v68H44z" fill="#111827"/><rect x="48" y="18" width="104" height="60" fill="#0b1220"/>`;
      for (let i = 0; i < 7; i++) s += `<rect x="50" y="${21 + i * 8}" width="100" height="6" fill="${LC[i % 6]}" opacity="${i % 2 ? .22 : .35}"/>` + `<rect class="typ" x="53" y="${22.5 + i * 8}" width="${rnd(40, 90) | 0}" height="3" rx="1" fill="${LC[i % 6]}" style="animation-delay:-${f(rnd(0, 3))}s"/>`;
      s += `<path d="M30 82h140l10 14H20z" fill="${B.g('#d1d5db', '#6b7280')}"/><rect x="88" y="86" width="24" height="4" rx="2" fill="#9ca3af"/>`;
      return s
    },
    phone(B) {
      let s = floor(36, 110) + waves(140, 30, 'right', 3, 6, 7) + `<rect x="76" y="10" width="48" height="98" rx="9" fill="#0b0f15" stroke="#475569"/><rect x="80" y="18" width="40" height="82" rx="4" fill="${B.g('#06b6d4', '#7c3aed')}" class="hue"/>`;
      s += [0, 1, 2, 3].map(i => `<rect x="${84 + i * 4}" y="${30 - i * 3}" width="2.6" height="${3 + i * 3}" fill="#fff"/>`).join('') + `<rect x="92" y="13" width="16" height="2.4" rx="1.2" fill="#334155"/>`;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${85 + c * 11}" y="${44 + r * 14}" width="8" height="8" rx="2.4" fill="${LC[(r * 3 + c) % 6]}" opacity=".95"/>`;
      return s
    },
    ipphone(B) {
      let s = floor(70, 108) + `<path d="M36 50h128l12 50H24z" fill="${B.g('#374151', '#0b0f15')}"/><rect x="28" y="42" width="30" height="58" rx="10" fill="#1f2937" stroke="#4b5563"/>`;
      s += `<rect x="72" y="54" width="64" height="22" rx="2" fill="${B.g('#bae6fd', '#38bdf8')}"/>` + txt(78, 64, 'EXT 2041', { fs: 5.5, c: '#082f49' }) + txt(78, 72, '● SIP OK', { fs: 5, c: '#166534' });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${80 + c * 14}" y="${80 + r * 6}" width="10" height="4" rx="1" fill="#6b7280"/>`;
      s += halo(152, 58, R, 3.5) + `<circle class="pulse" cx="152" cy="58" r="2.4" fill="${R}"/>` + wire(B, 'M164 96C178 100 184 108 196 116', BL, { d: 1.6 });
      return s
    },
    camera(B) {
      let s = floor(50, 110) + `<path class="pulse" d="M128 60L196 34V100z" fill="${B.g('#38bdf8', '#38bdf800', 0)}" opacity=".35"/>`;
      s += `<rect x="20" y="20" width="10" height="40" rx="2" fill="#94a3b8"/><path d="M30 38h24v8H30z" fill="#94a3b8"/>` + `<g transform="rotate(10 90 56)"><rect x="50" y="42" width="78" height="30" rx="10" fill="${B.g('#f8fafc', '#94a3b8')}" stroke="#64748b" stroke-width=".6"/><rect x="46" y="38" width="86" height="8" rx="4" fill="#e2e8f0"/><circle cx="124" cy="57" r="11" fill="#0b0f15"/><circle cx="124" cy="57" r="6" fill="${B.rg('#60a5fa', '#1e1b4b')}"/><circle cx="121" cy="54" r="1.8" fill="#fff" opacity=".8"/></g>`;
      s += halo(64, 54, R, 3.5) + led(64, 54, R, { d: 1.2 }) + wire(B, 'M25 60C25 90 60 100 80 120', BL, { d: 1.6 });
      return s
    },
    printer(B) {
      let s = floor(70, 108) + `<rect x="46" y="22" width="108" height="22" rx="3" fill="#d1d5db"/><rect x="36" y="40" width="128" height="50" rx="5" fill="${B.g('#f3f4f6', '#9ca3af')}" stroke="#6b7280" stroke-width=".6"/>`;
      s += `<rect x="60" y="80" width="80" height="6" rx="1" fill="#374151"/><g class="paper"><rect x="66" y="84" width="68" height="24" fill="#fff" stroke="#e5e7eb"/>${[0, 1, 2, 3].map(i => `<rect x="70" y="${88 + i * 4.6}" width="${60 - i * 8}" height="2.4" fill="${LC[i]}"/>`).join('')}</g>`;
      s += `<rect x="124" y="48" width="30" height="12" rx="2" fill="#0b1220"/>` + txt(128, 56, 'READY', { fs: 5, c: G }) + led(116, 54, G, { s: 1 });
      return s
    },
    sensor(B) {
      let s = floor(40, 100);
      if (!B.still && !RM) s += [0, 1, 2].map(i => `<circle class="ripple" cx="100" cy="66" r="20" fill="none" stroke="${LC[i * 2]}" stroke-width="2" style="animation-delay:${i * .6}s"/>`).join('');
      s += `<circle cx="100" cy="66" r="24" fill="${B.rg('#ffffff', '#cbd5e1')}" stroke="#94a3b8"/>` + halo(100, 66, G, 6) + led(100, 66, G, { r: 3, d: 1.4 }) + txt(100, 82, '23.4°C', { a: 'middle', fs: 6, c: '#334155' });
      return s
    },
    pos(B) {
      let s = floor(40, 108) + waves(140, 34, 'right', 3, 6, 6) + `<rect x="70" y="18" width="60" height="88" rx="8" fill="${B.g('#1f2937', '#030712')}"/><rect x="76" y="24" width="48" height="32" rx="2" fill="${B.g('#065f46', '#10b981')}"/>` + txt(100, 38, 'PAY', { a: 'middle', fs: 8 }) + txt(100, 49, '$24.90', { a: 'middle', fs: 6, c: '#d1fae5' });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${78 + c * 15}" y="${62 + r * 11}" width="12" height="8" rx="2" fill="${r === 2 && c === 2 ? G : r === 2 && c === 0 ? R : '#4b5563'}"/>`;
      s += `<rect class="pulse" x="88" y="2" width="28" height="18" rx="2" fill="${B.g('#3b82f6', '#9333ea', 0)}"/>`;
      return s
    },
    tv(B) {
      let s = floor(80, 108) + `<rect x="22" y="12" width="156" height="88" rx="4" fill="#0b0f15"/><rect class="hue" x="26" y="16" width="148" height="80" rx="2" fill="${B.g('#f97316', '#7c3aed', 0)}"/><path d="M90 44v26l22-13z" fill="#fff" opacity=".9"/><path d="M80 100h40l6 8H74z" fill="#4b5563"/>`;
      return s
    },
    pdu(B) {
      let s = floor(30, 116) + `<rect x="84" y="4" width="32" height="110" rx="3" fill="${B.g('#374151', '#0b0f15', 0)}" stroke="#0008"/><rect x="88" y="8" width="24" height="10" rx="1" fill="#05080d"/>` + txt(100, 15.5, '12.4A', { a: 'middle', fs: 5.4, c: '#f87171' });
      for (let i = 0; i < 8; i++) s += `<rect x="92" y="${22 + i * 11.5}" width="12" height="8" rx="1.5" fill="#111827" stroke="#4b5563" stroke-width=".5"/>` + led(108, 26 + i * 11.5, i === 5 ? R : G, { r: 1.2, s: 1 });
      s += [0, 2, 4, 6].map((i, k) => wire(B, `M92 ${26 + i * 11.5}C70 ${26 + i * 11.5} 60 ${40 + k * 10} 30 ${46 + k * 14}`, LC[k], { d: 1.4 })).join('');
      return s
    },
    patch(B) {
      let s = floor(90, 112) + rack(B, 30, 26, '#e5e7eb', '#9ca3af');
      for (let i = 0; i < 12; i++) s += `<rect x="${32 + i * 12}" y="40" width="7" height="6" rx="1" fill="#111827"/>` + txt(35.5 + i * 12, 37, String(i + 1), { a: 'middle', fs: 3.6, c: '#4b5563', w: 500 });
      [R, A, '#facc15', G, BL, V, P, CY, G, BL, A, R].forEach((c, i) => { const x = 35.5 + i * 12, d = `M${x} 46C${x} 70 ${f(x + (i % 2 ? 14 : -10))} 74 ${f(x + (i % 3 - 1) * 16)} 118`; s += `<path d="${d}" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` + flow(d, '#ffffff', { d: rnd(.8, 1.6) }) });
      return s
    },
    injector(B) {
      let s = floor(40, 100) + `<rect x="74" y="50" width="52" height="34" rx="5" fill="${B.g('#1f2937', '#030712')}"/><path class="pulse" d="M101 56l-8 12h6l-3 10 10-14h-6l4-8z" fill="#facc15"/>`;
      s += wire(B, 'M6 66H74', BL, { d: 1.4 }) + wire(B, 'M126 66H194', '#facc15', { d: 1.2 }) + flow('M126 66H194', BL, { dl: .5 }) + `<path d="M100 84v20" stroke="#111827" stroke-width="4"/>` + txt(160, 58, 'DATA+POWER', { a: 'middle', fs: 5, c: '#ca8a04' });
      return s
    },
    handheld(B) {
      let s = floor(36, 110) + `<rect x="68" y="10" width="64" height="98" rx="10" fill="${B.g('#facc15', '#a16207')}"/><rect x="76" y="20" width="48" height="44" rx="2" fill="#05080d"/>`;
      for (let i = 0; i < 8; i++) s += `<path d="M82 ${25 + i * 5}H118" stroke="${['#fb923c', '#f97316', '#4ade80', '#60a5fa', '#93c5fd', '#22c55e', '#d6a77a', '#92400e'][i]}" stroke-width="2.2"/>` + txt(79, 26.6 + i * 5, String(i + 1), { fs: 3.6, c: '#94a3b8', w: 500 });
      s += `<rect x="86" y="72" width="28" height="10" rx="3" fill="#166534"/>` + txt(100, 79, 'PASS', { a: 'middle', fs: 5.5 }) + `<circle cx="84" cy="94" r="5" fill="#1f2937"/><circle cx="116" cy="94" r="5" fill="#1f2937"/>` + led(100, 94, G, { r: 2 });
      return s
    },
    plc(B, o) {
      let s = floor(84, 112) + `<rect x="14" y="54" width="172" height="10" fill="#9ca3af"/>`;
      ['#16a34a', '#334155', '#334155', '#334155', '#0e7490', '#334155'].forEach((c, i) => { const x = 22 + i * 27; s += `<rect x="${x}" y="22" width="24" height="76" rx="2" fill="${B.g(i ? '#475569' : '#e5e7eb', i ? '#1e293b' : '#9ca3af')}" stroke="#0007"/><rect x="${x + 3}" y="28" width="18" height="10" rx="1" fill="${c}"/>`; for (let k = 0; k < 6; k++) s += led(x + 7 + (k % 2) * 10, 46 + (k >> 1) * 8, k % 3 ? G : A, { r: 1.4 }) });
      s += txt(40, 34.6, o.label || 'CPU', { a: 'middle', fs: 5, c: '#fff' });
      s += wire(B, 'M150 98C150 110 170 112 194 116', '#facc15', { d: 1.6 }) + wire(B, 'M44 98C44 110 24 112 6 116', CY, { d: 1.6 });
      return s
    },
    hsm(B) {
      let s = floor(90, 112) + rack(B, 54, 38, '#0f172a', '#020617') + `<rect x="22" y="60" width="50" height="26" rx="2" fill="#020617" stroke="#ca8a04" stroke-width=".8"/>`;
      s += `<g transform="translate(36,73)"><circle r="6" fill="none" stroke="#facc15" stroke-width="2.4"/><path d="M6 0h18M18 0v5M23 0v4" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/></g>`;
      s += txt(82, 71, 'HSM', { fs: 8, c: '#fde68a' }) + txt(82, 80, 'FIPS 140-3', { fs: 4.6, c: '#94a3b8' }) + `<circle class="pulse" cx="140" cy="72" r="5" fill="${G}"/>` + portRow(150, 70, 3, 10);
      s += `<g class="pulse" transform="translate(100,30)"><rect x="-9" y="-2" width="18" height="14" rx="2" fill="#facc15"/><path d="M-5 -2v-4a5 5 0 0 1 10 0v4" stroke="#facc15" stroke-width="2.6" fill="none"/></g>`;
      return s
    },
    mconv(B) {
      let s = floor(60, 100) + `<rect x="74" y="52" width="52" height="30" rx="4" fill="${B.g('#64748b', '#1e293b')}" stroke="#0006"/>` + txt(100, 62, 'MC', { a: 'middle', fs: 6 }) + led(88, 72, G) + led(100, 72, A) + led(112, 72, '#fde047');
      s += cable('M6 67H74', '#f97316', 3.4) + flow('M6 67H74', '#fde047', { d: .7 }) + pk(B, 'M6 67H74', '#fff', { d: 1, r: 2 }) + wire(B, 'M126 67H194', BL, { d: 1.2 });
      s += txt(26, 60, 'FIBER', { fs: 5, c: '#ea580c' }) + txt(160, 60, 'COPPER', { a: 'middle', fs: 5, c: '#2563eb' });
      return s
    }
  };

  // device id (animated or encyclopedia) -> [kind, options]
  const MAP = {
    vpn: ['appliance', { label: 'VPN GW', c1: '#15803d', c2: '#052e16', lc: '#22e36b', ci: 0 }], proxy: ['appliance', { label: 'WEB PROXY', c1: '#0f766e', c2: '#042f2e', ci: 5 }], wlc: ['appliance', { label: 'WLC', c1: '#0e7490', c2: '#083344', ci: 5 }], ont: ['ont'], nas: ['nas'], pbx: ['ipphone'], cdn: ['cloud', { label: 'CDN EDGE' }], cell: ['tower'], poe: ['switch', { poe: 1, label: 'PoE+' }],
    router: ['router'], switch: ['switch'], l3switch: ['l3switch'], hub: ['hub'], firewall: ['firewall'], ap: ['ap'], modem: ['modem'], lb: ['lb'], ids: ['ids'], repeater: ['repeater'], bridge: ['bridge'], gateway: ['gateway'], nic: ['nic'], server: ['server'],
    'c-router': ['router'], 'c-edge': ['appliance', { label: 'EDGE BGP', c1: '#1d4ed8', ci: 2 }], 'c-core': ['chassis', { label: 'CORE RTR' }], 'c-mpls': ['chassis', { label: 'MPLS PE', c1: '#4c1d95', c2: '#1e1b4b', lc: '#c4b5fd' }], 'c-l3sw': ['l3switch'], 'c-sdwan': ['appliance', { label: 'SD-WAN', c1: '#059669', c2: '#064e3b', lc: G, ci: 0 }], 'c-wanopt': ['appliance', { label: 'WAN-OPT', c1: '#0369a1', c2: '#082f49', ci: 5 }], 'c-csu': ['appliance', { label: 'CSU/DSU', c1: '#57534e', c2: '#1c1917', lc: A, ci: 1 }], 'c-rr': ['virtual', { label: 'BGP ROUTE REFLECTOR' }],
    'c-switch': ['switch'], 'c-unman': ['smallsw'], 'c-poesw': ['switch', { poe: 1, label: 'PoE+' }], 'c-stack': ['stack', { label: 'STACK' }], 'c-leaf': ['switch', { c1: '#1e3a8a', c2: '#0b1a40', label: 'LEAF', sfp: 1, uplink: 1, ports: 12 }], 'c-indsw': ['plc', { label: 'SW' }], 'c-hub': ['hub'], 'c-bridge': ['bridge'], 'c-repeater': ['repeater'], 'c-mconv': ['mconv'], 'c-taps': ['tap'], 'c-npb': ['appliance', { label: 'PKT BROKER', c1: '#7c2d12', c2: '#431407', lc: A, ci: 3 }],
    'c-ap': ['ap'], 'c-wlc': ['appliance', { label: 'WLC', c1: '#0e7490', c2: '#083344', ci: 5 }], 'c-mesh': ['mesh'], 'c-ext': ['repeater'], 'c-ptp': ['ptp'], 'c-cell': ['router', { cell: 1, c1: '#0891b2', c2: '#164e63' }], 'c-mifi': ['hotspot'], 'c-gnb': ['tower'], 'c-small': ['ap', { label: 'SMALL CELL' }], 'c-sat': ['sat'], 'c-lora': ['gateway'],
    'c-modem': ['modem'], 'c-ont': ['ont'], 'c-olt': ['chassis', { label: 'OLT', c1: '#14532d', c2: '#052e16', lc: G }], 'c-cmts': ['chassis', { label: 'CMTS', c1: '#7c2d12', c2: '#1c0a03', lc: A }], 'c-dslam': ['chassis', { label: 'DSLAM', c1: '#334155', c2: '#020617' }], 'c-bng': ['chassis', { label: 'BNG', c1: '#1e3a8a', c2: '#020617' }], 'c-cgnat': ['appliance', { label: 'CGNAT', c1: '#4338ca', c2: '#1e1b4b', ci: 4 }], 'c-dwdm': ['dwdm'], 'c-edfa': ['dwdm', { label: 'EDFA' }], 'c-ixp': ['stack', { label: 'IXP' }],
    'c-fw': ['firewall'], 'c-ngfw': ['firewall', { label: 'NGFW' }], 'c-utm': ['firewall', { label: 'UTM' }], 'c-waf': ['appliance', { label: 'WAF', c1: '#b91c1c', c2: '#450a0a', lc: '#fca5a5', ci: 3 }], 'c-ids': ['ids'], 'c-vpnc': ['appliance', { label: 'VPN', c1: '#15803d', c2: '#052e16', lc: G, ci: 0 }], 'c-proxy': ['appliance', { label: 'PROXY', c1: '#0f766e', c2: '#042f2e', ci: 5 }], 'c-nac': ['appliance', { label: 'NAC/RADIUS', c1: '#6d28d9', c2: '#2e1065', lc: '#c4b5fd', ci: 4 }], 'c-ddos': ['appliance', { label: 'DDoS SCRUB', c1: '#c2410c', c2: '#431407', lc: A, ci: 1 }], 'c-siem': ['monitor', { label: 'SIEM · EVENTS/S' }], 'c-mailgw': ['appliance', { label: 'MAIL GW', c1: '#1d4ed8', c2: '#172554', ci: 2 }], 'c-bastion': ['appliance', { label: 'BASTION', c1: '#3f3f46', c2: '#09090b', lc: G, ci: 0 }], 'c-hsm': ['hsm'], 'c-honey': ['appliance', { label: 'HONEYPOT', c1: '#ca8a04', c2: '#422006', lc: '#fde68a', ci: 1 }],
    'c-server': ['server'], 'c-dns': ['server', { label: 'DNS :53' }], 'c-dhcp': ['server', { label: 'DHCP :67' }], 'c-ntp': ['server', { label: 'NTP 12:00' }], 'c-dc': ['server', { label: 'LDAP/AD' }], 'c-nas': ['nas'], 'c-san': ['storage'], 'c-mail': ['server', { label: 'SMTP :25' }], 'c-pbx': ['server', { label: 'SIP PBX' }], 'c-sbc': ['appliance', { label: 'SBC', c1: '#be185d', c2: '#500724', lc: '#fbcfe8', ci: 3 }], 'c-hyper': ['server', { label: 'VMs x 24' }], 'c-print': ['server', { label: 'PRINT' }],
    'c-lb': ['lb'], 'c-adc': ['lb', { label: 'ADC' }], 'c-rproxy': ['appliance', { label: 'REV PROXY', c1: '#0f766e', c2: '#042f2e', ci: 5 }], 'c-cdn': ['cloud', { label: 'CDN EDGE' }], 'c-gslb': ['cloud', { label: 'GSLB · DNS' }], 'c-apigw': ['appliance', { label: 'API GW', c1: '#7e22ce', c2: '#3b0764', lc: '#e9d5ff', ci: 4 }],
    'c-pc': ['pc'], 'c-phone': ['phone'], 'c-nic': ['nic'], 'c-ipphone': ['ipphone'], 'c-cam': ['camera'], 'c-printer': ['printer'], 'c-iot': ['sensor'], 'c-plc': ['plc'], 'c-pos': ['pos'], 'c-thin': ['pc', { thin: 1 }], 'c-media': ['tv'],
    'c-console': ['appliance', { label: 'CONSOLE', c1: '#334155', c2: '#020617', lc: G, ci: 0 }], 'c-kvm': ['appliance', { label: 'KVM/IP', c1: '#1e40af', c2: '#0b1a40', ci: 2 }], 'c-pdu': ['pdu'], 'c-inj': ['injector'], 'c-panel': ['patch'], 'c-nms': ['monitor', { label: 'NMS · UPTIME' }], 'c-analyzer': ['laptop'], 'c-tester': ['handheld'],
    'c-vswitch': ['virtual', { label: 'vSWITCH' }], 'c-vrouter': ['virtual', { label: 'vROUTER / vFW' }], 'c-vpc': ['cloud', { label: 'VPC' }], 'c-natgw': ['cloud', { label: 'NAT GW' }], 'c-tgw': ['cloud', { label: 'TRANSIT GW' }], 'c-sg': ['cloud', { label: 'SEC GROUP' }], 'c-sdn': ['virtual', { label: 'SDN CONTROLLER' }], 'c-vtep': ['virtual', { label: 'VXLAN VTEP' }], 'c-k8s': ['virtual', { label: 'KUBERNETES' }]
  };

  function svg(id, o = {}) {
    const [kind, opt] = MAP[id] || (K[id] ? [id] : ['appliance', { label: String(id).replace(/^c-/, '').toUpperCase().slice(0, 9) }]);
    const B = build(!!o.still);
    let body = ''; try { body = K[kind](B, { ...(opt || {}), ...o }) } catch (e) { console.error('art', id, e) }
    return `<svg class="art${o.still ? ' still' : ''}" viewBox="0 0 200 120" role="img" aria-label="${o.alt || 'Illustration'}"><defs>${B.defs()}</defs>${body}</svg>`;
  }
  // pause off-screen art (CSS + SMIL) so dozens of illustrations stay cheap
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    const s = e.target; s.classList.toggle('paused', !e.isIntersecting);
    try { e.isIntersecting ? s.unpauseAnimations() : s.pauseAnimations() } catch (x) {}
  }), { rootMargin: '80px' }) : null;
  function watch(root) { if (!io || !root) return; root.querySelectorAll('svg.art:not([data-w])').forEach(s => { s.dataset.w = 1; io.observe(s) }) }
  return { svg, watch, kinds: Object.keys(K), has: id => !!MAP[id] };
})();
