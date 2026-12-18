/**
 * MIDEA HOUSE — Hero Content
 * Lightweight count-up for the statistics row.
 * Final values are already in the HTML, so the page is complete without JS.
 */
(() => {
  const numbers = document.querySelectorAll("[data-count]");
  if (!numbers.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const format = (value, suffix) =>
    Math.round(value).toLocaleString("en-US") + suffix;

  const run = (element) => {
    const target = Number.parseFloat(element.dataset.count);
    const suffix = element.dataset.suffix || "";

    if (!Number.isFinite(target)) return;

    if (reduceMotion) {
      element.textContent = format(target, suffix);
      return;
    }

    const duration = 1500;
    let start = 0;

    const step = (now) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      element.textContent = format(target * eased, suffix);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = format(target, suffix);
      }
    };

    element.textContent = format(0, suffix);
    window.requestAnimationFrame(step);
  };

  const start = (element, index) => {
    window.setTimeout(() => run(element), 650 + index * 90);
  };

  if (!("IntersectionObserver" in window)) {
    numbers.forEach((element, index) => start(element, index));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const group = [...numbers];
        start(entry.target, group.indexOf(entry.target));
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  numbers.forEach((element) => observer.observe(element));
})();
