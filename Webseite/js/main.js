// ===========================
// PSV BOCHUM VOLLEYBALL
// main.js
// ===========================

// --- Sticky Nav ---
const siteNav = document.querySelector('.site-nav');

if (siteNav) {
  const handleScroll = () => {
    siteNav.classList.toggle('is-scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load
}

// --- Hamburger Menu ---
const hamburger = document.querySelector('.nav__hamburger');
const mobileOverlay = document.querySelector('.nav__mobile-overlay');
const mobileLinks = document.querySelectorAll('.nav__mobile-links a');

if (hamburger && mobileOverlay) {
  const openMenu = () => {
    hamburger.classList.add('is-open');
    mobileOverlay.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    hamburger.classList.remove('is-open');
    mobileOverlay.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileOverlay.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

// --- Scroll Reveal (IntersectionObserver) ---
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
