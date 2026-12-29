/* Shared across index.html, projects.html, and github.html */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "gk_template_v1";

  /* bg: chip colour behind each emblem in the picker (matches that theme's surface) */
  const TEMPLATES = [
    { tpl: "bento", name: "Bento Swiss", short: "Bento", bg: "#FFFFFF" },
    { tpl: "superman", name: "Superman", bg: "#FFFFFF" },
    { tpl: "batman", name: "Batman", bg: "#151821" },
    { tpl: "ironman", name: "Iron Man", bg: "#201317" },
    { tpl: "thor", name: "Thor", bg: "#162038" },
    { tpl: "hulk", name: "Hulk", bg: "#122017" },
    { tpl: "spiderman", name: "Spider-Man", bg: "#FFFFFF" }
  ];
  const PROMPTS = ["next style!", "plot twist?", "click me!", "vibe shift!", "dare ya!", "remix me!"];

  // Toast
  const toast = document.getElementById("toast");
  let toastTimer;
  window.gkToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2700);
  };

  // Scroll progress (one update per frame); the roller's prompt steps aside once reading starts
  const progress = document.getElementById("scrollProgress");
  const rollerFloat = document.querySelector(".theme-roller-float");
  let scrollQueued = false;
  const onScroll = () => {
    scrollQueued = false;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0}%`;
    }
    if (rollerFloat) rollerFloat.classList.toggle("is-quiet", window.scrollY > 240);
  };
  window.addEventListener("scroll", () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // Mobile Menu
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) {
        const hadFocus = mobileMenu.contains(document.activeElement);
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
        if (hadFocus) menuBtn.focus();
      }
    });
  }

  // Reveal Observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal, .em-group").forEach((el) => io.observe(el));
  if (window.gkTheme) window.gkTheme.revealReady = true;

  // Copy Email
  document.querySelectorAll(".js-copy-email").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try { await navigator.clipboard.writeText(email); window.gkToast(`Copied ${email}`); }
      catch { window.gkToast(email); }
    });
  });

  // Template Roller (swaps ENTIRE layout architecture + palette + typography!)
  const root = document.documentElement;
  const rollerBtn = document.getElementById("themeCycleBtn");
  const rollerIcon = document.getElementById("themeCycleIcon");
  const rollerPrompt = document.getElementById("rollerPrompt");

  let idx = 0, pIdx = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    idx = Math.max(0, TEMPLATES.findIndex(({ tpl }) => tpl === saved?.tpl));
  } catch { /* ignore */ }

  const baseLabel = rollerBtn ? rollerBtn.getAttribute("aria-label") : "";

  const save = (i) => {
    try { localStorage.setItem(KEY, JSON.stringify({ idx: i, tpl: TEMPLATES[i].tpl })); } catch { /* ignore */ }
  };
  const apply = (i) => {
    const { tpl, name } = TEMPLATES[i];
    root.dataset.template = tpl;
    save(i);
    if (rollerBtn) rollerBtn.setAttribute("aria-label", `${baseLabel}. Current theme: ${name}`);
  };
  /* Loads the theme's files, then plays its transition. A newer click always wins. */
  const switchTo = async (i) => {
    const { tpl } = TEMPLATES[i];
    save(i);
    await Promise.race([window.gkTheme?.load(tpl), new Promise((r) => { setTimeout(r, 1500); })]);
    if (i !== idx) return;
    if (window.gkFx) window.gkFx.play(tpl, () => apply(i));
    else apply(i);
  };
  apply(idx);

  /* Picker: every style circles the main button. Built on first open, so idle pages pay nothing. */
  if (!rollerBtn || !rollerFloat) return;
  const getReach = () => (window.innerWidth <= 720 ? 102 : 118); // compact ring radius + chip + margin
  let ring = null, options = [];
  const isOpen = () => rollerFloat.classList.contains("is-open");

  const buildRing = () => {
    ring = document.createElement("div");
    ring.className = "roller-ring";
    ring.setAttribute("role", "group");
    ring.setAttribute("aria-label", "Choose a style");
    options = TEMPLATES.map(({ tpl, name, short, bg }, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "roller-opt";
      b.style.setProperty("--a", `${(360 / TEMPLATES.length) * i}deg`);
      b.style.setProperty("--d", `${i * 28}ms`);
      const chip = document.createElement("span");
      chip.className = "roller-chip";
      chip.style.background = bg;
      if (tpl === "bento" && rollerIcon) {
        const star = rollerIcon.cloneNode(true);
        star.removeAttribute("id");
        star.removeAttribute("class");
        chip.append(star);
      } else {
        const img = new Image(20, 20);
        img.alt = "";
        img.src = `${window.gkTheme.base}${tpl}/icon.svg`;
        chip.append(img);
      }
      const label = document.createElement("span");
      label.className = "roller-name";
      label.textContent = short || name;
      b.append(chip, label);
      b.addEventListener("click", () => {
        closeRing(true);
        if (i === idx) return;
        idx = i;
        switchTo(i);
      });
      return b;
    });
    ring.append(...options);
    ring.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const at = options.indexOf(document.activeElement);
      options[(at + step + options.length) % options.length].focus();
    });
    rollerFloat.append(ring);
    void ring.offsetWidth; // commit the closed state so the first open animates too
  };

  const openRing = () => {
    if (!ring) buildRing();
    options.forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    /* Slide the button inward just far enough for the full circle to fit */
    const r = rollerBtn.getBoundingClientRect();
    const reach = getReach();
    const fit = (c, size) => Math.min(Math.max(c, reach), Math.max(reach, size - reach)) - c;
    const dx = fit(r.left + r.width / 2, root.clientWidth);
    const dy = fit(r.top + r.height / 2, window.innerHeight);
    rollerFloat.style.translate = `${dx.toFixed(0)}px ${dy.toFixed(0)}px`;
    rollerFloat.classList.add("is-open");
    rollerBtn.setAttribute("aria-expanded", "true");
    options[idx].focus({ preventScroll: true });
  };
  function closeRing(refocus) {
    if (!isOpen()) return;
    rollerFloat.style.translate = "";
    rollerFloat.classList.remove("is-open");
    rollerBtn.setAttribute("aria-expanded", "false");
    if (refocus) rollerBtn.focus({ preventScroll: true });
  }

  rollerBtn.title = "Choose a style";
  rollerBtn.setAttribute("aria-expanded", "false");
  rollerBtn.addEventListener("click", () => { if (isOpen()) closeRing(true); else openRing(); });
  document.addEventListener("pointerdown", (e) => { if (!rollerFloat.contains(e.target)) closeRing(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeRing(true); });
  rollerFloat.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !rollerFloat.contains(e.relatedTarget)) closeRing();
  });
  window.addEventListener("resize", () => closeRing());

  if (rollerPrompt && !prefersReduced) {
    setInterval(() => {
      if (isOpen() || rollerFloat.classList.contains("is-quiet")) return;
      pIdx = (pIdx + 1) % PROMPTS.length;
      rollerPrompt.textContent = PROMPTS[pIdx];
    }, 3000);
  }
})();
