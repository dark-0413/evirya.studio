/* =========================================================
   EVIRYA — main.js
   Minimal, progressive enhancement
   ========================================================= */

(function () {
  'use strict';

  // ── Footer year ─────────────────────────────────────────
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Sticky nav ──────────────────────────────────────────
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile nav toggle ───────────────────────────────────
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close on nav link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // ── Scroll reveal ───────────────────────────────────────
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Expose for use in both scroll-reveal and particles blocks
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealEls = document.querySelectorAll(
      '.section-title, .section-body, .artemia-text > *, ' +
      '.philosophy-card, .future-item, .studio-value, ' +
      '.contact-link, .section-eyebrow, .artemia-tagline'
    );

    revealEls.forEach((el, i) => {
      el.setAttribute('data-reveal', '');
      el.style.transitionDelay = (i % 6) * 60 + 'ms';
    });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach(el => observer.observe(el));
  }

  // ── Hero particles ──────────────────────────────────────
  if (!prefersReducedMotion) {
    const canvas = document.createElement('canvas');
    const container = document.getElementById('hero-particles');
    if (container) {
      container.appendChild(canvas);
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';

      const ctx = canvas.getContext('2d');
      const particles = [];
      const COUNT = 55;

      function resize() {
        canvas.width  = container.offsetWidth;
        canvas.height = container.offsetHeight;
      }

      function randBetween(a, b) {
        return a + Math.random() * (b - a);
      }

      function createParticle() {
        return {
          x:  randBetween(0, canvas.width),
          y:  randBetween(0, canvas.height),
          vx: randBetween(-0.12, 0.12),
          vy: randBetween(-0.25, -0.05),
          r:  randBetween(0.5, 1.8),
          a:  randBetween(0.1, 0.45),
        };
      }

      function init() {
        resize();
        particles.length = 0;
        for (let i = 0; i < COUNT; i++) particles.push(createParticle());
      }

      let rafId = null;

      function draw() {
        if (!canvas.isConnected) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(201,184,255,${p.a})`;
          ctx.fill();

          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -4) { p.y = canvas.height + 4; p.x = randBetween(0, canvas.width); }
          if (p.x < -4) p.x = canvas.width + 4;
          if (p.x > canvas.width + 4) p.x = -4;
        });

        rafId = requestAnimationFrame(draw);
      }

      init();
      rafId = requestAnimationFrame(draw);

      window.addEventListener('resize', init, { passive: true });
    }
  }
}());
