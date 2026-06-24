/**
 * Mohamed A. Saad — UI/UX Designer Portfolio
 * Vanilla JavaScript — All Interactive Features
 */

(function () {
  'use strict';

  /* ============================================
     DOM Elements
     ============================================ */
  const loader = document.getElementById('loader');
  const mouseGlow = document.getElementById('mouseGlow');
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const themeToggle = document.getElementById('themeToggle');
  const backToTop = document.getElementById('backToTop');
  const typingText = document.getElementById('typingText');
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  const testimonialDots = document.getElementById('testimonialDots');
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const rippleButtons = document.querySelectorAll('.ripple-btn');
  const sections = document.querySelectorAll('.section');

  /* ============================================
     Theme Management
     ============================================ */
  const THEME_KEY = 'portfolio-theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    setTheme(getPreferredTheme());
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }

  /* ============================================
     Loading Animation
     ============================================ */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        initScrollReveal();
      }, 2000);
    });
  }

  /* ============================================
     Mouse Follow Glow Effect
     ============================================ */
  function initMouseGlow() {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    let rafId = null;
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      document.body.classList.add('mouse-active');

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          mouseGlow.style.left = mouseX + 'px';
          mouseGlow.style.top = mouseY + 'px';
          rafId = null;
        });
      }
    });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('mouse-active');
    });
  }

  /* ============================================
     Navbar — Sticky, Mobile Toggle, Active Section
     ============================================ */
  function initNavbar() {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
      updateActiveNavLink();
    });
  }

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ============================================
     Scroll Reveal Animation
     ============================================ */
  function initScrollReveal() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');

          if (entry.target.classList.contains('timeline-item')) {
            entry.target.classList.add('revealed');
          }

          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach((el) => observer.observe(el));

    document.querySelectorAll('.timeline-item').forEach((el) => {
      observer.observe(el);
    });
  }

  /* ============================================
     Typing Effect — Hero Section
     ============================================ */
  function initTypingEffect() {
    const phrases = ['UI UX Designer', 'Product Designer', 'Creative Thinker'];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
      const current = phrases[phraseIndex];

      if (isDeleting) {
        typingText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        typingText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
      }

      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        typeSpeed = 2000;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    }

    if (typingText) type();
  }

  /* ============================================
     Button Ripple Effect
     ============================================ */
  function initRippleEffect() {
    rippleButtons.forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });
  }

  /* ============================================
     Testimonial Slider
     ============================================ */
  let currentSlide = 0;
  let slideCount = 0;
  let autoSlideInterval = null;

  function initTestimonialSlider() {
    if (!testimonialTrack) return;

    const slides = testimonialTrack.querySelectorAll('.testimonial-slide');
    slideCount = slides.length;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('testimonial-dot');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      testimonialDots.appendChild(dot);
    });

    testimonialPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
    testimonialNext.addEventListener('click', () => goToSlide(currentSlide + 1));

    startAutoSlide();

    const slider = document.querySelector('.testimonial-slider');
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);

    let touchStartX = 0;
    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
      }
    }, { passive: true });
  }

  function goToSlide(index) {
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    currentSlide = index;

    testimonialTrack.style.transform = 'translateX(-' + currentSlide * 100 + '%)';

    document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (autoSlideInterval) {
      clearInterval(autoSlideInterval);
      autoSlideInterval = null;
    }
  }

  /* ============================================
     Back To Top Button
     ============================================ */
  function initBackToTop() {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================
     Smooth Scroll for Anchor Links
     ============================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ============================================
     Initialize All
     ============================================ */
  function init() {
    initTheme();
    initLoader();
    initMouseGlow();
    initNavbar();
    initTypingEffect();
    initRippleEffect();
    initTestimonialSlider();
    initBackToTop();
    initSmoothScroll();

    themeToggle.addEventListener('click', toggleTheme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
