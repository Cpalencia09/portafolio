(() => {
  "use strict";

  const WHATSAPP = "584242505307";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Aparición al hacer scroll ---------- */

  function observeReveals() {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    nodes.forEach((el, i) => {
      const delay = (i % 4) * 70;
      el.style.opacity = "0";
      el.style.transform = "translateY(26px)";
      el.style.transition =
        "opacity .7s cubic-bezier(.2,.7,.2,1) " + delay + "ms, " +
        "transform .7s cubic-bezier(.2,.7,.2,1) " + delay + "ms";
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.opacity = "1";
        e.target.style.transform = "none";
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    nodes.forEach((el) => io.observe(el));
  }

  /* ---------- Anillo que sigue al cursor ---------- */

  function trackCursor() {
    const ring = document.getElementById("cursorRing");
    if (!ring) return;
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) {
      ring.style.display = "none";
      return;
    }

    const accent = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent").trim() || "#c9f74a";
    let tx = -100, ty = -100, x = -100, y = -100, over = false;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target;
      const hot = !!(t && t.closest && t.closest("a,button,input,textarea,article"));
      if (hot === over) return;
      over = hot;
      ring.style.width = hot ? "58px" : "34px";
      ring.style.height = hot ? "58px" : "34px";
      ring.style.borderColor = hot ? accent : "rgba(201,247,74,.55)";
    }, { passive: true });

    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      const s = ring.offsetWidth / 2;
      ring.style.transform = "translate3d(" + (x - s) + "px," + (y - s) + "px,0)";
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- Malla de partículas ---------- */

  function startCanvas() {
    const cv = document.getElementById("fieldCanvas");
    if (!cv) return;
    if (reduceMotion) { cv.style.display = "none"; return; }

    const ctx = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const accent = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent").trim() || "#c9f74a";
    let w = 0, h = 0, dots = [];

    const seed = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, Math.max(28, (w * h) / 26000)));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.6
      }));
    };

    seed();

    const draw = () => {
      // Re-siembra al cambiar el tamaño, y también cuando la pestaña se abre
      // en segundo plano y el layout todavía no existía al arrancar.
      if (cv.clientWidth !== w || cv.clientHeight !== h) seed();

      ctx.clearRect(0, 0, w, h);

      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist >= 140) continue;
          ctx.strokeStyle = "rgba(160,180,200," + (0.16 * (1 - dist / 140)) + ")";
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.5;
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(draw);
    };

    draw();
  }

  /* ---------- Idioma ES / EN ---------- */

  let lang = "es";

  function toggleLang() {
    lang = lang === "es" ? "en" : "es";

    document.querySelectorAll("[data-en]").forEach((el) => {
      if (!el.dataset.es) el.dataset.es = el.textContent;
      el.textContent = lang === "en" ? el.dataset.en : el.dataset.es;
    });

    document.querySelectorAll("[data-en-placeholder]").forEach((el) => {
      if (!el.dataset.esPlaceholder) el.dataset.esPlaceholder = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", lang === "en" ? el.dataset.enPlaceholder : el.dataset.esPlaceholder);
    });

    document.documentElement.setAttribute("lang", lang);

    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.innerHTML = lang === "en"
        ? '<span class="lang-off">ES</span> / EN'
        : 'ES / <span class="lang-off">EN</span>';
    }
  }

  /* ---------- Formulario → WhatsApp ---------- */

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = lang === "en"
      ? "Hi Carlos, I’m " + (f.get("nombre") || "") +
        ".\nProject: " + (f.get("mensaje") || "") +
        "\nReach me at: " + (f.get("contacto") || "")
      : "Hola Carlos, soy " + (f.get("nombre") || "") +
        ".\nProyecto: " + (f.get("mensaje") || "") +
        "\nMi contacto: " + (f.get("contacto") || "");
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(body), "_blank");
  }

  /* ---------- Arranque ---------- */

  observeReveals();
  trackCursor();
  startCanvas();

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.addEventListener("click", toggleLang);

  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", onSubmit);
})();
