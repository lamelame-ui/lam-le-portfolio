const projects = {
  hermes: {
    id: 'hermes',
    title: 'After Dark',
    subtitle: '— The HERMÈS Issue',
    client: 'Harper’s Bazaar Vietnam × Hermès',
    type: 'Magazine cover & editorial artwork',
    role: 'CGI Artist · 3D Design · Visual Effects',
    year: '2026',
    cover: 'assets/hermes-cover.jpg',
    description: 'A cover story shaped around a meeting of fashion, landscape and light. Depth mapping, background integration and careful colour work bring the photographed subject into an imagined horizon.',
    pages: 4,
    pageAlt: [
      'After Dark, the HERMÈS Issue — cover artwork and visual development notes.',
      'Colour variations and compositing process for the fashion portrait.',
      'Fashion compositing with mirrored reflections and product integration.',
      'Project credits and team.'
    ]
  },
  elle: {
    id: 'elle',
    title: 'A Stroll',
    subtitle: '— ELLE Vietnam',
    client: 'ELLE Vietnam',
    type: 'Fashion editorial / CGI',
    role: 'CGI Artist · 3D Design · Visual Effects',
    year: '2026',
    cover: 'assets/elle-cover.jpg',
    description: 'A surreal fashion editorial exploring the relationship between couture, digital environments and visual storytelling. The imagery moves through constructed spaces, where digital details extend the photographed world.',
    pages: 7,
    pageAlt: [
      'A Stroll — ELLE Vietnam editorial, project brief and selected final images.',
      'Fashion imagery and colour as a vessel for feeling.',
      'A figure caught between architecture and illusion, with CGI production notes.',
      'A fashion scene suspended in an expressive, constructed environment.',
      'Final portrait and summary of the visual approach.',
      'A behind-the-scenes image and visual development study.',
      'ELLE × TRIO Visual credits.'
    ]
  },
  atvncg: {
    id: 'atvncg',
    title: 'Call Me By Fire',
    subtitle: '— Special Issue',
    client: 'Harper’s Bazaar Vietnam',
    type: 'Cover design & visual development',
    role: 'CGI Artist · 3D Design · Visual Effects',
    year: '2026',
    cover: 'assets/atvncg-cover.jpg',
    description: 'A theatrical visual direction for Harper’s Bazaar Vietnam’s special issue. A ruined stage, oversized geometry and dramatic curtains create a shared world for a large ensemble cast.',
    pages: 4,
    pageAlt: [
      'Call Me By Fire — Harper’s Bazaar Vietnam special issue cover and art direction.',
      'Stage composition for a large ensemble, with visual development notes.',
      'CGI production process and final theatrical setting.',
      'Behind the cover — project credits and collaborators.'
    ]
  }
};

const storyImages = {
  hermes: { src: projects.hermes.cover, title: 'After Dark', year: '2026', index: '01' },
  elle: { src: projects.elle.cover, title: 'A Stroll', year: '2026', index: '02' },
  atvncg: { src: projects.atvncg.cover, title: 'Call Me By Fire', year: '2026', index: '03' }
};

function setupReadingProgress() {
  const fill = document.getElementById('reading-progress-fill');
  if (!fill) return;
  const update = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const progress = distance > 0 ? Math.min(window.scrollY / distance, 1) : 0;
    fill.style.width = `${progress * 100}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function setupMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  }));
}

function setupCvDialog() {
  const dialog = document.getElementById('cv-dialog');
  const open = document.getElementById('open-cv');
  const close = document.getElementById('close-cv');
  if (!dialog || !open || !close) return;
  open.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function setupStory() {
  const image = document.getElementById('story-image');
  const steps = [...document.querySelectorAll('[data-story-step]')];
  if (!image || !steps.length) return;
  const name = document.getElementById('story-image-name');
  const year = document.getElementById('story-image-year');
  const index = document.getElementById('story-index');
  const activate = step => {
    steps.forEach(item => item.classList.toggle('is-active', item === step));
    const item = storyImages[step.dataset.storyStep];
    if (!item || image.dataset.project === step.dataset.storyStep) return;
    image.classList.add('is-changing');
    window.setTimeout(() => {
      image.src = item.src;
      image.alt = `${item.title} — selected visual by Lam Le`;
      image.dataset.project = step.dataset.storyStep;
      if (name) name.textContent = item.title;
      if (year) year.textContent = item.year;
      if (index) index.textContent = item.index;
      image.classList.remove('is-changing');
    }, 160);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) activate(visible.target);
    }, { rootMargin: '-38% 0px -38% 0px', threshold: [0, .25, .5, .75, 1] });
    steps.forEach(step => observer.observe(step));
  }
}

function setupReveals() {
  const items = document.querySelectorAll('.section-kicker, .about-layout, .work-intro-heading, .project-card, .practice-list > div, .contact-layout');
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });
  items.forEach(item => {
    item.classList.add('reveal');
    observer.observe(item);
  });
}

function renderProject() {
  const gallery = document.getElementById('project-gallery');
  if (!gallery) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'hermes';
  const project = projects[id] || projects.hermes;
  const order = ['hermes', 'elle', 'atvncg'];
  const currentIndex = order.indexOf(project.id);
  const previous = projects[order[(currentIndex + order.length - 1) % order.length]];
  const next = projects[order[(currentIndex + 1) % order.length]];

  document.title = `${project.title} ${project.subtitle} — Lam Le`;
  document.getElementById('project-client').textContent = project.client;
  document.getElementById('project-title').innerHTML = `${project.title} <span>${project.subtitle}</span>`;
  document.getElementById('project-type').textContent = project.type;
  document.getElementById('project-year').textContent = project.year;
  document.getElementById('info-client').textContent = project.client;
  document.getElementById('info-type').textContent = project.type;
  document.getElementById('info-role').textContent = project.role;
  document.getElementById('info-year').textContent = project.year;
  document.getElementById('project-description').textContent = project.description;
  gallery.innerHTML = '';
  for (let page = 1; page <= project.pages; page += 1) {
    const figure = document.createElement('figure');
    figure.className = 'project-page-figure';
    const image = document.createElement('img');
    image.className = 'project-page-image';
    image.src = `assets/${project.id}/page-${page}.jpg`;
    image.alt = `${project.pageAlt[page - 1]} Page ${page} of ${project.pages}.`;
    image.loading = page === 1 ? 'eager' : 'lazy';
    image.decoding = 'async';
    figure.appendChild(image);
    const caption = document.createElement('figcaption');
    caption.className = 'project-page-number';
    caption.innerHTML = `<span>${project.title}</span><span>${String(page).padStart(2, '0')} / ${String(project.pages).padStart(2, '0')}</span>`;
    figure.appendChild(caption);
    gallery.appendChild(figure);
  }

  const prevLink = document.getElementById('previous-project');
  const nextLink = document.getElementById('next-project');
  prevLink.href = `project.html?id=${previous.id}`;
  nextLink.href = `project.html?id=${next.id}`;
  document.getElementById('previous-title').textContent = `${previous.title} ${previous.subtitle}`;
  document.getElementById('next-title').textContent = `${next.title} ${next.subtitle}`;
}

document.addEventListener('DOMContentLoaded', () => {
  setupReadingProgress();
  setupMobileNav();
  setupCvDialog();
  setupStory();
  setupReveals();
  renderProject();
});
