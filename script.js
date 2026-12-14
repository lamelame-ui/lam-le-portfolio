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
    artboard: 'assets/projects/elle/artboard.jpg', height: 14400, media: []
  },
  'la-peinture': {
    id: 'la-peinture', displayTitle: '“La Peinture”', title: 'La Peinture', client: 'Phan Dang Hoang · Vogue Italia',
    type: 'Fashion Editorial / CGI Composite / Visual Art', role: 'CGI Design · 3D Artwork · Image Compositing', year: '2022',
    cover: 'assets/projects/la-peinture/cover.jpg',
    description: 'A fashion image series developed for Phan Dang Hoang and presented during Milan Fashion Week, combining photographed fashion with digitally constructed environments.',
    artboard: 'assets/projects/la-peinture/artboard.jpg', height: 7904,
    media: [
      ['la-peinture-01.gif', 2.500, 14.991, 27.778, 3.429],
      ['la-peinture-02.gif', 72.158, 24.212, 25.134, 5.470],
      ['la-peinture-03.gif', 1.901, 53.814, 27.130, 6.058]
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
    artboard: 'assets/projects/thi-qua-khu/artboard.jpg', height: 8491, media: [],
    motion: Array.from({ length: 12 }, (_, index) => {
      const number = String(index + 1).padStart(2, '0');
      return {
        file: `assets/projects/thi-qua-khu/motion/frame-${number}.mp4`,
        poster: `assets/projects/thi-qua-khu/motion/posters/frame-${number}.jpg`
      };
    })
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
    artboard: 'assets/projects/baemin/artboard.jpg', height: 14400, media: [
      ['baemin-01.gif', 78.630, 33.707, 18.662, 3.197],
      ['baemin-02.gif', 58.213, 33.707, 18.980, 3.252],
      ['baemin-03.gif', 78.630, 37.170, 18.662, 3.197],
      ['baemin-04.gif', 58.531, 37.170, 18.662, 3.197],
      ['baemin-05.gif', 60.229, 12.301, 36.993, 2.375]
    ]
  }
};
const order = ['hermes', 'elle', 'la-peinture', 'atvncg', 'thi-qua-khu', 'proudly-vietnamese', 'lofficiel-2024', 'snow-white', 'sbhn-couture', 'budweiser-2025', 'baemin'];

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
  link.href = 'project.html?id=' + project.id;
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
      if (!paused && !document.hidden && !isMoving) move(1);
    }, 7000);
  }
}

