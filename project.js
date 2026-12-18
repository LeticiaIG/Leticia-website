// One project, its own page: project.html?id=<id>
// Reads the entry of PROJECTS (work-data.js) that has that `id` and a `story`.

(function () {
  const box  = document.getElementById('story');
  const id   = new URLSearchParams(location.search).get('id');
  const item = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).find(p => p.id === id && p.story);

  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  if (!item) {
    box.innerHTML = '<p class="te-story-empty">project not found. <a href="index.html">back to all projects</a></p>';
    return;
  }

  const s = item.story;
  // opened from publications (&paper=1): the same page, headed by the paper
  const paper = new URLSearchParams(location.search).has('paper') && s.paper ? s.paper : null;
  const title = paper ? paper.title : item.title;
  document.title = title + ' — Leticia Izquierdo';

  // a chapter shows one image, video or embedded page (image / video / embed + caption), or several: media: [{ image | video | embed, poster, loop, caption }]
  const one = (m, c) => {
    if (m.video) return `<video class="te-story-media" src="${esc(m.video)}"${m.poster ? ` poster="${esc(m.poster)}"` : ''} ${m.loop ? 'autoplay loop' : 'controls'} muted playsinline preload="metadata"></video>`;
    if (m.image) return `<img class="te-story-media" src="${esc(m.image)}" alt="${esc(m.caption || c.title)}" loading="lazy" onerror="this.remove()">`;
    // embed: a web page shown in a window inside the chapter, with a link to open it on its own
    if (m.embed) return `<iframe class="te-story-media te-story-embed" src="${esc(m.embed)}" title="${esc(m.caption || c.title)}" loading="lazy" referrerpolicy="no-referrer"></iframe>
        <p class="te-more te-story-more"><a href="${esc(m.embed)}" target="_blank" rel="noopener">open it in a new window ↗</a></p>`;
    return '';
  };
  // pair: true on a chapter puts its media side by side, each with its caption under it
  const media = c => {
    const cells = (c.media || [c]).map(m => one(m, c) + (m.caption ? `<p class="te-chapter-caption">${esc(m.caption)}</p>` : ''));
    return c.pair ? `<div class="te-story-pair">${cells.map(x => `<div>${x}</div>`).join('')}</div>` : cells.join('');
  };

  const chapters = (s.chapters || []).map((c, i) => `
    <section class="te-chapter">
      <p class="te-label">${String(i + 1).padStart(2, '0')}</p>
      <div class="te-chapter-body">
        <h2 class="te-chapter-title">${esc(c.title)}</h2>
        ${c.text ? `<p class="te-chapter-text">${esc(c.text)}</p>` : ''}
        ${media(c)}
      </div>
    </section>`).join('');

  const credits = (s.credits || []).map(c =>
    `<div class="te-row"><span class="te-row-type">${esc(c.label)}</span><span class="te-row-title">${esc(c.value)}</span></div>`).join('');

  const meta = paper ? ['publication', item.year, paper.venue].filter(Boolean).join(' · ')
                     : [item.year, item.place].filter(Boolean).join(' · ');

  box.innerHTML = `
    <header class="te-story-head">
      <p class="te-label">${esc(meta)}</p>
      <div>
        <h1 class="te-story-title${paper ? ' te-story-title--paper' : ''}">${esc(title)}</h1>
        ${s.subtitle ? `<p class="te-story-sub">${esc(s.subtitle)}</p>` : ''}
        ${s.intro ? `<p class="te-story-intro">${esc(s.intro)}</p>` : ''}
      </div>
    </header>
    ${chapters}
    ${credits ? `<section class="te-chapter"><p class="te-label">credits</p><div class="te-chapter-body te-rows te-story-credits">${credits}</div></section>` : ''}
    ${[].concat(s.more || []).filter(m => m && m.url).map(m => `<p class="te-more te-story-more"><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.label || 'more')} ↗</a></p>`).join('')}
  `;
})();
