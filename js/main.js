/**
 * Above The Slab — Main Site Configuration & Interactivity
 *
 * EASY EDITING GUIDE:
 * 1. Update business contact details & WhatsApp number inside `SITE_CONFIG`.
 * 2. Replace portfolio entries, images, titles & locations inside `PROJECTS`.
 */

/* ==========================================================================
   1. CENTRAL BUSINESS CONFIGURATION (Edit your details in one place)
   ========================================================================== */
const SITE_CONFIG = {
  studioName: 'Above The Slab',
  location: 'Ahmedabad, Gujarat, India',
  phoneName: 'Sakshi',
  phoneDisplay: '+91 95860 41717', // Replace with your studio phone number
  phoneHref: '+919586041717',      // Digits + country code only for tel: links
  phoneName2: 'Harshit',
  phoneDisplay2: '+91 63530 06557',
  phoneHref2: '+916353006557',
  email: 'abovetheslab@gmail.com', // Replace with your studio email
  instagramUrl: 'https://www.instagram.com/abovetheslab?knvt=MTBkY2ZrZjd5NWppcw==', // Replace with your Instagram URL

  // WhatsApp number in international format WITHOUT '+' or spaces (e.g. '919876543210')
  whatsappNumber: '919586041717',
  whatsappDefaultMessage:
    'Hello Above The Slab, I would like to discuss an architecture / interior design project.'
};

/* ==========================================================================
   2. PORTFOLIO PROJECTS DATA (Replace images & details with real projects)
   ========================================================================== */
const PROJECTS = [
  {
    title: 'Beige Abode',
    category: 'Residential Interior',
    filterGroup: 'Residential',
    location: 'Shela, Ahmedabad',
    description:
      'A calm living pavilion shaped around bronze-framed glazing, warm walnut soffits and honed travertine surfaces opening seamlessly to a sunlit courtyard.',
    metaLayout: 'full',
    images: [
      {
        src: 'images/projects/project-01.webp',
        width: 1344,
        height: 756,
        frameClass: 'is-landscape',
        layoutClass: 'layout-wide-left'
      },
      {
        src: 'images/projects/project-02.webp',
        width: 864,
        height: 1152,
        frameClass: 'is-portrait',
        layoutClass: 'layout-tall-right'
      }
    ]
  },
  {
    title: 'Palash “ पलाश “',
    category: 'Residential Interior',
    filterGroup: 'Residential',
    location: 'Agole, Thol',
    description:
      'An intimate private suite and dining pavilion layered with fluted oak paneling, monolithic travertine, walnut timber and filtered natural daylight.',
    metaLayout: 'full',
    images: [
      {
        src: 'images/projects/project-04.webp',
        width: 864,
        height: 1152,
        frameClass: 'is-portrait',
        layoutClass: 'layout-tall-left'
      },
      {
        src: 'images/projects/project-03.webp',
        width: 1152,
        height: 864,
        frameClass: 'is-classic',
        layoutClass: 'layout-wide-right'
      }
    ]
  },
  {
    title: 'Kutting Edge',
    category: 'Commercial',
    filterGroup: 'commercial',
    location: 'Prahladnagar, Ahmedabad',
    description:
      'A monolithic honed travertine island set against smoked walnut cabinetry and a recessed stone niche illuminated by natural overhead daylight.',
    metaLayout: 'feature',
    images: [
      {
        src: 'images/projects/project-05.webp',
        width: 1344,
        height: 756,
        frameClass: 'is-feature',
        layoutClass: 'layout-feature-center'
      }
    ]
  }
];

/* ==========================================================================
   3. HELPERS
   ========================================================================== */
