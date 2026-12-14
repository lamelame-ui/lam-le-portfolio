const projects = {
  hermes: {
    id: 'hermes', displayTitle: '“After Dark —\nThe HERMÈS Issue”', title: 'After Dark — The HERMÈS Issue',
    client: 'Harper’s Bazaar Vietnam × Hermès', type: 'Magazine Cover & Editorial Artwork',
    role: 'CGI Artist · 3D Design · Visual Effects', year: '2026', cover: 'assets/projects/hermes/cover.jpg',
    description: 'A fashion editorial developed for Harper’s Bazaar Vietnam and Hermès, bringing the cover artwork and CGI visual development together in a single image-led project.',
    artboard: 'assets/projects/hermes/artboard.jpg', height: 7425,
    media: []
  },
  elle: {
    id: 'elle', displayTitle: '“A Stroll”', title: 'A Stroll', client: 'ELLE Vietnam', type: 'Fashion Editorial / CGI',
    role: 'CGI Artist · 3D Design · Visual Effects', year: '2026', cover: 'assets/projects/elle/cover.jpg',
    description: 'A surreal fashion editorial exploring the relationship between couture, digital environments and visual storytelling.',
    opening: { height: 2274, resumeY: 1945, alt: 'A Stroll — ELLE Vietnam, project details, visual development and editorial cover' },
    artboard: 'assets/projects/elle/artboard.jpg', height: 14400, media: []
  },
  'la-peinture': {
    id: 'la-peinture', displayTitle: '“La Peinture”', title: 'La Peinture', client: 'Phan Dang Hoang · Vogue Italia',
    type: 'Fashion Editorial / CGI Composite / Visual Art', role: 'CGI Design · 3D Artwork · Image Compositing', year: '2022',
    cover: 'assets/projects/la-peinture/cover.jpg',
    description: 'A fashion image series developed for Phan Dang Hoang and presented during Milan Fashion Week, combining photographed fashion with digitally constructed environments.',
    artboard: 'assets/projects/la-peinture/artboard.jpg', height: 7904,
    // Exclude both left-hand stills from the artboard, including their antialiased edges.
    artboardClip: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, ' +
      '0 60%, 30% 60%, 30% 53.7%, 0 53.7%, ' +
      '0 18.55%, 31% 18.55%, 31% 14.85%, 0 14.85%)',
    media: [
      ['la-peinture-04-duo.gif', 2.500, 14.991, 27.778, 3.429],
      ['la-peinture-02.gif', 72.158, 24.212, 25.134, 5.470],
      ['la-peinture-03-portrait.gif', 1.901, 53.814, 27.130, 6.058]
    ]
  },
  atvncg: {
    id: 'atvncg', displayTitle: '“Call Me By Fire —\nSpecial Issue”', title: 'Call Me By Fire — Special Issue',
    client: 'Harper’s Bazaar Vietnam', type: 'Magazine Cover & Editorial Artwork',
    role: 'CGI Artist · 3D Design · Visual Effects', year: '2026', cover: 'assets/projects/atvncg/cover.jpg',
    description: 'A cover and editorial visual direction inspired by the theatrical energy of live performance, shaped into a constructed digital environment.',
    artboard: 'assets/projects/atvncg/artboard.jpg', height: 8491, media: []
  },
  'thi-qua-khu': {
    id: 'thi-qua-khu', displayTitle: '“Thì Quá Khứ —\nLynk Lee”', title: 'Thì Quá Khứ — Lynk Lee', client: 'Lynk Lee',
    type: 'Music Visualizer / Motion Graphics & Visual Identity',
    role: 'Motion Graphic Design · Album Artwork · Custom Lettering · Visual Asset Design · Art Direction', year: '2026',
    cover: 'assets/projects/thi-qua-khu/cover.jpg',
    description: 'A visual identity and motion graphics project for Lynk Lee, combining album artwork, custom lettering and designed visual assets.',
    artboard: 'assets/projects/thi-qua-khu/inline/type.svg', height: 8490.87, media: [],
    // Illustrator stacking order. Each row is the clip box (x, y, w, h), then the
    // source offset inside that box and the scaled width of the untrimmed file.
    frames: [
      ['album.jpg', 570.442, 259.843, 831.901, 805.628, -0.001815, -1.712088, 831.901878, 'Thì Quá Khứ — Lynk Lee, album artwork'],
      ['frame-09.gif', 35.275, 6006.286, 1085.362, 812.667, -0.000681, -67.834964, 1085.363579, 'The hallway'],
      ['frame-02.gif', 400.753, 1187.004, 1001.591, 1169.355, 0.000571, -82.63236, 1001.589966, 'A Room Trapped in the Past — eight scenes'],
      ['frame-03.gif', 0.0, 2256.773, 1016.414, 763.58, 0.0, -508.20594, 1016.413498, 'The Room'],
      ['frame-04.gif', 319.449, 3086.504, 1120.55, 785.134, 0.00089, -104.964643, 1119.620609, 'Living room'],
      ['frame-05.gif', 318.12, 3828.719, 1098.335, 784.328, -0.000554, -106.954318, 1096.963596, 'Bedroom'],
      ['frame-07.gif', 316.873, 4542.814, 1113.378, 865.64, 0.000261, -161.317938, 1152.266407, 'Waiting room'],
      ['frame-08.gif', 375.774, 5360.904, 1040.204, 703.436, -0.000288, -598.117881, 1040.204048, 'Crying room'],
      ['frame-06.gif', 340.156, 6818.953, 1099.844, 1297.568, -0.000452, -76.893719, 1098.471355, 'Room map']
    ]
  },
  'proudly-vietnamese': {
    id: 'proudly-vietnamese', displayTitle: '“Proudly Vietnamese”', title: 'Proudly Vietnamese', client: 'L’Officiel Vietnam',
    type: 'Visual Art / CGI Composite / Editorial Imagery',
    role: 'Visual Concept Development · CGI Design · Image Compositing', year: '2021',
    cover: 'assets/projects/proudly-vietnamese/cover.jpg',
    description: 'An editorial visual series celebrating Vietnamese identity through concept development, CGI and image compositing.',
    artboard: 'assets/projects/proudly-vietnamese/artboard.jpg', height: 8491, media: []
  },
  'lofficiel-2024': {
    id: 'lofficiel-2024', displayTitle: '“L’Officiel —\nMay Issue 2024”', title: 'L’Officiel — May Issue 2024',
    client: 'L’Officiel Vietnam · Alita', type: 'Magazine Cover / Fashion Editorial',
    role: '3D Design · CGI Compositing · Cover Design', year: '2024', cover: 'assets/projects/lofficiel-2024/cover.jpg',
    description: 'Cover and fashion editorial artwork for L’Officiel Vietnam’s May 2024 issue, “Summer in Babylon,” featuring Alita.',
    artboard: 'assets/projects/lofficiel-2024/artboard.jpg', height: 4412, media: []
  },
  'snow-white': {
    id: 'snow-white', displayTitle: '“Disney — Snow White”', title: 'Disney — Snow White (2025)',
    client: 'The Walt Disney Company · Chau Bui', type: 'Promo Campaign / CGI & Visual Compositing',
    role: 'CGI Design · Environment Development · Image Compositing · Visual Effects', year: '2025',
    cover: 'assets/projects/snow-white/cover.jpg',
    description: 'Campaign imagery for Disney’s Snow White, featuring Chau Bui, with digitally developed environments, CGI and visual compositing.',
    artboard: 'assets/projects/snow-white/artboard.jpg', height: 7904, media: []
  },
  'sbhn-couture': {
    id: 'sbhn-couture', displayTitle: '“SBHN Couture —\nFashion Film”', title: 'SBHN Couture — Fashion Film',
    client: 'Harper’s Bazaar Vietnam', type: 'Fashion Film / CGI Production',
    role: 'CGI Concept Development · Environment Design · Set Design · CGI Compositing & Design', year: '2026',
    cover: 'assets/projects/sbhn-couture/cover.jpg',
    description: 'A CGI fashion film project for Harper’s Bazaar Vietnam, spanning concept development, environment design and digital set production.',
    // Bounds of the still above "BUILDING THE ENVIRONMENT" on the 1440 × 8491 artboard.
    film: {
      file: 'sbhn-couture.mp4', poster: 'sbhn-couture-poster.jpg',
      x: 348, y: 1015, width: 1050, height: 623, videoWidth: 1276, videoHeight: 720
    },
    artboard: 'assets/projects/sbhn-couture/artboard.jpg', height: 8491, media: [
      ['sbhn-01.gif', 2.500, 34.883, 50.000, 10.623],
      ['sbhn-02.gif', 19.834, 50.000, 37.310, 7.927],
      ['sbhn-03.gif', 59.614, 50.000, 37.310, 7.927],
      ['sbhn-04.gif', 19.855, 58.483, 37.290, 7.923],
      ['sbhn-05.gif', 59.614, 58.483, 37.290, 7.923],
      ['sbhn-06.gif', 59.614, 66.890, 37.290, 7.923]
    ]
  },
  'budweiser-2025': {
    id: 'budweiser-2025', displayTitle: '“BUDWEISER —\nVietnamese Lunar New Year 2025”',
    title: 'BUDWEISER — Vietnamese Lunar New Year 2025', client: 'Budweiser · Purpose.ant',
    type: 'Integrated Campaign / Key Visual & CGI',
    role: 'Campaign Key Visual · Festive Packaging Key Visual · CGI Element Design · Photoshoot Sketching', year: '2025',
    cover: 'assets/projects/budweiser-2025/cover.jpg',
    coverAspect: '1.915 / 1',
    description: 'An integrated campaign for Vietnamese Lunar New Year 2025, including campaign and packaging key visuals, CGI elements and photoshoot sketches.',
    film: {
      file: 'budweiser-2025.mp4', poster: 'budweiser-2025-poster.jpg',
      x: 36, y: 993.003, width: 1365.816, height: 768.272, videoWidth: 1280, videoHeight: 720,
      anchorMargin: '2.5vh'
    },
    artboard: 'assets/projects/budweiser-2025/artboard.jpg', height: 7904, media: [
      ['budweiser-01.gif', 34.880, 77.623, 29.970, 3.073]
    ]
  },
  baemin: {
    id: 'baemin', displayTitle: '“BAEMIN —\nCreative Work 2020–2023”', title: 'BAEMIN — Creative Work 2020–2023',
    client: 'BAEMIN Vietnam', type: 'Brand Campaigns / Visual Identity / Digital Content',
    role: 'Campaigns, visual identities, digital content, illustration and interactive experiences', year: '2020–2023',
    cover: 'assets/projects/baemin/cover.jpg',
    coverAspect: '1.905 / 1',
    description: 'A collection of BAEMIN work from 2020 to 2023, spanning brand campaigns, visual identities, digital content, illustration and interactive experiences.',
    opening: { height: 645, resumeY: 210, alt: 'BAEMIN — Selected Works 2020–2023, project details and campaign artwork' },
    film: {
      file: 'baemin-ar.mp4', poster: 'baemin-ar-poster.jpg',
      x: 36, y: 4492.767, width: 559.864, height: 995.314, videoWidth: 576, videoHeight: 1024,
      anchorMargin: '2.5vh'
    },
    // The five stills and the black rectangle are omitted from this export.
    // Use the 14400-unit body, excluding the 545 units restored in the opening.
    artboard: 'assets/projects/baemin/artboard.jpg?v=1215-1', height: 14400, media: [
      ['baemin-05.gif?v=1215-1', 60.229191, 8.984637, 36.993022, 2.465321],
      ['baemin-02.gif', 58.213094, 31.199768, 18.979645, 3.374817],
      ['baemin-01.gif', 78.629956, 31.199775, 18.661762, 3.317647],
      ['baemin-04.gif', 58.531011, 34.794027, 18.661762, 3.317647],
      ['baemin-03.gif', 78.629956, 34.794027, 18.661762, 3.317647]
    ]
  }
};
const order = ['hermes', 'elle', 'la-peinture', 'atvncg', 'thi-qua-khu', 'proudly-vietnamese', 'lofficiel-2024', 'snow-white', 'sbhn-couture', 'budweiser-2025', 'baemin'];

