/* Decorative layer for the hero themes: mounts scenery and plays the switch transition.
   Loaded by theme-init.js only when a hero theme is active. All of it is aria-hidden and
   ignores pointer events, so content, focus and clicks are never blocked. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  /* [ms until the new theme is applied behind the curtain, total ms] */
  const TIMING = {
    superman: [430, 950], batman: [420, 1000], ironman: [440, 1000],
    thor: [430, 950], hulk: [400, 900], spiderman: [430, 950]
  };

  /* ---- Scenery ---- */
  const layer = (cls, parts, parent, first) => {
    if (!parent) return null;
    const el = document.createElement("div");
    el.className = `tx ${cls}`;
    el.setAttribute("aria-hidden", "true");
    for (let i = 0; i < parts; i++) el.appendChild(document.createElement("i"));
    if (first) parent.prepend(el); else parent.append(el);
    return el;
  };
  let scenery = [];
  /* Pause animation while scenery is off-screen. The third scene layer is watched on its own: in Superman
     and Batman it is a full-width ground layer that sits below the fold on phones (see .tx-below in core.css). */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle(e.target.matches(".tx") ? "tx-idle" : "tx-below", !e.isIntersecting));
  });
  const watched = () => scenery.concat([...document.querySelectorAll(".tx-scene > i:nth-child(3)")]);
  const sync = () => {
    const on = root.dataset.template !== "bento";
    if (on && !scenery.length) {
      const stage = document.querySelector(".portrait-stage");
      scenery = [
        layer("tx-scene", 6, document.querySelector(".hero, .page-hero"), true),
        layer("tx-halo", 3, stage, true),
        layer("tx-frame", 0, stage),
        layer("tx-foot", 2, document.querySelector(".site-footer"), true)
      ].filter(Boolean);
      watched().forEach((el) => io.observe(el));
    } else if (!on) {
      watched().forEach((el) => io.unobserve(el));
      scenery.forEach((el) => el.remove());
      scenery = [];
    }
  };
  const start = () => {
    sync();
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["data-template"] });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();

  /* ---- Transition ---- */
  let curtain = null, timers = [];
  const clear = () => {
    timers.forEach(clearTimeout);
    timers = [];
    if (curtain) curtain.remove();
    curtain = null;
    root.classList.remove("tx-enter");
  };
  const play = (tpl, apply) => {
    clear();
    const timing = TIMING[tpl];
    if (!timing || reduced.matches) { apply(); return; }
    const btnEl = document.getElementById("themeCycleBtn");
    const btn = btnEl ? btnEl.getBoundingClientRect() : { left: window.innerWidth - 40, top: window.innerHeight / 2, width: 0, height: 0 };
    curtain = layer("tx-cur", 6, document.body);
    curtain.dataset.fx = tpl;
    curtain.style.setProperty("--x", `${btn.left + btn.width / 2}px`);
    curtain.style.setProperty("--y", `${btn.top + btn.height / 2}px`);
    curtain.style.setProperty("--T", `${timing[1]}ms`);
    timers = [
      setTimeout(() => { apply(); root.classList.add("tx-enter"); }, timing[0]),
      setTimeout(() => { if (curtain) { curtain.remove(); curtain = null; } }, timing[1]),
      setTimeout(clear, 4000)
    ];
  };

  window.gkFx = { play };
})();
