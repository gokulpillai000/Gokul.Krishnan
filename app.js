(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Verified Data (zero fabricated metrics/links) ---
  const ROLES = [
    "Web Applications",
    "Frontend Craft",
    "Django & REST APIs",
    "AI & Edge Vision",
    "Clean Software"
  ];

  const SKILLS = [
    { name: "Python", cat: "languages", label: "Languages", tier: "handson" },
    { name: "JavaScript", cat: "languages", label: "Languages", tier: "handson" },
    { name: "Java", cat: "languages", label: "Languages", tier: "familiar" },
    { name: "C", cat: "languages", label: "Languages", tier: "familiar" },
    { name: "TypeScript", cat: "languages", label: "Languages", tier: "exploring" },

    { name: "React", cat: "frontend", label: "Frontend", tier: "handson" },
    { name: "HTML5", cat: "frontend", label: "Frontend", tier: "handson" },
    { name: "CSS3", cat: "frontend", label: "Frontend", tier: "handson" },
    { name: "Vite", cat: "frontend", label: "Frontend", tier: "familiar" },
    { name: "React Router", cat: "frontend", label: "Frontend", tier: "familiar" },
    { name: "Framer Motion", cat: "frontend", label: "Frontend", tier: "familiar" },
    { name: "Next.js", cat: "frontend", label: "Frontend", tier: "exploring" },
    { name: "Tailwind CSS", cat: "frontend", label: "Frontend", tier: "exploring" },

    { name: "Django", cat: "backend", label: "Backend & DB", tier: "familiar" },
    { name: "PostgreSQL", cat: "backend", label: "Backend & DB", tier: "familiar" },
    { name: "Supabase", cat: "backend", label: "Backend & DB", tier: "exploring" },

    { name: "YOLOv8", cat: "ai", label: "AI & IoT", tier: "familiar" },
    { name: "ESP32", cat: "ai", label: "AI & IoT", tier: "familiar" },

    { name: "Git", cat: "tools", label: "Tools", tier: "handson" },
    { name: "GitHub", cat: "tools", label: "Tools", tier: "handson" }
  ];

  const TIER_TEXT = {
    handson: "Hands-on",
    familiar: "Familiar",
    exploring: "Exploring"
  };

  const PROJECTS = [
    {
      id: "munroeyathra",
      title: "MunroeYathra",
      category: "web",
      categoryLabel: "Web App · Tourism",
      chipClass: "chip-teal",
      coverClass: "cover-munroe",
      status: "Public Repository",
      short: "Modern responsive tourism website designed to showcase Munroe Island experiences, packages, and inquiries.",
      overview: "A tourism website project built for Munroe Island with React, Vite, Framer Motion, and React Router — focused on clear destination storytelling, package discovery, galleries, and mobile-friendly browsing.",
      highlights: [
        "Built with React 19, Vite, React Router, and Framer Motion transitions",
        "Responsive multi-section layout covering packages, gallery, and booking inquiries",
        "Public repository available on GitHub for code inspection"
      ],
      tags: ["React 19", "Vite", "Framer Motion", "React Router", "CSS", "Vitest"],
      repo: "https://github.com/gokulpillai000/MunroeYathra",
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="118" cy="64" r="34" fill="white"/><path d="M10 120c28-24 56-24 84 0s56 24 84 0" stroke="white" stroke-width="10" stroke-linecap="round"/><path d="M10 148c28-24 56-24 84 0s56 24 84 0" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    },
    {
      id: "oldmangotree",
      title: "Old Mango Tree",
      category: "fullstack",
      categoryLabel: "Full-Stack · Digital Magazine",
      chipClass: "chip-coral",
      coverClass: "cover-omt",
      status: "Public Repository",
      short: "Bilingual (Malayalam & English) digital magazine, curated webzine, and audio/podcast publication platform.",
      overview: "A Next.js 14 & TypeScript editorial publishing platform backed by Supabase, combining long-form journalism, serialized issues, a persistent audio/podcast player, and a custom editorial CMS.",
      highlights: [
        "Editorial reading flow for Malayalam & English essays, criticism, and series",
        "Dedicated audio & podcast section with persistent playback across routes",
        "Custom publishing desk with rich-text editor, WebP upload, and scheduled publishing"
      ],
      tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase"],
      note: "Platform founded by Akhil U Krishnan and Amala Thomas.",
      repo: "https://github.com/gokulpillai000/oldmangotree",
      motif: `<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="42" width="112" height="96" rx="14" stroke="white" stroke-width="10"/><path d="M58 92h14l10-24 16 48 12-30 12 6h14" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "swab",
      title: "SWaB — Smart Waste Bin",
      category: "ai-iot",
      categoryLabel: "AI & IoT · Academic Project",
      chipClass: "chip-amber",
      coverClass: "cover-swab",
      status: "Prototype Project",
      short: "Academic smart waste segregation prototype combining YOLOv8 computer vision with ESP32 hardware control.",
      overview: "SWaB (Smart Waste Bin) explores automated waste classification using computer vision (YOLOv8) paired with an ESP32 microcontroller for physical sorting demonstration.",
      highlights: [
        "Waste classification workflow powered by YOLOv8",
        "Hardware integration concept driven by ESP32",
        "Prototype demonstration built as an academic engineering project"
      ],
      tags: ["Python", "YOLOv8", "ESP32", "Computer Vision", "Hardware"],
      note: "Prototype photos, video link, and source code repository can be linked once shared.",
      repo: null,
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="56" stroke="white" stroke-width="10" stroke-dasharray="22 14"/><path d="M68 92l15 15 30-34" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "keralacure",
      title: "KeralaCure",
      category: "web",
      categoryLabel: "Web Project · Insurance",
      chipClass: "chip-sky",
      coverClass: "cover-kerala",
      status: "Project Overview",
      short: "Health insurance agency website project focused on clear information architecture and approachable presentation.",
      overview: "Website project created for KeralaCure, a health insurance agency — emphasizing clarity, trust, and easy navigation without exposing any confidential client details.",
      highlights: [
        "Structured layout communicating health insurance information simply",
        "Clean responsive design direction tailored for everyday visitors",
        "Kept free of confidential client data or unverified metrics"
      ],
      tags: ["Web Design", "Frontend", "Responsive UI"],
      note: "Screenshots, tech stack specifics, and public links will be added after confirmation.",
      repo: null,
      motif: `<svg viewBox="0 0 180 180" fill="none"><path d="M90 28l52 22v40c0 34-22 54-52 66-30-12-52-32-52-66V50l52-22Z" stroke="white" stroke-width="10" stroke-linejoin="round"/><path d="M90 66v46M67 89h46" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    }
  ];

  const FUN_NOTES = [
    "B.Tech CSE graduate from College of Engineering Perumon (2022–2026).",
    "Sunset kayaking > staring at an infinite loading spinner.",
    "Always curious to try a new stack when a project calls for it.",
    "Enjoy building both visual web apps and hands-on AI/IoT prototypes."
  ];

  // --- DOM Helpers ---
  const scrollProgress = document.getElementById("scrollProgress");
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const rotatingRole = document.getElementById("rotatingRole");
  const skillsGrid = document.getElementById("skillsGrid");
  const projectsGrid = document.getElementById("projectsGrid");
  const toast = document.getElementById("toast");

  // --- Scroll Progress & Active Nav ---
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    let activeId = "";
    for (const sec of sections) {
      if (window.scrollY >= sec.offsetTop - 160) activeId = sec.id;
    }
    navLinks.forEach((l) => {
      l.classList.toggle("active", l.getAttribute("href") === `#${activeId}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // --- Mobile Drawer ---
  menuBtn.addEventListener("click", () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });
  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // --- Rotating Role Badge ---
  if (!prefersReduced && rotatingRole) {
    let idx = 0;
    setInterval(() => {
      rotatingRole.classList.add("swap");
      setTimeout(() => {
        idx = (idx + 1) % ROLES.length;
        rotatingRole.textContent = ROLES[idx];
        rotatingRole.classList.remove("swap");
      }, 240);
    }, 2800);
  }

  // --- Subtle Mouse Parallax on Hero ---
  if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    const parallaxEls = document.querySelectorAll("[data-parallax]");
    document.addEventListener("mousemove", (e) => {
      const cx = e.clientX - window.innerWidth / 2;
      const cy = e.clientY - window.innerHeight / 2;
      parallaxEls.forEach((el) => {
        const f = parseFloat(el.getAttribute("data-parallax")) || 0;
        el.style.transform = `translate(${(cx * f).toFixed(1)}px, ${(cy * f).toFixed(1)}px)`;
      });
    }, { passive: true });
  }

  // --- Reveal on Scroll ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // --- Journey Filter ---
  const journeyBtns = document.querySelectorAll("[data-journey-filter]");
  const journeyItems = document.querySelectorAll("#journeyList .tl-item");
  journeyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.journeyFilter;
      journeyBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      journeyItems.forEach((item) => {
        const kinds = (item.dataset.kind || "").split(" ");
        const show = filter === "all" || kinds.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // --- Skills Render & Filter ---
  const renderSkills = (filter = "all") => {
    const list = filter === "all" ? SKILLS : SKILLS.filter((s) => s.cat === filter);
    skillsGrid.innerHTML = list
      .map(
        (s) => `
      <div class="skill-card">
        <div class="skill-top">
          <span class="skill-name">${s.name}</span>
        </div>
        <span class="skill-cat">${s.label}</span>
        <span class="skill-tier tier-${s.tier}">${TIER_TEXT[s.tier]}</span>
      </div>`
      )
      .join("");
  };
  renderSkills("all");

  const skillBtns = document.querySelectorAll("[data-skill-filter]");
  skillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderSkills(btn.dataset.skillFilter);
    });
  });

  // --- Projects Render & Filter ---
  const renderProjects = (filter = "all") => {
    const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    projectsGrid.innerHTML = list
      .map(
        (p) => `
      <button type="button" class="project-card" data-project-id="${p.id}" aria-label="View details for ${p.title}">
        <div class="project-cover ${p.coverClass}">
          <span class="cover-tag">${p.categoryLabel}</span>
          <span class="cover-title">${p.title}</span>
          <span class="cover-motif" aria-hidden="true">${p.motif}</span>
        </div>
        <div class="project-body">
          <p class="project-sub">${p.short}</p>
          <div class="project-tags">
            ${p.tags.slice(0, 4).map((t) => `<span class="p-tag">${t}</span>`).join("")}
          </div>
          <div class="project-foot">
            <span>${p.status}</span>
            <span class="project-arrow">Open details →</span>
          </div>
        </div>
      </button>`
      )
      .join("");

    projectsGrid.querySelectorAll("[data-project-id]").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId, card));
    });
  };
  renderProjects("all");

  const projectBtns = document.querySelectorAll("[data-project-filter]");
  projectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      projectBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderProjects(btn.dataset.projectFilter);
    });
  });

  // --- Modal Logic ---
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  let lastTrigger = null;

  const openModal = (id, triggerEl) => {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    lastTrigger = triggerEl || document.activeElement;

    const banner = document.getElementById("modalBanner");
    banner.className = `modal-banner ${p.coverClass}`;
    banner.textContent = p.title;

    const cat = document.getElementById("modalCategory");
    cat.className = `chip ${p.chipClass}`;
    cat.textContent = p.categoryLabel;

    document.getElementById("modalStatus").textContent = p.status;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent = p.overview;
    document.getElementById("modalHighlights").innerHTML = p.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");
    document.getElementById("modalTags").innerHTML = p.tags
      .map((t) => `<span class="p-tag">${t}</span>`)
      .join("");

    const noteEl = document.getElementById("modalNote");
    if (p.note) {
      noteEl.textContent = p.note;
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }

    const actions = document.getElementById("modalActions");
    actions.innerHTML = p.repo
      ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-coral btn-sm">View Source on GitHub ↗</a>`
      : `<span class="chip chip-amber">Public link coming soon</span>`;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      if (!mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  // --- Avatar Fun Note Cycle ---
  const avatarBtn = document.getElementById("avatarFunBtn");
  const funNote = document.getElementById("funNote");
  let noteIdx = 0;
  avatarBtn.addEventListener("click", () => {
    funNote.textContent = FUN_NOTES[noteIdx % FUN_NOTES.length];
    noteIdx += 1;
  });

  // --- Copy Email Toast ---
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  document.querySelectorAll(".js-copy-email").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  });
})();
