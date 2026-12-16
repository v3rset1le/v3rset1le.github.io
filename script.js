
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


// site loader

function startSiteLoader() {
  if (!document.documentElement.classList.contains("has-loader")) return;

  const loader = document.createElement("div");
  loader.id = "site-loader";

  loader.innerHTML = `
    <div class="loader-top">
      <span>v3rset1le®</span>
      <span>PLEASE WAIT...</span>
    </div>

    <div class="loader-main">
      <h1>ALL ABOARD<span>.</span></h1>
      <p>THE GOOD STUFF IS ON ITS WAY.</p>

      <svg class="loader-train-svg" viewBox="0 0 600 110"
           xmlns="http://www.w3.org/2000/svg">

        <!-- Railway track -->
        <path d="M0 91 H600" stroke="#171717" stroke-width="4"/>
        <path d="M0 99 H600" stroke="#171717" stroke-width="2"/>

        <!-- Railway sleepers -->
        <g stroke="#171717" stroke-width="3">
          <path d="M15 88 V103 M45 88 V103 M75 88 V103
                   M105 88 V103 M135 88 V103 M165 88 V103
                   M195 88 V103 M225 88 V103 M255 88 V103
                   M285 88 V103 M315 88 V103 M345 88 V103
                   M375 88 V103 M405 88 V103 M435 88 V103
                   M465 88 V103 M495 88 V103 M525 88 V103
                   M555 88 V103 M585 88 V103"/>
        </g>

        <!-- Moving train -->
        <g id="loader-train" transform="translate(0 0)"
           stroke="#171717" stroke-width="3"
           stroke-linejoin="round">

          <!-- Carriage 1 -->
          <rect x="5" y="48" width="43" height="29"
                rx="4" fill="#f4f0e7"/>
          <path d="M13 55 H39" stroke="#3158e8" stroke-width="4"/>
          <circle cx="16" cy="83" r="7" fill="#f4f0e7"/>
          <circle cx="39" cy="83" r="7" fill="#f4f0e7"/>

          <!-- Carriage 2 -->
          <rect x="55" y="48" width="43" height="29"
                rx="4" fill="#f4f0e7"/>
          <path d="M63 55 H89" stroke="#3158e8" stroke-width="4"/>
          <circle cx="66" cy="83" r="7" fill="#f4f0e7"/>
          <circle cx="89" cy="83" r="7" fill="#f4f0e7"/>

          <!-- Connections -->
          <path d="M48 68 H55 M98 68 H110" fill="none"/>

          <!-- Locomotive -->
          <rect x="108" y="43" width="69" height="34"
                rx="5" fill="#171717"/>

          <!-- Boiler -->
          <path d="M118 43 V32 Q118 24 128 24 H156
                   Q166 24 166 43 Z"
                fill="#f4f0e7"/>

          <!-- Cabin -->
          <path d="M109 43 V20 H140 V43 Z" fill="#3158e8"/>
          <rect x="116" y="25" width="13" height="12"
                fill="#f4f0e7"/>

          <!-- Chimney -->
          <path d="M145 26 V13 H158 V26" fill="#171717"/>

          <!-- Front -->
          <path d="M177 51 H187 L194 69 H177 Z" fill="#3158e8"/>

          <!-- Wheels -->
          <circle cx="123" cy="83" r="8" fill="#f4f0e7"/>
          <circle cx="159" cy="83" r="8" fill="#f4f0e7"/>

          <!-- Smoke -->
          <g class="train-smoke" fill="none"
             stroke="#171717" stroke-width="2.5">
            <path d="M151 10 Q143 3 151 0"/>
            <path d="M163 12 Q171 4 164 -1"/>
          </g>

        </g>
      </svg>

      <div class="loader-progress">
        <span>NEXT STOP: SOMETHING COOL</span>
        <strong id="loader-percent">00%</strong>
      </div>
    </div>

    <div class="loader-bottom">
      <span>AN INTERNET CORNER BY XENO</span>
      <span>© 2026</span>
    </div>
  `;

  document.body.appendChild(loader);

  const train = loader.querySelector("#loader-train");
  const percent = loader.querySelector("#loader-percent");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function moveTrain(progress) {
    const distance = (progress / 100) * 400;
    train.setAttribute("transform", `translate(${distance} 0)`);
  }

  const start = performance.now();
  let finished = false;

  function draw(now) {
    if (finished) return;

    const progress = reducedMotion
      ? 100
      : Math.min(92, 8 + ((now - start) / 2500) * 84);

    moveTrain(progress);

    percent.textContent = `${Math.floor(progress)
      .toString().padStart(2, "0")}%`;

    if (!reducedMotion) requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);

  function finish() {
    if (finished) return;
    finished = true;

    setTimeout(() => {
      moveTrain(100);
      percent.textContent = "100%";

      setTimeout(() => {
        loader.classList.add("is-done");
        document.documentElement.classList.remove("has-loader");

        setTimeout(() => loader.remove(), 550);
      }, reducedMotion ? 0 : 250);

    }, reducedMotion ? 0 : Math.max(
      0, 3500 - (performance.now() - start)
    ));
  }

  if (document.readyState === "complete") {
    finish();
  } else {
    window.addEventListener("load", finish, { once: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startSiteLoader, { once: true });
} else {
  startSiteLoader();
}
