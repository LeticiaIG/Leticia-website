/* ═══════════════════════════════════════════════════════════
   PUBLICATIONS — curated list (shown in the Research section)
   ───────────────────────────────────────────────────────────
   To add one: copy a { } block, keep the comma, fill it in.
     group  → 'peer' (journals + conferences) | 'report'
     cover  → (optional) image in the repo, e.g. 'Images/becoming.webp'
              coverFill: true makes it fill the tile (for spreads and photos);
              coverFocus: '0% 50%' says which part stays in view (left page here)
              coverSpread: true — a two-page spread: the tile is twice as wide
              and the publication is seen open
              coverWide: true — a landscape image: the tile is twice as wide and
              the whole image is shown, nothing cut
     tileCover → (optional) the picture for the square on the main page, when `cover`
              is the first page of the paper: the first page is shown under
              “publications”, the figure on the main page (coverWide, coverSpread,
              coverFill and coverFocus then speak about that figure only)
     link   → (optional) URL; without it the title is not clickable
     id     → (optional) gives the entry its own page: publication.html?id=…
              with `subtitle`, `about`, `credits` [{label, value}], `images` [paths]
              and `cta` {label, url}
     note   → (optional) small line under the caption
   ═══════════════════════════════════════════════════════════ */

const PUBLICATIONS = [

  /* ── Peer-reviewed publications — journals ──────────────── */
  {
    group: 'peer',
    year: 2026,
    authors: 'Izquierdo, L., Nawyn, J., Larson, K.',
    title: 'Comparative assessment of women’s safety and mobility research methods in informal neighborhoods',
    venue: 'npj Urban Sustainability 6, 103',
    note: 'First author',
    link: 'https://www.nature.com/articles/s42949-026-00358-5',
    cover: 'Images/projects/paper-npj-comparative.jpg',       // first page of the article
    tileCover: 'Images/projects/comparative-assessment.jpg',  // on the main page: the figure
    coverWide: true
  },
  {
    group: 'peer',
    year: 2026,
    authors: 'Rico, A., Izquierdo, L., Delgado, E., Gómez-Gutiérrez, M. L., Gamboa, M., Larson, K.',
    title: 'The challenges, methods, and opportunities of understanding informal urbanism: a case study in Lomas del Centinela, Mexico',
    venue: 'npj Urban Sustainability 6, 35',
    link: 'https://www.nature.com/articles/s42949-026-00360-x',
    cover: 'Images/projects/paper-npj-lomas.jpg',             // first page of the article
    tileCover: 'Images/projects/lomas-methods-diagram.jpg',   // on the main page: the multi-method diagram of the paper
    coverWide: true
  },
  {
    group: 'peer',
    year: 2025,
    authors: 'Izquierdo, L., Bílá, G., Iruretagoyena, M., Larson, K.',
    title: 'The Community Carbon Impact: Engaging Visitors in Urban Sustainability',
    venue: 'ACM Interactions 32(6), 12–15',
    note: 'First author · doi 10.1145/3769006',
    link: 'https://doi.org/10.1145/3769006',
    cover: 'Images/projects/paper-interactions.jpg',          // first page of the article
    tileCover: 'Images/projects/interactions-spread.jpg',     // on the main page: the open magazine, cropped close
    coverSpread: true,        // (the open magazine, on the main page)

    /* A page of its own: add `id`, `about`, `credits` and `images`.
       Entries without these keep linking straight to the publisher. */
    id: 'community-carbon-impact',
    subtitle: 'Engaging visitors in urban sustainability',
    about:
      'The Community Carbon Impact is an interactive installation and a research piece about how a ' +
      'neighbourhood’s everyday choices add up to its carbon footprint. Built with the Museum of Science ' +
      'Boston, it invites visitors to compose a street — housing, mobility, energy, food — and to watch the ' +
      'emissions of that street grow or shrink in front of them. The article in ACM Interactions reports on ' +
      'the design of the exhibit and on what we learned from the people who used it: that carbon becomes ' +
      'legible when it is tied to decisions a community can actually make, and that an exhibit floor is a ' +
      'useful place to test urban models with the people they are about.',
    credits: [
      { label: 'Authors',     value: 'Leticia Izquierdo, Gabriela Bílá, Maitane Iruretagoyena, Kent Larson' },
      { label: 'Published in', value: 'ACM Interactions 32(6), 12–15' },
      { label: 'Exhibited at', value: 'Museum of Science Boston · Climate Week NYC' },
      { label: 'Group',       value: 'City Science, MIT Media Lab' },
      { label: 'Year',        value: '2024–2025' }
    ],
    images: [
      'Images/projects/community-carbon-impact-museum.jpg',   // the installation in the museum
      'Images/20241116_NAHM_AM_146.png',
      'Images/catalog-open-ps-ExihbitX.png',
      'Images/bubble.png',
      'Images/climate-newyork.png'
    ],
    cta: { label: 'Read the article', url: 'https://doi.org/10.1145/3769006' }
  },
  {
    group: 'peer',
    year: 2025,
    authors: 'Adornetto, C., Mora, A., Hu, K., Izquierdo Garcia, L., Atchade-Adelomou, P., Greco, G., et al.',
    title: 'Generative Agents in Agent-Based Modeling: Overview, Validation, and Emerging Challenges',
    venue: 'IEEE Transactions on Artificial Intelligence · open access',
    link: 'https://ieeexplore.ieee.org/document/10985773',
    cover: 'Images/projects/paper-ieee-tai.jpg',              // first page of the article
    tileCover: 'Images/projects/generative-agents-paper.jpg', // on the main page: the GABM validation diagram
    coverWide: true
  },
  {
    group: 'peer',
    year: 2025,
    authors: 'Balderas-Cejudo, A., Iruretagoyena, M., Alonso, L., Church, M., Izquierdo, L., Hill, I., Larson, K.',
    title: 'Gastronomy and beyond: A collaborative initiative for rethinking food’s role in society, sustainability, and territory',
    venue: 'International Journal of Gastronomy and Food Science 39, 101118',
    link: 'https://www.sciencedirect.com/science/article/pii/S1878450X25000198',
    cover: 'Images/projects/gastronomy-cover.jpg',   // a cover made for this site, in the rectangle the others have: the banner of the initiative and the title of the article
    onlyInPublications: true      // not on the main page (under "all"); it stays in the publications tab
  },

  /* ── Peer-reviewed publications — conferences ───────────── */
  {
    group: 'peer',
    year: 2026,
    authors: 'Izquierdo, L. et al.',
    title: 'My Digital Twin Walks the City: Decisional Symmetry in Human–Agent Urban Navigation',
    venue: 'ACM DIS 2026, Singapore',
    note: 'First author · doi 10.1145/3802974.3809415',
    link: 'https://doi.org/10.1145/3802974.3809415',
    story: 'urban-simulacra',     // opens the page that tells the paper (PROJECTS in work-data.js); the link to DIS is at the end of it
    cover: 'Images/projects/paper-dis-digital-twin.jpg',      // first page of the paper (author version)
    tileCover: 'Images/projects/digital-twin.jpg',            // on the main page: the figure
    coverWide: true
  },
  {
    group: 'peer',
    year: 2021,
    authors: 'Izquierdo, L., Palomo, G., Grignard, A., Alonso, L., Siller, M., Larson, K.',
    title: 'An Agent-Based Model to Evaluate the Perception of Safety in Informal Settlements',
    venue: 'Proceedings of the 2020 Conference of The Computational Social Science Society of the Americas, pp. 113–130 · Springer',
    note: 'First author',
    cover: 'Images/projects/paper-csssa-safety.jpg',          // first page of the paper (author version)
    tileCover: 'Images/projects/safety-abm-collage.jpg',      // on the main page: the nine indicators above, the agent-based model below
    coverWide: true
  },
  {
    group: 'peer',
    year: 2020,
    authors: 'Izquierdo, L., Jara Figueroa, C. I., Alonso, L., Iruretagoyena, M., Babio, G., Larson, K.',
    title: 'Urban Safety Perception Metrics in Conflict-Sensitive Informal Settlements: A Case Study of Lomas del Centinela, Guadalajara (México)',
    venue: 'ACM KDD 2020, Humanitarian Mapping Workshop',
    note: 'First author',
    link: 'https://www.media.mit.edu/publications/urban-safety-perception-metrics-in-conflict-sensitive-informal-settlements-a-case-study-of-lomas-del-centinela-guadalajara-m-xico/',
    cover: 'Images/projects/paper-kdd-safety.jpg',                 // first page of the paper (author version)
    tileCover: 'Images/projects/safety-perception-indicators.jpg', // on the main page: “First weighting of the indicators”, from the publication’s page at the Media Lab
    coverWide: true
  },

  /* ── Reports, chapters & catalogues ─────────────────────── */
  {
    group: 'report',
    year: 2021,
    authors: 'Roza, V., Martin, C.',
    title: 'Sexual and Gender-based Violence: Road Map for Prevention and Response in Latin America and the Caribbean',
    venue: 'Inter-American Development Bank, Technical Note IDB-TN-02342',
    note: 'Contributor',
    cover: 'Images/projects/idb-sgbv-cover.jpg'
  },
  {
    group: 'report',
    year: 2022,
    authors: 'Norman Foster Foundation',
    title: 'Cities: Affordable Housing Workshop',
    venue: 'Norman Foster Foundation',
    note: 'Contribution',
    cover: 'Images/Cities NFF.png',
    coverSpread: true         // two pages: twice as wide, so both are seen
  },
  {
    group: 'report',
    year: 2021,
    authors: 'Acevedo, P. et al., with Izquierdo, L.',
    title: 'Informando lo informal: estrategias para generar información en asentamientos precarios',
    venue: 'Inter-American Development Bank',
    note: 'Chapter: “Taxonomía de las taxonomías”, p. 214',
    link: 'https://publications.iadb.org/es/informando-lo-informal-estrategias-para-generar-informacion-en-asentamientos-precarios',
    cover: 'Images/projects/informando-lo-informal-cover.jpg'
  },
  {
    group: 'report',
    year: 2021,
    authors: 'Pastor-Escuredo, D., Fernández-Aller, C., Salgado, J., Izquierdo, L., Huerta, M. Á.',
    title: 'Cities and Digitization: Building from Ethics',
    venue: 'Revista Diecisiete nº 4, “Ética y revolución digital”',
    link: 'https://www.slideshare.net/slideshow/tica-y-revolucin-digital-revista-diecisiete-n-4-2021/244718980',
    cover: 'Images/projects/seventeen-cover.jpg'
  },
  {
    group: 'report',
    authors: 'Sánchez de Madariaga, I., Novella Abril, I.',
    title: 'Manual for Introducing Participation in Major Urban Development Processes',
    venue: '“Gender in major urban initiatives”, a manual on gender in urban planning, with the examples of Madrid Nuevo Norte',
    note: 'Contributor',
    cover: 'Images/projects/gender-urban-initiatives-cover.jpg'
  },
  {
    group: 'report',
    year: 2018,
    authors: '',
    title: 'becoming — Spanish Pavilion catalogue',
    venue: '16th Venice Architecture Biennale',
    cover: 'Images/projects/becoming-book.jpg'    // the book
  },
  {
    group: 'report',
    year: 2018,
    authors: '',
    title: 'Más habitar, más humanizar — XIV Spanish Biennial of Architecture and Urbanism',
    venue: 'Selected project',
    cover: 'Images/bienale.jpg'
  },
  {
    group: 'report',
    year: 2017,
    authors: 'Izquierdo, L., Novella, I.',
    title: 'Gendered Innovations in Urban Planning: Designing Safe Spaces for Women',
    venue: 'Gendered Innovations, Stanford University — case study “Quality Urban Spaces: Gender Impact Assessment”',
    link: 'https://genderedinnovations.stanford.edu/case-studies/spaces.html#tabs-2',
    cover: 'Images/projects/gendered-innovations-cover.jpg',   // a cover made for this site (the case study is a web page and has none): my photo and its title
    tileCover: 'Images/projects/pradolongo-safety-audit.jpg',  // on the main page the photo fills the square: women’s safety audit at Pradolongo Park, Dec 2016
    coverFill: true,          // (for the photo on the main page)
    coverFocus: '45% 35%'
  },

];

const PUBLICATION_GROUPS = [
  { key: 'peer',   label: 'Peer-reviewed publications' },
  { key: 'report', label: 'Reports, chapters & catalogues' }
];
