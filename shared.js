/* Shared across index.html, projects.html, and github.html */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "gk_template_v1";

  const TEMPLATES = [
    { tpl: "bento" },
    { tpl: "superman" },
    { tpl: "batman" },
    { tpl: "ironman" },
    { tpl: "thor" },
    { tpl: "hulk" },
    { tpl: "spiderman" }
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

  const NAMES = {
    bento: "Bento Swiss", superman: "Superman", batman: "Batman", ironman: "Iron Man",
    thor: "Thor", hulk: "Hulk", spiderman: "Spider-Man"
  };
  const baseLabel = rollerBtn ? rollerBtn.getAttribute("aria-label") : "";

  const save = (i) => {
    try { localStorage.setItem(KEY, JSON.stringify({ idx: i, tpl: TEMPLATES[i].tpl })); } catch { /* ignore */ }
  };
  const apply = (i) => {
    const { tpl } = TEMPLATES[i];
    root.dataset.template = tpl;
    save(i);
    if (rollerBtn) rollerBtn.setAttribute("aria-label", `${baseLabel}. Current theme: ${NAMES[tpl]}`);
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
      switchTo(idx);
    });
  }
})();
