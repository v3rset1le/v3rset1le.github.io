// Small interactions for v3rset1le.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// site loader or sm

(() => {
  if (!document.documentElement.classList.contains("has-loader")) return;

  const loader = document.createElement("div");
  loader.id = "site-loader";

  loader.innerHTML = `
    <div class="loader-top">
      <span>v3rset1le®</span>
      <span>PLEASE WAIT...</span>
    </div>

    <div class="loader-main">
      <h1>HOLD ON<span>.</span></h1>
      <p>GETTING THE GOOD STUFF READY.</p>

      <svg class="loader-scribble"
           viewBox="0 0 600 65"
           xmlns="http://www.w3.org/2000/svg">
        <path class="scribble-black"
          pathLength="100"
          d="M5 34 C25 5 45 58 68 29 S105 8 128 37
          S165 59 188 25 S225 7 248 38 S285 57 308 25
          S345 8 368 38 S405 57 428 25 S465 7 488 38
          S535 58 595 23" />

        <path class="scribble-blue"
          pathLength="100"
          d="M5 38 C30 13 47 52 73 33 S110 15 133 40
          S170 51 193 30 S230 15 253 41 S290 51 313 29
          S350 15 373 41 S410 51 433 29 S470 14 493 40
          S545 50 595 28" />
      </svg>

      <div class="loader-progress">
        <span>DRAWING SOMETHING...</span>
        <strong id="loader-percent">00%</strong>
      </div>
    </div>

    <div class="loader-bottom">
      <span>AN INTERNET CORNER BY XENO</span>
      <span>© 2026</span>
    </div>
  `;

  document.body.appendChild(loader);

  const paths = loader.querySelectorAll("path");
  const percent = loader.querySelector("#loader-percent");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  paths.forEach(path => {
    path.style.strokeDasharray = "100";
    path.style.strokeDashoffset = "100";
  });

  const start = performance.now();
  let progress = 0;
  let finished = false;

  function draw(now) {
    if (finished) return;

    const elapsed = now - start;
    progress = Math.min(92, 8 + (elapsed / 2500) * 84);

    paths.forEach(path => {
      path.style.strokeDashoffset = 100 - progress;
    });

    percent.textContent = `${Math.floor(progress)
      .toString().padStart(2, "0")}%`;

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);

  function finish() {
    if (finished) return;
    finished = true;

    const delay = Math.max(0, 600 - (performance.now() - start));

    setTimeout(() => {
      paths.forEach(path => {
        path.style.strokeDashoffset = "0";
      });

      percent.textContent = "100%";

      setTimeout(() => {
        loader.classList.add("is-done");
        document.documentElement.classList.remove("has-loader");

        setTimeout(() => loader.remove(), 550);
      }, reducedMotion ? 0 : 250);
    }, reducedMotion ? 0 : delay);
  }

  if (document.readyState === "complete") {
    finish();
  } else {
    window.addEventListener("load", finish, { once: true });
  }
})();
