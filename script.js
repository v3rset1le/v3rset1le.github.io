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
  let glassX = -100;
  let glassY = -100;

  let hovering = false;
  let moveTimer;

  const interactables = [
    "a",
    "button",
    "input",
    "textarea",
    "select",
    "[role='button']",
    ".project",
    ".archive-card",
    ".project-art",
    ".burst",
    ".join-sticker",
    ".pylon-sticker",
    ".no-luck-sticker",
    ".supernova-sticker"
  ].join(",");

  function showGlass() {
    glass.classList.remove("is-hidden");
    dot.classList.remove("is-hidden");

    if (hovering) {
      glass.classList.add("is-visible");
      dot.classList.add("is-visible");
    }
  }

  function hideGlass() {
    glass.classList.remove("is-visible");
    glass.classList.add("is-hidden");
    dot.classList.add("is-visible");
  }

  document.addEventListener("pointermove", event => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";

    hideGlass();

    clearTimeout(moveTimer);
    moveTimer = setTimeout(showGlass, 130);
  });

  document.addEventListener("pointerover", event => {
    if (event.target.closest(interactables)) {
      hovering = true;
      glass.classList.add("is-hovering");
      showGlass();
    }
  });

  document.addEventListener("pointerout", event => {
    if (event.target.closest(interactables)) {
      const next = event.relatedTarget;

      if (!next || !next.closest(interactables)) {
        hovering = false;
        glass.classList.remove("is-hovering");
        glass.classList.remove("is-visible");
      }
    }
  });

  function animateGlass() {
    glassX += (mouseX - glassX) * 0.16;
    glassY += (mouseY - glassY) * 0.16;

    glass.style.left = glassX + "px";
    glass.style.top = glassY + "px";

    requestAnimationFrame(animateGlass);
  }

  animateGlass();
});
