/* Talentbridge — "Editorial": zoom-through-type hero, sideways gallery, expanding panels, practice index,
   city films, page curtain, cursor. No WebGL, no animation libraries (Lenis for smooth wheel only).
   Performance: the type cut-out is drawn ONCE into a canvas and only scaled (GPU); all section geometry is
   measured on load/resize and every scroll frame works from scrollY alone (no layout reads per frame). */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const html = document.documentElement, body = document.body;

  /* curtain between pages */
  requestAnimationFrame(() => html.classList.add('ready'));
  addEventListener('pageshow', e => { if (e.persisted) html.classList.remove('leaving'); html.classList.add('ready'); });
  $$('a[href^="/"]').forEach(a => a.addEventListener('click', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target || RM) return;
    const u = new URL(a.href, location.href); if (u.pathname === location.pathname && u.hash) return;
    e.preventDefault(); html.classList.add('leaving'); setTimeout(() => { location.href = a.href; }, 560);
  }));

  let lenis = null;
  if (!RM && FINE && window.Lenis) { try { lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true }); } catch (e) { lenis = null; } }

  /* menu */
  const mbtn = $('[data-menu]'), mnu = $('#menu');
  const setMenu = o => { body.classList.toggle('menu-open', o); mbtn.setAttribute('aria-expanded', o); mnu.setAttribute('aria-hidden', !o); $('span', mbtn).textContent = o ? 'Close' : 'Menu'; if (lenis) o ? lenis.stop() : lenis.start(); else body.style.overflow = o ? 'hidden' : ''; };
  mbtn.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  /* reveals */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .split, .dstack').forEach(el => io.observe(el));

  let vw = innerWidth, vh = innerHeight;
  const top = el => el.getBoundingClientRect().top + scrollY;

  /* ---------- hero: the film seen through TALENTBRIDGE ---------- */
  const zoom = $('[data-zoom]'), cv = zoom && $('[data-mask]', zoom), stage = zoom && $('.zoom__stage', zoom);
  const Z = { s: 40, ok: false, t: 0, h: 1 };
  function drawType() {
    if (!cv) return;
    const W = stage.clientWidth, H = stage.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const F = s => `500 ${s}px "Bodoni Moda", Didot, Georgia, serif`;
    g.font = F(100); const wG = g.measureText('GLOBAL').width / 100;
    const fs = Math.min(W * (W < 760 ? 0.88 : 0.84) / wG, H * 0.3);
    g.font = F(fs); const cap = g.measureText('HUNT').actualBoundingBoxAscent;
    const gap = fs * 0.14, block = cap * 2 + gap, t0 = H * 0.53 - block / 2, b1 = t0 + cap, b2 = b1 + gap + cap;
    // bone sheet with the letters cut out, so the film shows through them
    g.globalCompositeOperation = 'source-over'; g.fillStyle = getComputedStyle(html).getPropertyValue('--bone').trim() || '#F2EFE9'; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'destination-out'; g.textAlign = 'center'; g.fillStyle = '#000';
    g.fillText('HUNT', W / 2, b1); g.fillText('GLOBAL', W / 2, b2);
    g.globalCompositeOperation = 'source-over';
    // zoom origin = the thickest stem of GLOBAL (scan one row at mid cap height for the widest cut)
    const y = Math.round(b2 - cap * 0.5), row = g.getImageData(0, Math.round(y * dpr), cv.width, 1).data;
    let best = 0, bx = W / 2, run = 0;
    for (let x = 0; x < cv.width; x++) { if (row[x * 4 + 3] < 128) { run++; if (run > best && run < cv.width * 0.3) { best = run; bx = (x - run / 2) / dpr; } } else run = 0; }
    best /= dpr;
    zoom.style.setProperty('--ox', bx.toFixed(1) + 'px'); zoom.style.setProperty('--oy', y + 'px');
    Z.s = Math.max(16, 1.3 * Math.max(W, H) / Math.max(4, best)); Z.ok = true;
  }
  function drawZoom(y) {
    if (!zoom || !Z.ok || y > Z.t + Z.h + 50) return;
    const p = RM ? 1 : clamp((y - Z.t) / Math.max(1, Z.h - vh)), z = clamp(p / 0.66);
    cv.style.transform = `scale(${Math.pow(Z.s, ease(z) * 0.94 + z * 0.06).toFixed(3)})`;
    cv.style.opacity = (1 - clamp((p - 0.6) / 0.1)).toFixed(3);
    zoom.style.setProperty('--top', (1 - clamp(p * 7)).toFixed(3));
    const end = clamp((p - 0.7) / 0.18); zoom.style.setProperty('--end', end.toFixed(3));
    zoom.classList.toggle('at-end', end > 0.5);
    Z.p = p;
  }

  /* ---------- sideways company gallery (desktop) ---------- */
  const gal = $('[data-gal]'), track = gal && $('[data-track]', gal), gcards = gal ? $$('.gp', gal) : [], gbar = gal && $('[data-gbar]', gal), ghead = gal && $('.gal__head', gal);
  const G = { span: 0, t: 0, h: 1, items: [] }; const galOn = () => vw > 860;
  function sizeGal() {
    if (!gal) return;
    if (!galOn()) { gal.style.height = ''; track.style.transform = ''; [ghead, ...gcards].forEach(c => { c.style.removeProperty('--tx'); c.style.removeProperty('--px'); }); return; }
    G.span = Math.max(0, track.scrollWidth - vw);
    gal.style.height = (G.span + vh) + 'px';
    G.items = [ghead, ...gcards].map(c => ({ c, l: c.offsetLeft, w: c.offsetWidth, last: -1, lastP: 1e9 }));
  }
  function drawGal(y) {
    if (!gal || !galOn() || y < G.t - vh || y > G.t + G.h) return;
    const p = clamp((y - G.t) / Math.max(1, G.h - vh)), x = -p * G.span;
    track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    gbar.parentNode.style.setProperty('--p', p.toFixed(3));
    G.items.forEach((it, i) => {
      const L = it.l + x, R = L + it.w;
      const tx = +clamp((Math.min(L, vw - R) + 16) / 40).toFixed(2);   // captions fade before reaching an edge
      if (tx !== it.last) { it.c.style.setProperty('--tx', tx); it.last = tx; }
      if (i && !RM && R > -50 && L < vw + 50) it.c.style.setProperty('--px', ((L + it.w / 2 - vw / 2) * -0.05).toFixed(0) + 'px');
    });
  }

  /* ---------- expanding principle panels ---------- */
  const exp = $('[data-exp]'), eps = exp ? $$('.ep', exp) : [], erow = exp && $('.exp__row', exp);
  const E = { t: 0, h: 1, cur: 0 };
  function drawExp(y) {
    if (!exp || vw <= 860) return;
    const p = clamp((y - E.t) / Math.max(1, E.h - vh)), i = Math.min(eps.length - 1, Math.floor(p * eps.length * 0.999));
    if (i !== E.cur) { eps.forEach((e, j) => e.classList.toggle('on', j === i)); E.cur = i; }
  }
  const sizeExp = () => { if (!exp) return; exp.style.setProperty('--rw', erow.clientWidth + 'px'); if (vw <= 860) eps.forEach(e => e.classList.add('on')); else eps.forEach((e, j) => e.classList.toggle('on', j === E.cur)); };

  /* ---------- films play only while visible ---------- */
  const heartMedia = $('.heart__media'); const HM = { t: 0, h: 0 };
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { rootMargin: '150px' });
  $$('[data-lazyvid]').forEach(v => vio.observe(v));
  const heroFilm = zoom && $('.zoom__film', zoom);
  heroFilm && new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? heroFilm.play().catch(() => {}) : heroFilm.pause())).observe(zoom);

  /* ---------- practice index ---------- */
  const hov = $('[data-hov]');
  if (hov) {
    const links = $$('.hov__list a', hov), pics = $$('.hov__pic figure', hov);
    const set = i => { links.forEach((l, j) => l.classList.toggle('on', j === i)); pics.forEach((f, j) => f.classList.toggle('on', j === i)); };
    links.forEach((l, i) => { l.addEventListener('mouseenter', () => set(i)); l.addEventListener('focus', () => set(i)); });
  }

  /* ---------- cities swap their own films ---------- */
  const cities = $('[data-cities]');
  if (cities) {
    const btns = $$('.cities__list button', cities), media = $$('.cm', cities);
    let inView = false, cur = 0;
    const play = () => media.forEach((m, j) => { const v = $('video', m); if (!v) return; if (j === cur && inView) v.play().catch(() => {}); else v.pause(); });
    const set = i => { if (i === cur) return; cur = i; btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i); }); media.forEach((m, j) => m.classList.toggle('on', j === i)); play(); };
    btns.forEach((b, i) => { b.addEventListener('click', () => set(i)); b.addEventListener('mouseenter', () => FINE && set(i)); b.addEventListener('focus', () => set(i)); });
    new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; play(); }), { rootMargin: '100px' }).observe(cities);
  }

  /* ---------- live counters (as on the live site: tick up every 2s, only while visible) ---------- */
  $$('[data-tick]').forEach(el => { let v = +el.dataset.tick, on = false; const st = +el.dataset.step || 5; new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(el); setInterval(() => { v += Math.floor(Math.random() * st); if (on) el.textContent = v.toLocaleString('en-US'); }, 2000); });

  /* ---------- header tone (light over films and ink sections) ---------- */
  const DARKEL = $$('.exp,.heart,.cities,.close,.ft,.band,.sec--ink,.film'); let DARK = [];
  let tone = '';
  function headerTone(y) {
    let dark = false, film = false;
    if (zoom && y < Z.t + Z.h - 40) { film = true; if (Z.p > 0.52) dark = true; }
    if (!dark) dark = DARK.some(([a, b]) => y + 36 >= a && y + 36 < b);
    const k = (dark ? 'd' : '') + (film ? 'f' : '') + (y > 30 ? 's' : '');
    if (k !== tone) { tone = k; body.classList.toggle('on-dark', dark); body.classList.toggle('on-film', film); body.classList.toggle('scrolled', y > 30); }
  }

  /* ---------- geometry: measured rarely, used every frame ---------- */
  const progBar = $('[data-prog]'), nums = $$('[data-nums] .num'); let NUMS = [], docH = 1;
  function geo() {
    if (zoom) { Z.t = top(zoom); Z.h = zoom.offsetHeight; }
    if (gal) { G.t = top(gal); G.h = gal.offsetHeight; }
    if (exp) { E.t = top(exp); E.h = exp.offsetHeight; }
    if (heartMedia) { HM.t = top(heartMedia.parentNode); HM.h = heartMedia.parentNode.offsetHeight; }
    DARK = DARKEL.map(s => { const t = top(s); return [t, t + s.offsetHeight]; });
    NUMS = nums.map(n => { n.style.transform = ''; return { n, t: top(n), s: +(n.dataset.speed || 0) }; });
    docH = document.documentElement.scrollHeight;
  }
  let lastY = -1;
  function onScroll(y) {
    progBar.style.transform = `scaleX(${(y / Math.max(1, docH - vh)).toFixed(4)})`;
    drawZoom(y); drawGal(y); drawExp(y); headerTone(y);
    if (heartMedia && !RM && y + vh > HM.t && y < HM.t + HM.h) heartMedia.style.transform = `translate3d(0,${((HM.t - y + HM.h / 2 - vh / 2) * -0.12).toFixed(0)}px,0)`;
    if (!RM) NUMS.forEach(o => { if (o.t - y > -vh && o.t - y < vh * 2) o.n.style.transform = `translate3d(0,${((o.t - y - vh / 2) * o.s * 0.6).toFixed(0)}px,0)`; });
  }
  function frame(now) {
    lenis && lenis.raf(now);
    const y = scrollY;
    if (y !== lastY) { lastY = y; onScroll(y); }
    requestAnimationFrame(frame);
  }
  let lastW = vw;
  const measure = full => { vw = innerWidth; vh = innerHeight; if (full !== false) { drawType(); sizeGal(); sizeExp(); } geo(); lastY = -1; };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => measure());
  measure();
  // phones change height while the address bar hides: only re-measure geometry then, not the whole layout
  addEventListener('resize', () => { clearTimeout(measure._t); measure._t = setTimeout(() => { const wide = innerWidth !== lastW; lastW = innerWidth; measure(wide || Math.abs(innerHeight - vh) > 160); }, 160); });
  addEventListener('load', () => measure());
  if (window.ResizeObserver) { let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (Math.abs(document.documentElement.scrollHeight - docH) > 2) geo(); }, 200); }).observe(body); }
  requestAnimationFrame(frame);

  /* ---------- cursor (transform only, sleeps when still) ---------- */
  if (FINE && !RM) {
    const cur = $('.cur'), ring = $('.cur__ring'); let mx = -100, my = -100, rx = -100, ry = -100, run = false;
    const loop = () => { rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2; ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`; if (Math.abs(mx - rx) + Math.abs(my - ry) > 0.3) requestAnimationFrame(loop); else run = false; };
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!run) { run = true; requestAnimationFrame(loop); } });
    document.addEventListener('pointerover', e => { const v = e.target.closest('[data-cur]'), l = e.target.closest('a,button,input,select,textarea'); cur.classList.toggle('is-view', !!v); cur.classList.toggle('is-link', !v && !!l); });
  }

  /* ---------- filters + forms ---------- */
  $$('.filter[role=group] button').forEach((b, _, all) => b.addEventListener('click', () => { all.forEach(x => x.classList.toggle('on', x === b)); $$('.pcard').forEach(c => { c.hidden = b.dataset.sector !== 'all' && c.dataset.sector !== b.dataset.sector; }); geo(); }));
  const insF = $('#insFilters');
  insF && $$('button', insF).forEach((b, _, all) => b.addEventListener('click', () => { all.forEach(x => x.classList.toggle('on', x === b)); let n = 0; $$('#insList .icard').forEach(c => { const ok = b.dataset.ins === 'all' || c.dataset.type === b.dataset.ins; c.hidden = !ok; n += ok; }); $('#insList .empty').hidden = !!n; geo(); }));
  const f = $('#enquiry');
  f && f.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('[required]', f).filter(el => { const ok = el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()) : !!el.value.trim(); el.closest('.f').classList.toggle('err', !ok); return !ok; });
    if (bad.length) { $('#formNote').textContent = 'Please complete the required fields.'; return bad[0].focus(); }
    const d = Object.fromEntries(new FormData(f));
    const txt = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company || '-'}\nPosition: ${d.position || '-'}\nRegion: ${d.region}\nEnquiry type: ${d.topic}\n\n${d.message}`;
    location.href = `mailto:hello@talentbridge.co?subject=${encodeURIComponent(d.topic + ' — ' + d.name)}&body=${encodeURIComponent(txt)}`;
    $('#formNote').textContent = 'Your email app is opening with the enquiry filled in.';
  });
  const news = $('#news');
  news && news.addEventListener('submit', e => { e.preventDefault(); const v = $('#newsEmail').value.trim(); if (v) location.href = `mailto:hello@talentbridge.co?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent('Please subscribe: ' + v)}`; });
})();
