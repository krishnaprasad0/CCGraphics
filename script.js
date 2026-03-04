/* ============================================================
   Script.js – CCGraphics Website Interactivity
   ============================================================ */

(function () {
  'use strict';

  // ──────────────────────────────────────────────────────────
  // 1. NAVBAR – scroll effect & active link
  // ──────────────────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled glass effect
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link highlight
    let currentSection = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        currentSection = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });

    // Back-to-top visibility
    const backBtn = document.getElementById('back-to-top');
    if (backBtn) {
      if (window.scrollY > 400) {
        backBtn.classList.add('visible');
      } else {
        backBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

  // ──────────────────────────────────────────────────────────
  // 2. MOBILE MENU
  // ──────────────────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

  function openMenu() {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // ──────────────────────────────────────────────────────────
  // 3. SMOOTH SCROLL for anchor links
  // ──────────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ──────────────────────────────────────────────────────────
  // 4. SCROLL REVEAL ANIMATION
  // ──────────────────────────────────────────────────────────
  function addReveal(selector, delayIndex = false) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (delayIndex) {
        el.classList.add('reveal-delay-' + Math.min(i + 1, 4));
      }
    });
  }

  addReveal('.service-card', true);
  addReveal('.portfolio-item', true);
  addReveal('.testimonial-card', true);
  addReveal('.feature-item', true);
  addReveal('.info-card', true);
  addReveal('.about-img-wrap');
  addReveal('.about-content');
  addReveal('.contact-form');
  addReveal('.map-wrap');
  addReveal('.section-header');
  addReveal('.cta-inner');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ──────────────────────────────────────────────────────────
  // 5. PORTFOLIO FILTER
  // ──────────────────────────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      portfolioItems.forEach(item => {
        const cat = item.dataset.cat;
        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ──────────────────────────────────────────────────────────
  // 6. CONTACT FORM SUBMIT
  // ──────────────────────────────────────────────────────────
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const fname = document.getElementById('fname');
      const phone = document.getElementById('phone');
      const message = document.getElementById('message');

      // Clear previous errors
      [fname, phone, message].forEach(el => {
        el.style.borderColor = '';
      });

      let valid = true;
      if (!fname.value.trim()) { fname.style.borderColor = '#ef4444'; valid = false; }
      if (!phone.value.trim()) { phone.style.borderColor = '#ef4444'; valid = false; }
      if (!message.value.trim()) { message.style.borderColor = '#ef4444'; valid = false; }

      if (!valid) {
        fname.focus();
        return;
      }

      // Simulate form submission
      const submitBtn = document.getElementById('form-submit');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(() => {
        if (formSuccess) formSuccess.classList.add('show');
      }, 1200);
    });
  }

  // ──────────────────────────────────────────────────────────
  // 7. BACK TO TOP
  // ──────────────────────────────────────────────────────────
  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ──────────────────────────────────────────────────────────
  // 8. HERO PARALLAX (subtle)
  // ──────────────────────────────────────────────────────────
  const heroBg = document.querySelector('.hero-img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    }, { passive: true });
  }

  // ──────────────────────────────────────────────────────────
  // 9. COUNTER ANIMATION for hero stats
  // ──────────────────────────────────────────────────────────
  function animateCounter(el, target, suffix) {
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      const current = Math.round(start + (target - start) * ease);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statsSection = document.getElementById('hero-stats');
  if (statsSection) {
    const statNums = statsSection.querySelectorAll('.stat-num');
    const targets = [
      { val: 15, suffix: '+' },
      { val: 2000, suffix: '+' },
      { val: 500, suffix: '+' },
      { val: 720, suffix: 'dpi' }
    ];

    let animated = false;
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        statNums.forEach((el, i) => {
          const { val, suffix } = targets[i] || { val: 0, suffix: '' };
          animateCounter(el, val, suffix);
        });
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }

  // ──────────────────────────────────────────────────────────
  // 10. TESTIMONIAL AUTO-HIGHLIGHT on mobile (touch scroll hint)
  // ──────────────────────────────────────────────────────────
  // For mobile, testimonials are stacked vertically, so no need for carousel.
  // On desktop, subtly animate each card in on load.

  console.log('%c✨ CCGraphics Website Loaded', 'color: #f59e0b; font-size: 14px; font-weight: bold;');

})();