function setupCvDialog() {
  const dialog = document.getElementById('cv-dialog');
  const openers = [document.getElementById('open-cv'), document.getElementById('open-cv-mobile')].filter(Boolean);
  const close = document.getElementById('close-cv');
  if (!dialog || !close) return;
  openers.forEach(button => button.addEventListener('click', () => dialog.showModal()));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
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
  image.src = project.artboard;
  image.alt = project.title + ' — complete artwork and project layout.';
  image.width = 1440;
  image.height = project.height;
  image.fetchPriority = 'high';
  artboard.appendChild(image);

  project.media.forEach(([file, left, top, width, height]) => {
    const gif = document.createElement('img');
    gif.className = 'project-artboard-gif';
    gif.src = 'assets/projects/' + project.id + '/media/' + file;
    gif.alt = '';
    gif.setAttribute('aria-hidden', 'true');
    gif.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%;`;
    artboard.appendChild(gif);
  });

  const content = [artboard];
  if (project.motion) {
    const motionGallery = document.createElement('section');
    motionGallery.className = 'motion-gallery';
    motionGallery.setAttribute('aria-label', 'Thì Quá Khứ motion visuals');
    project.motion.forEach(({ file, poster }, index) => {
      const figure = document.createElement('figure');
      figure.className = 'motion-video-card';
      const video = document.createElement('video');
      video.className = 'motion-video';
      video.muted = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'none';
      video.poster = poster;
      video.dataset.src = file;
      video.setAttribute('aria-label', `Thì Quá Khứ visualizer sequence ${index + 1}`);
      figure.appendChild(video);
      motionGallery.appendChild(figure);
    });
    content.push(motionGallery);
  }

  const home = document.createElement('a');
  home.className = 'project-hotspot project-hotspot-home';
  home.href = 'index.html#work';
  home.setAttribute('aria-label', 'Homepage');
  const previousLink = document.createElement('a');
  previousLink.className = 'project-hotspot project-hotspot-previous';
  previousLink.href = 'project.html?id=' + previous.id;
  previousLink.setAttribute('aria-label', 'Previous project: ' + previous.title);
  const nextLink = document.createElement('a');
  nextLink.className = 'project-hotspot project-hotspot-next';
  nextLink.href = 'project.html?id=' + next.id;
  nextLink.setAttribute('aria-label', 'Next project: ' + next.title);
  artboard.append(home, previousLink, nextLink);
  gallery.replaceChildren(...content);
  setupMotionVideos(gallery);
}

function setupMotionVideos(container) {
  const videos = [...container.querySelectorAll('.motion-video')];
  if (!videos.length) return;

  const loadAndPlay = video => {
    if (!video.src) {
      video.src = video.dataset.src;
      video.load();
    }
    video.play().catch(() => {});
  };

  if (!('IntersectionObserver' in window)) {
    videos.forEach(loadAndPlay);
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) loadAndPlay(entry.target);
      else entry.target.pause();
    });
  }, { rootMargin: '120px 0px', threshold: 0.15 });
  videos.forEach(video => observer.observe(video));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) videos.forEach(video => video.pause());
    else videos.forEach(video => {
      const bounds = video.getBoundingClientRect();
      if (bounds.bottom > -120 && bounds.top < window.innerHeight + 120) loadAndPlay(video);
    });
  });
}

function setupPhilosophyFloat() {
  const section = document.querySelector('.philosophy-work');
  if (!section) return;
  const items = [
    ['Fringe Furniture Show Melbourne', 430, 59, 385, 274, -15, 10, 42],
    ['Experimental Typography — “I Think I’m Feeling Too Much to Write Properly”', 996, 48, 410, 385, 17, 12, 48],
    ['Draw Me a Flower — Experimental Typography', 28, 390, 470, 390, -14, -12, 39],
    ['Who Is Speaking Thus? Documentary Photography', 768, 526, 396, 274, 16, -12, 50],
    ['Made in Hallyu publication', 370, 906, 470, 353, -17, 10, 45],
    ['DSC Identity Design', 940, 1031, 374, 266, 14, -11, 40],
    ['A’Beckett Sports Precinct', 28, 1350, 410, 352, 16, 12, 46],
    ['From Gallery to Book — The Raw Humor of the Life Model', 714, 1358, 412, 389, -14, -12, 43],
    ['Is This Collingwood?', 255, 1913, 386, 308, 15, 12, 49],
    ['Before Words — Reading Sound publication', 774, 1810, 602, 416, -17, 12, 52],
    ['100 Generated Skies — Socially Responsive Ads', 30, 2322, 390, 306, 14, -12, 41],
    ['State Library design studies', 830, 2283, 575, 364, -15, 11, 47]
  ];
  const visual = document.createElement('div');
  visual.className = 'philosophy-visual';
  visual.setAttribute('aria-label', 'Philosophy Works, selected image-making and design studies');
  const source = document.createElement('img');
  source.className = 'philosophy-background';
  source.src = 'assets/design-philosophy.jpg';
  source.alt = '';
  source.width = 2880;
  source.height = 7192;
  source.loading = 'lazy';
  source.setAttribute('aria-hidden', 'true');
  visual.appendChild(source);
  items.forEach(([label, x, y, width, height, dx, dy, duration], index) => {
    const mask = document.createElement('span');
    mask.className = 'philosophy-mask';
    const item = document.createElement('span');
    item.className = 'philosophy-item';
    item.setAttribute('role', 'img');
    item.setAttribute('aria-label', label);
    const px = value => (value / 1440 * 100).toFixed(4) + 'cqw';
    item.style.cssText = `--x:${px(x)};--y:${px(y)};--w:${px(width)};--h:${px(height)};--dx:${px(dx)};--dy:${px(dy)};--ndx:${px(-dx)};--ndy:${px(-dy)};--dx38:${px(dx * .383)};--dx71:${px(dx * .707)};--dx92:${px(dx * .924)};--ndx38:${px(-dx * .383)};--ndx71:${px(-dx * .707)};--ndx92:${px(-dx * .924)};--dy38:${px(dy * .383)};--dy71:${px(dy * .707)};--dy92:${px(dy * .924)};--ndy38:${px(-dy * .383)};--ndy71:${px(-dy * .707)};--ndy92:${px(-dy * .924)};--duration:${duration}s;--delay:${(index % 4) * -1.75}s;`;
    mask.style.cssText = `left:${px(x)};top:${px(y)};width:${px(width)};height:${px(height)};`;
    visual.append(mask, item);
  });
  const footer = document.createElement('footer');
  footer.className = 'philosophy-footer';
  [
    ['footer-home', '#top', 'Homepage'],
    ['footer-phone', 'tel:+61414261842', 'Call Lam Le at +61 414 261 842'],
    ['footer-email', 'mailto:lelam281197@gmail.com', 'Email Lam Le at lelam281197@gmail.com']
  ].forEach(([className, href, label]) => {
    const link = document.createElement('a');
    link.className = className;
    link.href = href;
    link.setAttribute('aria-label', label);
    if (className === 'footer-email') link.id = 'contact';
    footer.appendChild(link);
  });
  visual.appendChild(footer);
  section.replaceChildren(visual);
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
  setupPhilosophyFloat();
  setupScrollMotion();
  renderProject();
});
