(() => {
  const ICONS = {
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    "cloud-rain": '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6M8 14v6M12 16v6"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>'
  };

  const state = { portfolio: null, github: null, category: "Semua", query: "" };
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const iconSvg = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.globe}</svg>`;

  const showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2400);
  };

  const setupTheme = () => {
    const saved = localStorage.getItem("portfolio-theme");
    const initial = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = initial;
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("portfolio-theme", next);
    });
  };

  const setupNav = () => {
    const btn = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");
    if (!btn || !menu) return;
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }));
  };

  const renderMedia = (p, cls) => {
    const img = p.image_url ? `<img src="${esc(p.image_url)}" alt="${esc(p.title)}" loading="lazy" />` : "";
    return `
      <div class="media-wrap media-${esc(p.theme || "ocean")} ${cls}">
        ${img}
        <div class="media-top"><span class="media-chip">${esc(p.category)}</span><span class="media-chip">${esc(p.period)}</span></div>
        <div class="media-bottom"><span class="media-icon">${iconSvg(p.icon, 22)}</span><span class="media-chip">${esc((p.datasets && p.datasets[0]) || "Dataset")}</span></div>
      </div>`;
  };

  const closeModal = () => {
    const modal = document.getElementById("projectModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  const openModal = (p) => {
    const modal = document.getElementById("projectModal");
    const body = document.getElementById("modalBody");
    if (!modal || !body || !p) return;
    const linksHtml = (p.links || []).map((l) => `<a class="btn btn-sm btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
    const highlights = (p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("");
    const tags = [...(p.datasets || []), ...(p.stack || [])].map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    body.innerHTML = `
      ${renderMedia(p, "modal-media")}
      <div class="modal-body-inner">
        <div class="project-meta"><span>${esc(p.category)}</span><span>${esc(p.period)}</span></div>
        <h3 id="modalTitle">${esc(p.title)}</h3>
        <p class="project-desc">${esc(p.summary)}</p>
        ${highlights ? `<ul class="modal-list">${highlights}</ul>` : ""}
        <div class="tag-row">${tags}</div>
        <div class="project-footer">${linksHtml}<button type="button" class="btn btn-sm btn-secondary" data-close-modal>Tutup</button></div>
      </div>`;
    body.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const renderProjects = () => {
    const all = state.portfolio?.projects || [];
    const q = state.query.trim().toLowerCase();
    const filtered = all.filter((p) => {
      const catOk = state.category === "Semua" || p.category === state.category;
      const hay = `${p.title} ${p.summary} ${p.category} ${(p.stack || []).join(" ")} ${(p.datasets || []).join(" ")}`.toLowerCase();
      return catOk && (!q || hay.includes(q));
    });

    const countEl = document.getElementById("projectsCount");
    if (countEl) countEl.textContent = `Menampilkan ${filtered.length} dari ${all.length} proyek`;

    const featWrap = document.getElementById("projectsFeatured");
    const grid = document.getElementById("projectsGrid");
    if (!featWrap || !grid) return;

    const featured = state.category === "Semua" && !q ? filtered.find((p) => p.featured) : null;
    const rest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;
    grid.classList.toggle("projects-grid-2", rest.length <= 2 && rest.length > 0);

    const actionBtns = (p) => {
      const ext = (p.links || []).map((l) => `<a class="btn btn-sm btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
      return `${ext}<button type="button" class="btn btn-sm btn-secondary" data-detail="${esc(p.id)}">Detail</button>`;
    };

    featWrap.innerHTML = featured ? `
      <article class="featured-card">
        ${renderMedia(featured, "featured-media")}
        <div class="featured-body">
          <div class="project-meta"><span>Unggulan · ${esc(featured.category)}</span><span>${esc(featured.period)}</span></div>
          <h3 class="project-title">${esc(featured.title)}</h3>
          <p class="project-desc">${esc(featured.summary)}</p>
          <div class="tag-row">${(featured.stack || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="project-footer">${actionBtns(featured)}</div>
        </div>
      </article>` : "";

    grid.innerHTML = rest.length ? rest.map((p) => `
      <article class="project-card">
        ${renderMedia(p, "project-media")}
        <div class="project-body">
          <div class="project-meta"><span>${esc(p.category)}</span><span>${esc(p.period)}</span></div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-desc">${esc(p.summary)}</p>
          <div class="tag-row">${(p.stack || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="project-footer">${actionBtns(p)}</div>
        </div>
      </article>`).join("") : `<div class="empty-state">Tidak ada proyek yang cocok dengan pencarian "${esc(state.query)}".</div>`;

    document.querySelectorAll("[data-detail]").forEach((btn) => btn.addEventListener("click", () => {
      openModal(all.find((x) => x.id === btn.dataset.detail));
    }));
  };

  const renderFilters = () => {
    const all = state.portfolio?.projects || [];
    const bar = document.getElementById("filterBar");
    if (!bar) return;
    const cats = ["Semua", ...new Set(all.map((p) => p.category))];
    bar.innerHTML = cats.map((cat) => {
      const n = cat === "Semua" ? all.length : all.filter((p) => p.category === cat).length;
      return `<button type="button" class="filter-pill ${state.category === cat ? "active" : ""}" data-cat="${esc(cat)}">${esc(cat)} <span class="filter-count">${n}</span></button>`;
    }).join("");
    bar.querySelectorAll("[data-cat]").forEach((btn) => btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      renderFilters();
      renderProjects();
    }));
  };

  const renderPortfolio = (data) => {
    const { profile, stats, about, education, experience, skills, architecture, meta } = data;
    document.getElementById("heroLocation").textContent = `${profile.location} · ${profile.badge}`;
    document.getElementById("heroCoords").textContent = profile.coords;
    document.getElementById("heroName").textContent = profile.name;
    document.getElementById("heroRole").textContent = profile.role || "Mahasiswa Sains Atmosfer — ITERA";
    document.getElementById("heroHeadline").innerHTML = `Halo, saya ${esc(profile.name)}.<br />${esc(profile.headline)}`;
    document.getElementById("heroLead").textContent = profile.lead;
    document.getElementById("heroSyncText").textContent = meta?.built_at_wib || "Siap";

    const avatar = document.getElementById("heroAvatar");
    if (profile.photo_url) {
      avatar.innerHTML = `<img src="${esc(profile.photo_url)}" alt="Foto ${esc(profile.name)}" />`;
      avatar.querySelector("img")?.addEventListener("error", () => { avatar.textContent = profile.initials; });
    } else {
      avatar.textContent = profile.initials;
    }

    document.getElementById("heroStats").innerHTML = stats.map((s) => `<div class="stat-tile"><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`).join("");
    document.getElementById("aboutEyebrow").textContent = about.eyebrow;
    document.getElementById("aboutTitle").textContent = about.title;
    document.getElementById("aboutStory").innerHTML = about.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("");
    document.getElementById("aboutPillars").innerHTML = about.pillars.map((pl) => `<div class="pillar-card"><div class="pillar-icon">${iconSvg(pl.icon, 20)}</div><div><h3>${esc(pl.title)}</h3><p>${esc(pl.desc)}</p></div></div>`).join("");

    document.getElementById("educationList").innerHTML = (education || []).map((ed) => `
      <article class="edu-card">
        <div class="timeline-period">${esc(ed.period)}</div>
        <h4>${esc(ed.institution)}</h4>
        <p class="edu-detail">${esc(ed.detail)}</p>
        <p class="edu-loc">${esc(ed.location)}</p>
      </article>`).join("");

    document.getElementById("experienceList").innerHTML = (experience || []).map((e) => `
      <article class="timeline-item">
        <div class="timeline-period">${esc(e.period)}</div>
        <div class="timeline-content">
          <h3>${esc(e.role)}</h3>
          <p class="timeline-org">${esc(e.org)}</p>
          <p>${esc(e.desc)}</p>
          ${e.highlights?.length ? `<ul class="timeline-list">${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
        </div>
      </article>`).join("");

    document.getElementById("skillsGrid").innerHTML = (skills || []).map((s, idx) => {
      const wide = skills.length % 2 === 1 && idx === skills.length - 1 ? " skill-card-wide" : "";
      return `
        <div class="skill-card${wide}">
          <div class="skill-head"><span class="pillar-icon">${iconSvg(s.icon, 19)}</span><h3>${esc(s.category)}</h3></div>
          ${s.desc ? `<p class="skill-desc">${esc(s.desc)}</p>` : ""}
          <div class="skill-tags">${(s.items || []).map((it) => `<span class="skill-tag">${esc(it)}</span>`).join("")}</div>
        </div>`;
    }).join("");

    document.getElementById("archGrid").innerHTML = (architecture || []).map((a) => `
      <div class="arch-card">
        <div class="arch-top"><span class="arch-step">${esc(a.step)}</span><span class="arch-layer">${esc(a.layer)}</span></div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
      </div>`).join("");

    const email = profile.email;
    document.getElementById("contactEmail").textContent = email;
    document.getElementById("contactMailBtn").href = `mailto:${email}`;
    document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(email); showToast("Alamat email disalin!"); }
      catch { showToast(email); }
    });

    renderFilters();
    renderProjects();
  };

  const renderGithub = (gh) => {
    const grid = document.getElementById("githubStatsGrid");
    const list = document.getElementById("latestReposList");
    if (!grid || !list || !gh) return;
    const t = gh.totals || {};
    grid.innerHTML = [
      { v: t.public_repos ?? 0, l: "Repositori Publik" },
      { v: t.total_stars ?? 0, l: "Total Bintang" },
      { v: t.accounts_tracked ?? 0, l: "Akun Terhubung" },
      { v: gh.status === "ok" ? "Live" : "Cache", l: gh.synced_at_wib || "Terbaru" }
    ].map((x) => `<div class="stat-tile"><span class="stat-value">${esc(x.v)}</span><span class="stat-label">${esc(x.l)}</span></div>`).join("");
    const repos = gh.latest_repos || [];
    list.innerHTML = repos.length ? repos.map((r) => `
      <a class="repo-card" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <div class="repo-head"><span class="repo-name">${esc(r.full_name || r.name)}</span><span class="repo-meta">★ ${esc(r.stars)}</span></div>
        <p class="repo-desc">${esc(r.description)}</p>
        <span class="repo-meta">${esc(r.language)}</span>
      </a>`).join("") : `<div class="empty-state">Statistik repositori GitHub akan tampil otomatis setelah workflow berhasil berjalan.</div>`;
  };

  const init = async () => {
    setupTheme();
    setupNav();
    document.getElementById("footerYear").textContent = String(new Date().getFullYear());
    document.getElementById("projectSearch")?.addEventListener("input", (e) => { state.query = e.target.value; renderProjects(); });
    document.getElementById("modalClose")?.addEventListener("click", closeModal);
    document.getElementById("projectModal")?.addEventListener("click", (e) => { if (e.target.id === "projectModal") closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    const [pRes, gRes] = await Promise.allSettled([
      fetch("./data/portfolio.json", { cache: "no-store" }),
      fetch("./data/github_stats.json", { cache: "no-store" })
    ]);
    if (pRes.status === "fulfilled" && pRes.value.ok) {
      state.portfolio = await pRes.value.json();
      renderPortfolio(state.portfolio);
    } else {
      document.getElementById("heroSyncText").textContent = "Jalankan backend/sync_portfolio.py";
    }
    if (gRes.status === "fulfilled" && gRes.value.ok) {
      state.github = await gRes.value.json();
      renderGithub(state.github);
    }
  };

  document.addEventListener("DOMContentLoaded", init);
})();
