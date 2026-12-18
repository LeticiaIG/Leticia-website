// Translations
const translations = {
  en: {
    work: 'Works',
    talks: 'Talks',
    publications: 'Publications',
    blog: 'Blog',
    about: 'About',
    selectedWorks: 'Selected Works',
    talksWorkshops: 'Talks & Workshops',
    moreInWorks: 'More in Works ›',
    moreInTalks: 'More in Talks ›',
    moreInPubs: 'More in Publications ›',
    moreInMedia: 'More in Media ›',
    latest: 'Highlights',
    archive: 'Archive',
    education: 'Education',
    experience: 'Experience',
    awards: 'Awards',
    getInTouch: 'Get in touch →',
    bioTagline: 'Available for talks, collaborations and consulting.',
    bioSecondary: "Born in Madrid, trained as an architect and computational designer at UPM — Polytechnic University of Madrid. Spent years working on how technology can make cities more human. I model how people perceive, navigate, and feel cities and spaces—then feed that back into design tools and digital simulations. Now a PhD researcher at MIT Media Lab's City Science group.",
    roles: ['Urban Researcher', 'Computational Designer', 'PhD Candidate', 'Architect', 'City Scientist']
  },
  es: {
    work: 'Trabajos',
    talks: 'Charlas',
    publications: 'Publicaciones',
    blog: 'Blog',
    about: 'Sobre mí',
    selectedWorks: 'Trabajos Seleccionados',
    talksWorkshops: 'Charlas & Talleres',
    moreInWorks: 'Más trabajos ›',
    moreInTalks: 'Más charlas ›',
    moreInPubs: 'Más publicaciones ›',
    moreInMedia: 'Más medios ›',
    latest: 'Recientes',
    archive: 'Archivo',
    education: 'Educación',
    experience: 'Experiencia',
    awards: 'Premios',
    getInTouch: 'Contactar →',
    bioTagline: 'Disponible para charlas, colaboraciones y consultoría.',
    bioSecondary: 'Nacida en Madrid, formada como arquitecta y diseñadora computacional en la UPM — Universidad Politécnica de Madrid. Años trabajando en cómo la tecnología puede hacer las ciudades más humanas. Modelo cómo las personas perciben, navegan y sienten ciudades y edificios—y lo integro en herramientas de diseño y simulaciones digitales. Ahora investigadora doctoral en el MIT Media Lab, grupo City Science.',
    roles: ['Investigadora Urbana', 'Diseñadora Computacional', 'Doctoranda', 'Arquitecta', 'City Scientist']
  }
};

let currentLang = 'en';

function switchLanguage() {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  const t = translations[currentLang];
  
  // Update nav
  document.querySelector('a[href="#works"]').textContent = t.work;
  document.querySelector('a[href="#blog"]').textContent = t.blog;
  document.querySelector('a[href="#publications"]').textContent = t.publications;
  document.querySelector('a[href="#about"]').textContent = t.about;
  document.getElementById('lang-switch').textContent = currentLang === 'en' ? 'ES' : 'EN';
  
  // Update section headers
  const blogH2 = document.querySelector('#blog h2');
  const pubsH2 = document.querySelector('#publications h2');
  if (blogH2) blogH2.textContent = t.blog;
  if (pubsH2) pubsH2.textContent = t.publications;
  
  // Update more links
  const worksMore = document.querySelector('#works .more-link');
  const pubsMore = document.querySelector('#publications .more-link');
  const mediaMore = document.querySelector('#media .more-link');
  if (worksMore) worksMore.textContent = t.moreInWorks;
  if (pubsMore) pubsMore.textContent = t.moreInPubs;
  if (mediaMore) mediaMore.textContent = t.moreInMedia;
  
  // Update media tabs
  const tabs = document.querySelectorAll('.media-tab');
  if (tabs[0]) tabs[0].textContent = t.latest;
  if (tabs[1]) tabs[1].textContent = t.archive;
  
  // Update about section
  document.querySelector('.bio-tagline').textContent = t.bioTagline;
  document.querySelector('.bio-secondary').textContent = t.bioSecondary;
  document.querySelector('.contact-btn').textContent = t.getInTouch;
  
  // Update about grid headers
  const aboutHeaders = document.querySelectorAll('.about-grid h3');
  if (aboutHeaders[0]) aboutHeaders[0].textContent = t.education;
  if (aboutHeaders[1]) aboutHeaders[1].textContent = t.experience;
  if (aboutHeaders[2]) aboutHeaders[2].textContent = t.awards;
  
  // Update rotating roles
  window.currentRoles = t.roles;
}

// Hero Slider functionality
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initHeaderScroll();
  initRotatingRole();
  initCVToggle();
  
  // Language switch
  document.getElementById('lang-switch').addEventListener('click', (e) => {
    e.preventDefault();
    switchLanguage();
  });
});

// CV Toggle functionality
function initCVToggle() {
  const toggle = document.getElementById('cv-toggle');
  const content = document.getElementById('cv-content');
  
  if (!toggle || !content) return;
  
  toggle.addEventListener('click', () => {
    const isOpening = !content.classList.contains('open');
    toggle.classList.toggle('active');
    content.classList.toggle('open');

    if (isOpening) {
      // Wait for the CSS expand transition, then scroll into view
      setTimeout(() => {
        content.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  });
}

// Rotating role text in About section and intro slide
function initRotatingRole() {
  const roleElement = document.getElementById('rotating-role');
  const roleElementSlide = document.getElementById('rotating-role-slide');
  
  if (!roleElement && !roleElementSlide) return;
  
  window.currentRoles = translations[currentLang].roles;
  let currentIndex = 0;
  
  setInterval(() => {
    // Fade out both elements
    if (roleElement) roleElement.classList.add('fade');
    if (roleElementSlide) roleElementSlide.classList.add('fade');
    
    setTimeout(() => {
      const roles = window.currentRoles || translations[currentLang].roles;
      currentIndex = (currentIndex + 1) % roles.length;
      
      // Update both elements
      if (roleElement) {
        roleElement.textContent = roles[currentIndex];
        roleElement.classList.remove('fade');
      }
      if (roleElementSlide) {
        roleElementSlide.textContent = roles[currentIndex];
        roleElementSlide.classList.remove('fade');
      }
    }, 300);
  }, 3000);
}

function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');
  
  if (!slides.length) return;
  
  let currentSlide = 0;
  let autoSlideInterval;
  let isFrozen = false; // Track if slider is frozen on About slide
  const AUTO_SLIDE_DELAY = 5000; // 5 seconds
  const LAST_SLIDE_INDEX = slides.length - 1; // About slide
  
  function goToSlide(index) {
    // Remove active class from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Update current slide index
    currentSlide = index;
    
    // Handle wrapping (but not if going to last slide)
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Freeze on last slide (About)
    if (currentSlide === LAST_SLIDE_INDEX) {
      stopAutoSlide();
      isFrozen = true;
    }
  }
  
  function nextSlide() {
    // Don't auto-advance past the last slide
    if (currentSlide === LAST_SLIDE_INDEX) {
      stopAutoSlide();
      isFrozen = true;
      return;
    }
    goToSlide(currentSlide + 1);
  }
  
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }
  
  function startAutoSlide() {
    if (isFrozen) return; // Don't restart if frozen
    autoSlideInterval = setInterval(nextSlide, AUTO_SLIDE_DELAY);
  }
  
  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }
  
  function resetAutoSlide() {
    stopAutoSlide();
    // Only restart auto-slide if not on last slide
    if (currentSlide !== LAST_SLIDE_INDEX) {
      isFrozen = false;
      startAutoSlide();
    }
  }
  
  // Arrow navigation
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      // If frozen on last slide, go to first slide
      if (isFrozen && currentSlide === LAST_SLIDE_INDEX) {
        isFrozen = false;
        goToSlide(0);
        startAutoSlide();
      } else {
        goToSlide(currentSlide + 1);
        resetAutoSlide();
      }
    });
  }
  
  // Indicator navigation
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      goToSlide(index);
      resetAutoSlide();
    });
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoSlide();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoSlide();
    }
  });
  
  // Start auto-slide
  startAutoSlide();
  
  // Pause on hover
  const sliderContainer = document.querySelector('.slider-container');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoSlide);
    sliderContainer.addEventListener('mouseleave', startAutoSlide);
  }
}

// Header scroll effect + Active nav highlighting
function initHeaderScroll() {
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    // Header background
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Active section highlighting
    let currentSection = '';
    const scrollPos = window.scrollY + 150; // Offset for header
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    // Update nav links
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
}

// Cargar y renderizar datos del CV
document.addEventListener('DOMContentLoaded', async () => {
  console.log('DOM loaded, starting data fetch...');
  
  try {
    // Cargar datos principales primero (crítico)
  const data = await loadCVData();
    console.log('CV data loaded:', data ? 'success' : 'failed');

  if (data) {
      console.log('Works:', data.works?.length, 'Talks:', data.talks?.length, 'Media:', data.media?.length);
      // Hero - cargar imagen/video
      renderHeroMedia(data);
      if (data.works?.length) {
        renderWorksStory(data.works);
      }
      // Research - card grid
      renderResearchList(data.publications || [], data.media || [], data.works || []);
      // Activity - bento + compact mentions
      renderActivitySection(data.media || [], data.awards || [], data.talks || [], data.works || []);
      // Upcoming events
      renderUpcoming(data.upcoming || []);
      if (data.about) renderAbout(data.about);
    } else {
      console.error('No data received from Google Sheets');
      // Load demo data as fallback
      loadDemoData();
    }
    
    // Cargar socials de forma separada (no crítico)
    try {
      const socials = await loadSocialsData();
      if (socials) {
        updateSocialLinks(socials);
      }
    } catch (e) {
      console.warn('Could not load socials:', e);
    }
  } catch (error) {
    console.error('Error loading CV data:', error);
    console.log('Loading demo data as fallback...');
    loadDemoData();
  }
});

