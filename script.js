// small interactions for v3rset1le.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


/* V3RSET1LE — GLOBAL CUSTOM CURSOR */

window.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;

  const isHomePage =
    path === "/" || path === "/index.html";

  const isArchivePage =
    document.body.classList.contains("archive-page");

  if (!isHomePage && !isArchivePage) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  const dot = document.createElement("div");
  dot.className = "cursor-dot";

  const glass = document.createElement("div");
  glass.className = "cursor-glass";

  document.body.append(dot, glass);
  document.documentElement.classList.add("custom-cursor");

  let mouseX = -100;
  let mouseY = -100;
  let dotX = -100;
  let dotY = -100;
  let glassX = -100;
  let glassY = -100;

  let hovering = false;

  const interactables = [
    "a", "button", "input", "textarea", "select",
    "[role='button']", ".project", ".archive-card",
    ".project-art", ".burst", ".join-sticker",
    ".pylon-sticker", ".no-luck-sticker",
    ".supernova-sticker"
  ].join(",");

  function updateCursor() {
    glass.classList.toggle("is-visible", hovering);
    glass.classList.toggle("is-hovering", hovering);
    dot.classList.toggle("is-hidden", hovering);
  }

  document.addEventListener("pointermove", event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  document.addEventListener("pointerover", event => {
    const target = event.target instanceof Element
      ? event.target.closest(interactables)
      : null;

    if (target) {
      hovering = true;
      updateCursor();
    }
  });

  document.addEventListener("pointerout", event => {
    const target = event.target instanceof Element
      ? event.target.closest(interactables)
      : null;

    const next = event.relatedTarget instanceof Element
      ? event.relatedTarget.closest(interactables)
      : null;

    if (target && !next) {
      hovering = false;
      updateCursor();
    }
  });

  function animateCursor() {
    /* Softer trailing red dot */
    dotX += (mouseX - dotX) * 0.12;
    dotY += (mouseY - dotY) * 0.12;

    /* Slightly smoother glass movement */
    glassX += (mouseX - glassX) * 0.16;
    glassY += (mouseY - glassY) * 0.16;

    dot.style.left = dotX + "px";
    dot.style.top = dotY + "px";

    glass.style.left = glassX + "px";
    glass.style.top = glassY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
});