function projectUrl(id) {
  return 'project.html?id=' + encodeURIComponent(id) + '&v=projects-1215-1';
}

function setupWorkIndex() {
  const root = document.getElementById('index');
  if (!root) return;
  const buttons = [...root.querySelectorAll('button[aria-controls]')];
  const lists = [...root.querySelectorAll('.index-list')];

  function select(list, link) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls') === list.id));
    }
    for (const panel of lists) panel.hidden = panel !== list;
    root.querySelector('[aria-current]')?.removeAttribute('aria-current');
    link?.setAttribute('aria-current', 'true');
  }

  // Keep both yellow selections when returning from a project, but open a
  // fresh visit with no active category and an empty right column.
  const saved = history.state?.workIndex;
  if (saved && performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
    const list = lists.find(panel => panel.id === saved.list);
    if (list) select(list, list.querySelectorAll('a')[saved.row]);
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const list = document.getElementById(button.getAttribute('aria-controls'));
      if (list.hidden) select(list);
    });
  }

  for (const list of lists) {
    list.querySelectorAll('a').forEach((link, row) => {
      link.addEventListener('click', event => {
        select(list, link);
        history.replaceState({ ...history.state, workIndex: { list: list.id, row } }, '');
        // Preserve normal fragment scrolling, new tabs and modified clicks.
        if (link.dataset.reading || link.hash === '#philosophy' || event.ctrlKey || event.metaKey ||
            event.shiftKey || event.altKey || event.button !== 0) return;
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          event.preventDefault();
          // Allow the yellow selection to paint before leaving the homepage.
          window.setTimeout(() => location.assign(link.href), 140);
        }
      });
    });
  }
}

