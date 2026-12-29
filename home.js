(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Kinetic split letters on Hero Name + Funny Click-to-Collapse & Auto-Rebuild!
  let ci = 0;
  document.querySelectorAll("[data-kinetic]").forEach((el) => {
    const text = el.textContent;
    el.innerHTML = "";
    [...text].forEach((ch) => {
      const s = document.createElement("span");
      s.className = "k-char";
      s.style.setProperty("--i", ci++);
      s.textContent = ch === " " ? "\u00A0" : ch;
      el.appendChild(s);
    });
  });

  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle && !prefersReduced) {
    let busy = false;
    const triggerCollapse = () => {
      if (busy) return;
      busy = true;
      const chars = Array.from(heroTitle.querySelectorAll(".k-char, .name-dot"));
      const underline = heroTitle.querySelector(".name-underline");

      // Assign hilarious randomized gravity scatter per letter!
      const isNarrow = window.innerWidth <= 720;
      const xSpread = isNarrow ? 70 : 140;
      chars.forEach((c, idx) => {
        const inFirstLine = c.closest(".name-line-accent") === null;
        const rx = (Math.random() - 0.5) * xSpread;
        const ry = (inFirstLine ? 235 : 180) + Math.random() * 110;
        const rot = (Math.random() - 0.5) * 155;
        const dly = Math.random() * 0.14 + (idx % 2) * 0.02;
        c.style.setProperty("--fx", `${rx.toFixed(0)}px`);
        c.style.setProperty("--fy", `${ry.toFixed(0)}px`);
        c.style.setProperty("--fr", `${rot.toFixed(0)}deg`);
        c.style.setProperty("--fd", `${dly.toFixed(2)}s`);
      });

      chars.forEach((c, n) => c.style.setProperty("--n", n));
      heroTitle.classList.add("is-falling");
      if (underline) underline.classList.add("line-fallen");

      // Rest in the pile, then each letter flies back and clicks into place, left to right
      setTimeout(() => {
        heroTitle.classList.remove("is-falling");
        heroTitle.classList.add("is-rebuilding");
        if (underline) underline.classList.remove("line-fallen");
      }, 1250);
      setTimeout(() => {
        heroTitle.classList.add("is-settled"); // keeps the page-load entrance from replaying
        heroTitle.classList.remove("is-rebuilding");
        busy = false;
      }, 1250 + chars.length * 55 + 1000);
    };

    heroTitle.addEventListener("click", triggerCollapse);
    heroTitle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerCollapse();
      }
    });
  }

  // Rotating hero role tag
  const ROLES = ["Web Applications", "AI-Assisted Designs", "Frontend Craft", "Django & REST APIs", "AI & Edge Vision"];
  const roleEl = document.getElementById("rotatingRole");
  if (roleEl && !prefersReduced) {
    let ri = 0;
    setInterval(() => {
      roleEl.classList.add("swap");
      setTimeout(() => {
        ri = (ri + 1) % ROLES.length;
        roleEl.textContent = ROLES[ri];
        roleEl.classList.remove("swap");
      }, 240);
    }, 2700);
  }

  // Subtle parallax & portrait tilt
  if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    const pEls = document.querySelectorAll("[data-parallax]");
    let cx = 0, cy = 0, moveQueued = false;
    const drift = () => {
      moveQueued = false;
      pEls.forEach((el) => {
        const f = parseFloat(el.getAttribute("data-parallax")) || 0;
        el.style.transform = `translate(${(cx * f).toFixed(1)}px, ${(cy * f).toFixed(1)}px)`;
      });
    };
    document.addEventListener("mousemove", (e) => {
      cx = e.clientX - window.innerWidth / 2;
      cy = e.clientY - window.innerHeight / 2;
      if (!moveQueued) { moveQueued = true; requestAnimationFrame(drift); }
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
  }

  // Pause the marquee while it is off-screen; browsers otherwise run it on the main thread
  const marquee = document.querySelector(".dual-marquee");
  if (marquee) {
    new IntersectionObserver(([e]) => marquee.classList.toggle("is-offscreen", !e.isIntersecting), { rootMargin: "120px 0px" }).observe(marquee);
  }

  // About Me — Rotating 4-Photo Deck (auto-rotates, pauses on hover, click or dot to flip!)
  const deck = document.getElementById("aboutDeck");
  if (deck) {
    const cards = Array.from(deck.querySelectorAll(".deck-card"));
    const dots = Array.from(document.querySelectorAll(".deck-dot"));
    let front = 0;
    let paused = false;

    const renderDeck = () => {
      cards.forEach((card, i) => {
        const pos = (i - front + cards.length) % cards.length;
        card.setAttribute("data-pos", String(pos));
      });
      dots.forEach((d, i) => d.classList.toggle("active", i === front));
    };
    const nextPhoto = () => {
      front = (front + 1) % cards.length;
      renderDeck();
    };

    deck.addEventListener("click", nextPhoto);
    deck.addEventListener("mouseenter", () => { paused = true; });
    deck.addEventListener("mouseleave", () => { paused = false; });
    dots.forEach((d) => d.addEventListener("click", () => {
      front = Number(d.dataset.deckIdx);
      renderDeck();
    }));

    if (!prefersReduced) {
      setInterval(() => { if (!paused) nextPhoto(); }, 3400);
    }
    renderDeck();
  }

  // Redesigned Interactive Skills Stage (Domain Index + Constellation Pills + Live Readout)
  const SKILLS = [
    { name: "Python", domain: "languages", tier: "handson", sz: "lg", note: "Used across Django, scripting, LeetCode & YOLOv8 workflows." },
    { name: "JavaScript", domain: "languages", tier: "handson", sz: "lg", note: "Core language powering React interfaces and interactive web apps." },
    { name: "Java", domain: "languages", tier: "familiar", sz: "md", note: "Object-oriented programming fundamentals and coursework." },
    { name: "C", domain: "languages", tier: "familiar", sz: "md", note: "Programming fundamentals and logic building." },
    { name: "TypeScript", domain: "languages", tier: "exploring", sz: "md", note: "Exploring typed web development through newer repos." },

    { name: "React", domain: "frontend", tier: "handson", sz: "lg", note: "Component-based UIs used in MunroeYathra & web projects." },
    { name: "HTML5", domain: "frontend", tier: "handson", sz: "lg", note: "Semantic markup, accessibility, and SEO structure." },
    { name: "CSS3", domain: "frontend", tier: "handson", sz: "lg", note: "Responsive layouts, custom properties, motion & themes." },
    { name: "Vite", domain: "frontend", tier: "familiar", sz: "md", note: "Fast frontend bundling and dev server setup." },
    { name: "React Router", domain: "frontend", tier: "familiar", sz: "sm", note: "Client-side routing in multi-view React projects." },
    { name: "Framer Motion", domain: "frontend", tier: "familiar", sz: "sm", note: "Declarative motion and transitions in React apps." },
    { name: "Next.js", domain: "frontend", tier: "exploring", sz: "md", note: "Exploring App Router & full-stack editorial platforms." },
    { name: "Tailwind CSS", domain: "frontend", tier: "exploring", sz: "sm", note: "Utility-first styling explored in recent repositories." },

    { name: "Django", domain: "backend", tier: "familiar", sz: "lg", note: "Python web framework for structured backends & APIs." },
    { name: "PostgreSQL", domain: "backend", tier: "familiar", sz: "lg", note: "Relational schema modeling and SQL queries." },
    { name: "Supabase", domain: "backend", tier: "exploring", sz: "md", note: "Backend-as-a-service & storage explored in Old Mango Tree." },

    { name: "YOLOv8", domain: "ai", tier: "familiar", sz: "lg", note: "Computer vision object detection used in the SWaB prototype." },
    { name: "ESP32", domain: "ai", tier: "familiar", sz: "lg", note: "Microcontroller hardware integration for smart waste sorting." },

    { name: "Git", domain: "tools", tier: "handson", sz: "lg", note: "Daily version control and branching workflow." },
    { name: "GitHub", domain: "tools", tier: "handson", sz: "lg", note: "Collaboration, Pages hosting, Actions automation & repos." }
  ];

  const DOMAINS = [
    { id: "all", num: "00", label: "All Capabilities" },
    { id: "languages", num: "01", label: "Languages" },
    { id: "frontend", num: "02", label: "Frontend" },
    { id: "backend", num: "03", label: "Backend & DB" },
    { id: "ai", num: "04", label: "AI & IoT" },
    { id: "tools", num: "05", label: "Tools" }
  ];

  const TIER_META = {
    handson: { label: "Hands-on", chip: "chip-teal" },
    familiar: { label: "Familiar", chip: "chip-amber" },
    exploring: { label: "Exploring", chip: "chip-coral" }
  };

  const domainList = document.getElementById("domainList");
  const cloud = document.getElementById("constellationCloud");
  const readout = document.getElementById("skillReadout");
  let activeDomain = "all";

  const renderDomainIndex = () => {
    domainList.innerHTML = DOMAINS.map((d) => {
      const count = d.id === "all" ? SKILLS.length : SKILLS.filter((s) => s.domain === d.id).length;
      return `<button type="button" class="domain-row ${activeDomain === d.id ? "active" : ""}" role="tab" aria-selected="${activeDomain === d.id}" data-dom="${d.id}">
        <span class="domain-left"><span class="domain-num">${d.num}</span><span class="domain-name">${d.label}</span></span>
        <span class="domain-count">${count}</span>
      </button>`;
    }).join("");
    domainList.querySelectorAll("[data-dom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDomain = btn.dataset.dom;
        renderDomainIndex();
        renderCloud();
      });
    });
  };

  const showSkillInfo = (s) => {
    const tm = TIER_META[s.tier];
    readout.innerHTML = `<span class="readout-text"><strong>${s.name}</strong> — ${s.note}</span><span class="chip ${tm.chip}">${tm.label}</span>`;
  };

  const renderCloud = () => {
    const list = activeDomain === "all" ? SKILLS : SKILLS.filter((s) => s.domain === activeDomain);
    cloud.innerHTML = list.map((s) => `<button type="button" class="s-pill sz-${s.sz} t-${s.tier}" data-skill="${s.name}">${s.name}</button>`).join("");
    cloud.querySelectorAll("[data-skill]").forEach((pill) => {
      const s = SKILLS.find((x) => x.name === pill.dataset.skill);
      pill.addEventListener("mouseenter", () => showSkillInfo(s));
      pill.addEventListener("click", () => {
        cloud.querySelectorAll(".s-pill").forEach((p) => p.classList.remove("selected"));
        pill.classList.add("selected");
        showSkillInfo(s);
      });
    });
    if (list.length) showSkillInfo(list[0]);
  };

  if (domainList && cloud && readout) {
    renderDomainIndex();
    renderCloud();
  }
})();
