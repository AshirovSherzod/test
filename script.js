'use strict';

// 1. Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');
const mobileViewport = window.matchMedia('(max-width: 850px)');

function setMenuOpen(isOpen) {
  navLinks.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
  menuToggle.textContent = isOpen ? '✕' : '☰';
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(!navLinks.classList.contains('is-open'));
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
mobileViewport.addEventListener('change', () => setMenuOpen(false));

// 2. Back-to-top button
const backToTop = document.querySelector('#back-to-top');
function updateBackToTop() {
  backToTop.hidden = window.scrollY < 300;
}
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
});

// 3. Demo forms: browser validation runs before the submit event.
// No data is transmitted or stored. Connect a backend for real submissions.
const contactForm = document.querySelector('#contact-form');
const signupForm = document.querySelector('#signup-form');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#contact-status').textContent =
    'Forma tekshiruvdan o‘tdi. Demo rejimida xabar yuborilmadi.';
  contactForm.reset();
});
signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#signup-status').textContent =
    'Forma tekshiruvdan o‘tdi. Demo rejimida akkaunt yaratilmaydi.';
  signupForm.reset();
});

// 4. Automatically update the footer year.
document.querySelector('#year').textContent = new Date().getFullYear();
