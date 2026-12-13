/* Shared motion controller. Page scripts call EdunoMotion.init() after rendering. */
(() => {
'use strict';
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionObserver;
function animateContent(element) {
  if (motionPreference.matches) return;
  element.getAnimations().forEach(animation => animation.cancel());
  element.animate([{ opacity: .25, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 500, easing: 'cubic-bezier(.4,0,.2,1)' });
}

function observe(root = document) {
  if (!motionObserver || motionPreference.matches) return;
  const selectors = '.reveal, .brand img, #navigation > *, .hero-copy > *, .hero-students, .stats > div, .subject-strip > a, .section-heading, .feature-media, .lesson-chips > button, .articles > .tabs, .article-card, .contact-top > h2, .social-grid > a, .footer-links > div';
  const groups = '.benefit-grid, .testimonial-grid, .stats, .subject-strip, .lesson-chips, .article-grid, .social-grid, .footer-links, #navigation, .hero-copy';
  const elements = [...root.querySelectorAll(selectors)];
  if (root.matches?.(selectors)) elements.unshift(root);
  elements.forEach(element => {
    if (element.dataset.motionObserved) return;
    element.dataset.motionObserved = 'true';
    element.classList.add('reveal');
    const parent = element.parentElement;
    if (parent.matches(groups)) {
      const index = Array.from(parent.children).indexOf(element);
      element.style.setProperty('--reveal-delay', `${Math.min(index * 90, 360)}ms`);
    }
    motionObserver.observe(element);
  });
}


function init() {
if (motionObserver) { observe(); return; }
if ('IntersectionObserver' in window && !motionPreference.matches) {
  motionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      motionObserver.unobserve(entry.target);
    });
  }, { threshold: .08, rootMargin: '0px 0px -24px 0px' });
  document.body.classList.add('motion-ready');
  observe();
  // Keyboard focus never has to wait for an entrance animation.
  document.addEventListener('focusin', event => {
    const target = event.target.closest('.reveal');
    if (target) { target.style.setProperty('--reveal-delay', '0ms'); target.classList.add('visible'); }
  });
}
}
motionPreference.addEventListener('change', event => {
  if (event.matches) {
    document.body.classList.remove('motion-ready');
    motionObserver?.disconnect();
    document.getAnimations().forEach(animation => animation.cancel());
  }
});

function forget(root) { root.querySelectorAll('.reveal').forEach(element => motionObserver?.unobserve(element)); }
window.EdunoMotion = Object.freeze({ preference: motionPreference, init, observe, forget, animateContent });
})();
