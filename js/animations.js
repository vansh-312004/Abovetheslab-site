/**
 * Above The Slab — Scroll-Linked GSAP & ScrollTrigger Animations
 *
 * Principles:
 * - Directly connected to scroll progress (`scrub`) where appropriate so
 *   slow scrolling glides slowly and fast scrolling glides smoothly with it.
 * - Fully reversible when scrolling upward and repeatable on every pass
 *   (no `once: true` scroll locks).
 * - Progressive enhancement: content stays visible if GSAP fails to load.
 * - Respects `prefers-reduced-motion: reduce`.
 * - Mobile-conscious: shorter distances and transform/opacity priority.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Bail cleanly if user prefers reduced motion or GSAP CDN is unavailable
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof window.gsap === 'undefined') {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    // Avoid jarring ScrollTrigger jumps when mobile browser bars collapse/expand
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  const ease = 'power3.out';
  const isMobileViewport = () => window.innerWidth < 768;

  /* ------------------------------------------------------------------------
     1. HERO ENTRANCE TIMELINE (Synced seamlessly with preloader reveal)
     ------------------------------------------------------------------------ */
  const heroItems = document.querySelectorAll('[data-hero-anim]');
  const heroImg = document.querySelector('.hero-image');
  let heroPlayed = false;

  const playHeroEntrance = () => {
    if (heroPlayed) return;
    heroPlayed = true;

    const heroTl = gsap.timeline({ defaults: { ease } });

    if (heroImg) {
      heroTl.fromTo(
        heroImg,
        { scale: 1.07 },
        { scale: 1, duration: 1.5, ease: 'power2.out', clearProps: 'willChange' },
        0
      );
    }

    if (heroItems.length) {
      heroTl.fromTo(
        heroItems,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          clearProps: 'transform,opacity'
        },
        0.12
      );
    }
  };

  const preloaderIsActive =
    document.documentElement.classList.contains('preloader-pending') ||
    document.documentElement.classList.contains('preloader-active');

  if (preloaderIsActive) {
    if (heroItems.length) {
      gsap.set(heroItems, { y: 26, opacity: 0 });
    }
    if (heroImg) {
      gsap.set(heroImg, { scale: 1.07 });
    }
    document.addEventListener('ats:heroReveal', playHeroEntrance, { once: true });
    // Safety fallback in case preloader event never fires
    setTimeout(playHeroEntrance, 5600);
  } else {
    playHeroEntrance();
  }

  if (!ScrollTrigger) {
    return;
  }

  /* ------------------------------------------------------------------------
     2. SUBTLE HERO PARALLAX (Desktop only for silky mobile scrolling)
     ------------------------------------------------------------------------ */
  const mm = gsap.matchMedia();

  mm.add('(min-width: 960px)', () => {
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6
        }
      });
    }
  });

  /* ------------------------------------------------------------------------
     3. SECTION HEADINGS, MARKERS & EDITORIAL COPY (Scroll-linked & reversible)
     ------------------------------------------------------------------------ */
  gsap.utils.toArray('[data-reveal-up]').forEach((el) => {
    const insideContact = Boolean(el.closest('#contact'));
    const yDist = isMobileViewport() ? 20 : 28;

    if (insideContact) {
      // Bottom-of-page section uses reversible play/reverse so tall viewports
      // never leave lower form or contact details partially faded.
      gsap.fromTo(
        el,
        { y: yDist, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 93%',
            end: 'bottom top',
            toggleActions: 'play none none reverse'
          }
        }
      );
    } else {
      // Main body headings/labels scrub directly with scrolling and reverse smoothly
      gsap.fromTo(
        el,
        { y: yDist, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'top 68%',
            scrub: 0.65
          }
        }
      );
    }
  });

  /* ------------------------------------------------------------------------
     4. ABOUT US IMAGE REVEAL (Scrubbed architectural curtain + gentle zoom)
     ------------------------------------------------------------------------ */
  gsap.utils.toArray('[data-reveal-media] .image-frame').forEach((frame) => {
    const img = frame.querySelector('img');
    const mobile = isMobileViewport();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: frame,
        start: 'top 95%',
        end: 'top 42%',
        scrub: 0.75
      }
    });

    if (mobile) {
      // Lighter transform/opacity reveal on mobile for smooth 60fps scrolling
      tl.fromTo(
        frame,
        { y: 24, opacity: 0.25 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );
    } else {
      tl.fromTo(
        frame,
        { clipPath: 'inset(0% 14% 0% 0%)', opacity: 0.35 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, ease: 'none' },
        0
      );
    }

    if (img) {
      tl.fromTo(
        img,
        { scale: 1.09 },
        { scale: 1, ease: 'none' },
        0
      );
    }
  });

  /* ------------------------------------------------------------------------
     4b. ABOUT PARAGRAPHS SEQUENTIAL SCROLL-LINKED REVEAL (One by one)
     ------------------------------------------------------------------------ */
  const aboutParagraphs = gsap.utils.toArray('.about-copy p');
  if (aboutParagraphs.length) {
    const pDist = isMobileViewport() ? 18 : 26;
    const aboutTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.about-copy',
        start: 'top 92%',
        end: 'top 38%',
        scrub: 0.75
      }
    });

    aboutParagraphs.forEach((p, idx) => {
      aboutTl.fromTo(
        p,
        { y: pDist, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.52, ease: 'none' },
        idx * 0.44
      );
    });
  }

  /* ------------------------------------------------------------------------
     5. SERVICES ALTERNATING SCROLL-LINKED SLIDES
        (01: right, 02: left, 03: right, 04: left — reverses cleanly on scroll up)
     ------------------------------------------------------------------------ */
  const serviceRows = gsap.utils.toArray('[data-service-row]');
  if (serviceRows.length) {
    const slideOffset = isMobileViewport() ? 36 : 72;

    serviceRows.forEach((row, index) => {
      const fromX = index % 2 === 0 ? slideOffset : -slideOffset;

      gsap.fromTo(
        row,
        { x: fromX, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top 96%',
            end: 'top 62%',
            scrub: 0.85
          }
        }
      );
    });
  }

  /* ------------------------------------------------------------------------
     6. SELECTED PROJECTS (Scrubbed image reveals + captions, filter-safe)
     ------------------------------------------------------------------------ */
  let projectTimelines = [];

  const cleanupProjectTimelines = () => {
    projectTimelines.forEach((tl) => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    });
    projectTimelines = [];
  };

  const animateProjectCards = (isFilterSwitch = false) => {
    cleanupProjectTimelines();
    const cards = gsap.utils.toArray('[data-project-card]');
    const metas = gsap.utils.toArray('[data-project-meta]');
    if (!cards.length) return;

    const mobile = isMobileViewport();

    if (isFilterSwitch) {
      // Smooth immediate transition when visitor switches portfolio category tabs
      const tl = gsap.timeline();
      tl.fromTo(
        [...cards, ...metas],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease,
          clearProps: 'transform,opacity'
        }
      );
      projectTimelines.push(tl);
      return;
    }

    cards.forEach((card) => {
      const wrap = card.querySelector('.project-image-wrap');
      const img = card.querySelector('img');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top 96%',
          end: 'top 48%',
          scrub: 0.85
        }
      });

      if (wrap) {
        if (mobile) {
          tl.fromTo(
            wrap,
            { y: 22, opacity: 0.25 },
            { y: 0, opacity: 1, ease: 'none' },
            0
          );
        } else {
          tl.fromTo(
            wrap,
            { clipPath: 'inset(0% 14% 0% 0%)', opacity: 0.35 },
            { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, ease: 'none' },
            0
          );
        }
      }

      if (img) {
        tl.fromTo(
          img,
          { scale: 1.09 },
          { scale: 1, ease: 'none' },
          0
        );
      }

      projectTimelines.push(tl);
    });

    metas.forEach((meta) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: meta,
          start: 'top 96%',
          end: 'top 74%',
          scrub: 0.7
        }
      });

      tl.fromTo(
        meta,
        { y: mobile ? 14 : 22, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' }
      );

      projectTimelines.push(tl);
    });
  };

  animateProjectCards(false);

  // Re-animate portfolio items cleanly when user switches filter tab
  document.addEventListener('ats:projectsRendered', () => {
    animateProjectCards(true);
    ScrollTrigger.refresh();
  });

  // Recalculate trigger offsets after fonts and images finalize layout heights
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener('load', () => ScrollTrigger.refresh());
});
