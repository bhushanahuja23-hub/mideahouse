/**
 * MIDEA HOUSE — Hero Background
 * Minimal initializer. Background motion is handled via CSS only
 * and respects prefers-reduced-motion.
 */
(() => {
  const root = document.querySelector('[data-component="HeroBackground"]');
  if (!root) return;
  root.classList.add('is-ready');
})();
