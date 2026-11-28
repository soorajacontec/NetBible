/* Net Bible seasonal theme.
   Picks a season (or holiday) from today's date, tints the chrome, shows a greeting on Home
   and drifts a few particles (snow, petals, fireflies, leaves, bats, confetti) over the page.
   Settings live in localStorage nb_season = {mode:'auto'|'off'|<id>, fx:true, south:false}. */
(() => {
  const KEY = 'nb_season';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = () => { try { return Object.assign({ mode: 'auto', fx: true, south: false }, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (e) { return { mode: 'auto', fx: true, south: false } } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) {} };
  let S = load();

  const svg = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    snow: svg('<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>'),
    flower: svg('<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 6 10.5 3 12 3s2 3 0 6.5M14.5 12C18 10 21 10.5 21 12s-3 2-6.5 0M12 14.5c2 3.5 1.5 6.5 0 6.5s-2-3 0-6.5M9.5 12C6 14 3 13.5 3 12s3-2 6.5 0"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    leaf: svg('<path d="M5 19C5 10 10 4 20 4c0 10-6 15-15 15Z"/><path d="M5 19 14 10"/>'),
    pumpkin: svg('<path d="M12 7c-5 0-8 3-8 7s3 6 8 6 8-2 8-6-3-7-8-7Z"/><path d="M12 7v13M12 7c0-2 1-3 3-4"/>'),
    tree: svg('<path d="M12 2 6 10h3l-4 6h14l-4-6h3Z"/><path d="M12 16v5"/>'),
    spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    off: svg('<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>')
  };

  // c = accent, c2 = second tone, p = particle kind, g = greeting lines for Home
  const TH = {
    winter: { n: 'Winter', ic: 'snow', c: '#5aa9ff', c2: '#b8dcff', p: 'snow', g: ['Winter mode: links are cool, latency is low.', 'Cold outside, hot standby inside. Stay warm and keep studying.', 'Snow day? Perfect weather for subnetting.'] },
    spring: { n: 'Spring', ic: 'flower', c: '#e86aa6', c2: '#8fd16a', p: 'petal', g: ['Spring has sprung, and so has a fresh DHCP lease.', 'New season, new VLANs. Time to bloom.', 'Spring cleaning: tidy your ACLs and prune old routes.'] },
    summer: { n: 'Summer', ic: 'sun', c: '#f2a20c', c2: '#ffd75e', p: 'firefly', g: ['Summer mode: keep your switches cool and your uptime hot.', 'Long days, long TTLs. Make the most of it.', 'Sunny skies and zero packet loss.'] },
    autumn: { n: 'Autumn', ic: 'leaf', c: '#e0681a', c2: '#c9a227', p: 'leaf', g: ['Autumn mode: let old routes fall like leaves.', 'Leaves are dropping, packets are not.', 'Cosy season. Grab a warm drink and a subnet drill.'] },
    halloween: { n: 'Halloween', ic: 'pumpkin', c: '#ff7a1a', c2: '#9b5de5', p: 'bat', g: ['Happy Halloween! Beware of rogue DHCP servers.', 'Spooky season: a man-in-the-middle could be lurking.', 'Trick or treat? Treat your network to port security.'] },
    holidays: { n: 'Holidays', ic: 'tree', c: '#e23d3d', c2: '#22a55a', p: 'snow', g: ['Happy holidays! May your packets always find their way home.', 'Season’s greetings from every node on the network.', 'Deck the halls with fiber cables.'] },
    newyear: { n: 'New Year', ic: 'spark', c: '#e8b520', c2: '#7c5cff', p: 'confetti', g: ['Happy New Year! New goals, new certifications.', 'Fresh year, fresh lease. Let’s pass that exam.', 'Countdown complete: link is up for the new year.'] }
  };
  const ORDER = ['winter', 'spring', 'summer', 'autumn', 'halloween', 'holidays', 'newyear'];

  function autoId(d = new Date()) {
    const m = d.getMonth() + 1, day = d.getDate();
    if ((m === 12 && day >= 27) || (m === 1 && day <= 3)) return 'newyear';
    if (m === 12 && day <= 26) return 'holidays';
    if (m === 10 && day >= 24) return 'halloween';
    const north = m <= 2 || m === 12 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
    if (!S.south) return north;
    return { winter: 'summer', summer: 'winter', spring: 'autumn', autumn: 'spring' }[north];
  }
  const curId = () => S.mode === 'off' ? null : S.mode === 'auto' ? autoId() : S.mode;

  // ---------- styles ----------
  const css = document.createElement('style');
  css.textContent = `
:root{--sea:transparent;--sea2:transparent}
html[data-season] header.top::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;background:linear-gradient(90deg,var(--sea),var(--sea2),var(--sea));background-size:200% 100%;animation:seaSlide 8s linear infinite;pointer-events:none}
html[data-season] body{background-image:radial-gradient(900px 500px at 100% 0,color-mix(in srgb,var(--sea) 9%,transparent),transparent 70%),radial-gradient(700px 500px at 0 100%,color-mix(in srgb,var(--sea2) 7%,transparent),transparent 70%);background-attachment:fixed}
@keyframes seaSlide{to{background-position:200% 0}}
#seasonBtn{color:var(--sea,currentColor)}
html:not([data-season]) #seasonBtn{color:var(--muted)}
#seaFx{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:30}
.seaPop{position:fixed;z-index:65;width:min(300px,calc(100vw - 24px));padding:14px;border-radius:18px;background:var(--panel);border:1px solid var(--line);box-shadow:0 20px 60px #0004;animation:pop .2s}
.seaPop h4{margin:0 0 2px;font:700 15px var(--fh)}
.seaPop .seaSub{margin:0 0 10px;color:var(--muted);font-size:13px}
.seaGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.seaOpt{display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 4px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font:600 12px var(--fh);cursor:pointer}
.seaOpt:hover{border-color:var(--sw,var(--blue))}
.seaOpt svg{color:var(--sw,var(--muted))}
.seaOpt.on{border-color:var(--sw,var(--blue));box-shadow:inset 0 0 0 1px var(--sw,var(--blue));background:color-mix(in srgb,var(--sw,var(--blue)) 12%,var(--panel))}
.seaRow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;font-size:13px}
.seaRow label{display:flex;align-items:center;gap:8px;cursor:pointer}
.seaRow input{accent-color:var(--sea,var(--blue));width:16px;height:16px}
#seaGreet{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;margin:0 0 12px;padding:6px 12px 6px 8px;border-radius:999px;font:600 13px var(--fh);color:var(--ink);background:color-mix(in srgb,var(--sea) 14%,var(--panel));border:1px solid color-mix(in srgb,var(--sea) 45%,var(--line))}
#seaGreet svg{color:var(--sea);width:18px;height:18px;flex:none}
@media print{#seaFx,#seaGreet{display:none!important}}
@media (prefers-reduced-motion:reduce){html[data-season] header.top::after{animation:none}}`;
  document.head.appendChild(css);

  // ---------- top-bar button + popover ----------
  const top = document.querySelector('.top-r');
  const btn = document.createElement('button');
  btn.id = 'seasonBtn'; btn.className = 'ib'; btn.setAttribute('aria-label', 'Seasonal theme'); btn.title = 'Seasonal theme';
  const themeBtn = document.getElementById('themeBtn');
  top && (themeBtn ? top.insertBefore(btn, themeBtn) : top.prepend(btn));
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; document.removeEventListener('pointerdown', outside, true) } }
  function outside(e) { if (pop && !pop.contains(e.target) && !btn.contains(e.target)) closePop() }
  function openPop() {
    closePop();
    const a = autoId();
    pop = document.createElement('div'); pop.className = 'seaPop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Seasonal theme');
    const opt = (id, label, ic, col) => `<button class="seaOpt${S.mode === id ? ' on' : ''}" data-sm="${id}" style="${col ? '--sw:' + col : ''}">${IC[ic]}${label}</button>`;
    pop.innerHTML = `<h4>Seasonal theme</h4><p class="seaSub">Auto follows the calendar. Today that is <b>${TH[a].n}</b>.</p>
      <div class="seaGrid">${opt('auto', 'Auto', TH[a].ic, TH[a].c)}${ORDER.map(k => opt(k, TH[k].n, TH[k].ic, TH[k].c)).join('')}${opt('off', 'Off', 'off')}</div>
      <div class="seaRow"><label><input type="checkbox" id="seaFxChk" ${S.fx ? 'checked' : ''} ${RM ? 'disabled' : ''}>Falling effects${RM ? ' (reduced motion is on)' : ''}</label></div>
      <div class="seaRow"><label><input type="checkbox" id="seaSouth" ${S.south ? 'checked' : ''}>Southern hemisphere</label></div>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect();
    pop.style.top = (r.bottom + 8) + 'px';
    pop.style.left = Math.max(12, Math.min(r.right - pop.offsetWidth, innerWidth - pop.offsetWidth - 12)) + 'px';
    pop.querySelectorAll('[data-sm]').forEach(b => b.onclick = () => { S.mode = b.dataset.sm; save(S); apply(); openPop() });
    pop.querySelector('#seaFxChk').onchange = e => { S.fx = e.target.checked; save(S); apply() };
    pop.querySelector('#seaSouth').onchange = e => { S.south = e.target.checked; save(S); apply(); openPop() };
    setTimeout(() => document.addEventListener('pointerdown', outside, true));
  }
  btn.onclick = () => pop ? closePop() : openPop();
  addEventListener('keydown', e => { if (e.key === 'Escape') closePop() });
  addEventListener('resize', closePop);

  // ---------- home greeting ----------
  function greet(id) {
    let g = document.getElementById('seaGreet');
    const h1 = document.querySelector('[data-view="home"] .hero h1');
    if (!id || !h1) { g && g.remove(); return }
    if (!g) { g = document.createElement('div'); g.id = 'seaGreet'; h1.parentNode.insertBefore(g, h1) }
    const t = TH[id], day = Math.floor(Date.now() / 864e5);
    g.innerHTML = IC[t.ic] + '<span>' + t.g[day % t.g.length] + '</span>';
  }

  // ---------- particles ----------
  let cv = null, cx = null, parts = [], raf = 0, kind = null, last = 0, W = 0, H = 0, DPR = 1;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dark = () => document.documentElement.dataset.theme === 'dark';
  const PAL = {
    petal: ['#f7a8c8', '#f48fb8', '#ffd1e3', '#e86aa6'],
    leaf: ['#e0681a', '#c9461b', '#d99a1e', '#a8461a', '#e8b13a'],
    confetti: ['#e8b520', '#7c5cff', '#ff5d8f', '#2ec4b6', '#4c8dff', '#ff8a1f'],
    bat: ['#3b2a4d', '#2b1f38'],
    holidays: ['#e23d3d', '#22a55a', '#e8b520']
  };
  function make(init) {
    const p = { x: rnd(0, W), y: init ? rnd(0, H) : -20, r: rnd(0, 6.28), vr: rnd(-1, 1), ph: rnd(0, 6.28) };
    switch (kind) {
      case 'snow': Object.assign(p, { s: rnd(1.2, 3.4), vy: rnd(18, 45), vx: rnd(-8, 8) }); break;
      case 'petal': Object.assign(p, { s: rnd(4, 7), vy: rnd(22, 40), vx: rnd(10, 28), c: PAL.petal[Math.random() * 4 | 0] }); break;
      case 'leaf': Object.assign(p, { s: rnd(7, 12), vy: rnd(28, 52), vx: rnd(-10, 14), c: PAL.leaf[Math.random() * 5 | 0], vr: rnd(-1.6, 1.6) }); break;
      case 'firefly': Object.assign(p, { y: init ? rnd(0, H) : H + 10, s: rnd(1.5, 3), vy: -rnd(6, 16), vx: rnd(-6, 6) }); break;
      case 'bat': Object.assign(p, { x: init ? rnd(0, W) : -30, y: rnd(40, H * 0.6), s: rnd(8, 14), vx: rnd(40, 80), vy: rnd(-6, 6), c: PAL.bat[Math.random() * 2 | 0] }); break;
      case 'confetti': Object.assign(p, { s: rnd(4, 7), vy: rnd(40, 75), vx: rnd(-14, 14), c: PAL.confetti[Math.random() * 6 | 0], vr: rnd(-4, 4) }); break;
    }
    return p;
  }
  function draw(p, t) {
    const c = cx;
    switch (kind) {
      case 'snow': {
        c.globalAlpha = .7; c.fillStyle = hol ? (p.s > 2.8 ? PAL.holidays[(p.ph * 10 | 0) % 3] : (dark() ? '#fff' : '#9cc3f0')) : (dark() ? '#ffffff' : '#9cc3f0');
        c.beginPath(); c.arc(p.x, p.y, p.s, 0, 6.28); c.fill(); break;
      }
      case 'petal': c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.globalAlpha = .8; c.fillStyle = p.c; c.beginPath(); c.ellipse(0, 0, p.s, p.s * .55, 0, 0, 6.28); c.fill(); c.restore(); break;
      case 'leaf': {
        c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, Math.cos(t * 1.5 + p.ph) * .35 + .75); c.globalAlpha = .85; c.fillStyle = p.c; const s = p.s;
        c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * .9, s, 0); c.quadraticCurveTo(0, s * .9, -s, 0); c.fill();
        c.strokeStyle = '#0003'; c.lineWidth = 1; c.beginPath(); c.moveTo(-s, 0); c.lineTo(s, 0); c.stroke(); c.restore(); break;
      }
      case 'firefly': {
        const a = (Math.sin(t * 2 + p.ph) + 1) / 2; c.globalAlpha = .25 + a * .6;
        const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s * 4); g.addColorStop(0, dark() ? '#fff3a0' : '#f2a20c'); g.addColorStop(1, '#f2a20c00');
        c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, p.s * 4, 0, 6.28); c.fill(); break;
      }
      case 'bat': {
        const f = Math.sin(t * 14 + p.ph) * .6, s = p.s; c.save(); c.translate(p.x, p.y); c.globalAlpha = .75; c.fillStyle = dark() ? '#b9a6d8' : p.c;
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-s * .6, -s * (.4 + f), -s * 1.4, -s * f * .8); c.quadraticCurveTo(-s * .8, s * .1, -s * .5, s * .25); c.quadraticCurveTo(0, s * .05, 0, s * .35);
        c.quadraticCurveTo(0, s * .05, s * .5, s * .25); c.quadraticCurveTo(s * .8, s * .1, s * 1.4, -s * f * .8); c.quadraticCurveTo(s * .6, -s * (.4 + f), 0, 0); c.fill(); c.restore(); break;
      }
      case 'confetti': c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, Math.cos(t * 4 + p.ph)); c.globalAlpha = .85; c.fillStyle = p.c; c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c.restore(); break;
    }
  }
  let hol = false;
  function size() { if (!cv) return; DPR = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0) }
  function count() { const base = { snow: 70, petal: 28, leaf: 22, firefly: 26, bat: 6, confetti: 45 }[kind] || 20; return Math.round(base * Math.min(1, (W * H) / (1400 * 900)) + base * .25) }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; const t = now / 1000;
    cx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const sway = kind === 'bat' ? Math.sin(t * 2 + p.ph) * 12 : Math.sin(t * .8 + p.ph) * (kind === 'snow' ? 14 : 22);
      p.x += (p.vx + sway * (kind === 'firefly' ? .4 : .5)) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      const gone = kind === 'firefly' ? p.y < -20 : kind === 'bat' ? p.x > W + 40 : p.y > H + 20;
      if (gone || p.x < -60 || p.x > W + 60 && kind !== 'bat') parts[i] = make(false);
      draw(parts[i], t);
    }
    cx.globalAlpha = 1;
  }
  function stopFx() { cancelAnimationFrame(raf); raf = 0; last = 0; if (cv) { cv.remove(); cv = null; cx = null } parts = [] }
  function startFx(k, isHol) {
    if (RM || !S.fx || !k) return stopFx();
    if (kind === k && hol === isHol && cv) return;
    stopFx(); kind = k; hol = isHol;
    cv = document.createElement('canvas'); cv.id = 'seaFx'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); cx = cv.getContext('2d'); size();
    parts = Array.from({ length: count() }, () => make(true));
    if (!document.hidden) raf = requestAnimationFrame(tick);
  }
  addEventListener('resize', () => { if (cv) { size(); const n = count(); while (parts.length < n) parts.push(make(true)); parts.length = n } });
  document.addEventListener('visibilitychange', () => { if (!cv) return; if (document.hidden) { cancelAnimationFrame(raf); raf = 0 } else if (!raf) { last = 0; raf = requestAnimationFrame(tick) } });

  // ---------- apply ----------
  function apply() {
    const id = curId(), R = document.documentElement;
    if (id && TH[id]) {
      const t = TH[id]; R.dataset.season = id; R.style.setProperty('--sea', t.c); R.style.setProperty('--sea2', t.c2);
      btn.innerHTML = IC[t.ic]; btn.title = 'Seasonal theme: ' + t.n + (S.mode === 'auto' ? ' (auto)' : '');
      startFx(t.p, id === 'holidays');
    } else {
      delete R.dataset.season; R.style.removeProperty('--sea'); R.style.removeProperty('--sea2');
      btn.innerHTML = IC.off; btn.title = 'Seasonal theme: off'; stopFx();
    }
    greet(id);
  }
  apply();
  // roll over at midnight if the page stays open
  setInterval(() => { if (S.mode === 'auto' && document.documentElement.dataset.season !== autoId()) apply() }, 6e5);
  window.NBSeason = { apply, autoId, get: () => ({ ...S, active: curId() }) };
})();