// Actualizar enlaces de redes sociales dinámicamente
function updateSocialLinks(socials) {
  // Si no hay datos de socials válidos, no hacer nada
  if (!socials || Object.keys(socials).length === 0 || Object.values(socials).every(v => !v)) {
    console.log('No social links data available, keeping default links');
    return;
  }
  
  // Formatear WhatsApp (agregar prefijo si es necesario)
  const whatsappNum = socials.whatsapp || socials.telefono;
  const whatsappLink = whatsappNum ? `https://wa.me/${whatsappNum.replace(/[^0-9]/g, '')}` : null;
  
  // Mapeo de plataformas a sus enlaces
  const links = {
    linkedin: socials.linkedin || socials.linkedIn,
    instagram: socials.instagram || socials.instragram, // typo common
    scholar: socials['google scholar'] || socials.googlescholar || socials.scholar,
    whatsapp: whatsappLink,
    email: socials.email ? `mailto:${socials.email}` : null
  };
  
  // Actualizar botón flotante de WhatsApp
  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBtn && links.whatsapp) {
    whatsappBtn.href = links.whatsapp;
  }
  
  // Actualizar enlaces en About section
  const aboutSocial = document.querySelector('.about-social');
  if (aboutSocial && Object.values(links).some(v => v)) {
    aboutSocial.innerHTML = `
      ${links.linkedin ? `<a href="${links.linkedin}" target="_blank">LinkedIn</a>` : ''}
      ${links.instagram ? `<a href="${links.instagram}" target="_blank">Instagram</a>` : ''}
      ${links.scholar ? `<a href="${links.scholar}" target="_blank">Scholar</a>` : ''}
      ${links.whatsapp ? `<a href="${links.whatsapp}" target="_blank">WhatsApp</a>` : ''}
    `;
  }
  
  // Actualizar enlaces en Footer
  const footerSocial = document.querySelector('footer .social-links');
  if (footerSocial && Object.values(links).some(v => v)) {
    footerSocial.innerHTML = `
      ${links.linkedin ? `<a href="${links.linkedin}" target="_blank">LinkedIn</a>` : ''}
      ${links.instagram ? `<a href="${links.instagram}" target="_blank">Instagram</a>` : ''}
      ${links.scholar ? `<a href="${links.scholar}" target="_blank">Google Scholar</a>` : ''}
      ${links.whatsapp ? `<a href="${links.whatsapp}" target="_blank">WhatsApp</a>` : ''}
      <a href="mailto:leticiai@mit.edu">Email</a>
    `;
  }
  
  // Solo mostrar el log si hay enlaces válidos
  const hasValidLinks = Object.values(links).some(v => v);
  if (hasValidLinks) {
    console.log('Social links loaded:', links);
  }
}

// MIT Media Lab style - smart grid filling with paired cards

// Archived works - only shown when "More" is clicked
const ARCHIVED_WORKS = [
  'ORILUM',
  'Kinetic Origami',
  'Immersive Scope',
  'HairIO',
];

// Featured works - most impactful urban planning & design projects
const FEATURED_WORKS = [
  'Ghaf Woods',
  'Canopy',
  'Carbon',
  'Neighborhood-Scale',
  'Urban AI',
  'Zoning',
  'Autonomous Mobility',
  'PIX Moving',
  'Gastronomy',
  'Affordable Housing',
  'Climate',
  'Generative',
  'City Science',
  'Smart City',
  'Data-Driven'
];

