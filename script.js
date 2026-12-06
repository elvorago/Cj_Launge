(function() {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  let lenis = null;

  function initLenis() {
    if (prefersReducedMotion || typeof Lenis === 'undefined') return null;
    
    lenis = new Lenis({
      duration: 1.0,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return lenis;
  }

  // Pause / resume page scrolling (mobile menu, lightbox)
  function lockScroll(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
    if (lenis) locked ? lenis.stop() : lenis.start();
  }

  // Recalculate scroll positions whenever the page height changes
  // (images loading, tabs, gallery filters, FAQ answers)
  function initScrollRefresh() {
    let timer;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (lenis) lenis.resize();
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      }, 200);
    };
    if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(document.body);
    window.addEventListener('load', refresh);
  }

  // Fade-in on scroll. CSS transitions are paused while GSAP animates,
  // and inline styles are cleared afterwards so hover effects stay smooth.
  function reveal(el, vars, start) {
    el.classList.add('is-revealing');
    gsap.from(el, {
      ...vars,
      scrollTrigger: { trigger: el.closest('.section-header') || el, start, once: true },
      clearProps: 'transform,opacity',
      onComplete: () => el.classList.remove('is-revealing')
    });
  }

  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false, trialWarn: false });

    if (prefersReducedMotion) return;

    // Lenis scrolls the real window, so ScrollTrigger needs no custom scroller
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    gsap.utils.toArray('.section-title span').forEach((span, i) => {
      reveal(span, { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', delay: (i % 2) * 0.08 }, 'top 85%');
    });

    gsap.utils.toArray('.section-tag').forEach(el => {
      reveal(el, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, 'top 90%');
    });

    gsap.utils.toArray('.section-divider span').forEach(el => {
      reveal(el, { scaleX: 0, duration: 0.7, ease: 'power2.out', delay: 0.2 }, 'top 85%');
    });

    gsap.to('.hero-arch', {
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      scale: 2.2, opacity: 0, ease: 'none'
    });

    gsap.to('.hero-text', {
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      y: -80, opacity: 0, ease: 'none'
    });

    gsap.utils.toArray('.menu-item, .event-card, .private-space, .package-card, .offer-card, .testimonial-card, .faq-item, .contact-card').forEach((el, i) => {
      reveal(el, { y: 30, opacity: 0, duration: 0.5, ease: 'power2.out', delay: (i % 4) * 0.06 }, 'top 92%');
    });

    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
      gsap.to(heroVideo, {
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.3 },
        scale: 1.1, ease: 'none'
      });
    }
  }

  function initPip() {
    const pip = document.getElementById('pip');
    const tooltip = document.getElementById('pipTooltip');
    const toggle = document.getElementById('pipToggle');
    if (!pip || !tooltip) return;

    const follow = !isTouch && !prefersReducedMotion;
    let mouseX = -100, mouseY = -100, pipX = 0, pipY = 0, started = false;

    // The description stays up for as long as the element is hovered
    function describe(el) {
      const target = el?.closest?.('[data-pip]');
      if (!target || pip.contains(el)) return pip.classList.remove('speaking');
      const text = getPipText(target);
      if (tooltip.textContent !== text) tooltip.textContent = text;
      pip.classList.add('speaking');
    }

    // Keep the bubble inside the window
    function place() {
      const w = tooltip.offsetWidth, h = tooltip.offsetHeight;
      pip.classList.toggle('flip-x', pipX + w + 8 > window.innerWidth);
      pip.classList.toggle('flip-y', pipY + 36 + h + 8 > window.innerHeight);
    }

    if (follow) {
      document.addEventListener('mousemove', e => {
        mouseX = e.clientX; mouseY = e.clientY;
        // sit just below and right of the pointer so it never covers what you point at
        if (!started) { started = true; pipX = mouseX + 18; pipY = mouseY + 18; pip.classList.add('ready'); }
        describe(e.target);
      }, { passive: true });
      window.addEventListener('scroll', () => { if (started) describe(document.elementFromPoint(mouseX, mouseY)); }, { passive: true });
      document.documentElement.addEventListener('mouseleave', () => pip.classList.remove('speaking'));
      (function animate() {
        if (started) {
          const tx = Math.min(mouseX + 18, window.innerWidth - 36);
          const ty = Math.min(mouseY + 18, window.innerHeight - 36);
          pipX += (tx - pipX) * 0.25;
          pipY += (ty - pipY) * 0.25;
          pip.style.transform = `translate(${pipX}px, ${pipY}px)`;
          place();
        }
        requestAnimationFrame(animate);
      })();
    } else {
      pip.classList.add('pip-static', 'ready');
      let timer;
      document.addEventListener(isTouch ? 'click' : 'mouseover', e => {
        describe(e.target);
        // on touch screens there is no hover, so tidy the bubble away after a moment
        clearTimeout(timer);
        if (isTouch) timer = setTimeout(() => pip.classList.remove('speaking'), 3000);
      });
    }

    toggle?.addEventListener('click', () => pip.classList.add('hidden'));
  }

  function initHeader() {
    const header = document.getElementById('header');
    const progressBar = document.querySelector('.scroll-progress span');
    if (!header || !progressBar) return;

    function onScroll() {
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollY / docHeight : 0;
      progressBar.style.width = `${progress * 100}%`;

      if (scrollY > 100) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }

    if (lenis) {
      lenis.on('scroll', onScroll);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    onScroll();
  }

  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('navPrimary');
    if (!toggle || !nav) return;

    function setMenu(open) {
      if (open === nav.classList.contains('open')) return;
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      lockScroll(open);
    }

    nav.setAttribute('data-lenis-prevent', '');
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setMenu(false)));
    window.addEventListener('resize', () => { if (window.innerWidth >= 900) setMenu(false); });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  function initHeroMedia() {
    const video = document.getElementById('heroVideo');
    const slideshow = document.getElementById('heroSlideshow');
    if (!video || !slideshow) return;

    const videoSrc = getMedia('hero.video');
    const slideshowImages = getMedia('hero.slideshow') || [];

    let slideshowStarted = false;
    if (!videoSrc) {
      video.remove();
      startSlideshow();
      return;
    }
    video.src = videoSrc;
    video.poster = slideshowImages[0] || '';

    video.addEventListener('error', () => {
      video.style.display = 'none';
      startSlideshow();
    });

    video.addEventListener('loadeddata', () => {
      video.style.display = 'block';
    });

    video.addEventListener('stalled', () => {
      if (!slideshowStarted && video.readyState < 2) {
        video.style.display = 'none';
        startSlideshow();
      }
    });

    setTimeout(() => {
      if (video.readyState < 2 && !slideshowStarted) {
        video.style.display = 'none';
        startSlideshow();
      }
    }, 3000);

    function startSlideshow() {
      if (slideshowStarted) return;
      slideshowStarted = true;
      let current = 0;
      slideshow.style.display = 'block';
      slideshow.innerHTML = slideshowImages.map((src, i) => `
        <div class="slideshow-slide${i === 0 ? ' active' : ''}" style="background-image: url('${src}')"></div>
      `).join('');

      const slides = slideshow.querySelectorAll('.slideshow-slide');
      if (slides.length <= 1) return;

      setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
      }, 6000);
    }
  }

  function initEventsVideo() {
    const video = document.getElementById('eventsVideo');
    const fallback = document.getElementById('eventsFallback');
    if (!video || !fallback) return;

    const fallbackImg = getMedia('events.fallback') || '';
    const showFallback = () => {
      video.style.display = 'none';
      fallback.style.display = 'block';
      fallback.style.backgroundImage = `url('${fallbackImg}')`;
    };

    video.muted = true;
    video.controls = false;
    video.poster = fallbackImg;
    video.addEventListener('error', showFallback);
    video.addEventListener('loadeddata', () => { fallback.style.display = 'none'; });
    video.src = getMedia('events.video');

    const play = () => video.play().catch(() => {});
    play();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => e.isIntersecting ? play() : video.pause(), { threshold: 0.15 }).observe(video);
    }
  }

  function initMenu() {
    const tabs = document.querySelectorAll('.menu-tab');
    const panels = document.querySelectorAll('.menu-panel');
    const grids = {
      food: document.getElementById('foodGrid'),
      beverages: document.getElementById('beveragesGrid'),
      cocktails: document.getElementById('cocktailsGrid'),
      specials: document.getElementById('specialsGrid')
    };

    function renderMenu(category, grid) {
      const items = getMedia(`menu.${category}`) || [];
      grid.classList.toggle('cols-4', items.length % 4 === 0);
      grid.innerHTML = items.map(item => `
        <article class="menu-item" data-pip="menu-item">
          <div class="menu-item-image">
            <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'; this.parentElement.style.background='${getFallbackGradient('food')}';">
          </div>
          <div class="menu-item-content">
            <div class="menu-item-header">
              <h4 class="menu-item-name">${item.name}</h4>
              <span class="menu-item-price">Rs. ${item.price.toLocaleString()}</span>
            </div>
            <p class="menu-item-desc">${item.desc}</p>
          </div>
        </article>
      `).join('');
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.tab;
        tabs.forEach(t => { t.setAttribute('aria-selected', 'false'); t.classList.remove('active'); });
        panels.forEach(p => { p.hidden = true; p.classList.remove('active'); });
        tab.setAttribute('aria-selected', 'true');
        tab.classList.add('active');
        const panel = document.getElementById(`panel-${category}`);
        if (panel) { panel.hidden = false; panel.classList.add('active'); }
        if (grids[category] && grids[category].children.length === 0) renderMenu(category, grids[category]);
      });
    });

    renderMenu('food', grids.food);
  }

  function initEvents() {
    const container = document.getElementById('eventCards');
    if (!container) return;
    const events = getMedia('events.upcoming') || [];
    container.innerHTML = events.map(event => `
      <article class="event-card" data-pip="event-card">
        <div class="event-card-photo">
          <img src="${event.image}" alt="" loading="lazy" onerror="this.style.display='none'">
          <div class="event-card-date">
            <span class="event-card-day">${event.day}</span>
            <span class="event-card-month">${event.month}</span>
          </div>
        </div>
        <div class="event-card-info">
          <h4>${event.title}</h4>
          <p>${event.type === 'live' ? '🎵 Live Music' : event.type === 'dj' ? '🎧 DJ Set' : '✨ Special Event'}</p>
          <span class="event-card-time">${event.time}</span>
        </div>
      </article>
    `).join('');
  }

  function initPrivateDining() {
    const spacesContainer = document.getElementById('privateSpaces');
    const packagesContainer = document.getElementById('packageCards');
    if (!spacesContainer || !packagesContainer) return;

    const spaces = getMedia('privateDining.spaces') || [];
    spacesContainer.innerHTML = spaces.map(space => `
      <article class="private-space" data-pip="private-space">
        <div class="private-space-image">
          <img src="${space.image}" alt="${space.name}" loading="lazy" onerror="this.style.display='none'; this.parentElement.style.background='${getFallbackGradient('interior')}';">
        </div>
        <div class="private-space-info">
          <h4>${space.name}</h4>
          <p>Capacity: ${space.capacity} guests</p>
          <div class="private-space-meta">
            ${space.features.split(', ').map(f => `<span>${f}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');

    const packages = getMedia('privateDining.packages') || [];
    packagesContainer.innerHTML = packages.map(pkg => `
      <article class="package-card${pkg.featured ? ' featured' : ''}" data-pip="package-card">
        <div class="package-header">
          <h4 class="package-name">${pkg.name}</h4>
          <span class="package-price">Rs. ${pkg.price.toLocaleString()}<span>${pkg.perPerson ? ' / person' : ''}</span></span>
        </div>
        <ul class="package-features">
          ${pkg.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </article>
    `).join('');
  }

  function initOffers() {
    const container = document.getElementById('offersGrid');
    if (!container) return;
    const offers = getMedia('offers') || [];
    container.innerHTML = offers.map(offer => `
      <article class="offer-card" data-pip="offer-card">
        <div class="offer-image"><img src="${offer.image}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'"></div>
        <div class="offer-badge">${offer.badge}</div>
        <h3>${offer.title}</h3>
        <p>${offer.desc}</p>
        <span class="offer-validity">${offer.validity}</span>
      </article>
    `).join('');
  }

  // Stop the embedded map from trapping page scroll until it is clicked
  function initMapGuard() {
    const map = document.querySelector('.contact-map');
    if (!map) return;
    map.addEventListener('click', () => map.classList.add('active'));
    map.addEventListener('mouseleave', () => map.classList.remove('active'));
    document.addEventListener('pointerdown', e => {
      if (!map.contains(e.target)) map.classList.remove('active');
    });
  }

  function initScrollArrow() {
    const arrow = document.getElementById('heroScroll');
    arrow?.addEventListener('click', () => {
      const about = document.getElementById('about');
      const top = about.getBoundingClientRect().top + window.scrollY - 80;
      lenis ? lenis.scrollTo(top) : window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  function initGallery() {
    const track = document.getElementById('galleryTrack');
    const filters = document.querySelectorAll('.gallery-filter');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (!track) return;

    document.body.appendChild(lightbox);
    const horizontal = createHorizontalGallery(() => lenis);

    let allImages = getMedia('gallery') || [];
    let filteredImages = allImages;
    let currentIndex = 0;

    function renderGallery(images) {
      track.classList.toggle('few', images.length <= 4);
      track.innerHTML = images.map((item, i) => `
        <figure class="gallery-item" role="listitem" data-index="${i}" data-pip="gallery-item">
          <div class="gallery-item-image">
            <img src="${item.image}" alt="${item.title}" draggable="false" loading="lazy" onerror="this.style.display='none'; this.parentElement.style.background='${getFallbackGradient(item.category)}';">
          </div>
          <figcaption class="gallery-item-caption">${item.title}</figcaption>
        </figure>
      `).join('');
    }

    function openLightbox(index) {
      const img = filteredImages[index];
      if (!img) return;
      currentIndex = index;
      lightboxImg.src = img.image;
      lightboxImg.alt = img.title;
      lightboxCaption.textContent = img.title;
      lightboxCounter.textContent = `${index + 1} / ${filteredImages.length}`;
      lightbox.hidden = false;
      lockScroll(true);
      lightboxClose?.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lockScroll(false);
      lightboxImg.src = '';
    }

    function navigate(dir) {
      currentIndex = (currentIndex + dir + filteredImages.length) % filteredImages.length;
      openLightbox(currentIndex);
    }

    track.addEventListener('click', e => {
      if (horizontal.wasDragged()) return;
      const item = e.target.closest('.gallery-item');
      if (item) openLightbox(parseInt(item.dataset.index, 10));
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => navigate(-1));
    lightboxNext?.addEventListener('click', () => navigate(1));

    lightbox?.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', e => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });

    filters.forEach(filter => {
      filter.addEventListener('click', () => {
        const category = filter.dataset.filter;
        filters.forEach(f => { f.setAttribute('aria-selected', 'false'); f.classList.remove('active'); });
        filter.setAttribute('aria-selected', 'true');
        filter.classList.add('active');
        filteredImages = category === 'all' ? allImages : allImages.filter(i => i.category === category);
        renderGallery(filteredImages);
        horizontal.reset();
      });
    });

    renderGallery(allImages);
    horizontal.reset(true);
  }

  function initTestimonials() {
    const track = document.getElementById('testimonialsTrack');
    if (!track) return;
    const testimonials = getMedia('testimonials') || [];
    track.innerHTML = testimonials.map(t => `
      <article class="testimonial-card" data-pip="testimonial">
        <img class="testimonial-photo" src="${t.photo}" alt="" loading="lazy" onerror="this.style.display='none'">
        <div class="testimonial-body">
          <span class="testimonial-mark" aria-hidden="true">“</span>
          <blockquote class="testimonial-quote">${t.quote}</blockquote>
          <div class="testimonial-author">
            <span class="testimonial-avatar" aria-hidden="true">${t.author.charAt(0)}</span>
            <div class="testimonial-info">
              <p class="testimonial-name">${t.author}</p>
              <p class="testimonial-label">${t.label}</p>
            </div>
          </div>
        </div>
      </article>
    `).join('');
  }

  function initSidePhotos() {
    document.querySelectorAll('img[data-side]').forEach(img => {
      img.src = getMedia(`sidePhotos.${img.dataset.side}`) || '';
    });
  }

  function initFAQ() {
    const container = document.getElementById('faqList');
    if (!container) return;
    const faqs = getMedia('faq') || [];
    container.innerHTML = faqs.map((faq, i) => `
      <article class="faq-item" data-pip="faq-item">
        <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${i}" data-pip="faq-question">
          ${faq.q}
          <svg class="faq-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="faq-answer" id="faq-answer-${i}" role="region" aria-hidden="true">
          <div class="faq-answer-content">${faq.a}</div>
        </div>
      </article>
    `).join('');

    container.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const isOpen = item.classList.toggle('active');
        btn.setAttribute('aria-expanded', isOpen);
        answer.setAttribute('aria-hidden', !isOpen);
        answer.style.maxHeight = isOpen ? answer.scrollHeight + 'px' : '0';
      });
    });
  }

  function initForms() {
    const reservationForm = document.getElementById('reservationForm');
    const enquiryForm = document.getElementById('enquiryForm');
    const resDate = document.getElementById('res-date');
    const enqDate = document.getElementById('enq-date');
    const resMessage = document.getElementById('resMessage');
    const enqMessage = document.getElementById('enqMessage');

    const today = new Date().toISOString().split('T')[0];
    if (resDate) resDate.min = today;
    if (enqDate) enqDate.min = today;

    function showMessage(el, text, isError = false) {
      el.textContent = text;
      el.style.color = isError ? '#ff6b6b' : 'var(--color-gold)';
    }

    function validateForm(form) {
      let valid = true;
      form.querySelectorAll('[required]').forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = '#ff6b6b';
          valid = false;
        } else {
          input.style.borderColor = '';
        }
        if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
          input.style.borderColor = '#ff6b6b';
          valid = false;
        }
        if (input.type === 'date' && input.value && input.value < today) {
          input.style.borderColor = '#ff6b6b';
          valid = false;
        }
      });
      return valid;
    }

    function handleSubmit(form, messageEl, successText) {
      return e => {
        e.preventDefault();
        if (!validateForm(form)) {
          showMessage(messageEl, 'Please fill all required fields correctly.', true);
          return;
        }
        showMessage(messageEl, successText);
        form.reset();
        setTimeout(() => { messageEl.textContent = ''; }, 5000);
      };
    }

    reservationForm?.addEventListener('submit', handleSubmit(reservationForm, resMessage, 'Demo mode: your details look good, but nothing was sent.'));
    enquiryForm?.addEventListener('submit', handleSubmit(enquiryForm, enqMessage, 'Demo mode: your enquiry looks good, but nothing was sent.'));

    [reservationForm, enquiryForm].forEach(form => {
      if (!form) return;
      form.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('input', () => {
          if (input.style.borderColor === 'rgb(255, 107, 107)') input.style.borderColor = '';
        });
        input.addEventListener('blur', () => {
          if (input.required && !input.value.trim()) input.style.borderColor = '#ff6b6b';
        });
      });
    });
  }

  function initDownloadMenu() {
    const btn = document.getElementById('downloadMenuBtn');
    if (!btn || typeof window.jspdf === 'undefined') return;

    btn.addEventListener('click', () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const menu = getMedia('menu') || {};
      const categories = [
        { key: 'food', title: 'Food' },
        { key: 'beverages', title: 'Beverages' },
        { key: 'cocktails', title: 'Signature Cocktails' },
        { key: 'specials', title: 'Chef Specials' }
      ];

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(28);
      doc.setTextColor(201,169,97);
      doc.text('CJ Lounge', 105, 20, { align: 'center' });
      doc.setFontSize(12);
      doc.setTextColor(100);
      doc.text('Where evenings linger', 105, 28, { align: 'center' });
      doc.setDrawColor(201,169,97);
      doc.setLineWidth(0.5);
      doc.line(60, 32, 150, 32);

      let y = 42;
      categories.forEach(cat => {
        const items = menu[cat.key] || [];
        if (items.length === 0) return;
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(7,26,23);
        doc.text(cat.title, 20, y);
        y += 8;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(80);
        items.forEach(item => {
          if (y > 270) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(item.name, 20, y);
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(item.desc.replace(/—/g, '-'), 150);
          doc.text(lines, 20, y + 5);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(201,169,97);
          doc.text(`Rs. ${item.price.toLocaleString()}`, 190, y, { align: 'right' });
          doc.setTextColor(80);
          y += 10 + lines.length * 4.5;
        });
        y += 6;
      });

      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text('Demo menu — prices in Rs. (Indian Rupees)', 105, 290, { align: 'center' });
      doc.save('CJ_Lounge_Menu.pdf');
    });
  }

  function initLazyImages() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            obs.unobserve(img);
          }
        });
      }, { rootMargin: '100px' });

      document.querySelectorAll('img[loading="lazy"]').forEach(img => observer.observe(img));
    }
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const targetId = anchor.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const revealY = typeof gsap !== 'undefined' ? Number(gsap.getProperty(target, 'y')) || 0 : 0;
          const targetPos = target.getBoundingClientRect().top - revealY + window.scrollY - offset;
          if (lenis) {
            lenis.scrollTo(targetPos, { duration: 1.0 });
          } else {
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
          }
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  function init() {
    initLenis();
    initHeader();
    initMobileMenu();
    initHeroMedia();
    initEventsVideo();
    initMenu();
    initEvents();
    initPrivateDining();
    initOffers();
    initGallery();
    initTestimonials();
    initSidePhotos();
    initFAQ();
    initForms();
    initDownloadMenu();
    initLazyImages();
    initSmoothAnchors();
    initScrollArrow();
    initMapGuard();
    initPip();
    initGSAP();
    initScrollRefresh();
    initBackdrops(prefersReducedMotion);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();