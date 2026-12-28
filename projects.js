(() => {
  const PROJECTS = [
    {
      id: "munroeyathra",
      num: "01",
      title: "MunroeYathra",
      cat: "web",
      status: "Live + Repo",
      chipClass: "chip-teal",
      caption: "Tourism · Web App",
      coverClass: "cover-munroe",
      summary: "Munroe Island canoe tours, kayaking, sunset cruises, and Lakshadweep trip itineraries built with React 19 & Vite.",
      fullSummary: "Developed and deployed tourism website covering Munroe Island guided canoe tours, kayaking, sunset cruises, and Lakshadweep trips from Kochi.",
      bullets: [
        "Built with React 19, Vite 6, React Router 7, and Framer Motion transitions",
        "Lakshadweep & Munroe Island itineraries, FAQs, travel route guides, gallery, and inquiry form",
        "Public collaborative repository open for code inspection on GitHub"
      ],
      tags: ["React 19", "Vite", "Framer Motion", "React Router", "CSS", "Vitest"],
      live: "https://www.munroeyathra.com",
      repo: "https://github.com/gokulpillai000/MunroeYathra",
      detail: "/projects/munroeyathra",
      credit: "Collaborative repo: aaron-mdaniel & gokulpillai000",
      svg: `<svg class="art-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true"><circle cx="122" cy="58" r="28" fill="white"/><path d="M8 112c30-26 60-26 90 0s54 24 78 0" stroke="white" stroke-width="10" stroke-linecap="round"/><path d="M8 142c30-26 60-26 90 0s54 24 78 0" stroke="white" stroke-width="8" stroke-linecap="round"/><path d="M36 96l56-22" stroke="white" stroke-width="6" stroke-linecap="round"/></svg>`
    },
    {
      id: "old-mango-tree",
      num: "02",
      title: "Old Mango Tree",
      cat: "fullstack",
      status: "Live + Repo",
      chipClass: "chip-coral",
      caption: "Publishing · Full-Stack",
      coverClass: "cover-omt",
      summary: "Bilingual (Malayalam & English) digital magazine, webzine, and podcast platform with custom editorial CMS.",
      fullSummary: "Bilingual (Malayalam & English) digital magazine, curated webzine, and audio/podcast publication platform with a custom editorial publishing desk.",
      bullets: [
        "Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Supabase",
        "Editorial publishing desk with rich-text editor, WebP uploads, and scheduled posts",
        "Persistent audio/podcast player across route transitions"
      ],
      tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase"],
      live: "https://www.oldmangotree.com",
      repo: "https://github.com/gokulpillai000/oldmangotree",
      detail: "/projects/old-mango-tree",
      credit: "Founded by Akhil U Krishnan & Amala Thomas",
      svg: `<svg class="art-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true"><rect x="28" y="34" width="124" height="112" rx="14" stroke="white" stroke-width="9"/><path d="M52 94h14l10-28 16 54 14-36 12 10h16" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><line x1="28" y1="62" x2="152" y2="62" stroke="white" stroke-width="5"/></svg>`
    },
    {
      id: "lachoos-holidays",
      num: "03",
      title: "Lachoos Holidays",
      cat: "web",
      status: "Live Site",
      chipClass: "chip-amber",
      caption: "Travel · Client Web",
      coverClass: "cover-lachoo",
      summary: "Kerala tour packages, Sabarimala pilgrimage coordination, and vehicle fleet booking platform live online.",
      fullSummary: "Developed and deployed website for Lachoos Holidays India (OPC) Pvt. Ltd., featuring Kerala tour packages, Sabarimala pilgrimage services, and premium vehicle fleet booking.",
      bullets: [
        "Public live website deployed at lachoosholidays.com",
        "Honeymoon, family, and pilgrimage packages plus vehicle fleet reservations and inquiry links",
        "Client website; source repository link pending confirmation"
      ],
      tags: ["Web Design", "Responsive UI", "Tourism"],
      live: "https://lachoosholidays.com/",
      repo: null,
      detail: "/projects/lachoos-holidays",
      credit: "Client site · source repo link pending",
      svg: `<svg class="art-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true"><circle cx="90" cy="90" r="56" stroke="white" stroke-width="9"/><path d="M34 90h112M90 34c-24 26-24 86 0 112M90 34c24 26 24 86 0 112" stroke="white" stroke-width="7"/><circle cx="90" cy="90" r="9" fill="white"/></svg>`
    },
    {
      id: "keralacure",
      num: "04",
      title: "KeralaCure",
      cat: "web",
      status: "Live · Private",
      chipClass: "chip-sky",
      caption: "Insurance · Bilingual",
      coverClass: "cover-kerala",
      summary: "Bilingual (EN/ML) health insurance portal with SBI General plans, 14-district hospital directory & quote estimator.",
      fullSummary: "Recently developed and deployed bilingual (English & Malayalam) health insurance website covering SBI General plans, a searchable Kerala network hospital directory across all 14 districts, and quote estimation.",
      bullets: [
        "English/Malayalam language toggle, text-size controls (A− / A+), and claim guidance resources",
        "Quick quote estimator and categorized insurance blog with zero exposed client data",
        "Private client repository — verifiable via the live website"
      ],
      tags: ["Bilingual UI", "Frontend", "A11y", "Responsive UI"],
      live: "https://www.keralacure.com",
      repo: null,
      detail: "/projects/keralacure",
      credit: "Private client repo · zero data exposed",
      svg: `<svg class="art-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true"><path d="M90 26l54 22v42c0 36-22 56-54 68-32-12-54-32-54-68V48l54-22Z" stroke="white" stroke-width="9" stroke-linejoin="round"/><path d="M90 64v48M66 88h48" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    },
    {
      id: "swab",
      num: "05",
      title: "SWaB — Smart Waste Bin",
      cat: "ai-iot",
      status: "Prototype",
      chipClass: "chip-teal",
      caption: "AI & IoT · Academic",
      coverClass: "cover-swab",
      summary: "Academic smart waste segregation prototype pairing Python YOLOv8 computer vision with ESP32 hardware control.",
      fullSummary: "Academic smart waste segregation prototype combining YOLOv8 computer vision with ESP32 hardware control for automated waste classification.",
      bullets: [
        "Computer vision classification workflow powered by YOLOv8",
        "Microcontroller hardware control using ESP32",
        "Academic engineering project developed as part of the B.Tech programme"
      ],
      tags: ["Python", "YOLOv8", "ESP32", "Computer Vision", "Hardware"],
      live: null,
      repo: null,
      detail: "/projects/swab",
      credit: "B.Tech academic project · CEP Perumon",
      svg: `<svg class="art-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true"><circle cx="90" cy="90" r="56" stroke="white" stroke-width="9" stroke-dasharray="20 12"/><rect x="64" y="64" width="52" height="52" rx="8" stroke="white" stroke-width="6"/><path d="M72 92l12 12 24-28" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ];

  const wall = document.getElementById("artWall");
  const filterBtns = document.querySelectorAll("[data-pf]");
  const viewBtns = document.querySelectorAll("[data-pview]");
  const modal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalPoster = document.getElementById("modalPoster");
  const modalBody = document.getElementById("modalBody");
  let lastTrigger = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const bindCardTriggers = (scope) => {
    scope.querySelectorAll("[data-peek]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.peek, btn));
    });
    scope.querySelectorAll(".art-poster").forEach((poster) => {
      const card = poster.closest("[data-pid]");
      if (!card) return;
      const pid = card.dataset.pid;
      poster.addEventListener("click", () => openModal(pid, poster));
      poster.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(pid, poster);
        }
      });
    });
  };

  const openModal = (id, trigger) => {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !modal) return;
    lastTrigger = trigger || document.activeElement;
    modalPoster.className = `gk-modal-poster ${p.coverClass}`;
    modalPoster.innerHTML = `
      <div class="art-poster-top">
        <span class="art-num">${esc(p.num)}</span>
        <span class="art-status-dot">${esc(p.status)}</span>
      </div>
      <span class="art-poster-caption">${esc(p.caption)}</span>
      ${p.svg}
    `;
    modalBody.innerHTML = `
      <h2 id="modalTitle">${esc(p.title)}</h2>
      <p>${esc(p.fullSummary)}</p>
      <ul class="gk-modal-bullets">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      <div class="art-tags">${p.tags.map((t) => `<span class="p-tag">${esc(t)}</span>`).join("")}</div>
      <p class="art-credit">${esc(p.credit)}</p>
      <div class="gk-modal-actions">
        <a href="${esc(p.detail)}" class="btn btn-outline btn-sm">Full Case Study →</a>
        ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-coral btn-sm">Live Site ↗</a>` : ""}
        ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn-teal btn-sm">GitHub Repo ↗</a>` : ""}
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  };

  const render = (filter = "all") => {
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
    wall.innerHTML = items.map((p) => `
      <article class="art-card" data-pid="${esc(p.id)}">
        <div class="art-poster ${p.coverClass}" role="button" tabindex="0" aria-label="Quick view ${esc(p.title)} details">
          <div class="art-poster-top">
            <span class="art-num">${esc(p.num)}</span>
            <span class="art-status-dot">${esc(p.status)}</span>
          </div>
          <span class="art-poster-caption">${esc(p.caption)}</span>
          ${p.svg}
        </div>
        <div class="art-body">
          <div class="art-title-row">
            <h2 class="art-title"><a href="${esc(p.detail)}">${esc(p.title)}</a></h2>
          </div>
          <p class="art-desc">${esc(p.summary)}</p>
          <div class="art-tags">${p.tags.slice(0, 3).map((t) => `<span class="p-tag">${esc(t)}</span>`).join("")}</div>
          <p class="art-credit">${esc(p.credit)}</p>
          <div class="art-foot">
            <div class="art-links">
              <a href="${esc(p.detail)}">Case Study →</a>
              ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ""}
              ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ""}
            </div>
            <button type="button" class="art-peek-btn" data-peek="${esc(p.id)}">+ Peek</button>
          </div>
        </div>
      </article>`).join("");
    bindCardTriggers(wall);
  };

  if (wall) {
    bindCardTriggers(wall);
  }
  filterBtns.forEach((b) => b.addEventListener("click", () => {
    filterBtns.forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-selected", String(x === b));
    });
    render(b.dataset.pf);
  }));
  viewBtns.forEach((b) => b.addEventListener("click", () => {
    const isIdx = b.dataset.pview === "index";
    viewBtns.forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    if (wall) wall.classList.toggle("is-index", isIdx);
  }));
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
})();
