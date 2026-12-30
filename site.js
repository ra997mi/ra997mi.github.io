// Small touches for the page. Without this file the page still works, with still pictures.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, html = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
  const icon = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const PLAY = 'M8 5v14l11-7z', PAUSE = 'M7 5h4v14H7zM13 5h4v14h-4z';

  /* 1. Video picture: a real play and pause button */
  const video = document.querySelector('.pic.video');
  if (video) {
    const btn = el('button', 'toggle');
    btn.type = 'button';
    const set = on => {
      video.classList.toggle('playing', on);
      btn.innerHTML = icon(on ? PAUSE : PLAY);
      btn.setAttribute('aria-label', on ? 'Pause the animation' : 'Play the animation');
    };
    btn.onclick = () => set(!video.classList.contains('playing'));
    video.append(btn);
    video.classList.add('live');
    set(!calm);
  }

  /* 2. Smart TV picture: a remote control that works */
  const tv = document.querySelector('.pic.tv');
  if (tv) {
    const shapes = {
      dunes: (a, b, c) => `<circle cx="112" cy="30" r="14" fill="${b}"/><path d="M0 62q40-30 84-8t76-10v46H0z" fill="${c}"/><path d="M0 76q50-22 96-6t64-8v28H0z" fill="${b}" opacity=".75"/>`,
      city: (a, b, c) => `<circle cx="34" cy="24" r="10" fill="${b}"/><path d="M0 90V58h18V44h20v18h14V34h22v30h12V48h24v14h14V30h18v26h18v34z" fill="${c}"/><path d="M58 42h5v6h-5zM58 54h5v6h-5zM130 38h5v6h-5zM130 50h5v6h-5zM24 52h5v6h-5zM94 56h5v6h-5z" fill="${b}"/>`,
      peaks: (a, b, c) => `<path d="M20 90 74 22l52 68z" fill="${c}"/><path d="M74 22 58 42l10 6 7-6 8 7 6-7z" fill="#fff"/><path d="M84 90l40-46 40 46z" fill="${b}"/>`,
      sea: (a, b, c) => `<path d="M66 56h36l-8 12H74zM82 26v28H64z" fill="#fff"/><path d="M85 32v22h13z" fill="${b}"/><path d="M0 66q20-9 40 0t40 0 40 0 40 0v24H0z" fill="${c}"/><path d="M0 78q20-7 40 0t40 0 40 0 40 0v12H0z" fill="${b}" opacity=".5"/>`,
      road: (a, b, c) => `<circle cx="80" cy="40" r="17" fill="${b}"/><path d="M0 42h160v48H0z" fill="${c}"/><path d="M75 42h10l38 48H37z" fill="#101d20"/><path d="M79 48h2l1 8h-4zM78 62h4l1 10h-6zM76 78h8l1 12H75z" fill="#fff"/>`,
      ball: (a, b, c) => `<path d="M0 46h160v44H0z" fill="${c}"/><path d="M80 46v44M44 90a36 26 0 0 1 72 0" fill="none" stroke="#fff" stroke-width="1.500" opacity=".6"/><circle cx="80" cy="42" r="19" fill="#fff"/><path d="m80 33 9 6.500-3.500 10.500h-11L71 39.500z" fill="#101d20"/>`,
      globe: (a, b, c) => `<g fill="none" stroke="${b}" stroke-width="2.500"><circle cx="80" cy="38" r="24"/><ellipse cx="80" cy="38" rx="10" ry="24"/><path d="M56 38h48M60 26h40M60 50h40"/></g><path d="M0 70h160v12H0z" fill="${c}"/>`,
      stage: (a, b, c) => `<path d="M30 0 10 90h50zM80 0 52 90h56zM130 0l-30 90h50z" fill="${b}" opacity=".55"/><path d="M0 74h160v16H0z" fill="${c}"/><circle cx="80" cy="50" r="6" fill="#101d20"/><path d="M71 76V64q0-7 9-7t9 7v12z" fill="#101d20"/>`
    };
    const items = [
      ['Red Dunes', 'Movie', 'dunes', '#8f3b24', '#f3b35b', '#5f2418'], ['City at Night', 'Movie', 'city', '#26356b', '#f6cf73', '#121b3f'],
      ['High Peaks', 'Movie', 'peaks', '#7fb7c9', '#2f6f7d', '#24505c'], ['Far Sea', 'Movie', 'sea', '#e79a5b', '#d9532f', '#1d5c73'],
      ['The Long Road', 'Series', 'road', '#c9617a', '#ffd9a0', '#6a2f52'], ['Old Harbour', 'Series', 'sea', '#3f6f8f', '#f2c14e', '#17364a'],
      ['Moon Street', 'Series', 'city', '#4d2c6b', '#e8a7d0', '#26123b'], ['Summer Hills', 'Series', 'dunes', '#8ccbd0', '#f5e08a', '#3f8a55'],
      ['Football', 'Live', 'ball', '#1f7a55', '#ffffff', '#14593d'], ['Morning News', 'Live', 'globe', '#1d4f7a', '#a9d9f5', '#d9532f'],
      ['Concert', 'Live', 'stage', '#3a1546', '#f08bb4', '#1a0822'], ['Racing', 'Live', 'road', '#3b4a52', '#f0564a', '#27343a']
    ];
    const COLS = 4, ROWS = items.length / COLS, LENGTH = 14000;
    const art = ([, , s, a, b, c]) => `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h160v90H0z" fill="${a}"/>${shapes[s](a, b, c)}</svg>`;

    tv.innerHTML = `
      <div class="set"><div class="screen" aria-hidden="true">
        <div class="now"></div>
        <div class="rows"><div class="track">${items.map((m, i) => `<div class="poster" data-i="${i}">${art(m)}</div>`).join('')}</div><div class="ring"></div></div>
        <div class="player"><div class="film"></div><div class="state"></div><div class="bar"><b></b><div><i></i></div></div></div>
      </div></div>
      <p class="hint">Try the remote<span>, or your arrow keys</span></p>
      <div class="remote" role="group" aria-label="Remote control for the small TV">
        <div class="dpad">
          <button type="button" data-k="up" aria-label="Up">${icon('M12 8l6 7H6z')}</button>
          <button type="button" data-k="left" aria-label="Left">${icon('M8 12l7-6v12z')}</button>
          <button type="button" data-k="ok">OK</button>
          <button type="button" data-k="right" aria-label="Right">${icon('M16 12l-7 6V6z')}</button>
          <button type="button" data-k="down" aria-label="Down">${icon('M12 16l-6-7h12z')}</button>
        </div>
        <button type="button" class="back" data-k="back">Back</button>
      </div>
      <p class="sr" aria-live="polite"></p>`;
    const $ = s => tv.querySelector(s);
    const now = $('.now'), track = $('.track'), ring = $('.ring'), player = $('.player'), say = $('.sr'), fill = $('.bar i');
    let at = 0, open = false, paused = false, time = 0, last = 0, frame = 0, byUser = false;

    const tell = text => { if (byUser) say.textContent = text; };
    const show = () => {
      const m = items[at], row = Math.floor(at / COLS);
      now.innerHTML = `${art(m)}<div><small>${m[1]}</small><b>${m[0]}</b></div>`;
      track.style.setProperty('--row', row);
      ring.style.setProperty('--col', at % COLS);
      tv.querySelectorAll('.poster').forEach((p, i) => p.classList.toggle('on', i === at));
      tell(`${m[0]}, ${m[1]}`);
    };
    const tick = t => {
      if (!open) return;
      if (!paused) time += Math.min(t - last, 100);
      last = t;
      fill.style.transform = `scaleX(${Math.min(time / LENGTH, 1)})`;
      if (time >= LENGTH) return close();
      frame = requestAnimationFrame(tick);
    };
    const flash = d => { const s = $('.state'); s.innerHTML = icon(d); s.classList.remove('go'); void s.offsetWidth; s.classList.add('go'); };
    const start = () => {
      const m = items[at];
      $('.film').innerHTML = art(m); $('.bar b').textContent = m[0];
      open = true; paused = false; time = 0; last = performance.now();
      player.classList.add('open'); player.classList.remove('paused');
      flash(PLAY); tell(`Playing ${m[0]}`);
      cancelAnimationFrame(frame); frame = requestAnimationFrame(tick);
    };
    const close = () => { open = false; cancelAnimationFrame(frame); player.classList.remove('open'); tell(`Back to the list, ${items[at][0]}`); };
    const press = k => {
      const b = $(`[data-k=${k}]`);
      b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 160);
      if (open) {
        if (k === 'back') close();
        else if (k === 'ok') { paused = !paused; player.classList.toggle('paused', paused); flash(paused ? PAUSE : PLAY); tell(paused ? 'Paused' : 'Playing'); }
        else if (k === 'left' || k === 'right') time = Math.max(0, Math.min(LENGTH - 1, time + (k === 'right' ? 2000 : -2000)));
        return;
      }
      const c = at % COLS, r = Math.floor(at / COLS);
      if (k === 'ok') return start();
      if (k === 'left' && c > 0) at--;
      if (k === 'right' && c < COLS - 1) at++;
      if (k === 'up' && r > 0) at -= COLS;
      if (k === 'down' && r < ROWS - 1) at += COLS;
      show();
    };
    const keys = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Escape: 'back', Backspace: 'back' };
    const user = () => { byUser = true; };
    tv.addEventListener('pointerdown', user);
    tv.addEventListener('focusin', user);
    tv.addEventListener('click', e => {
      user();
      const b = e.target.closest('[data-k]'), p = e.target.closest('.poster');
      if (b) return press(b.dataset.k);
      if (open) press('ok');
      else if (p) { const i = +p.dataset.i; if (i === at) press('ok'); else { at = i; show(); } }
      if (e.target.closest('.screen')) $('[data-k=ok]').focus({ preventScroll: true });
    });
    tv.addEventListener('keydown', e => {
      const k = keys[e.key];
      if (!k || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault(); user();
      $('[data-k=ok]').focus({ preventScroll: true });
      press(k);
    });
    tv.classList.add('live');
    show();

    // A short demo the first time it is on screen. It stops as soon as the visitor touches it.
    if (!calm) {
      const demo = [['right', 900], ['right', 800], ['down', 900], ['left', 900], ['ok', 1000], ['back', 4200], ['up', 900]];
      const run = i => { if (i < demo.length) setTimeout(() => { if (byUser) return; press(demo[i][0]); run(i + 1); }, demo[i][1]); };
      const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); if (!byUser) run(0); } }, { threshold: .7 });
      seen.observe($('.set'));
    }
  }

  /* 3. Experience: the orange line fills while you scroll */
  const line = document.querySelector('.time');
  if (line && !calm) {
    const jobs = [...line.children];
    let waiting = false;
    const draw = () => {
      waiting = false;
      const r = line.getBoundingClientRect(), y = innerHeight * .62;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const p = atEnd ? 1 : Math.max(0, Math.min(1, (y - r.top) / r.height));
      line.style.setProperty('--p', p.toFixed(4));
      jobs.forEach(j => j.classList.toggle('off', (j.offsetTop + 14) / line.offsetHeight > p));
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    draw();
  }
})();
