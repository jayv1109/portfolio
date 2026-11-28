// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  const setOpen = (open) => {
    navLinks.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕" : "☰";
  };

  menuToggle.addEventListener("click", () => {
    setOpen(!navLinks.classList.contains("active"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// "Anatomy of a page that ranks" diagram: hover a label or area to highlight it,
// and cycle through the six parts automatically when nobody is hovering.
const anatomy = document.querySelector(".anatomy");
if (anatomy) {
  const parts = anatomy.querySelectorAll("[data-k]");
  const highlight = (key) => {
    parts.forEach((el) => el.classList.toggle("on", el.dataset.k === key));
  };

  let hovering = false;
  parts.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      hovering = true;
      highlight(el.dataset.k);
    });
    el.addEventListener("mouseleave", () => {
      hovering = false;
    });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let step = 1;
  highlight("1");
  if (!reduceMotion) {
    setInterval(() => {
      if (hovering) return;
      step = (step % 6) + 1;
      highlight(String(step));
    }, 1800);
  }
}