// ======================================
// WORKS GRID RENDER (Asymmetric Grid)
// ======================================
function renderWorksStory(works) {
  const container = document.getElementById('works-grid');
  if (!container) return;

  const esc  = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim()
                     .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = v => String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const real = v => (v && !/placeholder/i.test(v)) ? v : '';

  // 1 · curated list (work-data.js)
  const curated = (typeof PROJECTS !== 'undefined') ? PROJECTS : [];
  const taken = new Set();
  curated.forEach(p => { taken.add(norm(p.title)); (p.aka || []).forEach(a => taken.add(norm(a))); });
  (typeof HIDDEN_PROJECTS !== 'undefined' ? HIDDEN_PROJECTS : []).forEach(t => taken.add(norm(t)));   // never shown

  // 2 · projects marked with an X in the sheet that are not already above
  const fromSheet = (works || [])
    .filter(w => String(w.Website || '').trim().toUpperCase() === 'X')
    .filter(w => /^(project|class_project)$/i.test(String(w.type || '').trim()))
    .filter(w => !taken.has(norm(w.title)))
    // a sheet title that only adds a subtitle to a curated one ("Madrid Nuevo Norte: …") is the same project
    .filter(w => !curated.some(p => norm(p.title).length >= 8 && norm(w.title).startsWith(norm(p.title))))
    .sort((a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0))
    .map(w => ({
      title: w.title,
      year: w.year,
      place: w.location,
      description: w.description,
      image: real(w.image),
      link: w.link,
      tags: tagsFor(w.type)
    }));

  // 3 · the order saved in project-order.js wins; anything not listed there comes after
  const order = (typeof PROJECT_ORDER !== 'undefined' ? PROJECT_ORDER : []).map(norm);
  const rank  = p => { const i = order.indexOf(norm(p.title)); return i === -1 ? order.length : i; };
  const full  = (typeof PROJECT_FULL !== 'undefined' ? PROJECT_FULL : []).map(norm);
  const all = curated.concat(fromSheet)
    .map((p, i) => ({ p, i }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
    .map(x => x.p);
  console.log('Projects:', curated.length, 'curated +', fromSheet.length, 'from the sheet');

  container.innerHTML = all.map(p => {
    const tags  = p.tags || [];
    const meta  = [p.year, p.place].filter(Boolean).join(' · ');
    const chips = tags.map(t => `<button type="button" class="tag-chip" data-tag="${esc(t)}">${esc(t)}</button>`).join('');
    const img   = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ''} onerror="this.remove()">` : '';
    const href  = p.id ? 'project.html?id=' + encodeURIComponent(p.id) : p.link;   // a project with a page of its own opens it
    const inner = `
        <div class="te-media"${p.video ? ` data-video="${esc(p.video)}"` : ''}><span class="te-media-type">${esc(p.title)}</span>${img}</div>
        <div class="te-cap">
          <span class="te-name">${esc(p.title)}</span>${href ? `<span class="te-go">${p.id ? '→' : '↗'}</span>` : ''}
          ${p.description ? `<span class="te-desc">${esc(p.description)}</span>` : ''}
          ${meta ? `<span class="te-meta">${esc(meta)}</span>` : ''}
          ${chips ? `<span class="item-tags">${chips}</span>` : ''}
        </div>`;
    const attrs = ` data-tags="${esc(tags.join('|'))}" data-title="${esc(p.title)}"`;
    const size  = full.includes(norm(p.title)) ? ' te-full' : '';
    return href
      ? `<a class="te-tile work-item${size}" href="${esc(href)}"${p.id ? '' : ' target="_blank" rel="noopener"'}${attrs}>${inner}</a>`
      : `<div class="te-tile work-item${size}"${attrs}>${inner}</div>`;
  }).join('');
}

// ======================================
// DEMO DATA FALLBACK
// ======================================
// Shown only when the Google Sheet cannot be read (and in previews without network).
// Keep it to rows that really are in the sheet: nothing here may be a placeholder.
function loadDemoData() {
  console.log('Loading demo data...');
  
  const demoData = {
    works: [
      { year: 2026, type: 'Hero', title: 'Hero Image', image: 'Images/hero-bg.mp4', Website: 'X' },
      // 1 — Featured (large card)
      { year: 2025, type: 'Project', title: 'Ghaf Woods Experience Centre', description: 'Award-winning biophilic urban ecosystem design with native Ghaf trees integrating sustainable forest living in Dubai.', location: 'Dubai, AE', image: 'Images/Ghafs.jpg', link: '', Website: 'X' },
      // 2 — Generative Experiences
      { year: 2025, type: 'Project', title: 'Generative Experiences: LLM Agent-Based Modeling and Citizen Narratives to Rehearse Urban Futures', description: 'A simulation platform for human behavior.', location: 'San Francisco, US', image: 'Images/SF.png', link: '', Website: 'X' },
      // 3 — Spirit Animals / Animal Robots
      { year: 2026, type: 'Project', title: 'Spirit Animals: Building animal-like robots as companions for cities to come', description: 'Designing companions for the city.', location: 'Boston, US', image: 'Images/spirit-animals.png', link: '', Website: 'X' },
      // 5 — PIX
      { year: 2019, type: 'Project', title: 'PIX: Rebuild the City with Autonomous Mobility', description: 'Self-driving mobility initiative exploring how autonomous vehicles can reshape urban infrastructure and public space.', location: 'Guiyang, CN', image: 'Images/PIX.png', link: '', Website: 'X' },
    ],
    publications: [
      { year: 2026, title: 'Comparative assessment of women\'s safety and mobility research methods in informal neighborhoods', journal: 'Nature NPJ Urban Sustainability', link: 'https://www.nature.com/articles/s42949-026-00358-5', image: 'Images/20241116_NAHM_AM_146.png', Website: 'X' },
      { year: 2025, title: 'Generative Agents in Agent-Based Modeling: Overview, Validation, and Emerging Challenges', journal: 'ACM DIS', link: '', image: 'Images/SF.png', Website: 'X' },
      { year: 2025, title: 'Neighborhood-Scale Carbon Emissions Impact: Engaging Visitors in Urban Sustainability', journal: 'Interactions 32 (6)', link: '', image: 'Images/20241116_NAHM_AM_146.png', Website: 'X' },
      { year: 2024, title: 'An agent-based model to evaluate the perception of safety', journal: 'Journal of Urban Planning and Development', link: '', image: 'Images/climate-newyork.png', Website: 'X' },
      { year: 2022, title: 'Cities: Affordable Housing Workshop', journal: 'Norman Foster Foundation', link: 'https://d1f6o4licw9har.cloudfront.net/flip/NFF22/54/index.html', image: 'Images/Cities NFF.png', Website: 'X' },
      { year: 2026, title: 'The challenges, methods, and opportunities of understanding informal urbanism: a case study in Lomas del Centinela, Mexico', journal: 'Nature NPJ Urban Sustainability', link: 'https://www.nature.com/articles/s42949-026-00360-x', image: 'Images/Canopy.jpg', Website: 'X' },
    ],
    talks: [
      // TEDx → hero card (image + most recognisable brand)
      { year: 2024, title: 'Transforming Cities: AI for a Human-Centered Future', institution: 'TEDxBoston: Countdown to AGI', link: 'https://www.media.mit.edu/events/tedxboston-countdown-to-artificial-general-intelligence/', image: 'Images/SF-talk.png', Website: 'X' },
      // Compact mentions
      { year: 2025, title: 'Community Carbon Impact Calculator', institution: 'NYC Climate Week', link: '', image: '', Website: 'X' },
      { year: 2025, title: 'Madrid 2050: Design Future Thinking', institution: 'COAM International Forum', link: 'https://www.instagram.com/letici.ai/p/DR0HbbfkSEr/', image: '', Website: 'X' },
      { year: 2025, title: 'Urban Biometrics (Vital Cities): Sensing the City', institution: 'MIT & Shanghai', link: '', image: '', Website: 'X' },
    ],
    media: [
      // El País → right-bottom card (international press, strong image)
      { year: 2025, title: 'The goat brigade that stops raging forest fires in Chile', outlet: 'El País (International Edition)', link: 'https://english.elpais.com/international/2025-07-26/the-goat-brigade-that-stops-raging-forest-fires-in-chile.html', image: 'Images/b82325fe-d869-4f90-8dd8-886df91a5f4e.png', Website: 'X' },
      // Compact mentions
      { year: 2024, title: 'Efficient doesn\'t always mean livable', outlet: 'Business Insider', link: 'https://www.businessinsider.es/tecnologia/espanola-investiga-mit-ia-disenar-mejores-ciudades-1242606', image: '', Website: 'X' },
    ],
    awards: [
      // Ghaf Woods → right-top card (2026 prize, strong image)
      { year: 2026, title: 'First Prize Ghaf Wood Competition', institution: 'METAMAT Ghaf Woods Development', image: 'Images/Ghafs.jpg', Website: 'X' },
      // Compact mentions
      { year: 2023, title: 'Holcim Scholarship Fellow', institution: 'Holcim Foundation', image: '', Website: 'X' },
      { year: 2022, title: 'La Caixa Postgraduate Fellowship', institution: 'La Caixa Foundation', image: '', Website: 'X' },
    ],
    upcoming: [
      { year: 2026, type: 'Talk', title: 'Human Experience in Current and Future Cities', institution: 'Norman Foster Institute', Upcoming: 'X' },
      { year: 2026, type: 'Publication', title: 'AI-Assisted Visioning Expands Civic Agency', institution: 'MIT', Upcoming: 'X' },
      { year: 2026, type: 'Publication', title: 'DIS', institution: 'DIS Conference', Upcoming: 'X' },
    ],
    about: {
      education: [],
      experience: []
    }
  };
  
  // Render with demo data
  renderHeroMedia(demoData); // Hero image/video
  if (demoData.works?.length) {
    renderWorksStory(demoData.works);
  }
  renderResearchList(demoData.publications || []);
  renderActivitySection(demoData.media || [], demoData.awards || [], demoData.talks || [], demoData.works || []);
  renderUpcoming(demoData.upcoming || []);
}

function renderWorks(works) {
  const container = document.getElementById('works-grid');
  if (!container) return;
  
  // Filter out featured projects that are already in story format
  const nonFeaturedWorks = works.filter(work => {
    const isFeatured = FEATURED_WORKS.some(fw => work.title?.includes(fw));
    const hasImage = work.image && !work.image.includes('placeholder');
    return !(isFeatured && hasImage); // Exclude featured projects with images
  });
  
  // Sort: archived last, then by year, then by having image
  nonFeaturedWorks.sort((a, b) => {
    const aFeatured = FEATURED_WORKS.some(fw => a.title?.includes(fw));
    const bFeatured = FEATURED_WORKS.some(fw => b.title?.includes(fw));
    const aArchived = ARCHIVED_WORKS.some(aw => a.title?.includes(aw));
    const bArchived = ARCHIVED_WORKS.some(aw => b.title?.includes(aw));
    const aHasImage = a.image && !a.image.includes('placeholder');
    const bHasImage = b.image && !b.image.includes('placeholder');
    
    // Archived projects last
    if (aArchived && !bArchived) return 1;
    if (bArchived && !aArchived) return -1;
    
    // Featured projects first
    if (aFeatured && !bFeatured) return -1;
    if (!aFeatured && bFeatured) return 1;
    
    // Then projects with images
    if (aHasImage && !bHasImage) return -1;
    if (!aHasImage && bHasImage) return 1;
    
    // Then by year (most recent first)
    return b.year - a.year;
  });

  // NO usar mappings - las imágenes ya vienen del CSV
  const mappedWorks = nonFeaturedWorks;
  
  const VISIBLE_COUNT = 6;
  const hasMore = mappedWorks.length > VISIBLE_COUNT;
  
  function renderWorkCards(worksToRender) {
    return worksToRender.map(work => {
      const hasImage = work.image && !work.image.includes('placeholder');
      const label = work.type || '';
      const location = work.location || '';
      // Truncate description to ~80 chars
      const shortDesc = work.description 
        ? (work.description.length > 80 
            ? work.description.substring(0, 80).trim() + '...' 
            : work.description)
        : '';
      return `
        <article class="project-card ${hasImage ? 'has-image' : ''}">
          ${hasImage ? `
            <div class="project-image">
              <img src="${work.image}" alt="${work.title}">
            </div>
          ` : ''}
          <div class="project-info">
            <span class="project-year">${work.year}${location ? ` · ${location}` : ''}</span>
            <h3 class="project-title">${work.title}</h3>
            ${shortDesc ? `<p class="project-desc">${shortDesc}</p>` : ''}
            ${label ? `<span class="project-label">${label}</span>` : ''}
          </div>
          ${work.link ? `<a href="${work.link}" target="_blank" class="card-link"></a>` : ''}
        </article>
      `;
    }).join('');
  }
  
  // Show curated selection
  const visibleWorks = mappedWorks.slice(0, VISIBLE_COUNT);
  container.innerHTML = renderWorkCards(visibleWorks);
  
  // Add "View all" link if there are more
  if (hasMore) {
    const viewAllLink = document.createElement('div');
    viewAllLink.className = 'view-all-projects';
    viewAllLink.innerHTML = `<a href="#works-full" class="view-all-link">View all projects →</a>`;
    container.parentElement.appendChild(viewAllLink);
    
    viewAllLink.querySelector('a').addEventListener('click', (e) => {
      e.preventDefault();
      container.innerHTML = renderWorkCards(mappedWorks);
      viewAllLink.remove();
    });
  }
}

function renderTalks(talks) {
  const container = document.getElementById('talks-list');
  container.className = 'timeline-grid';
  
  // Sort by year, then prioritize featured/with images
  talks.sort((a, b) => {
    // First by year (newest first)
    if (b.year !== a.year) return b.year - a.year;
    // Then prioritize featured
    if (a.featured && !b.featured) return -1;
    if (b.featured && !a.featured) return 1;
    return 0;
  });
  
  // Prioritize talks with images or featured for the visible ones
  const withImages = talks.filter(t => t.image || t.featured);
  const withoutImages = talks.filter(t => !t.image && !t.featured);
  const sortedTalks = [...withImages, ...withoutImages];
  
  const VISIBLE_COUNT = 3; // Show only 3 initially
  const visibleTalks = sortedTalks.slice(0, VISIBLE_COUNT);
  const hasMore = talks.length > VISIBLE_COUNT;
  
  function renderTalkCards(items) {
    return items.map((talk) => {
      // NO usar mappings - usar imagen del CSV directamente
      const talkImage = talk.image;
      const hasImage = talkImage && !talkImage.includes('placeholder');
      
      return `
        <article class="timeline-item">
          ${hasImage ? `
            <div class="timeline-item-image">
              <img src="${talkImage}" alt="${talk.title}">
            </div>
          ` : ''}
          <div class="timeline-item-content">
            <span class="type-badge">${talk.type}</span>
            <h3>${talk.link ? `<a href="${talk.link}" target="_blank">${talk.title}</a>` : talk.title}</h3>
            <p class="institution">${talk.institution}</p>
            <div class="meta">
              ${talk.location ? `${talk.location} · ` : ''}${talk.year}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }
  
  // Show only first 8 talks initially
  container.innerHTML = renderTalkCards(visibleTalks);
  
  // Handle "More in Talks" click to expand
  const moreLink = document.querySelector('#talks .more-link');
  if (moreLink && hasMore) {
    moreLink.addEventListener('click', (e) => {
      e.preventDefault();
      container.innerHTML = renderTalkCards(talks);
      moreLink.style.display = 'none';
    });
  } else if (moreLink && !hasMore) {
    moreLink.style.display = 'none';
  }
}

// Publications & Talks - Visual carousel with images
function renderVisualCarousel(media, awards, talks) {
  const container = document.getElementById('visual-carousel');
  if (!container) return;
  
  // Filtrar por columna Website si existe
  const hasWebsiteColumn = 
    media.some(m => m.Website !== undefined || m.website !== undefined) ||
    awards.some(a => a.Website !== undefined || a.website !== undefined) ||
    talks.some(t => t.Website !== undefined || t.website !== undefined);
  
  const filterByWebsite = (items) => {
    if (!hasWebsiteColumn) return items;
    return items.filter(item => 
      item.Website === 'X' || item.website === 'x' || item.Website === 'x' || item.website === 'X'
    );
  };
  
  // NO usar mappings - las imágenes ya vienen del CSV
  const mediaWithImages = filterByWebsite(media);
  const awardsFiltered = filterByWebsite(awards);
  const talksFiltered = filterByWebsite(talks);
  
  console.log('Carousel items after Website filter - Media:', mediaWithImages.length, 'Awards:', awardsFiltered.length, 'Talks:', talksFiltered.length);
  
  // Combine media, awards, and talks
  const mediaItems = mediaWithImages.map(m => ({
    ...m,
    itemType: 'Media',
    venue: m.outlet,
    image: realImage(m.image) || localCover(m.title)
  }));
  
  const awardItems = awardsFiltered.map(a => ({
    ...a,
    itemType: 'Award',
    venue: a.institution,
    image: a.image || null
  }));
  
  const talkItems = talksFiltered
    .filter(t => !t.type?.toLowerCase().includes('workshop'))
    .map(t => ({
      ...t,
      itemType: 'Talk',
      venue: t.institution,
      image: t.image || null  // NO usar mappings - usar imagen del CSV
    }));
  
  const allItems = [...mediaItems, ...awardItems, ...talkItems];
  
  // Sort: prioritize TED talks, then items with images, then by year (newest first)
  allItems.sort((a, b) => {
    const aIsTED = a.title?.toLowerCase().includes('ted') || a.venue?.toLowerCase().includes('ted');
    const bIsTED = b.title?.toLowerCase().includes('ted') || b.venue?.toLowerCase().includes('ted');
    
    // TED talks always come first
    if (aIsTED && !bIsTED) return -1;
    if (bIsTED && !aIsTED) return 1;
    
    const aHasImage = a.image && !a.image.includes('placeholder');
    const bHasImage = b.image && !b.image.includes('placeholder');
    
    // Items with images come first
    if (aHasImage && !bHasImage) return -1;
    if (bHasImage && !aHasImage) return 1;
    
    // Then sort by year (newest first)
    return b.year - a.year;
  });
  
  container.innerHTML = allItems.map(item => {
    const hasImage = item.image && !item.image.includes('placeholder');
    
    // Generate unique gradient for cards without images
    const gradientVariants = [
      'linear-gradient(135deg, #e63946 0%, #1a1a2e 50%, #457b9d 100%)',
      'linear-gradient(225deg, #457b9d 0%, #1a1a2e 40%, #e63946 100%)',
      'linear-gradient(180deg, #7b68a6 0%, #1a1a2e 60%, #e63946 100%)',
      'linear-gradient(45deg, #e63946 0%, #7b68a6 50%, #1a1a2e 100%)',
      'linear-gradient(315deg, #457b9d 0%, #7b68a6 40%, #1a1a2e 100%)',
      'linear-gradient(160deg, #1a1a2e 0%, #e63946 30%, #1a1a2e 70%, #457b9d 100%)',
    ];
    const gradientIndex = Math.abs(item.title.length + item.year) % gradientVariants.length;
    const cardGradient = gradientVariants[gradientIndex];
    
    return `
      <article class="visual-card ${hasImage ? 'has-image' : 'no-image'}" 
               ${hasImage ? `style="background-image: url('${item.image}'); background-size: cover; background-position: center;"` : `style="background: ${cardGradient}"`}>
        ${item.itemType === 'Award' ? '<div class="award-badge">🏆</div>' : ''}
        ${item.itemType === 'Talk' ? '<div class="award-badge talk-badge">🎤</div>' : ''}
        <div class="visual-card-overlay"></div>
        <div class="visual-card-content">
          <div class="visual-card-outlet">${item.venue || item.institution || 'Conference'}</div>
          <h3 class="visual-card-title">${item.title}</h3>
          <div class="visual-card-meta">
            <span class="visual-card-type visual-card-type-${item.itemType.toLowerCase()}">${item.itemType}</span>
            <span class="visual-card-year">${item.year}</span>
          </div>
        </div>
        ${item.link ? `<a href="${item.link}" target="_blank" class="visual-card-link"></a>` : ''}
      </article>
    `;
  }).join('');
  
  // Initialize carousel navigation
  initVisualCarousel();
}

function initWorksCarousel() {
  const container = document.getElementById('works-carousel');
  const prevBtn = document.querySelector('.works-nav.prev');
  const nextBtn = document.querySelector('.works-nav.next');
  
  if (!container || !prevBtn || !nextBtn) return;
  
  const scrollAmount = 420; // Larger cards
  
  prevBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
  
  nextBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
}

function initVisualCarousel() {
  const container = document.getElementById('visual-carousel');
  const prevBtn = document.querySelector('#publications .mini-nav.prev');
  const nextBtn = document.querySelector('#publications .mini-nav.next');
  
  if (!container) return;
  
  const scrollAmount = 340;
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }
}

// Media, Workshops & Awards - Clean text list with tabs
function renderTextList(media, talks, awards = []) {
  const container = document.getElementById('text-list');
  if (!container) return;
  
  // Get only workshops from talks
  const workshops = talks
    .filter(t => t.type?.toLowerCase().includes('workshop'))
    .map(w => ({
      ...w,
      itemType: 'Workshop',
      outlet: w.institution
    }));
  
  // Format awards as announcements
  const awardItems = awards.map(a => ({
    ...a,
    itemType: 'Award',
    outlet: a.institution
  }));
  
  // Combine all items
  const allItems = [
    ...media.map(m => ({ ...m, itemType: 'Media' })),
    ...workshops,
    ...awardItems
  ];
  
  // Sort by relevance: Awards first, then by year
  allItems.sort((a, b) => {
    // Priority: Award > Workshop > Media
    const priority = { 'Award': 3, 'Workshop': 2, 'Media': 1 };
    const aPriority = priority[a.itemType] || 0;
    const bPriority = priority[b.itemType] || 0;
    
    // First by priority, then by year
    if (aPriority !== bPriority) return bPriority - aPriority;
    return b.year - a.year;
  });
  
  // Latest: Mix of most relevant (2 awards, 2 media, 1 workshop if available)
  const latestAwards = allItems.filter(i => i.itemType === 'Award').slice(0, 2);
  const latestMedia = allItems.filter(i => i.itemType === 'Media').slice(0, 2);
  const latestWorkshops = allItems.filter(i => i.itemType === 'Workshop').slice(0, 1);
  
  const latestItems = [...latestAwards, ...latestMedia, ...latestWorkshops]
    .sort((a, b) => b.year - a.year)
    .slice(0, 5);
  
  // Archive: Everything else
  const latestIds = new Set(latestItems.map(i => i.title));
  const archiveItems = allItems
    .filter(i => !latestIds.has(i.title))
    .sort((a, b) => b.year - a.year);
  
  function renderItems(items) {
    if (items.length === 0) {
      return '<p class="no-items">No items in archive.</p>';
    }
    return items.map(item => `
      <article class="text-list-item ${item.itemType.toLowerCase()}">
        <div class="tl-year">${item.year}</div>
        <div class="tl-type">${item.itemType}</div>
        <div class="tl-content">
          <h3>${item.link ? `<a href="${item.link}" target="_blank">${item.title}</a>` : item.title}</h3>
          ${item.outlet ? `<p class="tl-outlet">${item.outlet}</p>` : ''}
        </div>
      </article>
    `).join('');
  }
  
  // Show latest by default
  container.innerHTML = renderItems(latestItems);
  
  // Tab functionality
  const tabs = document.querySelectorAll('#media-workshops .section-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      if (tab.dataset.tab === 'latest') {
        container.innerHTML = renderItems(latestItems);
      } else {
        container.innerHTML = renderItems(archiveItems);
      }
    });
  });
}

