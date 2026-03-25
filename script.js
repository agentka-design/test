function initMobileMenu() {
  const header = document.querySelector("header.site-header");
  const hamburger = document.querySelector("[data-hamburger]");
  const drawer = document.querySelector("[data-drawer]");
  const backdrop = document.querySelector("[data-drawer-backdrop]");
  const closeBtn = document.querySelector("[data-drawer-close]");
  const drawerLinks = drawer ? drawer.querySelectorAll("a[href^='#']") : [];

  if (!header || !hamburger || !drawer || !backdrop) return;

  const getIsOpen = () => drawer.classList.contains("is-open");
  const setOpen = (open) => {
    const next = Boolean(open);
    drawer.classList.toggle("is-open", next);
    backdrop.classList.toggle("is-open", next);
    header.dataset.drawerOpen = next ? "true" : "false";
    hamburger.setAttribute("aria-expanded", next ? "true" : "false");
    drawer.setAttribute("aria-hidden", next ? "false" : "true");
    document.body.style.overflow = next ? "hidden" : "";
  };

  hamburger.addEventListener("click", () => setOpen(!getIsOpen()));
  closeBtn?.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));
  drawerLinks.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  // Fermeture au Escape
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!getIsOpen()) return;
    setOpen(false);
  });
}

function initPromotionsSlider() {
  const slider = document.querySelector("[data-slider]");
  if (!slider) return;

  const track = slider.querySelector("[data-slider-track]");
  const slides = Array.from(slider.querySelectorAll("[data-slide]"));
  const prevBtn = slider.querySelector("[data-slider-prev]");
  const nextBtn = slider.querySelector("[data-slider-next]");
  const dotsContainer = slider.querySelector("[data-slider-dots]");
  if (!track || slides.length === 0 || !prevBtn || !nextBtn || !dotsContainer) return;

  let index = 0;
  let timer = null;

  const setDots = (i) => {
    const dots = Array.from(dotsContainer.querySelectorAll(".dot"));
    dots.forEach((dot, di) => dot.classList.toggle("is-active", di === i));
  };

  const goTo = (nextIndex) => {
    const total = slides.length;
    index = ((nextIndex % total) + total) % total;
    track.style.transform = `translateX(${-index * 100}%)`;
    setDots(index);
  };

  const buildDots = () => {
    dotsContainer.innerHTML = "";
    slides.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot";
      btn.setAttribute("aria-label", `Aller à l'offre ${i + 1}`);
      btn.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(btn);
    });
    setDots(index);
  };

  buildDots();

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  const start = () => {
    stop();
    timer = window.setInterval(() => goTo(index + 1), 6000);
  };

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  // Pause quand l'utilisateur interagit
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);

  start();
}

function initFooterYear() {
  const el = document.getElementById("year");
  if (!el) return;
  el.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initPromotionsSlider();
  initFooterYear();
});

