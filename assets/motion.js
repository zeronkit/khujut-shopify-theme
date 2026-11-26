/* Khujut theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Reveal on scroll with a short stagger. Loaded only when animations are on and the shopper
  has not asked for reduced motion. Content stays visible if this file never runs.
*/

const targets = [
  '.oh-section__head',
  '.oh-grid > li',
  '.oh-canvas__inner > *',
  '.oh-collection__head',
  '.oh-footer__block',
  '.oh-404__art',
  '.oh-404__copy'
].join(',');

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('is-in');
    observer.unobserve(entry.target);
  }
}, { rootMargin: '0px 0px 25% 0px', threshold: 0 });

const prepare = (root = document) => {
  root.querySelectorAll(targets).forEach((el) => {
    if (el.classList.contains('oh-reveal') || el.closest('.oh-hero, dialog, .oh-header-section')) return;
    const siblings = el.parentElement ? [...el.parentElement.children] : [el];
    el.style.setProperty('--oh-i', String(Math.min(siblings.indexOf(el) % 6, 5)));
    el.classList.add('oh-reveal');
    // Anything already scrolled past or on screen is shown straight away.
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    else observer.observe(el);
  });
};

prepare();
document.documentElement.classList.add('oh-motion-ready');
document.addEventListener('shopify:section:load', (event) => prepare(event.target));

// New grid content from filtering or recommendations appears without waiting for a scroll.
new MutationObserver((records) => {
  for (const record of records) {
    record.addedNodes.forEach((node) => {
      if (node.nodeType !== 1) return;
      prepare(node.parentElement || node);
      node.querySelectorAll?.('.oh-reveal').forEach((el) => el.classList.add('is-in'));
      if (node.classList?.contains('oh-reveal')) node.classList.add('is-in');
    });
  }
}).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
