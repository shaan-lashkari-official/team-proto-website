/* ═══════════════════════════════════════════════════════════════
   TEAM PROTO — NICHE ENGINEERING
   Main JavaScript
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── NAVBAR SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ─── HAMBURGER MENU ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // Animate spans into X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.cssText = 'transform:translateY(6.5px) rotate(45deg)';
    spans[1].style.cssText = 'opacity:0';
    spans[2].style.cssText = 'transform:translateY(-6.5px) rotate(-45deg)';
  } else {
    spans.forEach(s => s.style.cssText = '');
  }
});

// Close on nav link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
  });
});

/* ─── HERO ANIMATIONS ─── */
function initHero() {
  const badge    = document.getElementById('hero-badge');
  const title    = document.getElementById('hero-title');
  const sub      = document.getElementById('hero-sub');
  const ctas     = document.getElementById('hero-ctas');
  const stats    = document.getElementById('stats-grid');

  setTimeout(() => { badge.classList.add('visible'); },       150);
  setTimeout(() => { title.classList.add('visible'); },       300);
  setTimeout(() => { sub.classList.add('visible'); },         500);
  setTimeout(() => { ctas.classList.add('visible'); },        700);
  setTimeout(() => { stats.classList.add('visible'); },       900);
}

/* ─── ANIMATED COUNTERS ─── */
function animateCounter(el, target, duration = 2400, delay = 0) {
  setTimeout(() => {
    const start = performance.now();
    const tick = (now) => {
      const progress  = Math.min((now - start) / duration, 1);
      const eased     = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent  = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, delay);
}

let statsAnimated = false;
function checkStatsInView() {
  if (statsAnimated) return;
  const grid = document.getElementById('stats-grid');
  if (!grid) return;
  const rect = grid.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.92) {
    statsAnimated = true;
    const counters = grid.querySelectorAll('.stat-num');
    counters.forEach((el, i) => {
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target, 2400, i * 150);
    });
  }
}

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el    = entry.target;
      const delay = parseFloat(el.dataset.delay || 0);
      setTimeout(() => {
        el.classList.add('visible');
      }, delay * 1000);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ─── SMOOTH ACTIVE NAV ─── */
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      allLinks.forEach(link => {
        link.classList.toggle(
          'nav-link--active',
          link.getAttribute('href') === `#${id}`
        );
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ─── SCROLL EVENTS ─── */
window.addEventListener('scroll', () => {
  checkStatsInView();
}, { passive: true });

/* ─── INIT ─── */
window.addEventListener('DOMContentLoaded', () => {
  initHero();
  checkStatsInView();
});
