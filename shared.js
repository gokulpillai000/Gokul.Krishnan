/* Shared across index.html, projects.html, and github.html */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STUDIO_KEY = "gk_theme_studio_v1";

  const THEMES = [
    { name: "Sunset",   desc: "Bricolage + Instrument Serif · Soft", palette: "sunset",   bg: "ivory", font: "studio",    style: "soft",    radius: "round" },
    { name: "Aurora",   desc: "Space Grotesk + Inter · Dark Brutal", palette: "aurora",   bg: "dark",  font: "modern",    style: "brutal",  radius: "round" },
    { name: "Citrus",   desc: "Fraunces + Outfit · Peach Sharp",     palette: "citrus",   bg: "peach", font: "fraunces",  style: "soft",    radius: "sharp" },
    { name: "Forest",   desc: "Cormorant + DM Sans · Mint Minimal",  palette: "forest",   bg: "mint",  font: "cormorant", style: "minimal", radius: "sharp" },
    { name: "Plum",     desc: "Syne + JetBrains Mono · Snow Glass",  palette: "lavender", bg: "snow",  font: "syne",      style: "glass",   radius: "round" },
    { name: "Midnight", desc: "Unbounded + Manrope · Dark Glass",    palette: "sunset",   bg: "dark",  font: "unbounded", style: "glass",   radius: "round" }
  ];
  const PROMPTS = ["click me!", "try another?", "vibe check!", "dare ya!", "plot twist?", "remix me!"];

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer;
  window.gkToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
  };

  // Scroll Progress Bar
  const progress = document.getElementById("scrollProgress");
  if (progress) {
    const updateProg = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0}%`;
    };
    window.addEventListener("scroll", updateProg, { passive: true });
    updateProg();
  }

  // Mobile Menu Drawer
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
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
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
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Copy Email Buttons
  document.querySelectorAll(".js-copy-email").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        window.gkToast(`Copied ${email}`);
      } catch {
        window.gkToast(email);
      }
    });
  });

  // Floating Theme Roller (persisted across ALL 3 pages!)
  const root = document.documentElement;
  const rollerBtn = document.getElementById("themeCycleBtn");
  const rollerIcon = document.getElementById("themeCycleIcon");
  const rollerPrompt = document.getElementById("rollerPrompt");

  let idx = 0, pIdx = 0, deg = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(STUDIO_KEY) || "null");
    if (saved && typeof saved.idx === "number" && saved.idx >= 0 && saved.idx < THEMES.length) idx = saved.idx;
  } catch { /* ignore */ }

  const applyTheme = (i, announce) => {
    const t = THEMES[i];
    root.dataset.palette = t.palette;
    root.dataset.bg = t.bg;
    root.dataset.font = t.font;
    root.dataset.style = t.style;
    root.dataset.radius = t.radius;
    try { localStorage.setItem(STUDIO_KEY, JSON.stringify({ idx: i, ...t })); } catch { /* ignore */ }
    if (announce) window.gkToast(`${i + 1}/${THEMES.length} · ${t.name} — ${t.desc}`);
  };
  applyTheme(idx, false);

  if (rollerPrompt && !prefersReduced) {
    setInterval(() => {
      pIdx = (pIdx + 1) % PROMPTS.length;
      rollerPrompt.textContent = PROMPTS[pIdx];
    }, 3200);
  }
  if (rollerBtn) {
    rollerBtn.addEventListener("click", () => {
      idx = (idx + 1) % THEMES.length;
      deg += 360;
      if (rollerIcon) rollerIcon.style.transform = `rotate(${deg}deg)`;
      if (rollerPrompt) {
        pIdx = (pIdx + 1) % PROMPTS.length;
        rollerPrompt.textContent = PROMPTS[pIdx];
      }
      applyTheme(idx, true);
    });
  }
})();
