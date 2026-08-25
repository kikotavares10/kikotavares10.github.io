/* =========================================================
   Francisco Brandão — site behaviour
   ========================================================= */
(function () {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------------- boot sequence ---------------- */
  (function boot() {
    const el = $("#boot"), bar = $("#bootBar"), txt = $("#bootText");
    if (!el) return;
    if (reduced) { el.classList.add("done"); return; }

    const steps = ["loading modules", "warming embeddings", "spinning up agents", "ready"];
    let i = 0, p = 0;
    const tick = setInterval(() => {
      p = Math.min(100, p + Math.random() * 26 + 12);
      bar.style.width = p + "%";
      if (i < steps.length) txt.textContent = steps[i++];
      if (p >= 100) {
        clearInterval(tick);
        setTimeout(() => el.classList.add("done"), 320);
      }
    }, 190);
    // hard failsafe: never trap the page behind the overlay
    setTimeout(() => el.classList.add("done"), 2600);
  })();

  /* ---------------- clock (Europe/Lisbon) ---------------- */
  (function clock() {
    const el = $("#clock");
    if (!el) return;
    const paint = () => {
      el.textContent = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Lisbon"
      }).format(new Date());
    };
    paint();
    setInterval(paint, 20000);
  })();

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- scroll reveals ---------------- */
  let io = null;
  function observeReveals(scope = document) {
    if (reduced) { $$(".reveal", scope).forEach(el => el.classList.add("in")); return; }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    }
    $$(".reveal", scope).forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 55, 280) + "ms";
      io.observe(el);
    });
  }

  /* ---------------- pointer-follow glow inside cards ---------------- */
  function hookTilt(scope) {
    $$(".project", scope).forEach(c => {
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------------- projects render ---------------- */
  (function projects() {
    const grid = $("#projects-grid"), filters = $("#filters");
    if (!grid || typeof PROJECTS === "undefined") return;

    const labels = { all: "all", work: "professional", research: "research", university: "university" };
    const kinds = ["all", ...Array.from(new Set(PROJECTS.map(p => p.kind)))];

    const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    function card(p) {
      const tags = (p.tags || []).map(t => `<li>${esc(t)}</li>`).join("");
      const label = esc(p.linkLabel || "view on github");
      const metric = p.metric ? `<p class="project__metric mono"><span aria-hidden="true">▚</span> ${esc(p.metric)}</p>` : "";
      const foot = p.link
        ? `<a class="project__link" href="${esc(p.link)}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span></a>`
        : `<span class="project__link is-static">${label}</span>`;
      return `
        <article class="project reveal" data-kind="${esc(p.kind)}">
          <div class="project__top">
            <span class="project__kind" data-kind="${esc(p.kind)}">${esc(labels[p.kind] || p.kind)}</span>
            <span class="project__year">${esc(p.year || "")}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.blurb)}</p>
          ${metric}
          <ul class="project__tags">${tags}</ul>
          ${foot}
        </article>`;
    }

    function render(kind) {
      const list = kind === "all" ? PROJECTS : PROJECTS.filter(p => p.kind === kind);
      grid.innerHTML = list.length
        ? list.map(card).join("")
        : `<div class="projects-empty">nothing here yet — check github ↗</div>`;
      observeReveals(grid);
      hookTilt(grid);
      requestAnimationFrame(() => $$(".reveal", grid).forEach(el => el.classList.add("in")));
    }

    if (filters) {
      filters.innerHTML = kinds
        .map((k, i) => `<button class="filter${i === 0 ? " active" : ""}" data-kind="${k}">${labels[k] || k}</button>`)
        .join("");
      filters.addEventListener("click", e => {
        const b = e.target.closest(".filter");
        if (!b) return;
        $$(".filter", filters).forEach(f => f.classList.toggle("active", f === b));
        render(b.dataset.kind);
      });
    }
    render("all");
  })();

  observeReveals();

  /* ---------------- nav ---------------- */
  (function nav() {
    const nav = $("#nav"), burger = $("#burger"), links = $(".nav__links");

    const onScroll = () => nav.classList.toggle("stuck", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", e => {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });

    // active section highlight
    const ids = $$(".nav__links a[href^='#']").map(a => a.getAttribute("href").slice(1));
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        $$(".nav__links a").forEach(a =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => spy.observe(s));
  })();

  /* ---------------- counters ---------------- */
  (function counters() {
    const nums = $$("[data-count]");
    if (!nums.length) return;
    const run = el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      if (reduced) { el.textContent = target + suffix; return; }
      const dur = 1200, t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const o = new IntersectionObserver(en => {
      en.forEach(e => { if (e.isIntersecting) { run(e.target); o.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nums.forEach(n => o.observe(n));
  })();

  /* ---------------- text scramble on hover ---------------- */
  (function scramble() {
    if (reduced) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01#$%&*/<>";
    $$("[data-scramble]").forEach(el => {
      const original = el.textContent;
      let raf, frame = 0, busy = false;
      el.addEventListener("mouseenter", () => {
        if (busy) return;
        busy = true; frame = 0;
        const queue = original.split("").map((c, i) => ({ c, start: i * 2, end: i * 2 + 12 }));
        const tick = () => {
          let out = "", done = 0;
          queue.forEach(q => {
            if (frame >= q.end) { out += q.c; done++; }
            else if (frame >= q.start) { out += chars[(Math.random() * chars.length) | 0]; }
            else out += q.c;
          });
          el.textContent = out;
          frame++;
          if (done === queue.length) { busy = false; el.textContent = original; return; }
          raf = requestAnimationFrame(tick);
        };
        cancelAnimationFrame(raf);
        tick();
      });
    });
  })();

  /* ---------------- cursor glow + magnetic buttons ---------------- */
  (function cursor() {
    if (reduced || window.matchMedia("(pointer: coarse)").matches) return;
    const glow = $("#cursorGlow");
    let x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("pointermove", e => {
      x = e.clientX; y = e.clientY; glow.style.opacity = "1";
    }, { passive: true });
    (function loop() {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();

    $$(".magnetic").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.16}px, ${dy * 0.24}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  })();

  /* ---------------- animated background ---------------- */
  (function background() {
    const cv = $("#bg-canvas");
    if (!cv || reduced) return;
    const ctx = cv.getContext("2d");
    let w, h, dpr, nodes = [], raf;
    const pointer = { x: -9999, y: -9999 };

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 20000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.5
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(200,255,61,.5)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 16000) {
            const a = (1 - d2 / 16000) * 0.16;
            ctx.strokeStyle = `rgba(120,200,180,${a})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }

        const mdx = p.x - pointer.x, mdy = p.y - pointer.y;
        const md2 = mdx * mdx + mdy * mdy;
        if (md2 < 30000) {
          const a = (1 - md2 / 30000) * 0.5;
          ctx.strokeStyle = `rgba(53,224,245,${a})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    window.addEventListener("resize", () => { cancelAnimationFrame(raf); size(); draw(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf); else { cancelAnimationFrame(raf); draw(); }
    });
    size(); draw();
  })();
})();
