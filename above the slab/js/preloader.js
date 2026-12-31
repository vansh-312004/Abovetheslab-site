/**
 * Above The Slab — Cinematic Preloader & Shared-Element Logo Transition
 *
 * Flow:
 * 1. Displays the centered original logo on warm ivory (#FAF7EF) once loaded.
 * 2. Fades in "WELCOME TO ABOVE THE SLAB" and the minimal terracotta loading bar.
 * 3. Smoothly progresses to 100% after essential assets (logo, hero, fonts)
 *    with sensible minimum polish time and a hard safety timeout.
 * 4. Fades out the welcome text and progress bar.
 * 5. Dynamically measures the actual header logo's exact position and scale,
 *    then smoothly flies and scales the preloader logo into that exact slot
 *    while dissolving the ivory curtain and revealing the homepage beneath.
 * 6. Hands off seamlessly to the real header logo with zero flicker or jump.
 */

(function () {
  const root = document.documentElement;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const preloader = document.getElementById('preloader');
  const bg = document.getElementById('preloader-bg');
  const logo = document.getElementById('preloader-logo');
  const text = document.getElementById('preloader-text');
  const track = document.getElementById('preloader-track');
  const bar = document.getElementById('preloader-bar');
  const header = document.getElementById('site-header');
  const headerLogoImg = document.querySelector('.site-header .brand-logo img');

  const clearSafetyTimer = () => {
    if (window.__atsPreloaderSafety) {
      clearTimeout(window.__atsPreloaderSafety);
      window.__atsPreloaderSafety = null;
    }
  };

  const finishImmediately = () => {
    clearSafetyTimer();
    root.classList.remove('preloader-pending', 'preloader-active', 'preloader-transitioning', 'preloader-handoff');
    if (preloader) preloader.style.display = 'none';
    document.dispatchEvent(new CustomEvent('ats:heroReveal'));
    document.dispatchEvent(new CustomEvent('ats:preloaderComplete'));
  };

  // Bail cleanly on reduced motion or missing required nodes
  if (prefersReducedMotion || !preloader || !bg || !logo || !headerLogoImg || !bar) {
    finishImmediately();
    return;
  }

  // Upgrade pending class to active
  root.classList.remove('preloader-pending');
  root.classList.add('preloader-active');

  // Timing constants (balanced for luxury calm without making visitors wait)
  const MIN_DISPLAY_MS = 1350;
  const MAX_WAIT_MS = 3800;
  const FONT_TIMEOUT_MS = 1100;

  let progress = 0;
  let targetProgress = 0.08;
  let startedAt = 0;
  let lastFrameAt = 0;
  let readyToExit = false;
  let exitStarted = false;
  let rafId = null;
  let exitTimer = null;

  // Helper: Promise that resolves once an <img> finishes loading OR errors
  const waitForImage = (imgEl) => {
    if (!imgEl) return Promise.resolve();
    if (imgEl.complete) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        imgEl.removeEventListener('load', done);
        imgEl.removeEventListener('error', done);
        resolve();
      };
      imgEl.addEventListener('load', done, { once: true });
      imgEl.addEventListener('error', done, { once: true });
    });
  };

  // Helper: Wait for document fonts up to a strict timeout
  const waitForFonts = () => {
    if (!document.fonts || !document.fonts.ready) return Promise.resolve();
    return Promise.race([
      document.fonts.ready.catch(() => undefined),
      new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT_MS))
    ]);
  };

  const renderProgress = (val) => {
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, val)).toFixed(4)})`;
  };

  // Frame-rate-independent progress loop driven by real elapsed time
  const tickProgress = (now) => {
    if (exitStarted) return;
    if (!startedAt) {
      startedAt = now;
      lastFrameAt = now;
    }

    const elapsed = now - startedAt;
    const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameAt) / 1000));
    lastFrameAt = now;

    const timeRatio = Math.min(0.95, elapsed / MIN_DISPLAY_MS);
    const effectiveTarget = readyToExit ? 1 : Math.min(targetProgress, Math.max(0.24, timeRatio));

    // Smooth exponential approach independent of monitor refresh rate (60Hz / 120Hz / 144Hz)
    const rate = readyToExit ? 7.5 : 4.2;
    progress += (effectiveTarget - progress) * (1 - Math.exp(-rate * dt));

    if (readyToExit && elapsed >= MIN_DISPLAY_MS && progress >= 0.99) {
      progress = 1;
      renderProgress(1);
      startLogoTransition();
      return;
    }

    renderProgress(progress);
    rafId = requestAnimationFrame(tickProgress);
  };

  // Deterministic trigger so background/throttled tabs never stall on rAF
  const scheduleExitCheck = () => {
    if (exitStarted || exitTimer) return;
    const elapsed = startedAt ? performance.now() - startedAt : 0;
    const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

    exitTimer = setTimeout(() => {
      exitTimer = null;
      if (exitStarted) return;
      if (rafId) cancelAnimationFrame(rafId);
      // Smoothly finish the bar to 100% then launch the logo-to-header flight
      bar.style.transition = 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)';
      progress = 1;
      renderProgress(1);
      setTimeout(startLogoTransition, 180);
    }, remaining + 220);
  };

  const revealPreloaderElements = () => {
    if (typeof window.gsap !== 'undefined') {
      const gsap = window.gsap;
      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      introTl
        .fromTo(
          logo,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55 },
          0
        )
        .fromTo(
          text,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.14
        )
        .fromTo(
          track,
          { opacity: 0 },
          { opacity: 1, duration: 0.38 },
          0.2
        );
    } else {
      // Lightweight CSS fallback when GSAP CDN is unavailable
      logo.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      logo.style.opacity = '1';
      logo.style.transform = 'translateY(0)';
      if (text) {
        text.style.transition = 'opacity 0.48s ease 0.12s, transform 0.48s cubic-bezier(0.22, 1, 0.36, 1) 0.12s';
        text.style.opacity = '1';
        text.style.transform = 'translateY(0)';
      }
      if (track) {
        track.style.transition = 'opacity 0.38s ease 0.18s';
        track.style.opacity = '1';
      }
    }
  };

  const completeHandoff = () => {
    clearSafetyTimer();
    if (rafId) cancelAnimationFrame(rafId);
    if (exitTimer) clearTimeout(exitTimer);

    // Match real header logo seamlessly with zero CSS transition flicker on swap
    root.classList.add('preloader-handoff');
    root.classList.remove('preloader-active', 'preloader-transitioning');
    preloader.style.display = 'none';

    requestAnimationFrame(() => {
      root.classList.remove('preloader-handoff');
    });

    if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
      window.ScrollTrigger.refresh();
    }

    document.dispatchEvent(new CustomEvent('ats:preloaderComplete'));
  };

  const startLogoTransition = () => {
    if (exitStarted) return;
    exitStarted = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (exitTimer) {
      clearTimeout(exitTimer);
      exitTimer = null;
    }
    root.classList.add('preloader-transitioning');

    const runFlight = () => {
      // Dynamically measure both logos at the exact instant of flight
      // Clear any intro transform on logo first so startRect reflects exact resting position
      if (typeof window.gsap !== 'undefined') {
        window.gsap.set(logo, { x: 0, y: 0, scale: 1, transformOrigin: 'top left' });
      } else {
        logo.style.transition = 'none';
        logo.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        logo.style.transformOrigin = 'top left';
      }

      const startRect = logo.getBoundingClientRect();
      const targetRect = headerLogoImg.getBoundingClientRect();

      // Guard against edge case where header logo has zero dimensions
      if (!startRect.width || !targetRect.width) {
        completeHandoff();
        return;
      }

      const dx = targetRect.left - startRect.left;
      const dy = targetRect.top - startRect.top;
      const scale = targetRect.width / startRect.width;

      // Determine whether the header logo is ivory (over hero) or original color (scrolled ivory header)
      const isScrolled = header && header.classList.contains('is-scrolled');
      const targetFilter = isScrolled ? 'brightness(1) invert(0)' : 'brightness(0) invert(0.98)';

      // Tell hero animations to start right as the ivory curtain dissolves
      const triggerHeroReveal = () => {
        document.dispatchEvent(new CustomEvent('ats:heroReveal'));
      };

      if (typeof window.gsap !== 'undefined') {
        const gsap = window.gsap;
        const exitTl = gsap.timeline({
          onComplete: completeHandoff
        });

        // 1. Fade out welcome text & loading bar cleanly
        if (text) {
          exitTl.to(
            text,
            { opacity: 0, y: -6, duration: 0.34, ease: 'power2.out' },
            0
          );
        }
        if (track) {
          exitTl.to(
            track,
            { opacity: 0, duration: 0.28, ease: 'power2.out' },
            0
          );
        }

        // 2. Smoothly glide & scale the centered logo straight into the header slot
        exitTl.to(
          logo,
          {
            x: dx,
            y: dy,
            scale: scale,
            duration: 1.05,
            ease: 'power3.inOut'
          },
          0.16
        );

        // 3. Shift logo color seamlessly in sync with the revealing hero background
        if (!isScrolled) {
          exitTl.to(
            logo,
            {
              filter: targetFilter,
              duration: 0.62,
              ease: 'power2.inOut'
            },
            0.34
          );
        }

        // 4. Dissolve the warm ivory backdrop to reveal the homepage underneath
        exitTl.add(triggerHeroReveal, 0.28);
        exitTl.to(
          bg,
          {
            opacity: 0,
            duration: 0.88,
            ease: 'power2.inOut'
          },
          0.26
        );
      } else {
        // Pure CSS / Web Animations fallback when GSAP is unavailable
        if (text) {
          text.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          text.style.opacity = '0';
          text.style.transform = 'translateY(-6px)';
        }
        if (track) {
          track.style.transition = 'opacity 0.25s ease';
          track.style.opacity = '0';
        }

        setTimeout(() => {
          triggerHeroReveal();
          bg.style.transition = 'opacity 0.85s cubic-bezier(0.65, 0, 0.35, 1)';
          bg.style.opacity = '0';

          logo.style.transition =
            'transform 1.02s cubic-bezier(0.76, 0, 0.24, 1), filter 0.62s ease 0.18s';
          logo.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          if (!isScrolled) {
            logo.style.filter = targetFilter;
          }

          setTimeout(completeHandoff, 1080);
        }, 180);
      }
    };

    // Wait one animation frame after adding transitioning class so layout is settled
    requestAnimationFrame(runFlight);
  };

  // Start sequence once the brand logo asset is ready
  const init = () => {
    const heroImg = document.querySelector('.hero-image');

    // Guarantee exit even if an external font or hero image hangs or fails
    const maxTimer = setTimeout(() => {
      targetProgress = 1;
      readyToExit = true;
      scheduleExitCheck();
    }, MAX_WAIT_MS);

    waitForImage(logo).then(() => {
      targetProgress = 0.32;
      revealPreloaderElements();
      rafId = requestAnimationFrame(tickProgress);

      const heroPromise = waitForImage(heroImg).then(() => {
        targetProgress = Math.max(targetProgress, 0.72);
      });

      const fontPromise = waitForFonts().then(() => {
        targetProgress = Math.max(targetProgress, 0.88);
      });

      Promise.all([heroPromise, fontPromise]).then(() => {
        clearTimeout(maxTimer);
        targetProgress = 1;
        readyToExit = true;
        scheduleExitCheck();
      });
    });
  };

  init();
})();