function makeSlide(project, current = false) {
  const slide = document.createElement('article');
  slide.className = 'selected-inner' + (current ? ' is-current' : '');
  slide.dataset.project = project.id;
  slide.setAttribute('aria-hidden', String(!current));
  const summary = document.createElement('div');
  summary.className = 'project-summary';
  summary.innerHTML = '<h2>Selected Works</h2><h3></h3><dl class="selected-meta"><div><dt>CLIENT</dt><dd data-field="client"></dd></div><div><dt>TYPE</dt><dd data-field="type"></dd></div><div><dt>ROLE</dt><dd data-field="role"></dd></div><div><dt>YEAR</dt><dd data-field="year"></dd></div></dl>';
  summary.querySelector('h3').textContent = project.displayTitle;
  summary.querySelector('[data-field="client"]').textContent = project.client;
  summary.querySelector('[data-field="type"]').textContent = project.type;
  summary.querySelector('[data-field="role"]').textContent = project.role;
  summary.querySelector('[data-field="year"]').textContent = project.year;
  const description = document.createElement('p');
  description.className = 'selected-description';
  description.textContent = project.description;
  const link = document.createElement('a');
  link.className = 'selected-cover';
  link.style.aspectRatio = project.coverAspect || '4 / 5';
  link.href = projectUrl(project.id);
  link.tabIndex = current ? 0 : -1;
  link.setAttribute('aria-label', 'Open ' + project.title);
  const image = document.createElement('img');
  image.src = project.cover;
  image.alt = project.title;
  image.loading = current ? 'eager' : 'lazy';
  link.appendChild(image);
  slide.append(summary, description, link);
  return slide;
}

