// Render the supplied PDF pages ahead of time, so reading never depends on
// a PDF worker, canvas support, or the user's browser PDF settings.
// Width, height, first-page width, total pages, lengths of the PDF fallback parts.
const works = {
  'made-in-hallyu': [1190.55, 841.89, 595.276, 90, [5, 6, 5, 6, 11, 3, 3, 6, 22, 23]],
  'a-beckett': [1190.55, 841.89, 1190.55, 16, [4, 4, 8]],
  'draw-me-a-flower': [841.89, 595.276, 841.89, 16, [16]],
  'generated-skies': [1190.55, 841.89, 595.276, 21, [10, 11]],
  'typography': [595.276, 841.89, 595.276, 40, [5, 5, 10, 2, 1, 2, 2, 1, 2, 2, 1, 1, 1, 5]],
  'who-is-speaking': [1920, 1080, 1920, 24, [3, 3, 6, 12]],
  'state-library': [841.89, 595.276, 841.89, 29, [14, 15]],
  'collingwood': [1920, 1080, 1920, 36, [18, 9, 9]],
  'before-words': [419.528, 595.276, 419.528, 36, [36]],
  'gallery-to-book': [595.276, 841.89, 595.276, 15, [15]]
};

const movies = {
  "a-beckett": {
    "10": [
      "https://vimeo.com/1192590822?share=copy&fl=sv&fe=ci",
      80.9942,
      58.4253,
      13.0808,
      2.5872
    ],
    "13": [
      "https://vimeo.com/1192590090?share=copy&fl=sv&fe=ci",
      66.7654,
      22.2675,
      13.5149,
      8.8914
    ]
  },
  "draw-me-a-flower": {
    "10": [
      "https://vimeo.com/1195471228?share=copy&fl=sv&fe=ci",
      19.2798,
      20.3625,
      69.0609,
      51.6735
    ]
  }
};

function addMovie(node, [url, left, top, width, height]) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'Watch on Vimeo');
  Object.assign(link.style, {
    left: left + '%', top: top + '%', width: width + '%', height: height + '%'
  });
  node.append(link);
}

// A normal browser link remains usable if an individual image cannot be retrieved.
function pdfLink(key, page, parts) {
  let part = 0;
  while (page > parts[part]) page -= parts[part++];
  const suffix = part ? '-' + (part + 1) : '';
  const link = document.createElement('a');
  link.className = 'reader-alternate';
  link.href = 'assets/reading/' + key + suffix + '.pdf#page=' + page;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Open this page in PDF';
  return link;
}

export function open({key, dialog, viewport, pages, number, total, signal}) {
  const [width, height, firstWidth, count, parts] = works[key];
  const folder = 'assets/sheets/' + key + '/';
  dialog.classList.toggle('wide', width > height);
  const fragment = document.createDocumentFragment();
  const images = [];
  for (let i = 1; i <= count; i++) {
    const w = i === 1 ? firstWidth : width;
    const node = document.createElement('div');
    node.className = 'reader-page';
    node.setAttribute('role', 'group');
    node.setAttribute('aria-label', 'Page ' + i);
    node.style.width = (w / width * 100) + '%';
    node.style.aspectRatio = w + ' / ' + height;

    const image = document.createElement('img');
    image.alt = 'Page ' + i + ' of ' + count;
    image.loading = i === 1 ? 'eager' : 'lazy';
    image.decoding = 'async';
    const src = folder + i + '.webp';
    let retried = false;
    image.onload = () => node.classList.add('loaded');
    image.onerror = () => {
      if (signal.aborted) return;
      if (!retried) {
        retried = true;
        image.src = src + '?retry=1';
        return;
      }
      node.classList.add('loaded');
      node.replaceChildren(pdfLink(key, i, parts));
    };
    image.src = src;
    images.push(image);
    node.append(image);
    const movie = movies[key]?.[i];
    if (movie) addMovie(node, movie);
    fragment.append(node);
  }
  pages.replaceChildren(fragment);
  total.textContent = '/ ' + count;
  number.disabled = false;

  // Screen-reader text is independent of image loading and rendering.
  fetch(folder + 'text.json', {signal})
    .then(response => response.ok ? response.json() : [])
    .then(text => {
      if (signal.aborted) return;
      images.forEach((image, i) => {
        if (text[i]) image.alt = text[i];
      });
    }).catch(() => { /* Page numbers are the fallback labels. */ });

  // All sheets in a particular work have equal physical height, even the half-width covers.
  const first = pages.firstElementChild;
  function stride() {
    return pages.children[1].getBoundingClientRect().top - first.getBoundingClientRect().top;
  }
  function updateCounter() {
    if (document.activeElement === number) return;
    const step = stride();
    // Several landscape sheets fit on small screens. Track the topmost readable one.
    const offset = Math.max(0, viewport.scrollTop) + Math.min(step, viewport.clientHeight) * .35;
    const bottom = viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 1;
    number.value = bottom ? count : Math.min(count, 1 + Math.floor(offset / step));
  }
  function jump() {
    const target = Number(number.value);
    if (Number.isInteger(target) && target > 0 && target <= count) {
      viewport.scrollTop = (target - 1) * stride();
    }
    viewport.focus({preventScroll: true});
    updateCounter();
  }
  number.addEventListener('focus', () => number.select(), {signal});
  number.addEventListener('keydown', event => {
    if (event.key === 'Enter') jump();
  }, {signal});
  number.addEventListener('change', jump, {signal});
  viewport.addEventListener('scroll', updateCounter, {signal, passive: true});
  window.addEventListener('resize', updateCounter, {signal});
  updateCounter();
}