// ======================================
// RESEARCH LIST RENDER (Zoox Style - Image + List for Publications & Talks)
// ======================================
function renderResearchList(publications, media, works) {
  const listContainer = document.getElementById('research-list');
  if (!listContainer) {
    console.log('research-list container not found');
    return;
  }

  // Covers that live in the repo, for entries with no image in the sheet
  const LOCAL_COVERS = [
    [/becoming|spanish pavilion/i,                         'Images/becoming.webp'],
    [/affordable housing|norman foster/i,                   'Images/Cities NFF.png'],
    [/m[áa]s habitar|bienal espa|bienal de arquitectura/i,  'Images/bienale.jpg'],
    [/interactions|neighborhood-scale carbon/i,             'Images/catalog-open-ps-ExihbitX.png'],
    [/community carbon impact/i,                            'Images/20241116_NAHM_AM_146.png'],
    [/climate week|carbon impact calculator/i,              'Images/climate-newyork.png'],
    [/gastronomy/i,                                         'Images/gastronomy.png'],
    [/zoning/i,                                             'Images/SF-talk.png'],
    [/ghaf|canopy/i,                                        'Images/Canopy.jpg'],
    [/spirit animals/i,                                     'Images/spirit-animals.png']
  ];
  const localCover = t => (LOCAL_COVERS.find(([re]) => re.test(t || '')) || [])[1] || null;
  const realImage = v => (v && !/placeholder/i.test(v)) ? v : null;

  const clean = v => (v == null ? '' : String(v)).replace(/\s+/g, ' ').trim();
  const esc = v => clean(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const onSite = it => {
    const v = clean(it.Website || it.website).toUpperCase();
    return v === '' || v === 'X';
  };

  // Journals / conferences / books ── from publications
  const pubs = (publications || []).filter(onSite).map(p => ({
    type: 'Publication',
    title: p.title,
    venue: p.journal || p.venue || '',
    year: p.year,
    link: p.link,
    image: realImage(p.image) || localCover(p.title) || localCover(p.journal || p.venue),
    authors: p.authors || ''
  }));

  // Press ── from media
  const press = (media || []).filter(onSite).map(m => ({
    type: 'Media',
    title: m.title,
    venue: m.outlet || m.institution || '',
    year: m.year,
    link: m.link,
    image: realImage(m.image) || localCover(m.title)
  }));

  // Exhibitions ── from works
  const exhibitions = (works || []).filter(onSite)
    .filter(w => /^exhibit(ion)?$/i.test(clean(w.type)))
    .map(w => ({
      type: 'Exhibit',
      title: w.title,
      venue: w.institution || w.location || '',
      year: w.year,
      link: w.link,
      image: realImage(w.image) || localCover(w.title) || localCover(w.institution)
    }));

  const isBook = it => /catalog|catálogo|biennale|bienal|pavilion|book|magazine|review|foundation/i.test(it.venue || '');

  // Curated list (publications-data.js) wins over the sheet for publications
  const curated = (typeof PUBLICATIONS !== 'undefined' && PUBLICATIONS.length)
    ? (typeof PUBLICATION_GROUPS !== 'undefined' ? PUBLICATION_GROUPS : []).map(g => ({
        label: g.label,
        key: g.key,          // pub-group--<key>: lets a group have its own layout (te.css)
        items: PUBLICATIONS.filter(x => x.group === g.key).map(x => ({
          type: 'Publication',
          title: x.title,
          venue: x.venue,
          year: x.year,
          link: x.story ? ('project.html?id=' + encodeURIComponent(x.story) + '&paper=1')    // told on a project page: opens it under the paper’s title
              : x.id ? ('publication.html?id=' + encodeURIComponent(x.id)) : x.link,
          internal: !!(x.story || x.id),
          note: x.note,
          authors: x.authors,
          image: x.cover || localCover(x.title) || localCover(x.venue),
          fill: !!x.coverFill && !x.tileCover,
          spread: (!!x.coverSpread || !!x.coverWide) && !x.tileCover,   // with tileCover these describe the picture of the main page, not the cover
          whole: !!x.coverWide && !x.tileCover,
          focus: x.tileCover ? '' : (x.coverFocus || '')
        }))
      })).filter(g => g.items.length)
    : null;

  // exhibitions are listed under "exhibits & events" (renderActivitySection)
  const GROUPS = curated ? curated : [
    { label: 'Papers',               items: pubs.filter(p => !isBook(p)) },
    { label: 'Books & catalogues',   items: pubs.filter(isBook) }
  ];

  const byYear = (a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0);

  const card = it => {
    const cover = it.image
      ? `<img class="cover-img" src="${esc(it.image)}" alt="${esc(it.title)}" loading="lazy"${it.focus ? ` style="object-position:${esc(it.focus)}"` : ''}>`
      : `<div class="cover-type"><span>${esc(it.venue || it.title)}</span></div>`;
    const caption = `${esc(it.title)}${it.venue ? ' | ' + esc(it.venue) : ''}${it.year ? ' (' + esc(it.year) + ')' : ''}`;
    const note = it.note ? `<p class="cover-note">${esc(it.note)}</p>` : '';
    const inner = `<div class="cover${(it.fill || it.spread) && !it.whole ? ' cover--fill' : ''}${it.spread ? ' cover--spread' : ''}${it.whole ? ' cover--whole' : ''}">${cover}</div><p class="cover-caption">${caption}</p>${note}${tagChips(it.type)}`;
    const target = it.internal ? '' : ' target="_blank" rel="noopener"';
    const cls = 'pub-item' + (it.spread ? ' pub-item--spread' : '');   // a two-page spread takes two columns
    return clean(it.link)
      ? `<a class="${cls}" href="${esc(it.link)}"${target}${tagAttr(it.type)}>${inner}</a>`
      : `<div class="${cls}"${tagAttr(it.type)}>${inner}</div>`;
  };

  const html = GROUPS
    .filter(g => g.items.length)
    .map(g => `
      <section class="pub-group${g.key ? ' pub-group--' + g.key : ''}">
        <h3 class="pub-group-title">${g.label}</h3>
        <div class="pub-covers">${g.items.sort(byYear).map(card).join('')}</div>
      </section>`)
    .join('');

  listContainer.innerHTML = html || '<p class="pub-empty">No publications yet.</p>';
  console.log('Rendering publications:', GROUPS.map(g => g.label + ':' + g.items.length).join(' '));
}

// Update research image on hover - cambio instantáneo como Zoox
window.updateResearchImage = function(imageSrc, element) {
  if (!imageSrc) return;
  
  const featuredImage = document.getElementById('research-featured-img');
  const container = document.getElementById('research-featured-image');
  
  if (!featuredImage || !container) return;
  
  // Remover clase active de todos los items
  document.querySelectorAll('.research-item-compact').forEach(item => {
    item.classList.remove('active');
  });
  
  // Añadir clase active al item actual
  if (element) {
    element.classList.add('active');
  }
  
  // Cambio instantáneo de imagen (ya precargadas)
  if (featuredImage.src !== imageSrc) {
    featuredImage.style.opacity = '0.8';
    
    setTimeout(() => {
      featuredImage.src = imageSrc;
      featuredImage.style.opacity = '1';
    }, 100); // Transición ultra rápida como Zoox
  }
};

// ======================================
// MEDIA LIST RENDER (Zoox Style - Image + List)
// ======================================
function renderMediaCards(media) {
  const listContainer = document.getElementById('media-list');
  const featuredImage = document.getElementById('media-featured-img');
  
  if (!listContainer || !featuredImage) {
    console.log('media containers not found');
    return;
  }
  
  // NO usar mappings - las imágenes ya vienen del CSV
  const mediaWithImages = media;
  
  // Sort by year, newest first
  const sortedMedia = mediaWithImages.sort((a, b) => b.year - a.year);
  
  // Take first 8 media items
  const mediaToShow = sortedMedia.slice(0, 8);
  
  console.log('Rendering media list:', mediaToShow.length);
  
  // Set first image as featured
  if (mediaToShow.length > 0 && mediaToShow[0].image) {
    featuredImage.src = mediaToShow[0].image;
  }
  
  // Render list items
  listContainer.innerHTML = mediaToShow.map((item, index) => {
    const badgeText = item.itemType || 'News';
    
    return `
      <a href="${item.link || '#'}" 
         target="_blank" 
         class="media-item-zoox"
         data-image="${item.image || ''}"
         onmouseenter="updateMediaImage('${item.image || ''}')">
        <div class="media-item-content">
          <h3 class="media-item-title">${item.title}</h3>
          <div class="media-item-meta">
            <span class="media-item-badge">${badgeText}</span>
            ${item.outlet ? `<span class="media-item-outlet">${item.outlet}</span>` : ''}
          </div>
        </div>
        <div class="media-item-arrow">→</div>
      </a>
    `;
  }).join('');
  
  console.log('Media list rendered');
}

// Update featured image on hover (global function)
window.updateMediaImage = function(imageSrc) {
  const featuredImage = document.getElementById('media-featured-img');
  if (featuredImage && imageSrc) {
    featuredImage.style.opacity = '0.7';
    setTimeout(() => {
      featuredImage.src = imageSrc;
      featuredImage.style.opacity = '1';
    }, 200);
  }
};

// ======================================
// AWARDS LIST RENDER (Timeline Style)
// ======================================
function renderAwardsList(awards) {
  const container = document.getElementById('awards-list');
  if (!container) {
    console.log('awards-list container not found');
    return;
  }
  
  // Sort by year, newest first
  const sortedAwards = [...awards].sort((a, b) => b.year - a.year);
  
  console.log('Rendering awards:', sortedAwards.length);
  
  container.innerHTML = sortedAwards.map(award => `
    <article class="text-list-item award" data-type="Award">
      <div class="tl-year">${award.year}</div>
      <div class="tl-type">Award</div>
      <div class="tl-content">
        <h3>${award.title}</h3>
        ${award.institution ? `<p class="tl-outlet">${award.institution}</p>` : ''}
      </div>
    </article>
  `).join('');
}

function initPublicationPreview() {
  const preview = document.getElementById('publications-preview');
  if (!preview) return;
  
  const previewImg = preview.querySelector('img');
  const pubCards = document.querySelectorAll('.pub-card[data-image]');
  
  // Collect all images for auto-rotation
  const pubImages = Array.from(pubCards).map(card => card.getAttribute('data-image'));
  let currentImageIndex = 0;
  let autoRotateInterval;
  let isPaused = false;
  
  function showImage(src) {
    if (previewImg) {
      previewImg.style.opacity = '0';
      setTimeout(() => {
        previewImg.src = src;
        previewImg.style.opacity = '1';
      }, 150);
    }
  }
  
  function nextImage() {
    if (isPaused || pubImages.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % pubImages.length;
    showImage(pubImages[currentImageIndex]);
  }
  
  // Start auto-rotation (every 3 seconds)
  function startAutoRotate() {
    if (pubImages.length > 1) {
      autoRotateInterval = setInterval(nextImage, 3000);
    }
  }
  
  function stopAutoRotate() {
    clearInterval(autoRotateInterval);
  }
  
  // Hover pauses auto-rotation and shows that image
  pubCards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
      isPaused = true;
      stopAutoRotate();
      const imgIndex = pubImages.indexOf(card.getAttribute('data-image'));
      if (imgIndex !== -1) {
        currentImageIndex = imgIndex;
        showImage(pubImages[currentImageIndex]);
      }
    });
    
    card.addEventListener('mouseleave', () => {
      isPaused = false;
      startAutoRotate();
    });
  });
  
  // Start auto-rotation
  if (pubImages.length > 0) {
    showImage(pubImages[0]);
    startAutoRotate();
  }
}

