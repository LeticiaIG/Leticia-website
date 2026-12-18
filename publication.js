// One publication, its own page: publication.html?id=<id>

(function () {
  const box = document.getElementById('pp');
  const id = new URLSearchParams(location.search).get('id');
  const item = (typeof PUBLICATIONS !== 'undefined' ? PUBLICATIONS : []).find(p => p.id === id);

  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  if (!item) {
    box.innerHTML = '<p class="pp-empty">Publication not found. <a href="index.html#research-section">Back to publications</a></p>';
    return;
  }

  document.title = item.title + ' — Leticia Izquierdo';

  const credits = (item.credits || []).map(c =>
    `<div class="pp-credit"><span class="pp-credit-label">${esc(c.label)}</span><span>${esc(c.value)}</span></div>`).join('');

  const images = (item.images || []).map(src =>
    `<figure class="pp-shot"><img src="${esc(src)}" alt="${esc(item.title)}" loading="lazy"></figure>`).join('');

  box.innerHTML = `
    <a class="pp-back" href="index.html#research-section">← Publications</a>

    <header class="pp-head">
      <h1 class="pp-title">${esc(item.title)}</h1>
      ${item.subtitle ? `<p class="pp-subtitle">${esc(item.subtitle)}</p>` : ''}
      <p class="pp-year">${esc(item.year || '')}</p>
    </header>

    ${item.about ? `<div class="pp-about"><p>${esc(item.about)}</p></div>` : ''}

    ${images ? `<div class="pp-shots">${images}</div>` : ''}

    ${credits ? `<section class="pp-credits">${credits}</section>` : ''}

    ${item.cta && item.cta.url
      ? `<p class="pp-cta"><a href="${esc(item.cta.url)}" target="_blank" rel="noopener">${esc(item.cta.label || 'Read more')} ↗</a></p>` : ''}
  `;
})();
