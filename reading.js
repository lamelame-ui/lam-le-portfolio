import { getDocument, GlobalWorkerOptions } from './assets/reading/pdfjs/pdf.min.js';

GlobalWorkerOptions.workerSrc = new URL('./assets/reading/pdfjs/pdf.worker.min.js', import.meta.url).href;

// Spread width, page height, opening page width (PDF points), page counts per PDF part.
// Reserve the entire document's geometry before downloading any pages.
const works = {
  'made-in-hallyu': [1190.55,841.89,595.276,[5,6,5,6,11,3,3,6,22,23]],
  'a-beckett': [1190.55,841.89,1190.55,[4,4,8]],
  'draw-me-a-flower': [841.89,595.276,841.89,[16]],
  'generated-skies': [1190.55,841.89,595.276,[10,11]],
  'typography': [595.276,841.89,595.276,[5,5,10,2,1,2,2,1,2,2,1,1,1,5]],
  'who-is-speaking': [1920,1080,1920,[3,3,6,12]],
  'state-library': [841.89,595.276,841.89,[14,15]],
  'collingwood': [1920,1080,1920,[18,9,9]],
  'before-words': [419.528,595.276,419.528,[36]],
  'gallery-to-book': [595.276,841.89,595.276,[15]]
};

async function pageDetails(page, view) {
  const [text, links] = await Promise.all([page.getTextContent(), page.getAnnotations()]);
  const layer = document.createDocumentFragment();
  const transcript = document.createElement('span');
  transcript.className = 'sr-only';
  transcript.textContent = text.items.map(item => item.str).join(' ');
  layer.append(transcript);
  const seen = new Set();
  for (const {url, rect} of links) {
    if (!url?.startsWith('https://vimeo.com/') || seen.has(url)) continue;
    seen.add(url);
    const [x1, y1, x2, y2] = view.convertToViewportRectangle(rect);
    const link = document.createElement('a');
    link.setAttribute('aria-label', 'Watch on Vimeo');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    Object.assign(link.style, {
      left: Math.min(x1, x2) / view.width * 100 + '%',
      top: Math.min(y1, y2) / view.height * 100 + '%',
      width: Math.abs(x2 - x1) / view.width * 100 + '%',
      height: Math.abs(y2 - y1) / view.height * 100 + '%'
    });
    layer.append(link);
  }
  return layer;
}

export function open({key, dialog, viewport, pages, number, total, signal}) {
  const [width, height, firstWidth, counts] = works[key];
  dialog.classList.toggle('wide', width > height);
  const sections = counts.map((length, i) => ({
    length, url: './assets/reading/' + key + (i ? '-' + (i + 1) : '') + '.pdf'
  }));
  const items = new Map();
  const fragment = document.createDocumentFragment();
  for (const section of sections) {
    for (let index = 1; index <= section.length; index++) {
      const w = items.size === 0 ? firstWidth : width;
      const node = document.createElement('div');
      node.className = 'reader-page';
      node.style.width = (w / width * 100) + '%';
      node.style.aspectRatio = w + ' / ' + height;
      node.setAttribute('role', 'group');
      node.setAttribute('aria-label', 'Page ' + (items.size + 1));
      items.set(node, {node, section, index, w});
      fragment.append(node);
    }
  }
  pages.replaceChildren(fragment);
  total.textContent = '/ ' + items.size;
  number.disabled = false;

  // Keep the current page and its neighbours sharp without holding every canvas in RAM.
  const active = new Set();
  function clearCanvas(canvas) {
    if (canvas) canvas.width = canvas.height = 0;
  }
  function release(item) {
    active.delete(item);
    item.job?.cancel();
    item.job = null;
    item.token = null;
    item.resolution = 0;
    clearCanvas(item.node.querySelector('canvas'));
    item.node.replaceChildren();
  }
  function unload(section) {
    section.task?.destroy().catch(() => {});
    section.task = null;
  }
  async function paint(item) {
    const {node, section, w, index} = item;
    const pixels = Math.round(Math.min(node.clientWidth * Math.max(1.65, devicePixelRatio),
      Math.sqrt(6500000 * w / height)));
    if (!pixels || item.resolution === pixels || signal.aborted) return;
    item.resolution = pixels;
    item.job?.cancel();
    const token = item.token = {};
    const stale = () => item.token !== token || signal.aborted;
    let canvas;
    try {
      section.task ??= getDocument({url: section.url, useWasm: false, isEvalSupported: false});
      const pdf = await section.task.promise;
      if (stale()) return;
      const page = await pdf.getPage(index);
      if (stale()) return;
      const view = page.getViewport({scale: pixels / w});
      canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.width = Math.ceil(view.width);
      canvas.height = Math.ceil(view.height);
      item.job = page.render({canvas, viewport: view});
      const [, details] = await Promise.all([item.job.promise, pageDetails(page, view)]);
      if (stale()) return;
      item.job = null;
      clearCanvas(node.querySelector('canvas'));
      node.replaceChildren(canvas, details);
      page.cleanup();
    } catch (error) {
      if (stale()) return;
      console.error(error);
      const retry = document.createElement('button');
      retry.textContent = 'Could not load this page. Try again';
      retry.onclick = () => {
        unload(section);
        for (const sibling of active) {
          if (sibling.section !== section || sibling.node.querySelector('canvas')) continue;
          sibling.resolution = 0;
          sibling.node.replaceChildren();
          paint(sibling);
        }
      };
      node.replaceChildren(retry);
    } finally {
      if (!canvas?.isConnected) clearCanvas(canvas);
    }
  }

  const visibility = new IntersectionObserver(entries => {
    if (signal.aborted) return;
    for (const entry of entries) {
      const item = items.get(entry.target);
      if (entry.isIntersecting) {
        active.add(item);
        paint(item);
      } else if (active.has(item)) release(item);
    }
    const inUse = new Set([...active].map(item => item.section));
    for (const section of sections) if (section.task && !inUse.has(section)) unload(section);
  }, {root: viewport, rootMargin: '65% 0px'});
  items.forEach(item => visibility.observe(item.node));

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
    number.value = bottom ? items.size : Math.min(items.size, 1 + Math.floor(offset / step));
  }
  function jump() {
    const target = Number(number.value);
    if (Number.isInteger(target) && target > 0 && target <= items.size) {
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
  let timer;
  const resize = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (signal.aborted) return;
      active.forEach(paint);
      updateCounter();
    }, 120);
  });
  resize.observe(pages);

  signal.addEventListener('abort', () => {
    visibility.disconnect();
    resize.disconnect();
    clearTimeout(timer);
    active.forEach(release);
    sections.forEach(unload);
  }, {once: true});
}
