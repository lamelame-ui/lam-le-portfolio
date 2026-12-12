const projects = {
  hermes: {
    id: 'hermes',
    displayTitle: '“After Dark —\nThe HERMÈS Issue”',
    title: 'After Dark — The HERMÈS Issue',
    client: 'Harper’s Bazaar Vietnam × Hermès',
    type: 'Magazine Cover & Editorial Artwork',
    role: 'CGI Artist · 3D Design · Visual Effects',
    year: '2026',
    cover: 'assets/hermes-cover.jpg',
    description: 'A commissioned visual project for Harper’s Bazaar Vietnam’s December 2026 issue in collaboration with Hermès, encompassing the magazine cover and accompanying editorial pages. The project brings together fashion imagery and CGI-driven visual treatments to establish a cohesive visual narrative throughout the issue.',
    pages: 4,
    pageAlt: ['After Dark — The HERMÈS Issue, project brief and cover artwork.', 'Selected editorial artwork and development.', 'Selected editorial artwork and development.', 'Credits and project closing page.']
  },
  elle: {
    id: 'elle',
    displayTitle: '“A Stroll”',
    title: 'A Stroll',
    client: 'ELLE Vietnam',
    type: 'Fashion Editorial / CGI',
    role: 'CGI Artist · 3D Design · Visual Effects',
    year: '2026',
    cover: 'assets/elle-cover.jpg',
    description: 'To create a surreal fashion editorial for ELLE Vietnam, exploring the relationship between couture, digital environments and visual storytelling.',
    pages: 7,
    pageAlt: ['A Stroll — ELLE Vietnam project brief and selected artwork.', 'Fashion editorial image.', 'CGI production and environment development.', 'Fashion editorial image.', 'Final outcome.', 'Selected editorial artwork.', 'Credits and collaborators.']
  },
  atvncg: {
    id: 'atvncg',
    displayTitle: '“Call Me By Fire —\nSpecial Issue”',
    title: 'Call Me By Fire — Special Issue',
    client: 'Harper’s Bazaar Vietnam',
    type: 'Magazine Cover & Editorial Artwork',
    role: 'CGI Artist · 3D Design · Visual Effects',
    year: '2026',
    cover: 'assets/atvncg-cover.jpg',
    description: 'The visual direction draws inspiration from the theatrical nature of the show, translating the energy of live performance into a constructed visual environment.',
    pages: 4,
    pageAlt: ['Call Me By Fire — Special Issue, project information and visual direction.', 'A unified composition for 33 performers.', 'CGI production and final theatrical setting.', 'Behind the cover and project credits.']
  }
};
const order = ['hermes', 'elle', 'atvncg'];

function renderSelectedProject(id) {
  const project = projects[id] || projects.hermes;
  const title = document.getElementById('selected-title');
  if (!title) return;
  title.textContent = project.displayTitle;
  document.getElementById('selected-client').textContent = project.client;
  document.getElementById('selected-type').textContent = project.type;
  document.getElementById('selected-role').textContent = project.role;
  document.getElementById('selected-year').textContent = project.year;
  document.getElementById('selected-description').textContent = project.description;
  const image = document.getElementById('selected-image');
  const link = document.getElementById('selected-cover-link');
  image.src = project.cover;
  image.alt = project.title;
  link.href = 'project.html?id=' + project.id;
  link.setAttribute('aria-label', 'Open ' + project.title);
  link.classList.remove('is-changing');
  history.replaceState(null, '', '#work');
}

function setupCarousel() {
  const next = document.getElementById('next-project');
  const previous = document.getElementById('previous-project');
  if (!next || !previous) return;
  let current = 'hermes';
  function move(direction) {
    const index = order.indexOf(current);
    current = order[(index + direction + order.length) % order.length];
    const cover = document.getElementById('selected-cover-link');
    cover.classList.add('is-changing');
    window.setTimeout(() => renderSelectedProject(current), 160);
  }
  next.addEventListener('click', () => move(1));
  previous.addEventListener('click', () => move(-1));
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  });
  renderSelectedProject(current);
}

function setupCvDialog() {
  const dialog = document.getElementById('cv-dialog');
  const openers = [document.getElementById('open-cv'), document.getElementById('open-cv-mobile')].filter(Boolean);
  const close = document.getElementById('close-cv');
  if (!dialog || !close) return;
  openers.forEach(button => button.addEventListener('click', () => dialog.showModal()));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function renderProject() {
  const gallery = document.getElementById('project-gallery');
  if (!gallery) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'hermes';
  const project = projects[id] || projects.hermes;
  const index = order.indexOf(project.id);
  const previous = projects[order[(index + order.length - 1) % order.length]];
  const next = projects[order[(index + 1) % order.length]];

  document.title = project.title + ' — Lam Le';
  document.getElementById('project-client').textContent = project.client;
  document.getElementById('project-title').textContent = project.title;
  document.getElementById('project-type').textContent = project.type;
  document.getElementById('info-client').textContent = project.client;
  document.getElementById('info-type').textContent = project.type;
  document.getElementById('info-role').textContent = project.role;
  document.getElementById('info-year').textContent = project.year;
  document.getElementById('project-description').textContent = project.description;

  for (let page = 1; page <= project.pages; page += 1) {
    const figure = document.createElement('figure');
    figure.className = 'project-page-figure';
    const image = document.createElement('img');
    image.className = 'project-page-image';
    image.src = 'assets/' + project.id + '/page-' + page + '.jpg';
    image.alt = project.pageAlt[page - 1] + ' Page ' + page + ' of ' + project.pages + '.';
    image.loading = page === 1 ? 'eager' : 'lazy';
    image.decoding = 'async';
    figure.appendChild(image);
    const caption = document.createElement('figcaption');
    caption.className = 'project-page-number sr-only';
    caption.innerHTML = '<span>' + project.title + '</span><span>' + String(page).padStart(2, '0') + ' / ' + String(project.pages).padStart(2, '0') + '</span>';
    figure.appendChild(caption);
    gallery.appendChild(figure);
  }

  const previousLink = document.getElementById('previous-project-link');
  const nextLink = document.getElementById('next-project-link');
  previousLink.href = 'project.html?id=' + previous.id;
  nextLink.href = 'project.html?id=' + next.id;
  document.getElementById('previous-title').textContent = previous.title;
  document.getElementById('next-title').textContent = next.title;
}

function setupScrollMotion() {
  document.documentElement.classList.add('has-js');
  const elements = document.querySelectorAll('.scroll-in');
  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  elements.forEach(element => observer.observe(element));
}

document.addEventListener('DOMContentLoaded', () => {
  setupCarousel();
  setupCvDialog();
  setupScrollMotion();
  renderProject();
});

