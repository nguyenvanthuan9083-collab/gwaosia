/* ===================================================================
   G Waosia Studio - Main JavaScript
   Handles navigation, scroll-reveal, parallax, form, and micro-interactions.
   =================================================================== */

(function () {
  'use strict';

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu toggle ---------- */
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      const icon = menuBtn.querySelector('img');
      if (icon) {
        icon.src = open ? 'images/icons/close.svg' : 'images/icons/menu.svg';
        icon.alt = open ? 'Close menu' : 'Open menu';
      }
    });
    // close on link click
    nav.querySelectorAll('.nav-link').forEach(a => {
      a.addEventListener('click', () => {
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
          const icon = menuBtn.querySelector('img');
          if (icon) {
            icon.src = 'images/icons/menu.svg';
            icon.alt = 'Open menu';
          }
        }
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Counter animation for stats ---------- */
  const counters = document.querySelectorAll('[data-counter]');
  if ('IntersectionObserver' in window && counters.length) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1600;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = target.toLocaleString() + suffix;
        };
        requestAnimationFrame(step);
        counterIO.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => counterIO.observe(c));
  }

  /* ---------- Mouse parallax for hero visual ---------- */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && window.matchMedia('(min-width: 961px)').matches) {
    const img = heroVisual.querySelector('.hero-img');
    const cards = heroVisual.querySelectorAll('.floating-card');
    heroVisual.addEventListener('mousemove', (e) => {
      const r = heroVisual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (img) img.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
      cards.forEach((c, i) => {
        const f = (i + 1) * 1.5;
        c.style.transform = `translate(${x * 12 * f}px, ${y * 12 * f}px)`;
      });
    });
    heroVisual.addEventListener('mouseleave', () => {
      if (img) img.style.transform = '';
      cards.forEach((c) => c.style.transform = '');
    });
  }

  /* ---------- Mascot wiggle on hover ---------- */
  document.querySelectorAll('[data-wiggle]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      el.style.animation = 'wiggle 0.6s ease-in-out';
      setTimeout(() => { el.style.animation = ''; }, 600);
    });
  });

  /* ---------- Contact form (client-side handling) ---------- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const success = form.querySelector('.form-success');
      const submit = form.querySelector('button[type="submit"]');
      if (submit) {
        submit.disabled = true;
        submit.innerHTML = 'Sending…';
      }
      // simulate sending
      setTimeout(() => {
        if (success) {
          success.classList.add('show');
          success.textContent = '✓ Thanks! Your message has been received. We will reply within 1 business day.';
        }
        form.reset();
        if (submit) {
          submit.disabled = false;
          submit.innerHTML = '<span>Send Message</span><img src="images/icons/arrow-right.svg" alt="" width="18" height="18" />';
        }
        setTimeout(() => success && success.classList.remove('show'), 6000);
      }, 800);
    });
  }

  /* ---------- Active link highlighting in legal TOC ---------- */
  const tocLinks = document.querySelectorAll('.legal-toc a[href^="#"]');
  if (tocLinks.length) {
    const sections = Array.from(tocLinks).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const tocIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        });
      }, { rootMargin: '-30% 0px -60% 0px' });
      sections.forEach(s => tocIO.observe(s));
    }
  }

  /* ---------- Back to top ---------- */
  const backTop = document.querySelector('.back-to-top');
  if (backTop) {
    const toggle = () => {
      if (window.scrollY > 400) backTop.classList.add('show');
      else backTop.classList.remove('show');
    };
    window.addEventListener('scroll', toggle, { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Year auto-update ---------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Console signature ---------- */
  // eslint-disable-next-line no-console
  console.log('%cG Waosia Studio%c v1.0 — Built with ♥', 'background: linear-gradient(135deg, #0066B1, #00C8FF); color: #fff; padding: 6px 12px; border-radius: 6px; font-weight: 700;', 'color: #FF6B9D; font-weight: 700;');

})();
