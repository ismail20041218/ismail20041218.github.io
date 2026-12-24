(() => {
  const DEFAULT_DATA = {
    profile: {
      brand: "Ismail.",
      name: "Ismail",
      email: "ismail.123290048@student.itera.ac.id",
      photo_url: "./assets/img/foto.jpeg"
    },
    typing: [
      "Sains Atmosfer Student",
      "Weather & Climate Modeling",
      "ERA5 & GIS Analysis"
    ],
    aboutText:
      "Mahasiswa aktif Program Studi Sains Atmosfer Institut Teknologi Sumatera (ITERA) dengan minat pada analisis serta pemodelan cuaca dan iklim. Di bidang organisasi, saya aktif sebagai Staf Ahli Hubungan Luar HIMASAKA Arkananta yang menjembatani relasi dan kunjungan antarhimpunan, serta Staf Ahli Divisi Tari dan Humas Eksternal IKM ITERA yang menangani penampilan seni, kepanitiaan, dan komunikasi eksternal acara kampus.",
    stats: [
      { ico: "</>", value: 2, label: "TOTAL PROJECTS", sub: "Spatial & wind energy analysis" },
      { ico: "🏅", value: 6, label: "CERTIFICATES", sub: "Template ready to fill" },
      { ico: "🌐", value: 3, label: "YEARS OF EXPERIENCE", sub: "Atmospheric science journey" }
    ],
    projects: [
      {
        id: "energi-angin-sumut",
        title: "Analisis Potensi Energi Angin di Sumatera Utara",
        short: "Mengolah data angin ERA5 dengan Python, ArcGIS, dan wind rose untuk mengidentifikasi potensi PLTB.",
        desc: "Mengolah dan menganalisis data angin ERA5 untuk mengidentifikasi potensi energi angin sebagai dasar pengembangan PLTB. Menggunakan Python untuk ekstraksi dan analisis data, serta ArcGIS dan wind rose untuk visualisasi dan penentuan lokasi optimal turbin angin.",
        image: "./assets/img/projects/energi-angin-sumut.png",
        demo: "",
        tech: ["Python", "ERA5", "ArcGIS", "Wind Rose"],
        features: [
          "Ekstraksi dan pengolahan deret waktu data angin ERA5 menggunakan Python.",
          "Visualisasi distribusi arah dan kecepatan angin menggunakan wind rose.",
          "Pemetaan spasial ArcGIS untuk menentukan lokasi optimal turbin angin."
        ]
      },
      {
        id: "das-banjir-bogor",
        title: "Pemetaan DAS dan Daerah Rawan Banjir Kota Bogor",
        short: "Analisis spasial berbasis DEM dan curah hujan untuk delineasi DAS serta identifikasi area berisiko banjir.",
        desc: "Mengembangkan peta Daerah Aliran Sungai (DAS) dan zona rawan banjir di Kota Bogor melalui analisis spasial berbasis DEM dan data curah hujan. Melakukan delineasi DAS, analisis flow direction dan slope, serta overlay data hidrometeorologi.",
        image: "./assets/img/projects/das-bogor.png",
        demo: "",
        tech: ["ArcGIS", "DEM", "Global Mapper", "Hidrometeorologi"],
        features: [
          "Delineasi Daerah Aliran Sungai (DAS) Kota Bogor berbasis DEM.",
          "Analisis flow direction, kemiringan lereng (slope), dan kontur.",
          "Overlay data curah hujan untuk identifikasi zona rawan banjir."
        ]
      },
      {
        id: "project-template-3",
        title: "Project Slot #3 (Template)",
        short: "Tambahkan proyek berikutnya seperti Cakrawala Cuaca, WRF-Chem, atau Kerja Praktik BRIN di sini.",
        desc: "Slot proyek cadangan agar grid 3 kolom selalu simetris seperti pada konsep referensi. Ubah teks dan tambahkan screenshot ke frontend/assets/img/projects/.",
        image: "./assets/img/projects/project-3.png",
        demo: "https://cakrawalacuaca.my.id",
        tech: ["HTML", "CSS", "JavaScript", "Python"],
        features: [
          "Siap dihubungkan dengan link Live Demo dan GitHub.",
          "Mendukung gambar thumbnail otomatis dari folder assets/img/projects/."
        ]
      }
    ],
    certificates: [
      { title: "Dies Natalis IKM-ITERA Ke-10", sub: "Ketua Subdivisi Eksternal · Des 2025", img: "./assets/img/certs/cert-1.jpg" },
      { title: "Certificate #2", sub: "Upload: assets/img/certs/cert-2.png", img: "./assets/img/certs/cert-2.png" },
      { title: "Certificate #3", sub: "Upload: assets/img/certs/cert-3.png", img: "./assets/img/certs/cert-3.png" },
      { title: "Certificate #4", sub: "Upload: assets/img/certs/cert-4.png", img: "./assets/img/certs/cert-4.png" },
      { title: "Certificate #5", sub: "Upload: assets/img/certs/cert-5.png", img: "./assets/img/certs/cert-5.png" },
      { title: "Certificate #6", sub: "Upload: assets/img/certs/cert-6.png", img: "./assets/img/certs/cert-6.png" }
    ],
    stack: [
      { abbr: "Py", name: "Python" },
      { abbr: "WRF", name: "WRF Model" },
      { abbr: "ERA", name: "ERA5" },
      { abbr: "GIS", name: "ArcGIS" },
      { abbr: "GM", name: "Global Mapper" },
      { abbr: "OG", name: "OpenGrADS" },
      { abbr: "NC", name: "NetCDF" },
      { abbr: "HTML", name: "HTML" },
      { abbr: "CSS", name: "CSS" },
      { abbr: "JS", name: "JavaScript" },
      { abbr: "GIT", name: "Git & GitHub" },
      { abbr: "LNX", name: "Linux / WSL" }
    ]
  };

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const toast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 2400);
  };

  const startTyping = (words) => {
    const el = document.getElementById("typeTarget");
    if (!el || !words.length) return;
    let wi = 0, ci = 0, del = false;
    const tick = () => {
      const word = words[wi];
      el.textContent = del ? word.slice(0, ci--) : word.slice(0, ++ci);
      if (!del && ci === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && ci < 0) { del = false; ci = 0; wi = (wi + 1) % words.length; return setTimeout(tick, 350); }
      setTimeout(tick, del ? 45 : 80);
    };
    tick();
  };

  const openDetail = (p) => {
    const overlay = document.getElementById("detailOverlay");
    const box = document.getElementById("detailContent");
    if (!overlay || !box) return;
    box.innerHTML = `
      <div>
        <h2 class="detail-title grad-text" id="detailTitle">${esc(p.title)}</h2>
        <p class="detail-desc">${esc(p.desc)}</p>
        <div class="detail-stats">
          <div class="detail-stat-box"><strong>${p.tech.length}</strong><span>Total Teknologi</span></div>
          <div class="detail-stat-box"><strong>${p.features.length}</strong><span>Fitur Utama</span></div>
        </div>
        <div class="hero-btns">
          ${p.demo ? `<a class="btn-grad" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
          <a class="btn-dark" href="https://github.com/ismail20041218" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
        <div class="pill-row">${p.tech.map((t) => `<span class="tech-pill">${esc(t)}</span>`).join("")}</div>
      </div>
      <div>
        <div class="project-thumb" style="border-radius:16px;height:220px;border:1px solid var(--border)">
          <span class="thumb-label">${esc(p.title)}</span>
        </div>
        <div class="detail-features">
          <h4>☆ Key Features</h4>
          <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
      </div>`;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const renderComments = () => {
    const list = document.getElementById("commentList");
    const count = document.getElementById("commentCount");
    const items = JSON.parse(localStorage.getItem("ismail-portfolio-comments") || "[]");
    if (count) count.textContent = `(${items.length})`;
    if (!list) return;
    list.innerHTML = items.length
      ? items.map((c) => `<div class="comment-item"><strong>${esc(c.name)}</strong><p>${esc(c.text)}</p></div>`).join("")
      : `<div class="comment-item"><span style="color:var(--muted);font-size:0.82rem">Belum ada komentar. Jadilah yang pertama!</span></div>`;
  };

  const init = () => {
    document.getElementById("year").textContent = String(new Date().getFullYear());
    document.getElementById("aboutText").textContent = DEFAULT_DATA.aboutText;
    startTyping(DEFAULT_DATA.typing);

    // Hide splash after 1.7s
    setTimeout(() => document.getElementById("splash")?.classList.add("done"), 1700);

    // Auto-load photo if exists
    const ring = document.getElementById("photoRing");
    if (ring) {
      const testImg = new Image();
      testImg.onload = () => { ring.innerHTML = `<img src="${DEFAULT_DATA.profile.photo_url}" alt="Foto Ismail" />`; };
      testImg.src = DEFAULT_DATA.profile.photo_url;
    }

    // Stats
    document.getElementById("statsRow").innerHTML = DEFAULT_DATA.stats.map((s) => `
      <div class="stat-card">
        <div class="stat-top"><span class="stat-ico">${esc(s.ico)}</span><span class="stat-num">${esc(s.value)}</span></div>
        <div class="stat-label">${esc(s.label)}</div>
        <div class="stat-sub">${esc(s.sub)}</div>
      </div>`).join("");

    // Projects
    const pGrid = document.getElementById("projectsGrid");
    pGrid.innerHTML = DEFAULT_DATA.projects.map((p) => `
      <article class="project-card">
        <div class="project-thumb">
          <span class="thumb-label">${esc(p.title)}</span>
          <img src="${esc(p.image)}" alt="${esc(p.title)}" onerror="this.remove()" loading="lazy" />
        </div>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.short)}</p>
          <div class="project-actions">
            ${p.demo ? `<a class="link-demo" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>` : `<span style="font-size:0.78rem;color:var(--muted)">Preview Ready</span>`}
            <button type="button" class="btn-details" data-id="${esc(p.id)}">Details →</button>
          </div>
        </div>
      </article>`).join("");

    pGrid.querySelectorAll("[data-id]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const found = DEFAULT_DATA.projects.find((x) => x.id === btn.dataset.id);
        if (found) openDetail(found);
      })
    );

    // Certificates (placeholder template + auto image)
    document.getElementById("certsGrid").innerHTML = DEFAULT_DATA.certificates.map((c) => `
      <div class="cert-card">
        <div class="cert-placeholder">
          <span style="font-size:1.5rem">🏅</span>
          <strong>${esc(c.title)}</strong>
          <span>${esc(c.sub)}</span>
        </div>
        <img src="${esc(c.img)}" alt="${esc(c.title)}" onerror="this.remove()" loading="lazy" />
      </div>`).join("");

    // Tech Stack
    document.getElementById("stackGrid").innerHTML = DEFAULT_DATA.stack.map((t) => `
      <div class="stack-card">
        <div class="stack-badge">${esc(t.abbr)}</div>
        <span>${esc(t.name)}</span>
      </div>`).join("");

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
        btn.classList.add("active"); btn.setAttribute("aria-selected", "true");
        document.querySelectorAll(".tab-panel").forEach((p) => { p.hidden = p.id !== `panel-${btn.dataset.tab}`; });
      });
    });

    // Modal close
    const close = () => { document.getElementById("detailOverlay").hidden = true; document.body.style.overflow = ""; };
    document.getElementById("detailClose")?.addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

    // Mobile nav
    document.getElementById("navToggle")?.addEventListener("click", () => {
      document.getElementById("navLinks")?.classList.toggle("open");
    });

    // Contact form (mailto)
    document.getElementById("contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const msg = document.getElementById("cMessage").value.trim();
      window.location.href = `mailto:${DEFAULT_DATA.profile.email}?subject=Pesan Portofolio dari ${encodeURIComponent(name)}&body=${encodeURIComponent(msg)}`;
      toast("Membuka aplikasi email...");
    });

    // Comments (localStorage)
    renderComments();
    document.getElementById("commentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cmName").value.trim();
      const text = document.getElementById("cmText").value.trim();
      if (!name || !text) return;
      const items = JSON.parse(localStorage.getItem("ismail-portfolio-comments") || "[]");
      items.unshift({ name, text });
      localStorage.setItem("ismail-portfolio-comments", JSON.stringify(items));
      e.target.reset();
      renderComments();
      toast("Komentar ditambahkan!");
    });
  };

  document.addEventListener("DOMContentLoaded", init);
})();

  // === Organizational Experience Data & Render ===
  const ORG_DATA = [
    {
      role: "Staf Divisi Hubungan Luar",
      org: "HIMASAKA Arkananta",
      period: "Jun 2025 – Sekarang",
      desc: "Berperan dalam kegiatan relasi antarhimpunan, kunjungan, dan pengabdian masyarakat himpunan mahasiswa Sains Atmosfer ITERA.",
      highlights: [
        "Ramah tamah dengan Himpunan Mahasiswa Meteorologi ITB",
        "Ramah tamah dengan HMSD (Himpunan Mahasiswa Sains Data)",
        "HIMASAKA Mengabdi 2025",
        "HIMASAKA Visit 2025"
      ],
      photos: [
        { label: "Ramah Tamah HMME ITB", hint: "assets/img/org/himasaka-1.jpg", src: "./assets/img/org/himasaka-1.jpg" },
        { label: "HIMASAKA Mengabdi 2025", hint: "assets/img/org/himasaka-2.jpg", src: "./assets/img/org/himasaka-2.jpg" },
        { label: "HIMASAKA Visit 2025", hint: "assets/img/org/himasaka-3.jpg", src: "./assets/img/org/himasaka-3.jpg" }
      ]
    },
    {
      role: "Staf Ahli Divisi Tari",
      org: "Ikatan Keluarga Minangkabau (IKM) ITERA",
      period: "Feb 2024 – Feb 2026",
      desc: "Aktif dalam kegiatan seni pertunjukan, kepanitiaan, dan kehumasan eksternal unit kegiatan mahasiswa daerah.",
      highlights: [
        "Penampilan pada CUI PPLK 2024 dan 2025",
        "Ikut lomba ITERA Art Contest 2024 dan 2025",
        "Penanggung Jawab IKM Baliak Nagari 2025",
        "Kasubdiv Humas Eksternal Dies IKM ITERA ke-10"
      ],
      photos: [
        { label: "CUI PPLK 2024 / 2025", hint: "assets/img/org/ikm-1.jpg", src: "./assets/img/org/ikm-1.jpg" },
        { label: "ITERA Art Contest", hint: "assets/img/org/ikm-2.jpg", src: "./assets/img/org/ikm-2.jpg" },
        { label: "IKM Baliak Nagari / Dies", hint: "assets/img/org/ikm-3.jpg", src: "./assets/img/org/ikm-3.jpg" }
      ]
    }
  ];

  const renderOrganizations = () => {
    const wrap = document.getElementById("orgList");
    if (!wrap) return;
    wrap.innerHTML = ORG_DATA.map((o) => `
      <article class="org-card">
        <div class="org-head">
          <div>
            <h3 class="org-role">${o.role}</h3>
            <p class="org-name">${o.org}</p>
          </div>
          <span class="org-period">${o.period}</span>
        </div>
        <p class="org-desc">${o.desc}</p>
        <ul class="org-highlights">${o.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
        <p class="org-gallery-title">Dokumentasi Kegiatan</p>
        <div class="org-gallery">
          ${o.photos.map((ph) => `
            <div class="org-photo">
              <div class="org-photo-ph">
                <span style="font-size:1.35rem">📷</span>
                <strong>${ph.label}</strong>
                <span>${ph.hint}</span>
              </div>
              <img src="${ph.src}" alt="${ph.label}" onerror="this.remove()" loading="lazy" />
            </div>`).join("")}
        </div>
      </article>`).join("");
  };
  document.addEventListener("DOMContentLoaded", renderOrganizations);