function setupCarousel() {
  const track = document.getElementById('selected-track');
  const nextButton = document.getElementById('next-project');
  const previousButton = document.getElementById('previous-project');
  if (!track || !nextButton || !previousButton) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let isMoving = false;
  let paused = false;
  const centerTransform = 'translateX(-33.333333%)';

  function renderSlots() {
    const previous = projects[order[(index - 1 + order.length) % order.length]];
    const current = projects[order[index]];
    const next = projects[order[(index + 1) % order.length]];
    track.replaceChildren(makeSlide(previous), makeSlide(current, true), makeSlide(next));
    track.style.transform = centerTransform;
    const liveLabel = document.getElementById('selected-announcement');
    if (liveLabel) liveLabel.textContent = current.title;
  }

  function move(direction) {
    if (isMoving) return;
    isMoving = true;
    if (reducedMotion) {
      index = (index + direction + order.length) % order.length;
      renderSlots();
      isMoving = false;
      return;
    }
    track.classList.remove('no-transition');
    track.style.transform = direction > 0 ? 'translateX(-66.666667%)' : 'translateX(0)';
    window.setTimeout(() => {
      index = (index + direction + order.length) % order.length;
      track.classList.add('no-transition');
      renderSlots();
      requestAnimationFrame(() => requestAnimationFrame(() => track.classList.remove('no-transition')));
      isMoving = false;
    }, 860);
  }

  nextButton.addEventListener('click', () => move(1));
  previousButton.addEventListener('click', () => move(-1));
  document.addEventListener('keydown', event => {
    if (event.target.closest('dialog')) return;
    if (event.target.matches('input, textarea, select, [contenteditable="true"]')) return;
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  });
  const windowElement = document.getElementById('selected-window');
  windowElement.addEventListener('pointerenter', () => { paused = true; });
  windowElement.addEventListener('pointerleave', () => { paused = false; });
  windowElement.addEventListener('focusin', () => { paused = true; });
  windowElement.addEventListener('focusout', event => {
    if (!windowElement.contains(event.relatedTarget)) paused = false;
  });
  renderSlots();
  if (!reducedMotion) {
    window.setInterval(() => {
      if (!paused && !document.hidden && !isMoving && !document.querySelector('dialog[open]')) move(1);
    }, 7000);
  }
}