function renderMedia(media) {
  const container = document.getElementById('media-list');
  container.className = 'media-nyt';
  media.sort((a, b) => b.year - a.year);

  const LATEST_COUNT = 4;
  const latestMedia = media.slice(0, LATEST_COUNT);
  const archiveMedia = media.slice(LATEST_COUNT);
  
  function renderArticles(items) {
    return items.map(item => `
      <article class="media-article">
        <div class="media-date">${item.year}</div>
        <div class="media-body">
          <h3>${item.link ? `<a href="${item.link}" target="_blank">${item.title}</a>` : item.title}</h3>
          <p class="media-author">${item.outlet}</p>
        </div>
      </article>
    `).join('');
  }
  
  // Show latest by default
  container.innerHTML = renderArticles(latestMedia);
  
  // Tab functionality
  const tabs = document.querySelectorAll('.media-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      if (tab.textContent === 'Highlights') {
        container.innerHTML = renderArticles(latestMedia);
      } else {
        container.innerHTML = archiveMedia.length > 0 
          ? renderArticles(archiveMedia)
          : '<p class="no-archive">No older articles in archive.</p>';
      }
    });
  });
}

function renderAwards(awards) {
  const container = document.getElementById('awards-list');
  awards.sort((a, b) => b.year - a.year);
  
  const MAX_ITEMS = 3; // Show only top 3 awards
  container.innerHTML = awards.slice(0, MAX_ITEMS).map(award => `
    <div class="award-item">
      <span class="year">${award.year}</span>
      <div>
        <h4>${award.title}</h4>
        <p class="institution">${award.institution}</p>
      </div>
    </div>
  `).join('');
}

function renderAbout(about) {
  const MAX_ITEMS = 3; // Show only 3 highlights per category
  
  // Education - top 3 only
  const educationList = document.getElementById('education-list');
  const experienceBox = document.getElementById('experience-list');
  if (!educationList || !experienceBox) return;   // the home page no longer shows the mini CV
  about.education.sort((a, b) => b.year - a.year);
  educationList.innerHTML = about.education.slice(0, MAX_ITEMS).map(edu => `
    <div class="education-item">
      <span class="year">${edu.year}</span>
      <div>
        <h4>${edu.degree}</h4>
        <p class="institution">${edu.institution}</p>
      </div>
    </div>
  `).join('');

  // Experience - top 3 only
  const experienceList = document.getElementById('experience-list');
  about.experience.sort((a, b) => b.year - a.year);
  experienceList.innerHTML = about.experience.slice(0, MAX_ITEMS).map(exp => `
    <div class="experience-item">
      <span class="year">${exp.year}</span>
      <div>
        <h4>${exp.role}</h4>
        <p class="institution">${exp.institution}</p>
      </div>
    </div>
  `).join('');
}

// Render Talks as horizontal carousel with cards
function renderTalksCarousel(talks) {
  const container = document.getElementById('talks-carousel');
  if (!container) return;
  
  // Sort by year (newest first)
  talks.sort((a, b) => b.year - a.year);
  
  // Render carousel cards with image and overlay
  container.innerHTML = talks.map((talk) => {
    // NO usar mappings - usar imagen del CSV directamente
    const localImage = talk.image || null;
    const hasImage = localImage && !localImage.includes('placeholder');
    
    return `
      <article class="talk-card ${hasImage ? '' : 'no-image'}">
        ${hasImage ? `
          <div class="talk-card-image">
            <img src="${localImage}" alt="${talk.title}">
          </div>
        ` : ''}
        <div class="talk-card-overlay">
          <span class="talk-card-year">${talk.year}</span>
          <h3 class="talk-card-title">${talk.title}</h3>
          <p class="talk-card-venue">${talk.institution}</p>
        </div>
        ${talk.link ? `<a href="${talk.link}" target="_blank" class="talk-card-link"></a>` : ''}
      </article>
    `;
  }).join('');
  
  // Initialize carousel navigation
  initTalksCarousel();
}

function initTalksCarousel() {
  const container = document.getElementById('talks-carousel');
  const prevBtn = document.querySelector('.talks-nav.prev');
  const nextBtn = document.querySelector('.talks-nav.next');
  
  if (!container || !prevBtn || !nextBtn) return;
  
  const scrollAmount = 320;
  
  prevBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
  
  nextBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
}

// ======================================
// HERO IMAGE/VIDEO LOADER
// ======================================
function renderHeroMedia(data) {
  const heroImage = document.getElementById('hero-image');
  const heroSlide = document.getElementById('hero-slide');
  
  if (!heroImage || !heroSlide) {
    console.log('Hero elements not found');
    return;
  }
  
  // Buscar entrada con Type = "Hero" o "hero"
  const allItems = [
    ...(data.works || []),
    ...(data.publications || []),
    ...(data.media || []),
    ...(data.talks || []),
    ...(data.awards || [])
  ];
  
  const heroEntry = allItems.find(item => 
    item.type?.toLowerCase() === 'hero' || 
    item.Type?.toLowerCase() === 'hero'
  );
  
  if (heroEntry && heroEntry.image) {
    console.log('✅ Hero media found:', heroEntry.image);
    
    // Detectar si es video o imagen
    const isVideo = heroEntry.image.match(/\.(mp4|webm|ogg|mov)$/i);
    
    if (isVideo) {
      // Reemplazar <img> por <video>
      heroSlide.innerHTML = `
        <video autoplay muted loop playsinline id="hero-video">
          <source src="${heroEntry.image}" type="video/mp4">
        </video>
      `;
      console.log('🎬 Video hero loaded');
    } else {
      // Actualizar imagen
      heroImage.src = heroEntry.image;
      heroImage.alt = heroEntry.title || 'Leticia Izquierdo';
      console.log('🖼️ Image hero loaded');
    }
  } else {
    console.log('ℹ️ No Hero entry found in Google Sheet, using default image');
  }
}

