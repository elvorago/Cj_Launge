/* ------------------------------------------------------------------
   1. Photo backdrops: the last photo of each section lifts off its
      place, expands over the page, and becomes the background of the
      next section.
------------------------------------------------------------------ */
function initBackdrops(reducedMotion) {
  const sections = [...document.querySelectorAll('main > section, #footer')];

  // Stacking order: each photo sits above the section it leaves
  // and below the section it becomes the background of.
  sections.forEach((section, i) => { section.style.zIndex = i * 2 + 2; });

  const layers = sections.slice(1).map((section, i) => {
    const el = document.createElement('div');
    el.className = 'backdrop';
    el.setAttribute('aria-hidden', 'true');
    el.style.zIndex = (i + 1) * 2 + 1;
    document.body.appendChild(el);
    return { el, section, prev: sections[i], url: '', lifted: null };
  });

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  // same shape as the small photo, only sharper, so the crop never jumps
  const big = url => url.replace(/w=(\d+)&h=(\d+)/, (m, w, h) => `w=2000&h=${Math.round(2000 * h / w)}`);

  function source(prev) {
    if (prev.id === 'hero') {
      const slide = prev.querySelector('.slideshow-slide.active');
      return slide ? { node: prev, url: slide.style.backgroundImage.slice(5, -2), hero: true } : null;
    }
    const images = [...prev.querySelectorAll('img')].filter(img => img.getAttribute('src') && img.getClientRects().length && img.style.display !== 'none');
    // in a sideways slider, take the photo that is actually on screen
    const onScreen = images.filter(img => { const r = img.getBoundingClientRect(), c = r.left + r.width / 2; return c > 0 && c < window.innerWidth; });
    const node = (onScreen.length ? onScreen : images).at(-1);
    return node ? { node, url: node.getAttribute('src') } : null;
  }

  // hide the original while its photo is travelling, so it is never seen twice
  function lift(layer, node) {
    if (layer.lifted === node) return;
    if (layer.lifted) layer.lifted.style.visibility = '';
    if (node) node.style.visibility = 'hidden';
    layer.lifted = node;
  }

  let queued = false;
  function update() {
    queued = false;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const states = layers.map(layer => {
      const top = layer.section.getBoundingClientRect().top;
      // finish just under the header; short last sections finish when the page ends
      const end = Math.max(90, top - (document.documentElement.scrollHeight - vh - window.scrollY));
      layer.end = end;
      const p = reducedMotion ? Number(top < vh * 0.5) : clamp((vh - top) / Math.max(1, vh - end));
      return { p, top };
    });

    layers.forEach((layer, i) => {
      const { p, top } = states[i];
      const from = p > 0 ? source(layer.prev) : null;
      if (!from) { layer.el.style.display = 'none'; lift(layer, null); return; }

      // the hero slideshow keeps rotating, so hold on to the slide you were looking at
      if (layer.url !== from.url && !(from.hero && layer.url && p > 0.05)) {
        layer.url = from.url;
        layer.el.style.backgroundImage = `url("${big(from.url)}"), url("${from.url}")`;
      }

      // Step 1: the copy settles exactly over the original. Step 2: it lifts and expands.
      const LIFT = from.hero ? 0 : 0.06;
      const appear = clamp(p / (from.hero ? 0.35 : LIFT));
      lift(layer, !from.hero && p >= LIFT ? from.node : null);

      // completely covered by the next photo
      if (states[i + 1]?.p >= 1) { layer.el.style.display = 'none'; return; }

      const r = from.node.getBoundingClientRect();
      const w = Math.min(r.width, vw), h = from.hero ? vh : r.height;
      const x = from.hero ? 0 : clamp(r.left, 0, vw - w);
      // follow the original until it lifts, then hold that spot while expanding
      let y = 0;
      if (!from.hero) {
        const end = layer.end;
        y = p < LIFT ? r.top : clamp(r.top - top + vh - LIFT * (vh - end), -h / 2, vh - h / 2);
      }
      const t = clamp((p - LIFT) / (1 - LIFT));
      const e = t * t * (3 - 2 * t); // ease in and out

      Object.assign(layer.el.style, {
        display: 'block',
        opacity: appear,
        left: `${x * (1 - e)}px`,
        top: `${y * (1 - e)}px`,
        width: `${w + (vw - w) * e}px`,
        height: `${h + (vh - h) * e}px`,
        borderRadius: `${from.hero ? 0 : 16 * (1 - e)}px`
      });
      layer.el.style.setProperty('--shade', (from.hero ? 0.55 + 0.17 * e : 0.72 * e).toFixed(3));
    });
  }

  const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  window.addEventListener('load', request);
  document.addEventListener('click', () => setTimeout(request, 350));
  request();
}

/* ------------------------------------------------------------------
   2. Gallery: scrolling down moves the photos sideways. When the last
      photo arrives, the page carries on scrolling normally.
------------------------------------------------------------------ */
function createHorizontalGallery(getLenis) {
  const section = document.getElementById('gallery');
  const viewport = document.getElementById('galleryViewport');
  const track = document.getElementById('galleryTrack');
  const bar = document.getElementById('galleryBar');
  let distance = 0, dragged = false;

  function move() {
    const done = Math.min(distance, Math.max(0, -section.getBoundingClientRect().top));
    track.style.transform = `translate3d(${-done}px, 0, 0)`;
    bar.style.width = `${distance ? (done / distance) * 100 : 100}%`;
  }

  function measure() {
    distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
    section.style.height = `${section.querySelector('.gallery-pin').offsetHeight + distance}px`;
    move();
  }

  function scrollPage(to) {
    const lenis = getLenis();
    lenis ? lenis.scrollTo(to, { immediate: true, force: true }) : window.scrollTo({ top: to, behavior: 'instant' });
  }

  // dragging or swiping sideways works too
  let start = null;
  viewport.addEventListener('pointerdown', e => {
    dragged = false;
    if (e.button === 0) start = { x: e.clientX, y: window.scrollY };
  });
  window.addEventListener('pointermove', e => {
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) < 6 && !dragged) return;
    dragged = true;
    viewport.classList.add('dragging');
    const top = section.getBoundingClientRect().top + window.scrollY;
    scrollPage(Math.min(top + distance, Math.max(top, start.y - dx)));
  });
  const stop = () => { start = null; viewport.classList.remove('dragging'); };
  window.addEventListener('pointerup', stop);
  window.addEventListener('pointercancel', stop);

  window.addEventListener('scroll', move, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);

  return {
    wasDragged: () => dragged,
    // after filtering, go back to the first photo
    reset(initial) {
      measure();
      if (!initial && section.getBoundingClientRect().top < 0) {
        scrollPage(section.getBoundingClientRect().top + window.scrollY);
        move();
      }
    }
  };
}