function setupDocumentDialog(id) {
  const dialog = document.getElementById(id + '-dialog');
  if (!dialog) return;
  const viewport = dialog.querySelector('.cv-scroll');
  const pages = dialog.querySelector('.cv-pages');
  const smaller = dialog.querySelector('#' + id + '-smaller');
  const larger = dialog.querySelector('#' + id + '-larger');
  const fit = dialog.querySelector('#' + id + '-fit');
  let zoom = 100;

  function setZoom(value) {
    // Start at the left column on phones. After panning, keep the reading position.
    const keepLeft = viewport.clientWidth < 600 && viewport.scrollLeft === 0;
    const keepTop = viewport.scrollTop === 0;
    const x = (viewport.scrollLeft + viewport.clientWidth / 2) / pages.offsetWidth;
    const anchor = id === 'reader' ? 0 : viewport.clientHeight / 2;
    const y = (viewport.scrollTop + anchor) / Math.max(1, pages.offsetHeight);
    zoom = Math.max(100, Math.min(250, value));
    pages.style.width = zoom + '%';
    fit.textContent = zoom + '%';
    smaller.disabled = zoom === 100;
    larger.disabled = zoom === 250;
    viewport.scrollLeft = keepLeft ? 0 : x * pages.offsetWidth - viewport.clientWidth / 2;
    viewport.scrollTop = keepTop ? 0 : y * pages.offsetHeight - anchor;
  }

  function show() {
    dialog.showModal();
    setZoom(100);
    viewport.scrollTo(0, 0);
  }

  smaller.addEventListener('click', () => setZoom(zoom - 25));
  larger.addEventListener('click', () => setZoom(zoom + 25));
  fit.addEventListener('click', () => setZoom(100));
  dialog.querySelector('#close-' + id).addEventListener('click', () => dialog.close());
  dialog.querySelector('.cv-work')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  if (id === 'cv') {
    document.querySelectorAll('[aria-controls="cv-dialog"]').forEach(button => {
      button.addEventListener('click', show);
    });
    return;
  }

  const title = dialog.querySelector('#reader-title');
  const number = dialog.querySelector('#reader-number');
  const total = dialog.querySelector('#reader-total');
  const works = new Map([...document.querySelectorAll('#list-experimental [data-reading]')]
    .map(link => [link.dataset.reading, link.querySelector('span').textContent.slice(4)]));
  let session;

  async function openWork(key) {
    session?.abort();
    session = new AbortController();
    const { signal } = session;
    title.textContent = title.title = works.get(key);
    number.value = '1';
    number.disabled = true;
    total.textContent = '';
    pages.textContent = 'Loading…';
    show();
    try {
      const reader = await import('./reading.js?v=reading-1215-1');
      if (!signal.aborted) reader.open({ key, dialog, viewport, pages, number, total, signal });
    } catch (error) {
      if (signal.aborted) return;
      console.error(error);
      const retry = document.createElement('button');
      retry.textContent = 'Could not load the reader. Try again';
      retry.onclick = () => openWork(key);
      pages.replaceChildren(retry);
    }
  }

  for (const link of document.querySelectorAll('[data-reading]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      openWork(link.dataset.reading);
    });
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    session?.abort();
    pages.replaceChildren();
    const url = new URL(location.href);
    if (url.searchParams.has('read')) {
      url.searchParams.delete('read');
      history.replaceState(history.state, '', url);
    }
  });

  const direct = new URLSearchParams(location.search).get('read');
  if (works.has(direct)) openWork(direct);
}