// ======================================
// ACTIVITY SECTION RENDER (bento + compact)
// ======================================
function renderActivitySection(media, awards, talks, works) {
  const esc = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim()
                    .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const onSite = i => String(i.Website || i.website || '').trim().toUpperCase() === 'X';
  const byYear = (a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0);

  const row = r => {
    const inner = `
        <span class="te-row-year">${esc(r.year)}</span>
        <span class="te-row-type">${esc(r.kind)}</span>
        <span class="te-row-title">${esc(r.title)}</span>
        <span class="te-row-where">${esc(r.where)}</span>
        <span class="te-row-go">${r.link ? '↗' : ''}</span>`;
    const attrs = ` data-tags="${esc(r.tags.join('|'))}"`;
    return r.link
      ? `<a class="te-row" href="${esc(r.link)}" target="_blank" rel="noopener"${attrs}>${inner}</a>`
      : `<div class="te-row"${attrs}>${inner}</div>`;
  };

  // EXHIBITS & EVENTS — exhibitions, talks, workshops and events marked with an X in the sheet.
  // The ones already shown as tiles (EVENTS in work-data.js) or listed under teaching
  // (TEACHING in work-data.js) are skipped.
  const eventsBox = document.getElementById('events-list');
  if (eventsBox) {
    const norm = v => String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const tiles = [];
    (typeof EVENTS !== 'undefined' ? EVENTS : []).forEach(e => [e.title].concat(e.aka || []).forEach(t => tiles.push(norm(t))));
    const taught = [];
    (typeof TEACHING !== 'undefined' ? TEACHING : []).forEach(e => taught.push(norm(e.title)));
    (typeof TALKS !== 'undefined' ? TALKS : []).forEach(t => taught.push(norm(t.title)));   // listed by hand below
    const inTiles = t => { const n = norm(t.title); return n && tiles.concat(taught).some(k => k.includes(n) || n.includes(k)); };
    const exhibits = (works || []).filter(w => /^exhibit(ion)?$/i.test(String(w.type || '').trim()));
    const rows = (talks || []).concat(exhibits)
      .filter(onSite)
      .filter(t => !inTiles(t))
      .sort(byYear)
      .map(t => {
        const kind = String(t.type || 'talk').toLowerCase();
        return {
          year: t.year, kind, title: t.title, link: t.link,
          where: [t.institution, t.location].filter(Boolean).join(' — '),
          tags: tagsFor(kind).length ? tagsFor(kind) : ['Exhibits & Events']
        };
      });
    const extra = (typeof TALKS !== 'undefined' ? TALKS : []).map(t => ({
      year: t.year, kind: t.kind || 'talk', title: t.title, link: t.link || '', where: t.where || '', tags: ['Exhibits & Events']
    }));
    eventsBox.innerHTML = rows.concat(extra).sort(byYear).map(row).join('');
  }

  // PRESS & AWARDS — curated news and awards (work-data.js) + media from the sheet
  const pressBox = document.getElementById('press-list');
  if (pressBox) {
    const news = (typeof NEWS !== 'undefined' ? NEWS : []).map(n => ({
      year: n.year, kind: n.kind || 'news', title: n.title, where: n.source || '', link: n.link, tags: []
    }));
    const key = v => String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const extra = {};
    Object.entries(typeof PRESS_LINKS !== 'undefined' ? PRESS_LINKS : {}).forEach(([t, url]) => { extra[key(t)] = url; });
    const inNews = m => news.some(n => key(n.title) === key(m.title));   // already listed by hand (NEWS)
    const press = (media || []).filter(onSite).filter(m => !inNews(m)).map(m => ({
      year: m.year, kind: 'press', title: m.title, where: m.outlet || m.institution || '', link: m.link || extra[key(m.title)] || '', tags: []
    }));
    // awards: the curated list (AWARDS in work-data.js) wins over the sheet
    const curated = (typeof AWARDS !== 'undefined' && AWARDS.length) ? AWARDS : null;
    const prizes = curated
      ? curated.map(a => ({ year: a.year, kind: 'award', title: a.title, where: a.where || '', link: a.link || '', tags: [] }))
      : (awards || []).filter(onSite).map(a => ({
          year: a.year, kind: 'award', title: a.title, where: [a.institution, a.location].filter(Boolean).join(' — '), link: '', tags: []
        }));
    pressBox.innerHTML = news.concat(press, prizes).sort(byYear).map(row).join('');
  }
}

// ======================================
// UPCOMING EVENTS RENDER
// ======================================
function renderUpcoming(upcomingItems) {
  const container = document.querySelector('#upcoming-section .upcoming-grid');
  
  if (!container) {
    console.log('Upcoming container not found');
    return;
  }
  
  if (!upcomingItems || upcomingItems.length === 0) {
    console.log('No upcoming events');
    // Mantener el contenido por defecto del HTML
    return;
  }
  
  console.log('Rendering upcoming events:', upcomingItems.length);
  
  // Ordenar por año (más reciente primero)
  const sorted = [...upcomingItems].sort((a, b) => b.year - a.year);
  
  // Render into the ticker inside the hero
  const ticker = document.getElementById('upcoming-banner-items');
  if (!ticker) return;

  // Build ticker items — Title · Institution (· Location if different)
  const makeItem = (item) => {
    const parts = [item.institution, item.location].filter(Boolean);
    const meta = [...new Set(parts)].join(' · '); // deduplicate
    const text = meta ? `${item.title} · ${meta}` : item.title;
    return `<span class="upcoming-ticker-item">${text}</span><span class="upcoming-ticker-sep">—</span>`;
  };

  const track = sorted.map(makeItem).join('');
  ticker.innerHTML = `<div class="upcoming-ticker-track">${track}${track}</div>`;
}

// ======================================
// SCROLL REVEAL ANIMATIONS (Zoox Style)
// ======================================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { 
    threshold: 0.05,
    rootMargin: '0px 0px -100px 0px' 
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Initialize scroll reveal on page load
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initParallaxScroll();
  initScrollProgress();
});

// ======================================
// PARALLAX SCROLLING (Zoox Style - Smooth)
// ======================================
function initParallaxScroll() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  if (parallaxElements.length === 0) return;
  
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
          const speed = parseFloat(element.dataset.parallax) || 0.5;
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top + scrolled;
          const elementHeight = element.offsetHeight;
          
          // Only apply parallax when element is in viewport
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const yPos = -(scrolled - elementTop) * speed;
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
          }
        });
        
        ticking = false;
      });
      
      ticking = true;
    }
  });
}

// ======================================
// SCROLL PROGRESS INDICATOR
// ======================================
function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);
  
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  });
}



// ======================================
// CATEGORY TAGS (nav filters)
// Derived from the sheet "Type" column.
// ======================================
const TAGS_BY_TYPE = {
  'project':            ['Cities'],
  'class_project':      ['Design'],
  'exhibit':            ['Exhibits & Events'],
  'exhibition':         ['Exhibits & Events'],
  'publication':        ['Publications'],
  'publication-review': ['Publications'],
  'workshop':           ['Exhibits & Events'],
  'talk':               ['Exhibits & Events'],
  'event':              ['Exhibits & Events']
  // classes (TEACHING in work-data.js) carry 'Teaching'
  // news, press and awards carry no tag: they only show under "all"
};
function tagsFor(type) {
  return TAGS_BY_TYPE[String(type || '').trim().toLowerCase()] || [];
}
function tagAttr(type) {
  const t = tagsFor(type);
  return t.length ? ` data-tags="${t.join('|')}"` : '';
}
function tagChips(type) {
  const t = tagsFor(type);
  return t.length ? `<span class="item-tags">${t.map(x => `<button type="button" class="tag-chip" data-tag="${x}">${x}</button>`).join('')}</span>` : '';
}

// ======================================
// SITE SEARCH (nav → Search)
// ======================================
(function initSearch() {
  document.addEventListener('DOMContentLoaded', () => {
    const toggle  = document.getElementById('search-toggle');
    const overlay = document.getElementById('search-overlay');
    const input   = document.getElementById('search-input');
    const results = document.getElementById('search-results');
    if (!toggle || !overlay || !input || !results) return;

    const open = () => { overlay.classList.add('is-open'); input.value = ''; results.innerHTML = ''; input.focus(); };
    const close = () => overlay.classList.remove('is-open');

    toggle.addEventListener('click', e => { e.preventDefault(); open(); });
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    // Everything on the page that can be searched
    const collect = () => {
      const groups = [
        ['Project',     '#works-grid .work-item'],
        ['Teaching',    '#teaching-list .te-row'],
        ['Publication', '#research-list .pub-item'],
        ['Event',       '#activity-section .te-tile:not(.te-filter-only), #events-list > *'],
        ['Press',       '#press-list > *'],
        ['Education',   '#education-list > *']
      ];
      const items = [];
      groups.forEach(([kind, sel]) => {
        document.querySelectorAll(sel).forEach(el => {
          const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
          if (text) items.push({ kind, text, el });
        });
      });
      return items;
    };

    let index = null;
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!index) index = collect();
      if (q.length < 2) { results.innerHTML = ''; return; }
      const hits = index.filter(i => i.text.toLowerCase().includes(q)).slice(0, 20);
      results.innerHTML = hits.length
        ? hits.map((h, i) => `<a href="#" data-i="${i}"><span class="sr-kind">${h.kind}</span>${h.text.slice(0, 110)}</a>`).join('')
        : '<a href="#"><span class="sr-kind">No results</span></a>';
      results.querySelectorAll('a[data-i]').forEach(a => {
        a.addEventListener('click', e => {
          e.preventDefault();
          const hit = hits[+a.dataset.i];
          close();
          if (hit && hit.el) {
            hit.el.classList.remove('hidden-project');
            hit.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    });
  });
})();


// ======================================
// WORKS: list / grid view switch + Information opens the CV
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('works-grid');
  document.querySelectorAll('.works-viewswitch .vs-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!grid) return;
      const view = btn.dataset.view;
      grid.classList.toggle('view-grid', view === 'grid');
      grid.classList.toggle('view-list', view === 'list');
      document.querySelectorAll('.works-viewswitch .vs-btn')
        .forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });

  const info = document.getElementById('information-link');
  if (info) {
    info.addEventListener('click', () => {
      const content = document.getElementById('cv-content');
      const toggle  = document.getElementById('cv-toggle');
      if (content && toggle && !content.classList.contains('open')) toggle.click();
    });
  }
});