function buildWhatsAppUrl(message) {
  const cleanNumber = String(SITE_CONFIG.whatsappNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   4. HYDRATE CONTACT DETAILS FROM SITE_CONFIG
   ========================================================================== */
function hydrateSiteConfig() {
  const defaultWaUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage);

  document.querySelectorAll('[data-config-link="whatsapp"]').forEach((el) => {
    el.setAttribute('href', defaultWaUrl);
  });

  document.querySelectorAll('[data-config-link="instagram"]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.instagramUrl);
  });

  document.querySelectorAll('[data-config-link="email"]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
  });

  document.querySelectorAll('[data-config-link="phone"]').forEach((el) => {
    el.setAttribute('href', `tel:${SITE_CONFIG.phoneHref}`);
  });

  document.querySelectorAll('[data-config-link="phone2"]').forEach((el) => {
    el.setAttribute('href', `tel:${SITE_CONFIG.phoneHref2}`);
  });

  document.querySelectorAll('[data-config-text]').forEach((el) => {
    const key = el.getAttribute('data-config-text');
    if (key && SITE_CONFIG[key]) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   5. NAVIGATION: STICKY TRANSITION, ACTIVE SECTION SPY & MOBILE DRAWER
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
  const mobileLinks = Array.from(document.querySelectorAll('[data-mobile-link]'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if (!header) return;

  // Toggle ivory sticky navbar after subtle scroll
  const updateHeaderState = () => {
    if (window.scrollY > 48) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // Active section indicator via IntersectionObserver
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-nav') === activeId);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Mobile menu drawer open/close
  if (menuToggle && mobileMenu) {
    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      mobileMenu.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
    };

    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }
}

/* ==========================================================================
   6. SERVICES ACCORDION + PREFILL ENQUIRY SERVICE
   ========================================================================== */
function initServices() {
  const triggers = Array.from(document.querySelectorAll('.service-trigger'));
  const serviceSelect = document.getElementById('service-required');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close sibling rows gently for calm editorial clarity
      triggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherId = other.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) panel.hidden = isExpanded;

      // Keep ScrollTrigger trigger positions accurate after height change
      if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
        window.ScrollTrigger.refresh();
      }
    });
  });

  // Clicking "Enquire about ..." selects the matching service in the WhatsApp form
  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-select-service');
      if (serviceSelect && value) {
        serviceSelect.value = value;
      }
    });
  });
}

/* ==========================================================================
   7. SELECTED PROJECTS: DYNAMIC RENDER, FILTER & EDITORIAL LIGHTBOX
   ========================================================================== */
function initProjects() {
  const grid = document.getElementById('projects-grid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));

  // Lightbox elements
  const lightbox = document.getElementById('project-lightbox');
  const lbImage = document.getElementById('lightbox-image');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCategory = document.getElementById('lightbox-category');
  const lbLocation = document.getElementById('lightbox-location');
  const lbDesc = document.getElementById('lightbox-description');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (!grid) return;

  let activeProjects = [...PROJECTS];
  let activeSlides = [];
  let activeIndex = 0;
  let lastTriggerEl = null;

  const renderProjects = (filterValue) => {
    const isFiltered = filterValue && filterValue !== 'all';
    activeProjects = isFiltered
      ? PROJECTS.filter(
          (p) => p.filterGroup === filterValue || p.category.toLowerCase().includes(filterValue.toLowerCase())
        )
      : [...PROJECTS];

    // Flatten images into a gallery slide list for lightbox Prev / Next navigation
    activeSlides = [];
    grid.classList.toggle('is-filtered', Boolean(isFiltered));
    grid.innerHTML = '';

    activeProjects.forEach((project) => {
      const entry = document.createElement('article');
      entry.className = 'project-entry';

      const mediaGrid = document.createElement('div');
      mediaGrid.className = 'project-entry-media';

      const totalPhotos = project.images.length;

      project.images.forEach((photo, photoIdx) => {
        const slideIndex = activeSlides.length;
        activeSlides.push({
          title: project.title,
          category: project.category,
          location: project.location,
          description: project.description,
          image: photo.src,
          imageNumber: photoIdx + 1,
          imageTotal: totalPhotos
        });

        const button = document.createElement('button');
        button.type = 'button';
        button.className = `project-card-btn ${photo.layoutClass}`;
        button.setAttribute('data-project-card', '');
        button.setAttribute(
          'aria-label',
          totalPhotos > 1
            ? `View ${project.title} — photo ${photoIdx + 1} of ${totalPhotos}`
            : `View project: ${project.title}`
        );
        button.addEventListener('click', () => openLightbox(slideIndex, button));

        const imageWrap = document.createElement('div');
        imageWrap.className = `project-image-wrap ${photo.frameClass}`;

        const img = document.createElement('img');
        img.src = photo.src;
        img.alt =
          totalPhotos > 1
            ? `${project.title} — ${project.category}, view ${photoIdx + 1}`
            : `${project.title} — ${project.category}`;
        img.width = photo.width;
        img.height = photo.height;
        img.loading = 'lazy';
        img.decoding = 'async';
        imageWrap.appendChild(img);

        button.appendChild(imageWrap);
        mediaGrid.appendChild(button);
      });

      const meta = document.createElement('div');
      meta.className = `project-meta ${project.metaLayout === 'feature' && !isFiltered ? 'is-feature-meta' : ''}`;
      meta.setAttribute('data-project-meta', '');

      const metaLeft = document.createElement('div');
      metaLeft.className = 'project-meta-left';

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;

      const category = document.createElement('span');
      category.className = 'project-category';
      category.textContent = project.category;

      metaLeft.appendChild(title);
      metaLeft.appendChild(category);

      const location = document.createElement('span');
      location.className = 'project-location';
      location.textContent = project.location;

      meta.appendChild(metaLeft);
      meta.appendChild(location);

      entry.appendChild(mediaGrid);
      entry.appendChild(meta);
      grid.appendChild(entry);
    });

    // Notify animation module to animate newly rendered project items if applicable
    document.dispatchEvent(new CustomEvent('ats:projectsRendered', { detail: { isFilterChange: isFiltered || false } }));
  };

  const updateLightboxContent = () => {
    const slide = activeSlides[activeIndex];
    if (!slide || !lbImage) return;

    lbImage.src = slide.image;
    lbImage.alt = `${slide.title} — ${slide.category}`;
    lbTitle.textContent = slide.title;
    lbCategory.textContent =
      slide.imageTotal > 1
        ? `${slide.category} · Photo ${slide.imageNumber} of ${slide.imageTotal}`
        : slide.category;
    lbLocation.textContent = slide.location;
    lbDesc.textContent = slide.description;

    const current = String(activeIndex + 1).padStart(2, '0');
    const total = String(activeSlides.length).padStart(2, '0');
    lbCounter.textContent = `${current} / ${total}`;
  };

  const openLightbox = (index, triggerEl) => {
    if (!lightbox) return;
    activeIndex = index;
    lastTriggerEl = triggerEl || null;
    updateLightboxContent();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');

    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  };

  const stepLightbox = (delta) => {
    if (!activeSlides.length) return;
    activeIndex = (activeIndex + delta + activeSlides.length) % activeSlides.length;
    updateLightboxContent();
  };

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });
  }

  // Filter buttons
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProjects(value);
      if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
        window.ScrollTrigger.refresh();
      }
    });
  });

  // Initial render
  renderProjects('all');
}

