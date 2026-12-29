/* Runs synchronously before paint to restore saved template without flash */
document.documentElement.classList.add("js");

/* "js" hides .reveal sections until shared.js fades them in. If shared.js never got that far, show them. */
window.addEventListener("load", () => {
  if (!window.gkTheme?.revealReady) document.documentElement.classList.remove("js");
});

/* Hero theme loader. The default "bento" theme never requests anything from /themes. */
window.gkTheme = (() => {
  const base = new URL("themes/", document.currentScript.src).href;
  const FONTS = {
    superman: "family=Limelight&family=Manrope:wght@400;600;700;800&family=Oswald:wght@500;600;700",
    batman: "family=Inter:wght@400;500;600;700;800&family=Oswald:wght@500;600;700",
    ironman: "family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700",
    thor: "family=Cinzel:wght@600;700;800&family=Outfit:wght@400;500;600;700",
    hulk: "family=Space+Grotesk:wght@400;500;600;700&family=Unbounded:wght@600;700;800",
    spiderman: "family=Bangers&family=Manrope:wght@400;600;700;800&family=Syne:wght@700;800"
  };
  const loaded = {};
  /* Resolves on error too: styles.css still carries each theme's base palette. */
  const css = (href, blockRender) => (loaded[href] ||= new Promise((done) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    if (blockRender) link.setAttribute("blocking", "render");
    link.onload = link.onerror = done;
    link.href = href;
    document.head.appendChild(link);
  }));
  const js = (src) => (loaded[src] ||= new Promise((done) => {
    const s = document.createElement("script");
    s.onload = s.onerror = done;
    s.src = src;
    document.head.appendChild(s);
  }));
  const load = (tpl, blockRender) => {
    if (!Object.hasOwn(FONTS, tpl)) return Promise.resolve();
    css(`https://fonts.googleapis.com/css2?${FONTS[tpl]}&display=swap`);
    return Promise.all([css(`${base}core.css`, blockRender), css(`${base}${tpl}.css`, blockRender), js(`${base}fx.js`)]);
  };
  return { load, base, has: (tpl) => tpl === "bento" || Object.hasOwn(FONTS, tpl) };
})();

try {
  const s = JSON.parse(localStorage.getItem("gk_template_v1") || "null");
  const r = document.documentElement;
  /* Styles that no longer exist fall back to the default */
  r.dataset.template = s && window.gkTheme.has(s.tpl) ? s.tpl : "bento";
  window.gkTheme.load(r.dataset.template, true);
} catch {}