// ======================================
// FILTER ROW  (all · cities · design · exhibits & events · teaching · publications)
// "all" shows everything; every other tab keeps only what carries that tag.
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const SECTIONS = ['#works-grid-section', '#events-section', '#teaching-section', '#research-section', '#press-section', '#education-section', '#collab-section'];
  const BLOCKS   = ['#activity-section', '#events-list', '#teaching-list'];   // parts of the events and teaching sections
  let current = 'All';

  // The wall of tiles: every tile takes one column (three on a screen, two on a phone —
  // see IMAGE WALL in te.css). A full-width tile (.te-full) takes a row of its own; the
  // row before it, and the last row of the grid, are closed by widening their last tile
  // so no hole is left. Recomputed on what is visible, and when the window changes size.
  function layoutTiles() {
    document.querySelectorAll('.te-grid').forEach(grid => {
      const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
      let used = 0, last = null;
      const closeRow = () => {
        if (last && used) {                       // an unfinished row: its last tile takes the empty columns
          const span = 1 + (cols - used);
          last.classList.add(span >= cols ? 'te-w4' : 'te-w2');
        }
        used = 0; last = null;
      };
      grid.querySelectorAll('.te-tile').forEach(t => {
        t.classList.remove('te-w2', 'te-w4');
        if (t.classList.contains('filtered-out')) return;
        if (t.classList.contains('te-full')) { closeRow(); return; }
        used = (used + 1) % cols;
        last = used ? t : null;
      });
      closeRow();
    });
  }

  // Order of the project tiles: PROJECT_ORDER under "all" (the order they are rendered in),
  // CATEGORY_ORDER[tab] under a tab — its projects first, the rest after them as in "all".
  function orderTiles() {
    const grid = document.getElementById('works-grid');
    if (!grid) return;
    const norm  = v => String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const tiles = [...grid.querySelectorAll('.te-tile')];
    if (tiles.some(t => t.dataset.pos == null)) tiles.forEach((t, i) => { t.dataset.pos = i; });   // just rendered
    const cats = (typeof CATEGORY_ORDER !== 'undefined' && CATEGORY_ORDER) || {};
    const rank = (cats[current] || []).map(norm);
    const key  = t => { const r = rank.indexOf(norm(t.dataset.title)); return r < 0 ? rank.length + Number(t.dataset.pos) : r; };
    const want = tiles.slice().sort((a, b) => key(a) - key(b));
    if (want.every((t, i) => t === tiles[i])) return;   // already in place
    want.forEach(t => grid.appendChild(t));
  }

  // Under "all" everything that has a picture — projects, events, publications — is shown
  // as one stream, newest first, without sections. The tiles are copies of the ones in the
  // grids below (which stay hidden under "all" and come back under their tabs).
  // MOVING TILES — a tile whose project has a video plays it, muted and looped, only while it is on screen
  const armed = new WeakSet();
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const watch = ('IntersectionObserver' in window && !still) ? new IntersectionObserver(entries => {
    entries.forEach(en => {
      const box = en.target;
      let v = box.querySelector('video');
      if (en.isIntersecting) {
        if (!v) {
          v = document.createElement('video');
          v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
          v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
          v.addEventListener('playing', () => v.classList.add('is-on'), { once: true });
          v.addEventListener('error', () => v.remove());
          v.src = box.dataset.video;
          box.appendChild(v);
        }
        const go = v.play(); if (go && go.catch) go.catch(() => {});
      } else if (v) v.pause();
    });
  }, { threshold: 0.35 }) : null;
  function armVideos() {
    if (!watch) return;
    document.querySelectorAll('.te-media[data-video]').forEach(m => { if (!armed.has(m)) { armed.add(m); watch.observe(m); } });
  }

  function buildAllGrid() {
    const grid = document.getElementById('all-grid');
    if (!grid) return;
    const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const yearOf = el => {
      const t  = ((el.querySelector('.te-meta') || {}).textContent || '');
      const ys = (t.match(/(19|20)\d{2}/g) || []).map(Number);
      return ys.length ? Math.max.apply(null, ys) : 0;
    };
    const copy = (sel, kind) => [...document.querySelectorAll(sel)]
      .filter(e => !e.classList.contains('te-filter-only'))
      .map(e => {
        const c = e.cloneNode(true);
        c.classList.remove('filtered-out', 'te-w2', 'te-w4', 'te-dragging');
        c.classList.add('te-clone');
        c.removeAttribute('data-tags');
        c.removeAttribute('draggable');
        return { el: c, year: yearOf(e), kind };
      });
    const pubs = (typeof PUBLICATIONS !== 'undefined' ? PUBLICATIONS : []).filter(p => !p.onlyInPublications).map(p => {   // onlyInPublications: kept off the main page
      const own  = p.story || p.id;     // a page on this site: the project page that tells the paper, or a publication page
      const href = p.story ? 'project.html?id=' + encodeURIComponent(p.story) + '&paper=1'
                 : p.id ? 'publication.html?id=' + encodeURIComponent(p.id) : (p.link || '');
      const el = document.createElement(href ? 'a' : 'div');
      el.className = 'te-tile te-tile--pub te-clone' + ((p.coverWide || p.coverFill) ? ' te-tile--pubfill' : '') + (p.coverSpread ? ' te-tile--pubspread' : '');   // a figure or a photo fills the square; a cover keeps a white margin
      if (href) { el.href = href; if (!own) { el.target = '_blank'; el.rel = 'noopener'; } }
      el.innerHTML = `
        <div class="te-media"><span class="te-media-type">${esc(p.title)}</span>${(p.tileCover || p.cover) ? `<img src="${esc(p.tileCover || p.cover)}" alt="${esc(p.title)}" loading="lazy"${p.coverFocus ? ` style="object-position:${esc(p.coverFocus)}"` : ''} onerror="this.remove()">` : ''}</div>
        <div class="te-cap">
          <span class="te-name">${esc(p.title)}</span>${href ? `<span class="te-go">${own ? '→' : '↗'}</span>` : ''}
          <span class="te-desc">${esc(p.venue || '')}</span>
          <span class="te-meta">${esc(['publication', p.year].filter(Boolean).join(' · '))}</span>
        </div>`;
      return { el, year: parseInt(p.year) || 0, kind: 'publication' };
    });
    const items = copy('#works-grid .te-tile', 'project').concat(copy('#activity-featured-grid .te-tile', 'event'), pubs);

    // newest first; inside a year the three kinds take turns, so they mix
    const years = [...new Set(items.map(i => i.year))].sort((a, b) => (b || -1) - (a || -1));
    const out = [];
    years.forEach(y => {
      const lanes = ['project', 'event', 'publication'].map(k => items.filter(i => i.year === y && i.kind === k));
      while (lanes.some(l => l.length)) lanes.forEach(l => { if (l.length) out.push(l.shift()); });
    });
    // the opener (the first project of PROJECT_ORDER) keeps the first place
    const first = (typeof PROJECT_ORDER !== 'undefined' && PROJECT_ORDER[0]) || '';
    const k = out.findIndex(i => i.kind === 'project' && i.el.dataset.title === first);
    if (k > 0) out.unshift(out.splice(k, 1)[0]);

    grid.innerHTML = '';
    out.forEach(i => grid.appendChild(i.el));
  }

  // TALKS, PRESS & AWARDS as one list under "all": copies of the rows of the two lists, newest first
  function buildLog() {
    const box = document.getElementById('log-list');
    if (!box) return;
    const rows = [...document.querySelectorAll('#events-list > .te-row, #press-list > .te-row')].map((e, i) => {
      const c = e.cloneNode(true);
      c.classList.remove('filtered-out');
      c.classList.add('te-clone');
      c.removeAttribute('data-tags');
      return { el: c, year: parseInt((e.querySelector('.te-row-year') || {}).textContent) || 0, i };
    }).sort((x, y) => y.year - x.year || x.i - y.i);
    box.replaceChildren(...rows.map(r => r.el));
  }

  function apply(tag) {
    current = tag || 'All';
    document.body.dataset.filter = current;
    const all = current === 'All';
    document.body.classList.toggle('view-all', all);
    if (all) { buildAllGrid(); buildLog(); }

    document.querySelectorAll('[data-tags]').forEach(el => {
      const tags = (el.dataset.tags || '').split('|').filter(Boolean);
      // .te-filter-only: shown under its tab only (it is already on the page under "all")
      el.classList.toggle('filtered-out', all ? el.classList.contains('te-filter-only') : !tags.includes(current));
    });

    document.querySelectorAll('.pub-group').forEach(g => {
      const any = [...g.querySelectorAll('.pub-item')].some(i => !i.classList.contains('filtered-out'));
      g.classList.toggle('filtered-out', !all && !any);
    });

    SECTIONS.concat(BLOCKS).forEach(sel => {
      const sec = document.querySelector(sel);
      if (!sec) return;
      const any = [...sec.querySelectorAll('[data-tags]')].some(i => !i.classList.contains('filtered-out'));
      sec.classList.toggle('filtered-out', !all && !any);
    });

    document.querySelectorAll('[data-filter]').forEach(a =>
      a.classList.toggle('is-active', (a.dataset.filter || '') === current));

    orderTiles();
    layoutTiles();
    armVideos();
  }

  function toContent() {
    const start = document.getElementById('content-start');
    if (start) start.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('[data-filter]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); apply(a.dataset.filter); toContent(); });
  });

  let resizing = null;
  window.addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(layoutTiles, 120); });

  // the small tags under each item filter too
  document.addEventListener('click', e => {
    const chip = e.target.closest && e.target.closest('.tag-chip');
    if (!chip) return;
    e.preventDefault();
    e.stopPropagation();
    apply(chip.dataset.tag);
    toContent();
  });

  // lists arrive later (Google Sheet) — keep layout and filter in step
  let pending = null;
  const refresh = () => { clearTimeout(pending); pending = setTimeout(() => apply(current), 30); };
  ['works-grid', 'research-list', 'events-list', 'press-list', 'teaching-list', 'activity-featured-grid'].forEach(id => {
    const el = document.getElementById(id);
    if (el) new MutationObserver(refresh).observe(el, { childList: true });
  });
  document.addEventListener('te:relayout', refresh);
  apply('All');
});