function renderProject() {
  const gallery = document.getElementById('project-gallery');
  if (!gallery) return;
  const params = new URLSearchParams(window.location.search);
  const project = projects[params.get('id')] || projects.hermes;
  const index = order.indexOf(project.id);
  const previous = projects[order[(index + order.length - 1) % order.length]];
  const next = projects[order[(index + 1) % order.length]];
  document.title = project.title + ' — Lam Le';
  document.getElementById('project-title').textContent = project.title;
  document.getElementById('project-description').textContent = project.description;
  document.getElementById('project-client').textContent = project.client;
  document.getElementById('project-type').textContent = project.type;
  document.getElementById('info-client').textContent = project.client;
  document.getElementById('info-type').textContent = project.type;
  document.getElementById('info-role').textContent = project.role;
  document.getElementById('info-year').textContent = project.year;

  const artboard = document.createElement('figure');
  artboard.className = 'project-artboard';
  artboard.style.aspectRatio = '1440 / ' + project.height;
  const image = document.createElement('img');
  image.className = 'project-artboard-image';
  if (project.artboardClip) image.style.clipPath = project.artboardClip;
  image.src = project.artboard;
  image.alt = project.title + ' — complete artwork and project layout.';
  image.width = 1440;
  image.height = project.height;
  image.fetchPriority = 'high';
  artboard.appendChild(image);

  if (project.film) {
    const film = project.film;
    const folder = 'assets/projects/' + project.id + '/media/';
    const frame = document.createElement('div');
    frame.id = 'film';
    frame.className = 'project-frame project-film';
    if (film.anchorMargin) frame.style.scrollMarginTop = film.anchorMargin;
    frame.style.left = film.x / 1440 * 100 + '%';
    frame.style.top = film.y / project.height * 100 + '%';
    frame.style.width = film.width / 1440 * 100 + '%';
    frame.style.height = film.height / project.height * 100 + '%';

    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.width = film.videoWidth;
    video.height = film.videoHeight;
    video.setAttribute('aria-label', project.title);
    video.poster = folder + film.poster;
    video.src = folder + film.file;
    frame.appendChild(video);
    artboard.appendChild(frame);
  }

  project.media.forEach(([file, left, top, width, height]) => {
    const gif = document.createElement('img');
    gif.className = 'project-artboard-gif';
    gif.src = 'assets/projects/' + project.id + '/media/' + file;
    gif.alt = '';
    gif.setAttribute('aria-hidden', 'true');
    gif.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%;`;
    artboard.appendChild(gif);
  });

  if (project.frames) {
    image.classList.add('project-lettering');
    image.alt = project.title + ' — project credits and story';
    for (const [file, x, y, w, h, left, top, width, label] of project.frames) {
      const frame = document.createElement('div');
      frame.className = 'project-frame';
      frame.style.left = x / 1440 * 100 + '%';
      frame.style.top = y / project.height * 100 + '%';
      frame.style.width = w / 1440 * 100 + '%';
      frame.style.height = h / project.height * 100 + '%';

      const source = document.createElement('img');
      source.alt = label;
      source.loading = file.endsWith('.gif') ? 'lazy' : 'eager';
      source.decoding = 'async';
      source.style.left = left / w * 100 + '%';
      source.style.top = top / h * 100 + '%';
      source.style.width = width / w * 100 + '%';
      source.src = 'assets/projects/' + project.id + '/inline/' + file;
      frame.appendChild(source);
      artboard.appendChild(frame);
    }
  }

  // Keep the original coordinate system for GIFs and films. The two longest
  // Illustrator exports start partway into their first image.
  const body = document.createElement('div');
  body.className = 'project-body';
  body.appendChild(artboard);
  gallery.replaceChildren(body);
  if (project.opening) {
    const opening = document.createElement('img');
    opening.className = 'project-opening';
    opening.alt = project.opening.alt;
    opening.width = 1440;
    opening.height = project.opening.height;
    opening.fetchPriority = 'high';
    opening.src = 'assets/projects/' + project.id + '/opening.jpg';
    gallery.prepend(opening);
    artboard.style.marginTop = -(project.opening.resumeY / 1440 * 100) + '%';
  }

  for (const [id, label, target] of [
    ['project-prev', 'Previous', previous],
    ['project-next', 'Next', next]
  ]) {
    const link = document.getElementById(id);
    link.href = projectUrl(target.id);
    link.setAttribute('aria-label', label + ' project: ' + target.title);
  }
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
  setupWorkIndex();
  setupCarousel();
  setupDocumentDialog('cv');
  setupDocumentDialog('reader');
  setupScrollMotion();
  renderProject();
});
