(() => {
  const GH_USER = "gokulpillai000";
  const CACHE_KEY = "gk_github_live_v2";
  const TTL_MS = 15 * 60 * 1000;
  const COLORS = {
    JavaScript: "#F4B942", TypeScript: "#0EA5E9", Python: "#0D9488",
    HTML: "#F95738", CSS: "#6366F1", Java: "#EA580C", C: "#475569", Other: "#94A3B8"
  };

  let state = { tab: "repos", query: "", data: null };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => {
    try {
      const p = new URL(String(u ?? ""));
      return (p.protocol === "https:" || p.protocol === "http:") ? p.href : "";
    } catch { return ""; }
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
    const repo = ev.repo?.name || "";
    const url = `https://github.com/${repo}`;
    const p = ev.payload || {};
    if (ev.type === "PushEvent") {
      const n = p.size || (p.commits ? p.commits.length : 1);
      return { dot: "#0D9488", html: `Pushed ${n} commit${n === 1 ? "" : "s"} to <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    }
    if (ev.type === "CreateEvent") return { dot: "#F4B942", html: `Created ${esc(p.ref_type || "item")} in <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "PullRequestEvent") return { dot: "#0EA5E9", html: `${esc((p.action || "Updated").replace(/^./, (c) => c.toUpperCase()))} PR on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "IssuesEvent") return { dot: "#F95738", html: `${esc((p.action || "Updated").replace(/^./, (c) => c.toUpperCase()))} issue on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "WatchEvent") return { dot: "#F4B942", html: `Starred <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    if (ev.type === "ForkEvent") return { dot: "#0EA5E9", html: `Forked <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
    return { dot: "#94A3B8", html: `${esc(ev.type.replace("Event", ""))} on <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>` };
  };

  const renderLangs = (repos) => {
    const box = document.getElementById("langBox");
    const counts = {};
    repos.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((s, [, n]) => s + n, 0);
    if (!total) { box.hidden = true; return; }
    box.hidden = false;
    document.getElementById("langBar").innerHTML = entries.map(([l, n]) =>
      `<div style="width:${((n / total) * 100).toFixed(1)}%;background:${COLORS[l] || COLORS.Other}" title="${esc(l)}: ${n}"></div>`
    ).join("");
    document.getElementById("langLegend").innerHTML = entries.map(([l, n]) =>
      `<span><i class="gh-dot" style="background:${COLORS[l] || COLORS.Other}"></i>${esc(l)} (${n})</span>`
    ).join("");
  };

  const render = () => {
    if (!state.data) return;
    const { user, repos, events, fetchedAt } = state.data;
    const collab = getCollab(events);

    document.getElementById("statRepos").textContent = user?.public_repos ?? repos.length;
    document.getElementById("statCollab").textContent = collab.length;
    document.getElementById("statEvents").textContent = events.length;
    document.getElementById("statFollowers").textContent = user?.followers ?? 0;
    document.getElementById("syncTime").textContent = `Synced ${rel(fetchedAt)}`;
    renderLangs(repos);

    const view = document.getElementById("ghView");
    const searchEl = document.getElementById("ghSearch");
    searchEl.hidden = state.tab !== "repos";

    if (state.tab === "repos") {
      const q = state.query.trim().toLowerCase();
      const list = repos.filter((r) => !q || r.name.toLowerCase().includes(q) || (r.language || "").toLowerCase().includes(q) || (r.description || "").toLowerCase().includes(q));
      if (!list.length) { view.innerHTML = `<div class="gh-empty">No repositories match "${esc(state.query)}".</div>`; return; }
      view.innerHTML = `<div class="repo-index">${list.map((r) => {
        const lang = r.language || "Mixed";
        const col = COLORS[r.language] || COLORS.Other;
        return `<div class="repo-row">
          <div class="repo-row-main">
            <div class="repo-row-title">
              <a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
              <span class="chip ${r.fork ? "chip-amber" : "chip-teal"}">${r.fork ? "Fork" : "Owned"}</span>
            </div>
            <div class="repo-row-desc">${r.description ? esc(r.description) : "Public repository synced automatically from GitHub."}</div>
          </div>
          <span class="repo-row-meta"><i class="gh-dot" style="background:${col}"></i> ${esc(lang)}</span>
          <span class="repo-row-meta">${rel(r.pushed_at)}</span>
          <span class="repo-row-actions">
            <a href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
            ${safeUrl(r.homepage) ? `<a href="${esc(safeUrl(r.homepage))}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ""}
          </span>
        </div>`;
      }).join("")}</div>`;
    } else if (state.tab === "collab") {
      if (!collab.length) {
        view.innerHTML = `<div class="gh-empty">No public external/collaborator repository events are currently inside GitHub's latest public events window.<br /><br />Note: private collaborator repositories aren't exposed publicly via the GitHub API.</div>`;
        return;
      }
      view.innerHTML = `<div class="repo-index">${collab.map((c) => `
        <div class="repo-row">
          <div class="repo-row-main">
            <div class="repo-row-title">
              <a href="https://github.com/${esc(c.full_name)}" target="_blank" rel="noopener noreferrer">${esc(c.full_name)}</a>
              <span class="chip chip-coral">Collaborator</span>
            </div>
            <div class="repo-row-desc">${c.count} recent public interaction${c.count === 1 ? "" : "s"} · latest: ${esc(c.type.replace("Event", ""))}</div>
          </div>
          <span class="repo-row-meta">External</span>
          <span class="repo-row-meta">${rel(c.last_at)}</span>
          <span class="repo-row-actions"><a href="https://github.com/${esc(c.full_name)}" target="_blank" rel="noopener noreferrer">Open ↗</a></span>
        </div>`).join("")}</div>`;
    } else {
      if (!events.length) {
        view.innerHTML = `<div class="gh-empty">No recent public events returned right now. <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener noreferrer">View contribution graph on GitHub ↗</a></div>`;
        return;
      }
      view.innerHTML = `<div class="gh-events-list">${events.slice(0, 20).map((ev) => {
        const s = evSummary(ev);
        return `<div class="gh-event-row"><div class="gh-event-left"><span class="gh-dot" style="background:${s.dot}"></span><span>${s.html}</span></div><span class="repo-row-meta">${rel(ev.created_at)}</span></div>`;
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
        syncTime.textContent = "Showing snapshot (2026-12-28)";
      }
    }
  };

  document.querySelectorAll("[data-gtab]").forEach((btn) => btn.addEventListener("click", () => {
    state.tab = btn.dataset.gtab;
    document.querySelectorAll("[data-gtab]").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
    render();
  }));
  document.getElementById("ghSearch").addEventListener("input", (e) => { state.query = e.target.value; render(); });
  document.getElementById("ghRefresh").addEventListener("click", () => { load(true); if (window.gkToast) window.gkToast("Refreshing GitHub data…"); });
  load(false);
})();
