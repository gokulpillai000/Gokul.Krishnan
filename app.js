(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Kinetic Split Letters for Hero Name ---
  let charIndex = 0;
  document.querySelectorAll("[data-kinetic]").forEach((el) => {
    const text = el.textContent;
    el.innerHTML = "";
    [...text].forEach((ch) => {
      const span = document.createElement("span");
      span.className = "k-char";
      span.style.setProperty("--i", charIndex++);
      span.textContent = ch === " " ? "\u00A0" : ch;
      el.appendChild(span);
    });
  });

  // --- Verified Data ---
  const ROLES = [
    "Web Applications",
    "AI-Assisted Designs",
    "Frontend Craft",
    "Django & REST APIs",
    "AI & Edge Vision"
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
      categoryLabel: "Live Website · Tourism",
      chipClass: "chip-teal",
      coverClass: "cover-munroe",
      status: "Live Site + Public Repo",
      short: "Responsive tourism website showcasing Munroe Island experiences, packages, and inquiries.",
      overview: "A live tourism website built for Munroe Island with React, Vite, Framer Motion, and React Router — focused on vivid destination storytelling, package discovery, galleries, and mobile-friendly browsing.",
      highlights: [
        "Live website deployed at munroeyathra.com",
        "Built with React 19, Vite, React Router, and Framer Motion transitions",
        "Public repository available on GitHub for code inspection"
      ],
      tags: ["React 19", "Vite", "Framer Motion", "React Router", "CSS", "Vitest"],
      live: "https://www.munroeyathra.com",
      repo: "https://github.com/gokulpillai000/MunroeYathra",
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="118" cy="64" r="34" fill="white"/><path d="M10 120c28-24 56-24 84 0s56 24 84 0" stroke="white" stroke-width="10" stroke-linecap="round"/><path d="M10 148c28-24 56-24 84 0s56 24 84 0" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    },
    {
      id: "oldmangotree",
      title: "Old Mango Tree",
      category: "fullstack",
      categoryLabel: "Live Platform · Full-Stack",
      chipClass: "chip-coral",
      coverClass: "cover-omt",
      status: "Live Site + Public Repo",
      short: "Bilingual (Malayalam & English) digital magazine, curated webzine, and audio/podcast platform.",
      overview: "A live Next.js 14 & TypeScript editorial publishing platform backed by Supabase, combining long-form journalism, serialized issues, a persistent audio/podcast player, and a custom editorial CMS.",
      highlights: [
        "Live platform at oldmangotree.com",
        "Editorial reading flow for Malayalam & English essays, criticism, and series",
        "Custom publishing desk with rich-text editor, WebP upload, and scheduled publishing"
      ],
      tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase"],
      note: "Platform founded by Akhil U Krishnan and Amala Thomas.",
      live: "https://www.oldmangotree.com",
      repo: "https://github.com/gokulpillai000/oldmangotree",
      motif: `<svg viewBox="0 0 180 180" fill="none"><rect x="34" y="42" width="112" height="96" rx="14" stroke="white" stroke-width="10"/><path d="M58 92h14l10-24 16 48 12-30 12 6h14" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "lachoosholidays",
      title: "Lachoos Holidays",
      category: "web",
      categoryLabel: "Live Website · Travel",
      chipClass: "chip-amber",
      coverClass: "cover-lachoo",
      status: "Live Site · Private Repo",
      short: "Travel and holiday website built for discovering trips, packages, and easy travel planning.",
      overview: "A live travel & holiday website accessible at lachoosholidays.com, created to present holiday options clearly across desktop and mobile devices.",
      highlights: [
        "Live website deployed at lachoosholidays.com",
        "Designed for smooth, responsive browsing of travel offerings",
        "Source repository is private — live site linked below"
      ],
      tags: ["Web Design", "Responsive UI", "Travel & Tourism"],
      note: "Repository is private, so source code isn't publicly visible — hope you understand!",
      live: "https://www.lachoosholidays.com",
      repo: null,
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="54" stroke="white" stroke-width="9"/><path d="M36 90h108M90 36c-22 24-22 84 0 108M90 36c22 24 22 84 0 108" stroke="white" stroke-width="8"/></svg>`
    },
    {
      id: "keralacure",
      title: "KeralaCure",
      category: "web",
      categoryLabel: "Live Website · Insurance",
      chipClass: "chip-sky",
      coverClass: "cover-kerala",
      status: "Live Site · Private Repo",
      short: "Health insurance agency website focused on clear information architecture and approachable presentation.",
      overview: "A live website created for KeralaCure, a health insurance agency — emphasizing clarity, trust, and easy navigation without exposing any confidential client details.",
      highlights: [
        "Live website deployed at keralacure.com",
        "Structured layout communicating health insurance information simply",
        "Kept free of confidential client data or unverified metrics"
      ],
      tags: ["Web Design", "Frontend", "Responsive UI"],
      note: "Repository is private (client work), so source code isn't publicly visible — hope you understand!",
      live: "https://www.keralacure.com",
      repo: null,
      motif: `<svg viewBox="0 0 180 180" fill="none"><path d="M90 28l52 22v40c0 34-22 54-52 66-30-12-52-32-52-66V50l52-22Z" stroke="white" stroke-width="10" stroke-linejoin="round"/><path d="M90 66v46M67 89h46" stroke="white" stroke-width="10" stroke-linecap="round"/></svg>`
    },
    {
      id: "swab",
      title: "SWaB — Smart Waste Bin",
      category: "ai-iot",
      categoryLabel: "AI & IoT · Academic Project",
      chipClass: "chip-teal",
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
      note: "Prototype photos and demo video link can be added once ready.",
      live: null,
      repo: null,
      motif: `<svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="56" stroke="white" stroke-width="10" stroke-dasharray="22 14"/><path d="M68 92l15 15 30-34" stroke="white" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ];

  const FUN_NOTES = [
    "Lives in Kollam, Kerala — studied at Sasthamcotta & Perumon.",
    "Not just using AI — using it to explore challenges, trends, and learn faster.",
    "Sunset kayaking > staring at an infinite loading spinner.",
    "Wants to grow inside a team with good guidance and steady self-learning."
  ];

  const scrollProgress = document.getElementById("scrollProgress");
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const rotatingRole = document.getElementById("rotatingRole");
  const skillsGrid = document.getElementById("skillsGrid");
  const projectsGrid = document.getElementById("projectsGrid");
  const toast = document.getElementById("toast");

  // --- Scroll Progress & Scroll-Spy ---
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    let activeId = "";
    for (const sec of sections) {
      if (window.scrollY >= sec.offsetTop - 160) activeId = sec.id;
    }
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${activeId}`));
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
    }, 2700);
  }

  // --- Parallax, 3D Portrait Tilt & Magnetic Buttons ---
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

    const stage = document.getElementById("portraitTilt");
    if (stage) {
      stage.addEventListener("mousemove", (e) => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `perspective(900px) rotateY(${(px * 8).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg)`;
      });
      stage.addEventListener("mouseleave", () => { stage.style.transform = ""; });
    }

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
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
        item.classList.toggle("is-hidden", filter !== "all" && !kinds.includes(filter));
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
        <span class="skill-name">${s.name}</span>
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
    document.getElementById("modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="p-tag">${t}</span>`).join("");

    const noteEl = document.getElementById("modalNote");
    if (p.note) {
      noteEl.textContent = p.note;
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }

    const actions = [];
    if (p.live) {
      actions.push(`<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="btn btn-coral btn-sm">Visit Live Site ↗</a>`);
    }
    if (p.repo) {
      actions.push(`<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-teal btn-sm">View Source on GitHub ↗</a>`);
    } else if (p.live) {
      actions.push(`<span class="chip chip-amber">Source repo is private</span>`);
    } else {
      actions.push(`<span class="chip chip-amber">Links coming soon</span>`);
    }
    document.getElementById("modalActions").innerHTML = actions.join("");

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
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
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
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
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

  // --- Live GitHub Repositories & Activity (Official Public REST API) ---
  const GH_USER = "gokulpillai000";
  const GH_CACHE_KEY = "gk_github_live_v1";
  const GH_TTL_MS = 15 * 60 * 1000;
  const LANG_COLORS = {
    JavaScript: "#F4B942",
    TypeScript: "#0EA5E9",
    Python: "#0D9488",
    HTML: "#F95738",
    CSS: "#6366F1",
    Java: "#EA580C",
    C: "#475569",
    Other: "#94A3B8"
  };

  let ghState = {
    tab: "repos",
    lang: "All",
    query: "",
    data: null
  };

  const relTime = (iso) => {
    if (!iso) return "";
    const diff = Math.max(0, Date.now() - new Date(iso).getTime());
    const min = Math.floor(diff / 60000);
    if (min < 1) return "Just now";
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const day = Math.floor(hr / 24);
    if (day < 30) return `${day}d ago`;
    const mo = Math.floor(day / 30);
    if (mo < 12) return `${mo}mo ago`;
    return `${Math.floor(mo / 12)}y ago`;
  };

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const eventSummary = (ev) => {
    const repo = ev.repo?.name || "";
    const url = `https://github.com/${repo}`;
    const p = ev.payload || {};
    switch (ev.type) {
      case "PushEvent": {
        const n = p.size || (p.commits ? p.commits.length : 1);
        return { dot: "#0D9488", text: `Pushed ${n} commit${n === 1 ? "" : "s"} to <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      }
      case "CreateEvent":
        return { dot: "#F4B942", text: `Created ${esc(p.ref_type || "item")} ${p.ref ? `<code>${esc(p.ref)}</code> in ` : ""}<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      case "PullRequestEvent":
        return { dot: "#0EA5E9", text: `${esc((p.action || "updated").replace(/^./, (m) => m.toUpperCase()))} PR in <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      case "IssuesEvent":
        return { dot: "#F95738", text: `${esc((p.action || "updated").replace(/^./, (m) => m.toUpperCase()))} issue in <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      case "IssueCommentEvent":
        return { dot: "#F95738", text: `Commented on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      case "WatchEvent":
        return { dot: "#F4B942", text: `Starred <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      case "ForkEvent":
        return { dot: "#0EA5E9", text: `Forked <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
      default:
        return { dot: "#94A3B8", text: `Activity (${esc(ev.type.replace("Event", ""))}) on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    }
  };

  const getCollabRepos = (events) => {
    const map = new Map();
    events.forEach((ev) => {
      const full = ev.repo?.name;
      if (!full || full.toLowerCase().startsWith(`${GH_USER.toLowerCase()}/`)) return;
      if (!map.has(full)) {
        map.set(full, { full_name: full, count: 0, last_at: ev.created_at, last_type: ev.type });
      }
      const item = map.get(full);
      item.count += 1;
      if (ev.created_at > item.last_at) {
        item.last_at = ev.created_at;
        item.last_type = ev.type;
      }
    });
    return Array.from(map.values()).sort((a, b) => b.last_at.localeCompare(a.last_at));
  };

  const renderGhLangBar = (repos) => {
    const wrap = document.getElementById("ghLangWrap");
    const bar = document.getElementById("ghLangBar");
    const legend = document.getElementById("ghLangLegend");
    const counts = {};
    repos.forEach((r) => {
      if (!r.language) return;
      counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, n]) => sum + n, 0);
    if (!total) { wrap.hidden = true; return; }
    wrap.hidden = false;
    bar.innerHTML = entries
      .map(([lang, n]) => `<div class="gh-lang-seg" style="width:${((n / total) * 100).toFixed(1)}%;background:${LANG_COLORS[lang] || LANG_COLORS.Other}" title="${esc(lang)}: ${n} repo${n === 1 ? "" : "s"}"></div>`)
      .join("");
    legend.innerHTML = entries
      .map(([lang, n]) => `<span><i class="gh-lang-dot" style="background:${LANG_COLORS[lang] || LANG_COLORS.Other}"></i>${esc(lang)} (${n})</span>`)
      .join("");
  };

  const renderGhLangPills = (repos) => {
    const box = document.getElementById("ghLangFilters");
    if (ghState.tab !== "repos") { box.innerHTML = ""; return; }
    const langs = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];
    box.innerHTML = langs
      .map((l) => `<button type="button" class="gh-lang-pill ${ghState.lang === l ? "active" : ""}" data-gh-lang="${esc(l)}">${esc(l)}</button>`)
      .join("");
    box.querySelectorAll("[data-gh-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ghState.lang = btn.dataset.ghLang;
        renderGhView();
      });
    });
  };

  const renderGhView = () => {
    const content = document.getElementById("ghContent");
    const searchWrap = document.getElementById("ghSearchWrap");
    if (!ghState.data) return;

    const { user, repos, events, fetchedAt } = ghState.data;
    const collab = getCollabRepos(events);

    document.getElementById("ghStatRepos").textContent = user?.public_repos ?? repos.length;
    document.getElementById("ghStatCollab").textContent = collab.length;
    document.getElementById("ghStatEvents").textContent = events.length;
    document.getElementById("ghStatFollowers").textContent = user?.followers ?? 0;
    document.getElementById("ghUpdatedAt").textContent = `Synced ${relTime(fetchedAt)}`;

    renderGhLangBar(repos);
    renderGhLangPills(repos);
    searchWrap.hidden = ghState.tab !== "repos";

    if (ghState.tab === "repos") {
      const q = ghState.query.trim().toLowerCase();
      const list = repos.filter((r) => {
        const matchLang = ghState.lang === "All" || r.language === ghState.lang;
        const matchQ = !q || r.name.toLowerCase().includes(q) || (r.description || "").toLowerCase().includes(q) || (r.language || "").toLowerCase().includes(q);
        return matchLang && matchQ;
      });
      if (!list.length) {
        content.innerHTML = `<div class="gh-empty">No matching public repositories found.</div>`;
        return;
      }
      content.innerHTML = `<div class="gh-repo-grid">${list
        .map((r) => {
          const lang = r.language || "Mixed";
          const color = LANG_COLORS[r.language] || LANG_COLORS.Other;
          return `
          <article class="gh-repo-card">
            <div class="gh-repo-top">
              <a class="gh-repo-name" href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
              <span class="gh-repo-badge">${r.fork ? "Fork" : "Public"}</span>
            </div>
            <p class="gh-repo-desc">${r.description ? esc(r.description) : "Repository synced live from GitHub."}</p>
            <div class="gh-repo-meta">
              <span><i class="gh-lang-dot" style="background:${color}"></i>${esc(lang)}</span>
              <span>★ ${r.stargazers_count || 0}</span>
              <span>⑂ ${r.forks_count || 0}</span>
              <span>${relTime(r.pushed_at)}</span>
            </div>
            <div class="gh-repo-links">
              <a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
              ${r.homepage ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener noreferrer">Live Site ↗</a>` : ""}
            </div>
          </article>`;
        })
        .join("")}</div>`;
    } else if (ghState.tab === "collab") {
      if (!collab.length) {
        content.innerHTML = `<div class="gh-empty">No public external/collaborator repository activity in the latest GitHub public events window. When you push, open a PR, or interact with a public collaborator repo, it appears here automatically.<br /><br /><a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer">View GitHub profile ↗</a></div>`;
        return;
      }
      content.innerHTML = `<div class="gh-repo-grid">${collab
        .map(
          (c) => `
        <article class="gh-repo-card">
          <div class="gh-repo-top">
            <a class="gh-repo-name" href="https://github.com/${esc(c.full_name)}" target="_blank" rel="noopener noreferrer">${esc(c.full_name)}</a>
            <span class="gh-repo-badge badge-ext">Collab / External</span>
          </div>
          <p class="gh-repo-desc">${c.count} recent public interaction${c.count === 1 ? "" : "s"} (latest: ${esc(c.last_type.replace("Event", ""))}).</p>
          <div class="gh-repo-meta"><span>Last active ${relTime(c.last_at)}</span></div>
          <div class="gh-repo-links"><a href="https://github.com/${esc(c.full_name)}" target="_blank" rel="noopener noreferrer">Open repo ↗</a></div>
        </article>`
        )
        .join("")}</div>`;
    } else {
      if (!events.length) {
        content.innerHTML = `<div class="gh-empty">No recent public events returned by GitHub right now. <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer">View full contribution graph on GitHub ↗</a></div>`;
        return;
      }
      content.innerHTML = `<div class="gh-events-list">${events
        .slice(0, 15)
        .map((ev) => {
          const s = eventSummary(ev);
          return `<div class="gh-event-row"><div class="gh-event-left"><span class="gh-ev-dot" style="background:${s.dot}"></span><span class="gh-event-text">${s.text}</span></div><span class="gh-event-time">${relTime(ev.created_at)}</span></div>`;
        })
        .join("")}</div>`;
    }
  };

  const loadGitHubData = async (force = false) => {
    const content = document.getElementById("ghContent");
    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(GH_CACHE_KEY) || "null");
        if (cached && Date.now() - cached.ts < GH_TTL_MS && cached.data) {
          ghState.data = cached.data;
          renderGhView();
          return;
        }
      } catch { /* ignore storage errors */ }
    }
    content.innerHTML = `<div class="gh-loading">Syncing live public repositories &amp; activity from GitHub…</div>`;
    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GH_USER}`),
        fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`),
        fetch(`https://api.github.com/users/${GH_USER}/events/public?per_page=30`)
      ]);
      if (!reposRes.ok) throw new Error(`HTTP ${reposRes.status}`);
      const user = userRes.ok ? await userRes.json() : null;
      const repos = await reposRes.json();
      const events = eventsRes.ok ? await eventsRes.json() : [];
      const payload = { user, repos, events, fetchedAt: new Date().toISOString() };
      ghState.data = payload;
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload }));
      } catch { /* ignore quota */ }
      renderGhView();
    } catch {
      content.innerHTML = `<div class="gh-empty">Live GitHub feed couldn't load right now (rate limit or offline). You can still browse everything directly at <a href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener noreferrer">github.com/${GH_USER} ↗</a>.</div>`;
    }
  };

  document.querySelectorAll("[data-gh-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ghState.tab = btn.dataset.ghTab;
      document.querySelectorAll("[data-gh-tab]").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderGhView();
    });
  });

  const ghSearch = document.getElementById("ghSearchInput");
  if (ghSearch) {
    ghSearch.addEventListener("input", () => {
      ghState.query = ghSearch.value;
      renderGhView();
    });
  }

  const ghRefresh = document.getElementById("ghRefreshBtn");
  if (ghRefresh) {
    ghRefresh.addEventListener("click", () => {
      loadGitHubData(true);
      showToast("Refreshing GitHub data…");
    });
  }

  loadGitHubData(false);

  // --- Live Style Studio Customizer ---
  const STUDIO_KEY = "gk_theme_studio_v1";
  const STUDIO_DEFAULTS = {
    palette: "sunset",
    bg: "ivory",
    font: "studio",
    style: "soft",
    radius: "round",
    motion: "on"
  };
  const OPTIONS = {
    palette: ["sunset", "aurora", "citrus", "forest", "lavender"],
    bg: ["ivory", "snow", "peach", "mint", "dark"],
    font: ["studio", "modern", "editorial", "mono"],
    style: ["soft", "brutal", "minimal", "glass"],
    radius: ["round", "sharp"],
    motion: ["on", "calm"]
  };

  const root = document.documentElement;
  const studioPanel = document.getElementById("studioPanel");
  const studioFab = document.getElementById("studioFab");
  const studioNavBtn = document.getElementById("studioNavBtn");
  const studioClose = document.getElementById("studioClose");

  let studio = { ...STUDIO_DEFAULTS };
  try {
    const saved = JSON.parse(localStorage.getItem(STUDIO_KEY) || "null");
    if (saved) studio = { ...STUDIO_DEFAULTS, ...saved };
  } catch { /* ignore */ }

  const applyStudio = (save = true) => {
    root.dataset.palette = studio.palette;
    root.dataset.bg = studio.bg;
    root.dataset.font = studio.font;
    root.dataset.style = studio.style;
    root.dataset.radius = studio.radius;
    root.dataset.motion = studio.motion;

    document.querySelectorAll("[data-set-palette]").forEach((b) => b.classList.toggle("active", b.dataset.setPalette === studio.palette));
    document.querySelectorAll("[data-set-bg]").forEach((b) => b.classList.toggle("active", b.dataset.setBg === studio.bg));
    document.querySelectorAll("[data-set-font]").forEach((b) => b.classList.toggle("active", b.dataset.setFont === studio.font));
    document.querySelectorAll("[data-set-style]").forEach((b) => b.classList.toggle("active", b.dataset.setStyle === studio.style));
    document.querySelectorAll("[data-set-radius]").forEach((b) => b.classList.toggle("active", b.dataset.setRadius === studio.radius));
    document.querySelectorAll("[data-set-motion]").forEach((b) => b.classList.toggle("active", b.dataset.setMotion === studio.motion));

    if (save) {
      try { localStorage.setItem(STUDIO_KEY, JSON.stringify(studio)); } catch { /* ignore */ }
    }
  };
  applyStudio(false);

  const toggleStudio = (forceState) => {
    const open = typeof forceState === "boolean" ? forceState : studioPanel.hidden;
    studioPanel.hidden = !open;
    studioFab.setAttribute("aria-expanded", String(open));
    if (studioNavBtn) studioNavBtn.setAttribute("aria-expanded", String(open));
  };

  studioFab.addEventListener("click", () => toggleStudio());
  if (studioNavBtn) studioNavBtn.addEventListener("click", () => toggleStudio());
  studioClose.addEventListener("click", () => toggleStudio(false));

  document.addEventListener("click", (e) => {
    if (studioPanel.hidden) return;
    if (studioPanel.contains(e.target) || studioFab.contains(e.target) || (studioNavBtn && studioNavBtn.contains(e.target))) return;
    toggleStudio(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !studioPanel.hidden) toggleStudio(false);
  });

  const bindAttr = (selector, prop, dataKey) => {
    document.querySelectorAll(selector).forEach((btn) => {
      btn.addEventListener("click", () => {
        studio[prop] = btn.dataset[dataKey];
        applyStudio(true);
      });
    });
  };
  bindAttr("[data-set-palette]", "palette", "setPalette");
  bindAttr("[data-set-bg]", "bg", "setBg");
  bindAttr("[data-set-font]", "font", "setFont");
  bindAttr("[data-set-style]", "style", "setStyle");
  bindAttr("[data-set-radius]", "radius", "setRadius");
  bindAttr("[data-set-motion]", "motion", "setMotion");

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  document.getElementById("studioShuffle").addEventListener("click", () => {
    studio = {
      palette: pick(OPTIONS.palette),
      bg: pick(OPTIONS.bg),
      font: pick(OPTIONS.font),
      style: pick(OPTIONS.style),
      radius: pick(OPTIONS.radius),
      motion: "on"
    };
    applyStudio(true);
    showToast(`Applied ${studio.palette} · ${studio.bg} · ${studio.style}`);
  });

  document.getElementById("studioReset").addEventListener("click", () => {
    studio = { ...STUDIO_DEFAULTS };
    applyStudio(true);
    showToast("Reset to Sunset Coral default");
  });
})();