/* ==========================================================================
   8. WHATSAPP CONTACT FORM VALIDATION & REDIRECT
   ========================================================================== */
function initWhatsAppForm() {
  const form = document.getElementById('whatsapp-form');
  const statusEl = document.getElementById('form-status');
  if (!form) return;

  const fields = {
    fullName: {
      input: document.getElementById('full-name'),
      error: document.getElementById('error-full-name'),
      validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your full name.')
    },
    phoneNumber: {
      input: document.getElementById('phone-number'),
      error: document.getElementById('error-phone-number'),
      validate: (val) => {
        const digits = val.replace(/[^\d]/g, '');
        return digits.length >= 8 ? '' : 'Please enter a valid phone number.';
      }
    },
    serviceRequired: {
      input: document.getElementById('service-required'),
      error: document.getElementById('error-service-required'),
      validate: (val) => (val.trim() ? '' : 'Please select a service.')
    },
    projectDescription: {
      input: document.getElementById('project-description'),
      error: document.getElementById('error-project-description'),
      validate: (val) =>
        val.trim().length >= 10 ? '' : 'Please share a brief description of your project.'
    }
  };

  const setFieldError = (field, message) => {
    if (!field.input || !field.error) return;
    const group = field.input.closest('.form-group');
    field.error.textContent = message;
    if (group) group.classList.toggle('has-error', Boolean(message));
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  // Clear errors as user updates fields
  Object.values(fields).forEach((field) => {
    if (!field.input) return;
    field.input.addEventListener('input', () => setFieldError(field, ''));
    field.input.addEventListener('change', () => setFieldError(field, ''));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (statusEl) statusEl.textContent = '';

    let firstInvalid = null;
    let hasError = false;

    Object.values(fields).forEach((field) => {
      if (!field.input) return;
      const err = field.validate(field.input.value);
      setFieldError(field, err);
      if (err) {
        hasError = true;
        if (!firstInvalid) firstInvalid = field.input;
      }
    });

    if (hasError) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = fields.fullName.input.value.trim();
    const phone = fields.phoneNumber.input.value.trim();
    const service = fields.serviceRequired.input.value.trim();
    const description = fields.projectDescription.input.value.trim();

    const message = [
      `Hello ${SITE_CONFIG.studioName},`,
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service Required: ${service}`,
      '',
      `Project Details:`,
      description
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    if (statusEl) {
      statusEl.textContent = 'Opening WhatsApp with your enquiry details...';
    }
  });
}

/* ==========================================================================
   9. BEFORE & AFTER DRAG-REVEAL SLIDER
   ========================================================================== */
function initBeforeAfter() {
  const section = document.getElementById('transformation');
  const container = document.getElementById('ba-slider');
  const beforeImg = document.getElementById('ba-before');
  const divider = document.getElementById('ba-divider');
  const handle = document.getElementById('ba-handle');

  if (!container || !beforeImg || !divider || !handle) return;

  let currentPercent = 50;
  let isDragging = false;
  let hasAutoDemoed = false;
  let rafId = null;
  let demoTl = null;
  let demoFallbackTimer = null;

  const updateSlider = (percent) => {
    const clamped = Math.max(2, Math.min(98, percent));
    currentPercent = clamped;
    divider.style.left = clamped + '%';
    handle.style.left = clamped + '%';
    beforeImg.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    handle.setAttribute('aria-valuenow', String(Math.round(clamped)));
  };

  const cancelDemo = () => {
    if (demoTl) {
      demoTl.kill();
      demoTl = null;
    }
    if (demoFallbackTimer) {
      clearTimeout(demoFallbackTimer);
      demoFallbackTimer = null;
    }
    container.classList.remove('is-demoing');
  };

  const onDrag = (e) => {
    if (!isDragging) return;
    const containerRect = container.getBoundingClientRect();
    if (!containerRect.width) return;

    const clientX =
      typeof e.clientX === 'number'
        ? e.clientX
        : e.touches && e.touches[0]
          ? e.touches[0].clientX
          : null;

    if (clientX === null) return;

    let percent = ((clientX - containerRect.left) / containerRect.width) * 100;
    percent = Math.max(2, Math.min(98, percent));

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => updateSlider(percent));
  };

  const startDrag = (e) => {
    cancelDemo();
    hasAutoDemoed = true;
    isDragging = true;
    container.classList.add('is-dragging');
    onDrag(e);
  };

  const stopDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    container.classList.remove('is-dragging');
  };

  // Mouse events
  container.addEventListener('mousedown', startDrag);
  document.addEventListener('mousemove', onDrag);
  document.addEventListener('mouseup', stopDrag);

  // Touch events (passive for smooth page scrolling)
  container.addEventListener('touchstart', startDrag, { passive: true });
  document.addEventListener('touchmove', onDrag, { passive: true });
  document.addEventListener('touchend', stopDrag, { passive: true });

  // Keyboard accessibility on the slider handle
  handle.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowLeft') next = currentPercent - 4;
    if (e.key === 'ArrowRight') next = currentPercent + 4;
    if (e.key === 'Home') next = 2;
    if (e.key === 'End') next = 98;
    if (next !== null) {
      e.preventDefault();
      cancelDemo();
      hasAutoDemoed = true;
      updateSlider(next);
    }
  });

  // Set clean initial center position
  updateSlider(50);

  // One-time subtle auto-demo when section is 40% visible
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const runAutoDemo = () => {
    if (hasAutoDemoed || isDragging || prefersReducedMotion) return;
    hasAutoDemoed = true;

    const state = { percent: 50 };
    updateSlider(50);

    if (typeof window.gsap !== 'undefined') {
      container.classList.add('is-demoing');
      demoTl = window.gsap.timeline({
        onComplete: () => {
          container.classList.remove('is-demoing');
          demoTl = null;
        }
      });

      demoTl
        .to(state, {
          percent: 22,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate: () => updateSlider(state.percent)
        })
        .to({}, { duration: 0.5 })
        .to(state, {
          percent: 50,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate: () => updateSlider(state.percent)
        });
    } else {
      // Lightweight synced fallback if GSAP CDN is unavailable
      const animateTo = (target, durationMs, done) => {
        const start = currentPercent;
        const startTime = performance.now();
        container.classList.add('is-demoing');
        const step = (now) => {
          if (isDragging) {
            container.classList.remove('is-demoing');
            return;
          }
          const t = Math.min(1, (now - startTime) / durationMs);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          updateSlider(start + (target - start) * eased);
          if (t < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            container.classList.remove('is-demoing');
            if (done) done();
          }
        };
        rafId = requestAnimationFrame(step);
      };
      animateTo(22, 900, () => {
        demoFallbackTimer = setTimeout(() => {
          if (!isDragging) animateTo(50, 900);
        }, 500);
      });
    }
  };

  if ('IntersectionObserver' in window && section && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoDemoed) {
            runAutoDemo();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(section);
  }
}

/* ==========================================================================
   10. INITIALIZE
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateSiteConfig();
  initNavigation();
  initBeforeAfter();
  initServices();
  initProjects();
  initWhatsAppForm();
});
