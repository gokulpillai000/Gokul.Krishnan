/* Shared across index.html, projects.html, and github.html */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "gk_template_v1";

  const TEMPLATES = [
    { tpl: "bento",     name: "Bento Swiss",     desc: "Architectural grid · Bricolage + Instrument Serif" },
    { tpl: "poster",    name: "Kinetic Poster",  desc: "Color-blocked full-bleed · Unbounded + Manrope" },
    { tpl: "minimal",   name: "Luxury Minimal",  desc: "Museum editorial · Cormorant + DM Sans" },
    { tpl: "os",        name: "Creative OS",     desc: "High-contrast dark · Space Grotesk + JetBrains Mono" },
    { tpl: "zine",      name: "Brutalist Zine",  desc: "Cobalt & lime zine · Syne + JetBrains Mono" },
    { tpl: "monograph", name: "Forest Night",    desc: "Deep forest & gold · Fraunces + Outfit" }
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

  // Scroll Progress
  const progress = document.getElementById("scrollProgress");
  if (progress) {
    const updateProg = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0}%`;
    };
    window.addEventListener("scroll", updateProg, { passive: true });
    updateProg();
  }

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
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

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

  let idx = 0, pIdx = 0, deg = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && typeof saved.idx === "number" && saved.idx >= 0 && saved.idx < TEMPLATES.length) idx = saved.idx;
  } catch { /* ignore */ }

  const EXTRA_FONTS_URL = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;700&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,800;1,9..144,500&family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;600;700;800&family=Outfit:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Syne:wght@700;800&family=Unbounded:wght@600;700;800&display=swap";
  let extraFontsLoaded = false;
  const ensureTemplateFonts = (tpl) => {
    if (extraFontsLoaded || tpl === "bento") return;
    extraFontsLoaded = true;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = EXTRA_FONTS_URL;
    document.head.appendChild(link);
  };

  const apply = (i, announce) => {
    const t = TEMPLATES[i];
    ensureTemplateFonts(t.tpl);
    root.dataset.template = t.tpl;
    try { localStorage.setItem(KEY, JSON.stringify({ idx: i, tpl: t.tpl })); } catch { /* ignore */ }
    if (announce) window.gkToast(`${i + 1}/${TEMPLATES.length} · ${t.name} — ${t.desc}`);
  };
  apply(idx, false);

  if (rollerPrompt && !prefersReduced) {
    setInterval(() => {
      pIdx = (pIdx + 1) % PROMPTS.length;
      rollerPrompt.textContent = PROMPTS[pIdx];
    }, 3000);
  }
  if (rollerBtn) {
    rollerBtn.addEventListener("click", () => {
      idx = (idx + 1) % TEMPLATES.length;
      deg += 360;
      if (rollerIcon) rollerIcon.style.transform = `rotate(${deg}deg)`;
      if (rollerPrompt) {
        pIdx = (pIdx + 1) % PROMPTS.length;
        rollerPrompt.textContent = PROMPTS[pIdx];
      }
      apply(idx, true);
    });
  }
})();
