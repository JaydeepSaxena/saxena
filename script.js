const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------------------------------------------------------------
   Scroll progress bar
--------------------------------------------------------------- */
const progressBar = document.querySelector(".progress-bar");
if (progressBar) {
  let ticking = false;
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  });
  updateProgress();
}

/* ---------------------------------------------------------------
   Mobile menu
--------------------------------------------------------------- */
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

/* ---------------------------------------------------------------
   Cursor ring (desktop / fine pointer only)
--------------------------------------------------------------- */
const cursorRing = document.querySelector(".cursor-ring");
if (cursorRing && isFinePointer && !prefersReducedMotion) {
  let rx = window.innerWidth / 2;
  let ry = window.innerHeight / 2;
  let x = rx, y = ry;

  window.addEventListener("mousemove", (e) => {
    rx = e.clientX;
    ry = e.clientY;
    cursorRing.classList.add("is-active");
  });
  window.addEventListener("mouseleave", () => cursorRing.classList.remove("is-active"));

  function loop() {
    x += (rx - x) * 0.2;
    y += (ry - y) * 0.2;
    cursorRing.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  document.querySelectorAll("a, button, [data-tilt]").forEach((el) => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("is-large"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-large"));
  });
} else if (cursorRing) {
  cursorRing.style.display = "none";
}

/* ---------------------------------------------------------------
   Ripple feedback — works for touch and mouse alike
--------------------------------------------------------------- */
document.querySelectorAll(".ripple-el").forEach((el) => {
  el.addEventListener("pointerdown", (e) => {
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.2;
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.width = span.style.height = size + "px";
    span.style.left = e.clientX - rect.left - size / 2 + "px";
    span.style.top = e.clientY - rect.top - size / 2 + "px";
    el.appendChild(span);
    span.addEventListener("animationend", () => span.remove());
  });
});

/* ---------------------------------------------------------------
   Hero parallax shapes — mouse on desktop, touch-drag on phone
--------------------------------------------------------------- */
const parallaxShapes = document.querySelectorAll("[data-parallax]");
if (parallaxShapes.length && !prefersReducedMotion) {
  function applyParallax(nx, ny) {
    parallaxShapes.forEach((el) => {
      const factor = parseFloat(el.dataset.parallax) || 20;
      el.style.transform = `translate(${nx * factor}px, ${ny * factor}px)`;
    });
  }

  if (isFinePointer) {
    window.addEventListener("mousemove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      applyParallax(nx, ny);
    });
  } else {
    let startX = 0, startY = 0, active = false;
    window.addEventListener("touchstart", (e) => {
      if (!e.touches[0]) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      active = true;
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (!active || !e.touches[0]) return;
      const dx = (e.touches[0].clientX - startX) / window.innerWidth;
      const dy = (e.touches[0].clientY - startY) / window.innerHeight;
      applyParallax(dx, dy);
    }, { passive: true });
    window.addEventListener("touchend", () => { active = false; });
  }
}

/* ---------------------------------------------------------------
   Card tilt (desktop only — fine pointer)
--------------------------------------------------------------- */
if (isFinePointer && !prefersReducedMotion) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${py * -8}deg) rotateY(${px * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------------------------------------------------------------
   Scroll reveals + route-line draw-in
--------------------------------------------------------------- */
const revealTargets = document.querySelectorAll(".reveal, .route-line");
if (revealTargets.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

/* ---------------------------------------------------------------
   Footer year
--------------------------------------------------------------- */
const yearStamp = document.getElementById("year-stamp");
if (yearStamp) yearStamp.textContent = new Date().getFullYear();
