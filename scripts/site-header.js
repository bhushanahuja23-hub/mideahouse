/**
 * MIDEA HOUSE — Site Header
 * Mobile menu toggle: aria state, inert handling, Escape + resize close.
 * Desktop navigation needs no JavaScript.
 */
(() => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const mobileQuery = window.matchMedia("(max-width: 920px)");
  const firstLink = menu.querySelector(".mobile-menu__link");

  const isOpen = () => menu.classList.contains("is-open");

  const setOpen = (open) => {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));

    if (open) {
      menu.removeAttribute("inert");
      window.requestAnimationFrame(() => firstLink?.focus());
    } else {
      menu.setAttribute("inert", "");
      if (menu.contains(document.activeElement)) toggle.focus();
    }
  };

  menu.setAttribute("inert", "");

  toggle.addEventListener("click", () => setOpen(!isOpen()));

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
    }
  });

  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) setOpen(false);
  });
})();