// ======================================
// INTRO — the name leaves the header while the intro is on screen,
// and Images/Intro/intro.mp4 plays behind it when the file exists.
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const intro = document.getElementById('hero-slider');
  if (intro && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      document.body.classList.toggle('intro-on', e.intersectionRatio > 0.3);
    }, { threshold: [0, 0.3, 0.6, 1] }).observe(intro);
  } else {
    document.body.classList.remove('intro-on');
  }

  const video = document.getElementById('intro-video');
  if (video && intro && video.dataset.src) {
    video.addEventListener('canplay', () => {
      intro.classList.add('has-video');
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    }, { once: true });
    video.addEventListener('error', () => video.remove(), { once: true });
    video.src = video.dataset.src;
    video.load();
  }
});



// ======================================
// REORDER PROJECTS
// On localhost (or with ?edit in the address) the footer shows "reorder projects".
// Drag a project onto another to move it, double-click one to make it full width,
// then "save order": it writes project-order.js, which keeps order and sizes.
// Under "all" you set the general order; under a tab (cities, design) the order of that tab.
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const grid   = document.getElementById('works-grid');
  const toggle = document.getElementById('te-edit-toggle');
  const bar    = document.getElementById('te-editbar');
  const note   = document.getElementById('te-edit-note');
  if (!grid || !toggle || !bar) return;

  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';
  const asked = new URLSearchParams(location.search).has('edit');
  if (!local && !asked) return;
  toggle.hidden = false;

  let dragged = null;
  const tileOf = e => e.target.closest && e.target.closest('#works-grid .te-tile');
  const clearMarks = () => grid.querySelectorAll('.te-drop-before, .te-drop-after')
    .forEach(t => t.classList.remove('te-drop-before', 'te-drop-after'));

  function setEditing(on) {
    document.body.classList.toggle('te-editing', on);
    bar.hidden = !on;
    grid.querySelectorAll('.te-tile').forEach(t => { t.draggable = on; });
    if (on) {
      note.textContent = 'drag a project to move it · double-click for full width.';
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  toggle.addEventListener('click', () => setEditing(!document.body.classList.contains('te-editing')));
  document.getElementById('te-edit-done').addEventListener('click', () => setEditing(false));

  // while reordering, tiles don't open their links
  grid.addEventListener('click', e => {
    if (document.body.classList.contains('te-editing')) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // double-click: full width on / off
  grid.addEventListener('dblclick', e => {
    const t = tileOf(e);
    if (!t || !document.body.classList.contains('te-editing')) return;
    e.preventDefault();
    t.classList.toggle('te-full');
    document.dispatchEvent(new Event('te:relayout'));
    note.textContent = (t.classList.contains('te-full') ? 'full width' : 'normal size') + ' — remember to save.';
  });

  grid.addEventListener('dragstart', e => {
    const t = tileOf(e);
    if (!t || !document.body.classList.contains('te-editing')) return;
    dragged = t;
    t.classList.add('te-dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', t.dataset.title || '');
  });
  grid.addEventListener('dragover', e => {
    const t = tileOf(e);
    if (!dragged || !t || t === dragged) return;
    e.preventDefault();
    const r = t.getBoundingClientRect();
    const before = e.clientX < r.left + r.width / 2;
    clearMarks();
    t.classList.add(before ? 'te-drop-before' : 'te-drop-after');
  });
  grid.addEventListener('drop', e => {
    const t = tileOf(e);
    if (!dragged || !t || t === dragged) return;
    e.preventDefault();
    const before = t.classList.contains('te-drop-before');
    grid.insertBefore(dragged, before ? t : t.nextSibling);
    const tab   = document.body.dataset.filter || 'All';
    const tiles = [...grid.querySelectorAll('.te-tile')];
    if (tab === 'All') {
      tiles.forEach((x, i) => { x.dataset.pos = i; });                       // the general order
      note.textContent = 'moved — remember to save the order.';
    } else if (typeof CATEGORY_ORDER !== 'undefined') {
      CATEGORY_ORDER[tab] = tiles.filter(x => !x.classList.contains('filtered-out') && x.dataset.title)
                                 .map(x => x.dataset.title);                 // the order of this tab only
      note.textContent = 'moved — this is the order of the “' + tab.toLowerCase() + '” tab. remember to save.';
    }
  });
  grid.addEventListener('dragend', () => {
    if (dragged) dragged.classList.remove('te-dragging');
    dragged = null;
    clearMarks();
  });

  document.getElementById('te-edit-save').addEventListener('click', async () => {
    const tiles  = [...grid.querySelectorAll('.te-tile')].filter(t => t.dataset.title)
                     .sort((a, b) => Number(a.dataset.pos) - Number(b.dataset.pos));   // the general ("all") order
    const titles = tiles.map(t => t.dataset.title);
    const wide   = tiles.filter(t => t.classList.contains('te-full')).map(t => t.dataset.title);
    const cats   = (typeof CATEGORY_ORDER !== 'undefined' && CATEGORY_ORDER) || {};
    const text =
      '/* Order and size of the projects on the home page.\n' +
      '   Saved from the site itself: footer → "reorder projects" (on localhost).\n' +
      '   PROJECT_ORDER  — the order under "all"; projects that are not listed come after these.\n' +
      '   PROJECT_FULL   — projects shown full width.\n' +
      '   CATEGORY_ORDER — the order inside each tab; projects that are not listed come\n' +
      '                    after these, in the PROJECT_ORDER order. */\n\n' +
      'const PROJECT_ORDER = ' + JSON.stringify(titles, null, 2) + ';\n\n' +
      'const PROJECT_FULL = ' + JSON.stringify(wide, null, 2) + ';\n\n' +
      'const CATEGORY_ORDER = ' + JSON.stringify(cats, null, 2) + ';\n';

    if (window.showSaveFilePicker) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: 'project-order.js',
          types: [{ description: 'JavaScript', accept: { 'text/javascript': ['.js'] } }]
        });
        const w = await handle.createWritable();
        await w.write(text);
        await w.close();
        note.textContent = 'saved as ' + handle.name + ' — it has to replace project-order.js in the site folder.';
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
    a.download = 'project-order.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    note.textContent = 'downloaded project-order.js — move it into the site folder, replacing the old one.';
  });
});


// ======================================
// EVENT TILES  (EVENTS in work-data.js)
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('activity-featured-grid');
  if (!box || typeof EVENTS === 'undefined') return;
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  box.innerHTML = EVENTS.map(e => {
    const internal = e.link && !/^https?:/i.test(e.link);
    const img = e.image ? `<img src="${esc(e.image)}" alt="${esc(e.title)}" loading="lazy"${e.focus ? ` style="object-position:${esc(e.focus)}"` : ''} onerror="this.remove()">` : '';
    const inner = `
        <div class="te-media"><span class="te-media-type">${esc(e.title)}</span>${img}</div>
        <div class="te-cap">
          <span class="te-name">${esc(e.title)}</span>${e.link ? `<span class="te-go">${internal ? '→' : '↗'}</span>` : ''}
          ${e.where ? `<span class="te-desc">${esc(e.where)}</span>` : ''}
          <span class="te-meta">${esc([e.kind, e.year].filter(Boolean).join(' · '))}</span>
        </div>`;
    const attrs = ` data-tags="${esc((e.tags || []).join('|'))}"`;
    const cls = 'te-tile featured-card' + (e.onlyFiltered ? ' te-filter-only' : '');   // te-filter-only: hidden under "all"
    if (!e.link) return `<div class="${cls}"${attrs}>${inner}</div>`;
    return `<a class="${cls}" href="${esc(e.link)}"${internal ? '' : ' target="_blank" rel="noopener"'}${attrs}>${inner}</a>`;
  }).join('');
});


// ======================================
// COLLABORATORS  (COLLABORATORS in work-data.js) — one line of names
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('collab-list');
  const sec = document.getElementById('collab-section');
  if (!box) return;
  const names = (typeof COLLABORATORS !== 'undefined' ? COLLABORATORS : []);
  if (!names.length) { if (sec) sec.hidden = true; return; }
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  box.innerHTML = names.map(n => `<span>${esc(n)}</span>`).join('<i> · </i>');
});


// ======================================
// EDUCATION  (EDUCATION in work-data.js) — the list at the end of the page
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('education-list');
  if (!box || typeof EDUCATION === 'undefined') return;
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const last = e => { const m = String(e.year).match(/\d{4}/g); return m ? +m[m.length - 1] : 0; };   // "2011–2016" counts as 2016
  box.innerHTML = EDUCATION.slice().sort((a, b) => last(b) - last(a)).map(e => {
    const inner = `
      <span class="te-row-year">${esc(e.year)}</span>
      <span class="te-row-type">education</span>
      <span class="te-row-title">${esc(e.title)}</span>
      <span class="te-row-where">${esc(e.where || '')}</span>
      <span class="te-row-go">${e.link ? '↗' : ''}</span>`;
    return e.link
      ? `<a class="te-row" href="${esc(e.link)}" target="_blank" rel="noopener" data-tags="">${inner}</a>`
      : `<div class="te-row" data-tags="">${inner}</div>`;
  }).join('');
});


// ======================================
// TEACHING  (classes & workshops)
// ======================================
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('teaching-list');
  if (!box || typeof TEACHING === 'undefined') return;
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // one list, newest first — the date is read from its text ('25 Sep 2026', 'Fall 2026', '2026–27'…)
  const MONTH  = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const SEASON = { winter: 1, spring: 3, summer: 6, fall: 9, autumn: 9 };
  const when = d => {
    const t = String(d || '').toLowerCase();
    const y = (t.match(/(19|20)\d{2}/) || [])[0];
    if (!y) return 0;                                               // no date: at the end
    const m = t.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/);
    const q = t.match(/winter|spring|summer|fall|autumn/);
    const day = (t.match(/(\d{1,2})\s+[a-z]{3}/) || [])[1] || 0;
    const month = m ? MONTH[m[0]] : q ? SEASON[q[0]] : /\d{4}\s*[–-]\s*\d{2}/.test(t) ? 13 : 0;   // '2026–27' opens its year
    return Number(y) * 10000 + month * 100 + Number(day);
  };

  box.classList.add('te-rows');
  box.innerHTML = TEACHING.slice().sort((a, b) => when(b.date) - when(a.date)).map(e => {
    const inner = `
        <span class="te-row-year">${esc(e.date || '')}</span>
        <span class="te-row-title">${esc(e.title)}${e.detail ? `<span class="te-row-detail">${esc(e.detail)}</span>` : ''}</span>
        <span class="te-row-where">${esc(e.where || '')}${e.whereNote ? `<span class="te-row-detail">${esc(e.whereNote)}</span>` : ''}</span>
        <span class="te-row-go">${e.link ? '↗' : ''}</span>`;
    return e.link
      ? `<a class="te-row te-row--teach" href="${esc(e.link)}" target="_blank" rel="noopener" data-tags="Teaching">${inner}</a>`
      : `<div class="te-row te-row--teach" data-tags="Teaching">${inner}</div>`;
  }).join('');
});
