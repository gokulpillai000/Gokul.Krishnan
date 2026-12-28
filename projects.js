(() => {
  const PROJECTS = [
    {
      num: "01",
      title: "MunroeYathra",
      cat: "web",
      chipClass: "chip-teal",
      catLabel: "Live Website · Tourism",
      coverClass: "cover-munroe",
      status: "Live + Public Repo",
      summary: "Modern responsive tourism website designed to showcase Munroe Island experiences, packages, galleries, and travel inquiries.",
      bullets: [
        "Built with React 19, Vite, React Router, and Framer Motion transitions",
        "Responsive multi-section flow covering packages, galleries, and inquiry forms",
        "Public repository open for code inspection on GitHub"
      ],
      tags: ["React 19", "Vite", "Framer Motion", "React Router", "CSS", "Vitest"],
      live: "https://www.munroeyathra.com",
      repo: "https://github.com/gokulpillai000/MunroeYathra",
      note: null,
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="118" cy="64" r="34" fill="white"/><path d="M10 120c28-24 56-24 84 0s56 24 84 0" stroke="white" stroke-width="10" stroke-linecap="round"/><path d="M10 148c28-24 56-24 84 0s56 24 84 0" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    },
    {
      num: "02",
      title: "Old Mango Tree",
      cat: "fullstack",
      chipClass: "chip-coral",
      catLabel: "Live Platform · Full-Stack",
      coverClass: "cover-omt",
      status: "Live + Public Repo",
      summary: "Bilingual (Malayalam & English) digital magazine, curated webzine, and audio/podcast publication platform with a custom editorial CMS.",
      bullets: [
        "Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Supabase",
        "Editorial publishing desk with rich-text editor, WebP uploads, and scheduled posts",
        "Persistent audio/podcast player across route transitions"
      ],
      tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase"],
      live: "https://www.oldmangotree.com",
      repo: "https://github.com/gokulpillai000/oldmangotree",
      note: "Platform founded by Akhil U Krishnan and Amala Thomas.",
      motif: `<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="42" width="112" height="96" rx="14" stroke="white" stroke-width="10"/><path d="M58 92h14l10-24 16 48 12-30 12 6h14" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      num: "03",
      title: "Lachoos Holidays",
      cat: "web",
      chipClass: "chip-amber",
      catLabel: "Live Website · Travel",
      coverClass: "cover-lachoo",
      status: "Live · Private Repo",
      summary: "Travel and holiday website created for discovering curated trips, packages, and smooth mobile-friendly planning.",
      bullets: [
        "Public live website deployed at lachoosholidays.com",
        "Designed for clear browsing across desktop and mobile devices",
        "Source repository kept private"
      ],
      tags: ["Web Design", "Responsive UI", "Travel & Tourism"],
      live: "https://www.lachoosholidays.com",
      repo: null,
      note: "Repository is private, so source code isn't publicly visible — hope you understand!",
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="54" stroke="white" stroke-width="9"/><path d="M36 90h108M90 36c-22 24-22 84 0 108M90 36c22 24 22 84 0 108" stroke="white" stroke-width="8"/></svg>`
    },
    {
      num: "04",
      title: "KeralaCure",
      cat: "web",
      chipClass: "chip-sky",
      catLabel: "Live Website · Insurance",
      coverClass: "cover-kerala",
      status: "Live · Private Repo",
      summary: "Health insurance agency website focused on clear information architecture, trust, and approachable presentation.",
      bullets: [
        "Public live website deployed at keralacure.com",
        "Structured for everyday visitors with zero exposed client data",
        "Client repository kept private"
      ],
      tags: ["Web Design", "Frontend", "Responsive UI"],
      live: "https://www.keralacure.com",
      repo: null,
      note: "Repository is private (client work), so source code isn't publicly visible — hope you understand!",
      motif: `<svg viewBox="0 0 180 180" fill="none"><path d="M90 28l52 22v40c0 34-22 54-52 66-30-12-52-32-52-66V50l52-22Z" stroke="white" stroke-width="10" stroke-linejoin="round"/><path d="M90 66v46M67 89h46" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    },
    {
      num: "05",
      title: "SWaB — Smart Waste Bin",
      cat: "ai-iot",
      chipClass: "chip-teal",
      catLabel: "Academic Prototype · AI & IoT",
      coverClass: "cover-swab",
      status: "Hardware + CV Prototype",
      summary: "Academic smart waste segregation prototype combining YOLOv8 computer vision with ESP32 hardware control for automated waste classification.",
      bullets: [
        "Computer vision classification workflow powered by YOLOv8",
        "Microcontroller hardware control using ESP32",
        "Built and demonstrated as an engineering academic project"
      ],
      tags: ["Python", "YOLOv8", "ESP32", "Computer Vision", "Hardware"],
      live: null,
      repo: null,
      note: "Prototype photos and demo video link will be added once ready.",
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="56" stroke="white" stroke-width="10" stroke-dasharray="22 14"/><path d="M68 92l15 15 30-34" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ];

  const listEl = document.getElementById("caseList");
  const btns = document.querySelectorAll("[data-pf]");

  const render = (filter = "all") => {
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
    listEl.innerHTML = items.map((p) => `
      <article class="case-row">
        <div class="case-art ${p.coverClass}">
          <span class="case-index">${p.num} · ${p.catLabel}</span>
          <div class="case-art-title">${p.title}</div>
          <span class="case-motif" aria-hidden="true">${p.motif}</span>
        </div>
        <div class="case-body">
          <div class="case-meta">
            <span class="chip ${p.chipClass}">${p.status}</span>
          </div>
          <h2>${p.title}</h2>
          <p>${p.summary}</p>
          <ul class="case-bullets">${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          <div class="case-tags">${p.tags.map((t) => `<span class="p-tag">${t}</span>`).join("")}</div>
          ${p.note ? `<span class="case-note">${p.note}</span>` : ""}
          <div class="case-actions">
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="btn btn-coral btn-sm">Visit Live Site ↗</a>` : ""}
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-teal btn-sm">GitHub Repo ↗</a>` : ""}
          </div>
        </div>
      </article>`).join("");
  };

  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", String(x === b)); });
    render(b.dataset.pf);
  }));
  render("all");
})();
