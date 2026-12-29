(() => {
  const GH_USER = "gokulpillai000";
  const CACHE_KEY = "gk_github_live_v2";
  const TTL_MS = 15 * 60 * 1000;
  const COLORS = {
    JavaScript: "#F4B942", TypeScript: "#0EA5E9", Python: "#0D9488",
    HTML: "#F95738", CSS: "#6366F1", Java: "#EA580C", C: "#475569",
    "Docs / Mixed": "#475569", Other: "#64748B"
  };
  const LIGHT_LANGS = new Set(["JavaScript", "TypeScript", "Python", "HTML"]);
  const CODES = {
    JavaScript: "JS", TypeScript: "TS", Python: "PY",
    HTML: "HT", CSS: "CS", Java: "JV", C: "C",
    "Docs / Mixed": "MX", Other: "OT"
  };

  let state = { tab: "repos", view: "grid", query: "", data: null };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => {
    try {
      const p = new URL(String(u ?? ""));
      return (p.protocol === "https:" || p.protocol === "http:") ? p.href : "";
    } catch { return ""; }
  };
  const safeRepoUrl = (fullName) => {
    const parts = String(fullName ?? "").split("/");
    if (parts.length !== 2 || !parts[0] || !parts[1]) return `https://github.com/${GH_USER}`;
    return `https://github.com/${encodeURIComponent(parts[0])}/${encodeURIComponent(parts[1])}`;
  };
  const rel = (iso) => {
    if (!iso) return "";
    const d = Math.max(0, Date.now() - new Date(iso).getTime());
    const m = Math.floor(d / 60000);
    if (m < 1) return "Just now";
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const days = Math.floor(h / 24);
    if (days < 30) return `${days}d ago`;
    const mo = Math.floor(days / 30);
    return mo < 12 ? `${mo}mo ago` : `${Math.floor(mo / 12)}y ago`;
  };
  const pad2 = (n) => String(n).padStart(2, "0");

  const getCollab = (events) => {
    const map = new Map();
    events.forEach((ev) => {
      const full = ev.repo?.name;
      if (!full || full.toLowerCase().startsWith(`${GH_USER.toLowerCase()}/`)) return;
      const cur = map.get(full) || { full_name: full, count: 0, last_at: ev.created_at, type: ev.type };
      cur.count += 1;
      if (ev.created_at > cur.last_at) { cur.last_at = ev.created_at; cur.type = ev.type; }
      map.set(full, cur);
    });
    return Array.from(map.values()).sort((a, b) => b.last_at.localeCompare(a.last_at));
  };

  const evSummary = (ev) => {
    const repo = String(ev.repo?.name || "");
    const url = safeRepoUrl(repo);
    const p = ev.payload || {};
    if (ev.type === "PushEvent") {
      const rawN = Number(p.size) || (Array.isArray(p.commits) ? p.commits.length : 1);
      const n = Number.isFinite(rawN) && rawN > 0 ? Math.floor(rawN) : 1;
      return { dot: "#0D9488", tag: "PUSH", html: `Pushed ${n} commit${n === 1 ? "" : "s"} to <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    }
    if (ev.type === "CreateEvent") return { dot: "#F4B942", tag: "CREATE", html: `Created ${esc(p.ref_type || "item")} in <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "PullRequestEvent") return { dot: "#0EA5E9", tag: "PR", html: `${esc((p.action || "Updated").replace(/^./, (c) => c.toUpperCase()))} PR on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "IssuesEvent") return { dot: "#F95738", tag: "ISSUE", html: `${esc((p.action || "Updated").replace(/^./, (c) => c.toUpperCase()))} issue on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "WatchEvent") return { dot: "#F4B942", tag: "STAR", html: `Starred <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "ForkEvent") return { dot: "#0EA5E9", tag: "FORK", html: `Forked <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    return { dot: "#64748B", tag: "EVENT", html: `${esc(ev.type.replace("Event", ""))} on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
  };

  const bindMosaicTiles = () => {
    const grid = document.getElementById("mosaicGrid");
    const caption = document.getElementById("mosaicCaption");
    if (!grid || !caption) return;
    const tiles = Array.from(grid.querySelectorAll(".m-tile"));
    const show = (tile) => {
      tiles.forEach((t) => t.classList.toggle("is-active", t === tile));
      const lang = tile.dataset.lang;
      const count = Number(tile.dataset.count) || 0;
      const total = Number(tile.dataset.total) || 1;
      const pct = Math.round((count / total) * 100);
      caption.innerHTML = `<strong>${esc(lang)}</strong> — ${count} of ${total} public repositories (${pct}%).`;
    };
    tiles.forEach((t) => {
      t.addEventListener("mouseenter", () => show(t));
      t.addEventListener("focus", () => show(t));
      t.addEventListener("click", () => {
        show(t);
        const searchEl = document.getElementById("ghSearch");
        if (state.tab === "repos" && searchEl && t.dataset.lang !== "Docs / Mixed") {
          state.query = t.dataset.lang;
          searchEl.value = t.dataset.lang;
          if (state.data) render();
          else {
            const q = state.query.trim().toLowerCase();
            document.querySelectorAll("#ghView .repo-card").forEach((card) => {
              card.hidden = Boolean(q && !card.textContent.toLowerCase().includes(q));
            });
          }
        }
      });
    });
  };

  const renderLangs = (repos) => {
    const grid = document.getElementById("mosaicGrid");
    const legend = document.getElementById("langLegend");
    if (!grid || !legend) return;
    const counts = {};
    repos.forEach((r) => {
      const key = r.language || "Docs / Mixed";
      counts[key] = (counts[key] || 0) + 1;
    });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((s, [, n]) => s + n, 0);
    if (!total) return;

    grid.innerHTML = entries.map(([l, n]) => {
      const col = COLORS[l] || COLORS.Other;
      const code = CODES[l] || l.slice(0, 2).toUpperCase();
      const light = LIGHT_LANGS.has(l) ? "is-light" : "";
      const shortName = l === "Docs / Mixed" ? "Mixed" : l;
      return `<button type="button" class="m-tile ${light}" style="flex:${n};background:${col}" data-lang="${esc(l)}" data-count="${n}" data-total="${total}" aria-label="${esc(l)}: ${n} repositories"><span class="m-tile-code">${esc(code)}</span><span class="m-tile-cnt">${n}</span><span class="m-tile-name">${esc(shortName)}</span></button>`;
    }).join("");

    legend.innerHTML = entries.map(([l, n]) =>
      `<span><i class="gh-dot" style="background:${COLORS[l] || COLORS.Other}"></i>${esc(l === "Docs / Mixed" ? "Mixed" : l)} (${n})</span>`
    ).join("");
    bindMosaicTiles();
  };

  const renderRepos = (list) => {
    if (state.view === "index") {
      return `<div class="repo-index">${list.map((r) => {
        const lang = r.language || "Mixed";
        const col = COLORS[r.language] || COLORS["Docs / Mixed"];
        const home = safeUrl(r.homepage);
        const repoUrl = safeUrl(r.html_url) || safeRepoUrl(r.full_name || `${GH_USER}/${r.name || ""}`);
        return `<div class="repo-row">
          <div class="repo-row-main">
            <div class="repo-row-title">
              <a href="${esc(repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
              <span class="ink-stamp ${r.fork ? "stamp-fork" : "stamp-owned"}">${r.fork ? "Fork" : "Owned"}</span>
            </div>
            <div class="repo-row-desc">${r.description ? esc(r.description) : "Public repository synced automatically from GitHub."}</div>
          </div>
          <span class="repo-row-meta"><i class="gh-dot" style="background:${col}"></i> ${esc(lang)}</span>
          <span class="repo-row-meta">${rel(r.pushed_at)}</span>
          <span class="repo-row-actions">
            <a href="${esc(repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
            ${home ? `<a href="${esc(home)}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ""}
          </span>
        </div>`;
      }).join("")}</div>`;
    }

    return `<div class="repo-specimen-grid">${list.map((r, i) => {
      const lang = r.language || "Mixed";
      const col = COLORS[r.language] || COLORS["Docs / Mixed"];
      const home = safeUrl(r.homepage);
      const repoUrl = safeUrl(r.html_url) || safeRepoUrl(r.full_name || `${GH_USER}/${r.name || ""}`);
      return `<article class="repo-card">
        <div class="repo-card-top">
          <span class="repo-idx">REPO ${pad2(i + 1)}</span>
          <span class="ink-stamp ${r.fork ? "stamp-fork" : "stamp-owned"}">${r.fork ? "Fork" : "Owned"}</span>
        </div>
        <h2 class="repo-card-title"><a href="${esc(repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a></h2>
        <p class="repo-card-desc">${r.description ? esc(r.description) : "Public repository synced automatically from GitHub."}</p>
        <div class="repo-card-foot">
          <span class="repo-card-meta"><i class="gh-dot" style="background:${col}"></i>${esc(lang)} · ${rel(r.pushed_at)}</span>
          <span class="repo-card-actions">
            <a href="${esc(repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
            ${home ? `<a href="${esc(home)}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ""}
          </span>
        </div>
      </article>`;
    }).join("")}</div>`;
  };

  const render = () => {
    const view = document.getElementById("ghView");
    const searchEl = document.getElementById("ghSearch");
    const viewSwitch = document.getElementById("ghViewSwitch");

    searchEl.hidden = state.tab !== "repos";
    viewSwitch.hidden = state.tab === "activity";

    if (!state.data) {
      if (state.tab === "repos") {
        // Keep static cards intact unless user switched tabs while offline
        return;
      }
      view.innerHTML = `<div class="gh-empty">Live GitHub API data isn't loaded right now. Refresh or inspect directly at <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer">github.com/${GH_USER} ↗</a>.</div>`;
      return;
    }

    const { user, repos, events, fetchedAt } = state.data;
    const collab = getCollab(events);

    document.getElementById("statRepos").textContent = user?.public_repos ?? repos.length;
    document.getElementById("statCollab").textContent = collab.length;
    document.getElementById("statEvents").textContent = events.length;
    document.getElementById("statFollowers").textContent = user?.followers ?? 0;
    document.getElementById("syncTime").textContent = `Synced ${rel(fetchedAt)}`;
    const liveState = document.getElementById("liveState");
    if (liveState) liveState.textContent = "Live Synced";
    renderLangs(repos);

    if (state.tab === "repos") {
      const q = state.query.trim().toLowerCase();
      const list = repos.filter((r) => !q || r.name.toLowerCase().includes(q) || (r.language || "").toLowerCase().includes(q) || (r.description || "").toLowerCase().includes(q));
      if (!list.length) {
        view.innerHTML = `<div class="gh-empty">No repositories match "${esc(state.query)}". <button type="button" class="btn btn-outline btn-sm" id="clearSearchBtn" style="margin-left:0.5rem;">Reset</button></div>`;
        const clr = document.getElementById("clearSearchBtn");
        if (clr) clr.addEventListener("click", () => { state.query = ""; searchEl.value = ""; render(); });
        return;
      }
      view.innerHTML = renderRepos(list);
    } else if (state.tab === "collab") {
      if (!collab.length) {
        view.innerHTML = `<div class="gh-empty">No public external/collaborator repository events are currently inside GitHub's latest public events window.<br /><br />Note: private collaborator repositories aren't exposed publicly via the GitHub API.</div>`;
        return;
      }
      if (state.view === "index") {
        view.innerHTML = `<div class="repo-index">${collab.map((c) => {
          const collabUrl = safeRepoUrl(c.full_name);
          return `
          <div class="repo-row">
            <div class="repo-row-main">
              <div class="repo-row-title">
                <a href="${esc(collabUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.full_name)}</a>
                <span class="ink-stamp stamp-collab">Collaborator</span>
              </div>
              <div class="repo-row-desc">${c.count} recent public interaction${c.count === 1 ? "" : "s"} · latest: ${esc(c.type.replace("Event", ""))}</div>
            </div>
            <span class="repo-row-meta">External</span>
            <span class="repo-row-meta">${rel(c.last_at)}</span>
            <span class="repo-row-actions"><a href="${esc(collabUrl)}" target="_blank" rel="noopener noreferrer">Open ↗</a></span>
          </div>`;
        }).join("")}</div>`;
      } else {
        view.innerHTML = `<div class="repo-specimen-grid">${collab.map((c, i) => {
          const collabUrl = safeRepoUrl(c.full_name);
          return `
          <article class="repo-card">
            <div class="repo-card-top"><span class="repo-idx">COLLAB ${pad2(i + 1)}</span><span class="ink-stamp stamp-collab">Collaborator</span></div>
            <h2 class="repo-card-title"><a href="${esc(collabUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.full_name)}</a></h2>
            <p class="repo-card-desc">${c.count} recent public interaction${c.count === 1 ? "" : "s"} · latest: ${esc(c.type.replace("Event", ""))}</p>
            <div class="repo-card-foot"><span class="repo-card-meta">External · ${rel(c.last_at)}</span><span class="repo-card-actions"><a href="${esc(collabUrl)}" target="_blank" rel="noopener noreferrer">Open ↗</a></span></div>
          </article>`;
        }).join("")}</div>`;
      }
    } else {
      if (!events.length) {
        view.innerHTML = `<div class="gh-empty">No recent public events returned right now. <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer">View contribution graph on GitHub ↗</a></div>`;
        return;
      }
      view.innerHTML = `<div class="pulse-stream">${events.slice(0, 20).map((ev) => {
        const s = evSummary(ev);
        return `<div class="gh-event-row" style="--ev-color:${s.dot}"><div class="gh-event-left"><span class="gh-event-tag">${s.tag}</span><span>${s.html}</span></div><span class="repo-row-meta">${rel(ev.created_at)}</span></div>`;
      }).join("")}</div>`;
    }
  };

  const load = async (force = false) => {
    const view = document.getElementById("ghView");
    const syncTime = document.getElementById("syncTime");
    if (!force) {
      try {
        const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
        if (c && Date.now() - c.ts < TTL_MS && c.data) { state.data = c.data; render(); return; }
      } catch { /* ignore */ }
    } else {
      view.innerHTML = `<div class="gh-empty">Syncing live repository count &amp; activity from GitHub…</div>`;
    }
    try {
      const [uRes, rRes, eRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GH_USER}`),
        fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`),
        fetch(`https://api.github.com/users/${GH_USER}/events/public?per_page=30`)
      ]);
      if (!rRes.ok) throw new Error(`HTTP ${rRes.status}`);
      const payload = {
        user: uRes.ok ? await uRes.json() : null,
        repos: await rRes.json(),
        events: eRes.ok ? await eRes.json() : [],
        fetchedAt: new Date().toISOString()
      };
      state.data = payload;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload })); } catch { /* ignore */ }
      render();
    } catch {
      if (force) {
        view.innerHTML = `<div class="gh-empty">Couldn't reach GitHub's public API right now (rate limit or offline). Browse live at <a href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener noreferrer">github.com/${GH_USER} ↗</a>.</div>`;
      } else if (syncTime) {
        syncTime.textContent = "Snapshot: 2026-12-28";
      }
    }
  };

  bindMosaicTiles();
  document.querySelectorAll("[data-gtab]").forEach((btn) => btn.addEventListener("click", () => {
    state.tab = btn.dataset.gtab;
    document.querySelectorAll("[data-gtab]").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
    render();
  }));
  document.querySelectorAll("[data-gview]").forEach((btn) => btn.addEventListener("click", () => {
    state.view = btn.dataset.gview;
    document.querySelectorAll("[data-gview]").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
    render();
  }));
  const ghSearch = document.getElementById("ghSearch");
  if (ghSearch) {
    ghSearch.addEventListener("input", (e) => {
      state.query = e.target.value;
      if (state.data) render();
      else {
        // Progressive local filter on static specimen cards when offline!
        const q = state.query.trim().toLowerCase();
        document.querySelectorAll("#ghView .repo-card").forEach((card) => {
          card.hidden = Boolean(q && !card.textContent.toLowerCase().includes(q));
        });
      }
    });
  }
  const ghRefresh = document.getElementById("ghRefresh");
  if (ghRefresh) ghRefresh.addEventListener("click", () => { load(true); if (window.gkToast) window.gkToast("Refreshing GitHub data…"); });
  load(false);
})();
