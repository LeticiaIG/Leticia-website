// Information page: renders the full CV from the Google Sheet, grouped by type.

(function () {
  // Sheet "Type" → section. Order here = order on the page.
  const SECTIONS = [
    { id: 'upcoming',     label: 'Coming soon',            match: e => /^x$/i.test((e.Upcoming || '').trim()) },
    { id: 'experience',   label: 'Experience',             types: ['Experience'] },
    { id: 'education',    label: 'Education',              types: ['Education'] },
    { id: 'awards',       label: 'Awards & Fellowships',   types: ['Award'] },
    { id: 'exhibitions',  label: 'Exhibitions',            types: ['Exhibit', 'Exhibition'] },
    { id: 'talks',        label: 'Talks',                  types: ['Talk', 'Event'] },
    { id: 'workshops',    label: 'Workshops & Teaching',   types: ['Workshop'] },
    { id: 'publications', label: 'Publications',           types: ['Publication', 'Publication-Review'] },
    { id: 'press',        label: 'Press',                  types: ['Media'] },
    { id: 'projects',     label: 'Projects',               types: ['Project', 'Class_Project'] }
  ];

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clean = s => String(s ?? '').replace(/\s+/g, ' ').trim();
  const isUrl = s => /^https?:\/\//i.test(clean(s));

  function row(e) {
    const title = clean(e.Title);
    const place = [clean(e.City), clean(e.Country)].filter(Boolean).join(' ');
    const rest  = [clean(e.Institution), place].filter(Boolean).join(', ');
    const titleHtml = isUrl(e.Link)
      ? `<a href="${esc(clean(e.Link))}" target="_blank" rel="noopener">${esc(title)}</a>`
      : `<span class="cv-title">${esc(title)}</span>`;
    return `<li><span class="cv-year">${esc(clean(e.Year))}</span><span class="cv-text">${titleHtml}${rest ? ', ' + esc(rest) : ''}</span></li>`;
  }

  function render(rows) {
    const out = [];
    SECTIONS.forEach(sec => {
      const seen = new Set();
      const items = rows
        .filter(e => clean(e.Title) && clean(e.Type) !== 'Hero')
        .filter(e => sec.match ? sec.match(e) : sec.types.includes(clean(e.Type)))
        .filter(e => {                                  // drop duplicates
          const k = (clean(e.Year) + '|' + clean(e.Title)).toLowerCase();
          if (seen.has(k)) return false;
          seen.add(k); return true;
        })
        .sort((a, b) => (parseInt(b.Year) || 0) - (parseInt(a.Year) || 0));
      if (!items.length) return;
      out.push(`
        <div class="cv-section" id="${sec.id}">
          <h2 class="ab-label">${esc(sec.label)}</h2>
          <ul class="cv-list">${items.map(row).join('')}</ul>
        </div>`);
    });
    document.getElementById('cv').innerHTML = out.join('') || '<p class="ab-loading">No entries yet.</p>';

    // jump to #anchor once the sections exist
    if (location.hash) {
      const t = document.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView();
    }
  }

  async function load() {
    try {
      const res = await fetch(getSheetURL(GOOGLE_SHEET_URL));
      if (!res.ok) throw new Error(res.status);
      render(parseCSV(await res.text()));
    } catch (err) {
      console.error('Could not load CV', err);
      const cv = document.getElementById('cv');        // nothing to show: leave the page without the CV block, no message
      cv.innerHTML = '';
      cv.hidden = true;
    }
  }

  load();
})();
