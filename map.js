// The map at the bottom of the home page.
// A dot-matrix world (map-data.js) with one square per place and a playhead that sweeps it
// west → east like a step sequencer. Each place lights up as the line passes and its
// projects appear in miniature under the map. Drag the line (or anywhere on the map) to
// scrub it yourself; click a miniature to jump to that item on the page.

document.addEventListener('DOMContentLoaded', () => {
  const box     = document.getElementById('te-map');
  const readout = document.getElementById('te-map-readout');
  const legend  = document.getElementById('te-map-legend');
  if (!box || !readout || !legend || typeof LAND === 'undefined' || typeof MAP_PLACES === 'undefined') return;

  const U = 10;                                   // one dot = 10 units
  const W = LAND.cols * U, H = LAND.rows * U;
  const X = lon => (lon + 180) / LAND.step * U;
  const Y = lat => (LAND.latTop - lat) / LAND.step * U + U / 2;
  const LOOP = 18000;                             // one sweep, in ms
  const REST = 5000;                              // after you let go, the line waits this long before moving again
  const esc  = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const text = (el, sel) => { const n = sel ? el.querySelector(sel) : el; return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; };
  const two  = n => String(n).padStart(2, '0');

  // land, drawn once
  let dots = '';
  LAND.bits.forEach((hex, r) => {
    [...hex].forEach((h, i) => {
      const n = parseInt(h, 16);
      for (let b = 0; b < 4; b++) if (n & (8 >> b)) {
        const cx = (i * 4 + b) * U + U / 2, cy = r * U + U / 2;
        dots += `M${cx - 1.9} ${cy}a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0`;
      }
    });
  });

  // everything on the page that says where it happened
  function collect() {
    const img = el => { const i = el.querySelector('img'); return i ? (i.currentSrc || i.src) : ''; };
    const sources = [
      ['.te-tile',       el => text(el, '.te-name'),        el => [text(el, '.te-meta'), text(el, '.te-desc')]],
      ['.te-row',        el => text(el, '.te-row-title'),   el => [text(el, '.te-row-where')]],
      ['.teach-list li', el => text(el, '.teach-title') || text(el, '.teach-text a'), el => [text(el, '.teach-detail')]],
      ['.pub-item',      el => text(el, '.cover-caption').split(' | ')[0], el => [text(el, '.cover-caption')]]
    ];
    const places = MAP_PLACES.map(p => ({ ...p, x: X(p.at[1]), y: Y(p.at[0]), items: [] }));
    sources.forEach(([sel, title, where]) => {
      document.querySelectorAll('main ' + sel).forEach(el => {
        if (el.closest('#map-section') || el.closest('#all-section') || el.closest('#log-section')) return;   // the map itself, and the copies under "all"
        for (const line of where(el)) {
          const low = line.toLowerCase();
          const hit = places.find(p => p.match.some(m => low.includes(m)));
          if (hit) { hit.items.push({ title: title(el), img: img(el), el, kind: text(el, '.te-row-type') || (el.matches('.teach-list li, .te-row--teach') ? 'teaching' : el.matches('.pub-item') ? 'publication' : '') }); return; }
        }
      });
    });
    // a talk, a prize or a press piece has no picture of its own: it borrows the one of the work it is about,
    // when its title names that work clearly (the work's whole name, or two words in common)
    const STOP = new Set(['urban', 'cities', 'city', 'design', 'designing', 'future', 'futures', 'public', 'spaces', 'space', 'through', 'research', 'media', 'community', 'communities', 'model', 'models', 'modeling', 'based', 'safety', 'planning', 'workshop', 'human', 'science', 'digital', 'architecture', 'about', 'their', 'there', 'where', 'which', 'could', 'would', 'things', 'first', 'prize', 'award', 'talks', 'center', 'centre', 'people', 'presents', 'receives', 'leticia', 'izquierdo', 'madrid', 'boston', 'cambridge', 'mexico', 'women', 'with', 'from', 'that', 'this', 'into', 'your', 'what', 'have', 'does', 'will', 'more', 'less', 'make', 'help', 'over', 'data', 'open', 'talk', 'week', 'new', 'york', 'tools', 'tool', 'park', 'long', 'good', 'live', 'lived', 'one', 'can', 'how', 'for', 'the', 'and', 'use']);
    const words = s => [...new Set(String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !STOP.has(w)))];
    const all = places.flatMap(p => p.items);
    const withImg = [];
    document.querySelectorAll('main .te-tile, main .pub-item').forEach(el => {
      if (el.closest('#map-section') || el.closest('#all-section')) return;
      const i = img(el); if (i) withImg.push({ img: i, w: words(text(el, '.te-name') || text(el, '.cover-caption').split(' | ')[0]) });
    });
    all.filter(it => !it.img).forEach(it => {
      const w = words(it.title); let best = null, score = 0;
      withImg.forEach(o => {
        const shared = o.w.filter(x => w.includes(x)).length;
        const whole = o.w.length > 0 && shared === o.w.length;          // the row's title contains the work's whole name
        const s = shared >= 2 || whole ? shared + (whole ? 1 : 0) : 0;
        if (s > score) { score = s; best = o; }
      });
      if (best) it.img = best.img;
    });
    places.forEach(p => p.items.sort((a, b) => (b.img ? 1 : 0) - (a.img ? 1 : 0)));   // the ones with a picture first
    return places.filter(p => p.items.length).sort((a, b) => a.x - b.x);
  }

  let places = [], shown = -2;
  let headX = 0, moving = false, scrubbing = false, restUntil = 0, lastTick = 0;

  // what is under the line: the last place it has passed
  const under = x => { let cur = -1; places.forEach((p, i) => { if (p.x <= x + 0.5) cur = i; }); return cur; };

  function show(i, pulse) {
    if (i === shown) return;
    shown = i;
    box.querySelectorAll('.te-map-place').forEach((g, k) => g.classList.toggle('is-on', k === i));
    legend.querySelectorAll('.te-map-key').forEach((g, k) => g.classList.toggle('is-on', k === i));
    const p = places[i];
    if (!p) {
      readout.innerHTML = '<span class="te-map-num"></span><span class="te-map-city te-map-hint">drag the line</span><span class="te-map-strip"></span>';
      return;
    }
    const minis = p.items.map((it, k) => `
        <button type="button" class="te-map-mini" data-i="${i}" data-k="${k}" title="${esc(it.title)}">
          <span class="te-map-thumb">${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="te-map-word">${esc(it.kind || 'project')}</span>`}</span>
          <span class="te-map-mini-name">${esc(it.title)}</span>
        </button>`).join('');
    readout.innerHTML = `<span class="te-map-num">${two(i + 1)}</span>
        <span class="te-map-city">${esc(p.label)}<span class="te-map-count">${p.items.length}</span></span>
        <span class="te-map-strip">${minis}</span>`;
    if (pulse) {
      const g = box.querySelectorAll('.te-map-place')[i];
      if (g) { g.classList.remove('is-hit'); void g.getBoundingClientRect(); g.classList.add('is-hit'); }
    }
  }

  function setHead(x, pulse) {
    headX = Math.max(0, Math.min(W, x));
    const head = box.querySelector('.te-map-head');
    if (head) head.setAttribute('transform', `translate(${headX} 0)`);
    show(under(headX), pulse);
  }

  const jump = document.querySelector('.te-filter-jump');
  const mapView = on => {
    document.body.classList.toggle('view-map', on);
    if (jump) jump.classList.toggle('is-active', on);
  };
  if (jump) jump.addEventListener('click', e => {
    e.preventDefault();
    mapView(!document.body.classList.contains('view-map'));
    const start = document.getElementById('content-start');
    if (start) start.scrollIntoView({ behavior: 'auto', block: 'start' });
  });
  document.querySelectorAll('[data-filter]').forEach(a => a.addEventListener('click', () => mapView(false), true));   // any tab leaves the map view

  function jumpTo(el) {
    if (document.body.classList.contains('view-map')) mapView(false);   // back to the page, then to the item
    if (!el || el.closest('.filtered-out')) return;
    if (el.offsetParent === null) {               // hidden under "all": go to its copy in the stream
      const name = text(el, '.te-name') || text(el, '.te-row-title') || text(el, '.cover-caption').split(' | ')[0];
      const twin = [...document.querySelectorAll('#all-grid .te-tile, #log-list .te-row')].find(t => (text(t, '.te-name') || text(t, '.te-row-title')) === name);
      if (!twin) return;
      el = twin;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('te-flash');
    setTimeout(() => el.classList.remove('te-flash'), 2200);
  }

  function render() {
    places = collect();
    const marks = places.map((p, i) => {
      const up = i % 2 === 0;                     // numbers alternate above / below so neighbours don't collide
      return `<g class="te-map-place" data-i="${i}">
          <rect class="te-map-ring" x="${p.x - 7}" y="${p.y - 7}" width="14" height="14"/>
          <rect class="te-map-dot"  x="${p.x - 7}" y="${p.y - 7}" width="14" height="14"/>
          <text x="${p.x}" y="${up ? p.y - 13 : p.y + 26}" text-anchor="middle">${two(i + 1)}</text>
        </g>`;
    }).join('');
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of the places of the projects, talks and classes on this page. Drag the line to move across it.">
        <path class="te-map-land" d="${dots}"/>
        ${marks}
        <g class="te-map-head">
          <line x1="0" x2="0" y1="0" y2="${H}"/>
          <rect class="te-map-grip" x="-9" y="-9" width="18" height="18"/>
          <rect class="te-map-grab" x="-22" y="0" width="44" height="${H}"/>
        </g>
      </svg>`;
    legend.innerHTML = places.map((p, i) =>
      `<button type="button" class="te-map-key" data-i="${i}"><span>${two(i + 1)}</span><span>${esc(p.label)}</span><span>${p.items.length}</span></button>`).join('');
    shown = -2;
    setHead(headX, false);
  }

  // ── scrubbing: drag anywhere on the map and the line follows ──
  const toX = e => { const r = box.querySelector('svg').getBoundingClientRect(); return (e.clientX - r.left) / r.width * W; };
  box.addEventListener('pointerdown', e => {
    if (e.button != null && e.button !== 0) return;
    scrubbing = true;
    box.classList.add('is-scrubbing');
    try { box.setPointerCapture(e.pointerId); } catch (err) {}
    setHead(toX(e), true);
    e.preventDefault();
  });
  box.addEventListener('pointermove', e => { if (scrubbing) setHead(toX(e), true); });
  const release = () => {
    if (!scrubbing) return;
    scrubbing = false;
    box.classList.remove('is-scrubbing');
    restUntil = performance.now() + REST;
  };
  box.addEventListener('pointerup', release);
  box.addEventListener('pointercancel', release);

  // arrow keys move the line too
  box.tabIndex = 0;
  box.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const cur = under(headX);
    const next = e.key === 'ArrowRight' ? Math.min(places.length - 1, cur + 1) : Math.max(0, cur - 1);
    if (places[next]) { setHead(places[next].x, true); restUntil = performance.now() + REST; }
  });

  // the list of places: hovering one sends the line there
  const keyOf = e => { const k = e.target.closest && e.target.closest('.te-map-key'); return k ? +k.dataset.i : null; };
  const goTo  = i => { if (places[i]) { setHead(places[i].x, true); restUntil = performance.now() + REST; } };
  legend.addEventListener('pointerover', e => { const i = keyOf(e); if (i != null) goTo(i); });
  legend.addEventListener('focusin',     e => { const i = keyOf(e); if (i != null) goTo(i); });
  legend.addEventListener('click',       e => { const i = keyOf(e); if (i != null) goTo(i); });

  // miniatures: click to jump to the item; while the pointer is on them the line waits
  readout.addEventListener('click', e => {
    const m = e.target.closest && e.target.closest('.te-map-mini');
    if (!m) return;
    const p = places[+m.dataset.i];
    if (p) jumpTo(p.items[+m.dataset.k].el);
  });
  readout.addEventListener('pointermove', () => { restUntil = performance.now() + REST; });

  // ── the sweep ──
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now) {
    if (!moving) return;
    requestAnimationFrame(tick);
    const dt = Math.min(100, now - (lastTick || now));
    lastTick = now;
    if (scrubbing || now < restUntil || !places.length) return;
    let x = headX + dt / LOOP * W;
    if (x > W) x = 0;
    setHead(x, true);
  }
  if (!still && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      const was = moving; moving = e.isIntersecting;
      if (moving && !was) { lastTick = 0; requestAnimationFrame(tick); }
    }, { threshold: 0.15 }).observe(box);
  }

  // the lists arrive later (Google Sheet): redraw when they do
  let pending = null;
  const refresh = () => { clearTimeout(pending); pending = setTimeout(render, 250); };
  ['works-grid', 'research-list', 'events-list', 'press-list', 'teaching-list', 'activity-featured-grid'].forEach(id => {
    const el = document.getElementById(id);
    if (el) new MutationObserver(refresh).observe(el, { childList: true });
  });
  render();
});
