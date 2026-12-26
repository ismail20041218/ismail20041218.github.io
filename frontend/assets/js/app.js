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
        image: "./assets/img/projects/energi-angin/hasil-1.jpeg",
        demo: "",
        tech: ["Python", "ERA5", "ArcGIS", "Wind Rose"],
        features: [
          "Ekstraksi dan pengolahan deret waktu data angin ERA5 menggunakan Python.",
          "Visualisasi distribusi arah dan kecepatan angin menggunakan wind rose.",
          "Pemetaan spasial ArcGIS untuk menentukan lokasi optimal turbin angin."
        ],
        gallery: [
          { src: "./assets/img/projects/energi-angin/hasil-1.jpeg", caption: "Peta Spasial Potensi Energi Sumatera Utara (ERA5 & ArcGIS)", hint: "assets/img/projects/energi-angin/hasil-1.jpeg" },
          { src: "./assets/img/projects/energi-angin/hasil-2.jpeg", caption: "Grafik PDF & CDF Weibull Kecepatan Angin (m/s)", hint: "assets/img/projects/energi-angin/hasil-2.jpeg" },
          { src: "./assets/img/projects/energi-angin/hasil-3.jpeg", caption: "Grafik PDF & CDF Rayleigh Kecepatan Angin (m/s)", hint: "assets/img/projects/energi-angin/hasil-3.jpeg" }
        ]
      },
      {
        id: "das-banjir-bogor",
        title: "Pemetaan DAS dan Daerah Rawan Banjir Kota Bogor",
        short: "Analisis spasial berbasis DEM dan curah hujan untuk delineasi DAS serta identifikasi area berisiko banjir.",
        desc: "Mengembangkan peta Daerah Aliran Sungai (DAS) dan zona rawan banjir di Kota Bogor melalui analisis spasial berbasis DEM dan data curah hujan. Melakukan delineasi DAS, analisis flow direction dan slope, serta overlay data hidrometeorologi.",
        image: "./assets/img/projects/das-bogor/hasil-1.png",
        demo: "",
        tech: ["ArcGIS", "DEM", "Global Mapper", "Hidrometeorologi"],
        features: [
          "Delineasi Daerah Aliran Sungai (DAS) Kota Bogor berbasis DEM.",
          "Analisis flow direction, kemiringan lereng (slope), dan kontur.",
          "Overlay data curah hujan untuk identifikasi zona rawan banjir."
        ],
        gallery: [
          { src: "./assets/img/projects/das-bogor/hasil-1.png", caption: "Peta Delineasi DAS Kota Bogor", hint: "assets/img/projects/das-bogor/hasil-1.png" },
          { src: "./assets/img/projects/das-bogor/hasil-2.png", caption: "Peta Kemiringan Lereng (Slope) & Flow Direction", hint: "assets/img/projects/das-bogor/hasil-2.png" },
          { src: "./assets/img/projects/das-bogor/hasil-3.png", caption: "Peta Zona Rawan Banjir Kota Bogor", hint: "assets/img/projects/das-bogor/hasil-3.png" }
        ]
      },
      {
        id: "project-template-3",
        title: "Project Slot #3 (Template)",
        short: "Tambahkan proyek berikutnya seperti Cakrawala Cuaca, WRF-Chem, atau Kerja Praktik BRIN di sini.",
        desc: "Slot proyek cadangan agar grid 3 kolom selalu simetris. Ubah teks di app.js dan masukkan foto hasilnya ke frontend/assets/img/projects/projek-3/.",
        image: "./assets/img/projects/projek-3/hasil-1.png",
        demo: "https://cakrawalacuaca.my.id",
        tech: ["HTML", "CSS", "JavaScript", "Python"],
        features: [
          "Mendukung banyak foto hasil proyek dengan thumbnail & zoom layar penuh.",
          "Siap dihubungkan dengan link Live Demo dan GitHub."
        ],
        gallery: [
          { src: "./assets/img/projects/projek-3/hasil-1.png", caption: "Hasil Proyek #3 — Foto 1", hint: "assets/img/projects/projek-3/hasil-1.png" },
          { src: "./assets/img/projects/projek-3/hasil-2.png", caption: "Hasil Proyek #3 — Foto 2", hint: "assets/img/projects/projek-3/hasil-2.png" }
        ]
      }
    ],
    certificates: [
      { title: "Dies Natalis IKM-ITERA Ke-10", sub: "Ketua Subdivisi Eksternal · Des 2025", img: "./assets/img/certs/cert-1.png" },
      { title: "IKM Baliak Ka Nagari 2024", sub: "Panitia Mahasiswa · 5–20 Jan 2024", img: "./assets/img/certs/cert-2.png" },
      { title: "IKM Baliak Ka Nagari 2025", sub: "Partisipan · 3–20 Jan 2025", img: "./assets/img/certs/cert-3.png" },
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

  const openLightbox = (src, caption) => {
    let lb = document.getElementById("imgLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "imgLightbox";
      lb.className = "img-lightbox";
      lb.hidden = true;
      lb.innerHTML = `<button type="button" class="lightbox-close" aria-label="Tutup pratinjau">×</button><img alt="" /><p class="lightbox-caption"></p>`;
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.closest(".lightbox-close")) lb.hidden = true;
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !lb.hidden) {
          lb.hidden = true;
          e.stopImmediatePropagation();
        }
      }, true);
      document.body.appendChild(lb);
    }
    const img = lb.querySelector("img");
    img.src = src;
    img.alt = caption || "";
    lb.querySelector(".lightbox-caption").textContent = caption || "";
    lb.hidden = false;
  };

  const openDetail = (p) => {
    const overlay = document.getElementById("detailOverlay");
    const box = document.getElementById("detailContent");
    if (!overlay || !box) return;

    const gallery = (p.gallery && p.gallery.length)
      ? p.gallery
      : [{ src: p.image, caption: p.title, hint: (p.image || "").replace(/^\.\//, "") }];

    let activeIdx = 0;

    box.innerHTML = `
      <div>
        <h2 class="detail-title grad-text" id="detailTitle">${esc(p.title)}</h2>
        <p class="detail-desc">${esc(p.desc)}</p>
        <div class="detail-stats">
          <div class="detail-stat-box"><strong>${p.tech.length}</strong><span>Total Teknologi</span></div>
          <div class="detail-stat-box"><strong>${gallery.length}</strong><span>Foto Hasil</span></div>
        </div>
        <div class="hero-btns">
          ${p.demo ? `<a class="btn-grad" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
          <a class="btn-dark" href="https://github.com/ismail20041218" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
        <div class="pill-row">${p.tech.map((t) => `<span class="tech-pill">${esc(t)}</span>`).join("")}</div>
      </div>
      <div>
        <div class="detail-gallery">
          <div class="gallery-stage">
            <div class="gallery-ph">
              <span style="font-size:1.6rem">🖼️</span>
              <strong id="galleryPhTitle"></strong>
              <span id="galleryPhHint"></span>
            </div>
            <img id="galleryMainImg" alt="" hidden />
            ${gallery.length > 1 ? `
              <button type="button" class="gallery-nav gallery-prev" id="galleryPrev" aria-label="Foto sebelumnya">‹</button>
              <button type="button" class="gallery-nav gallery-next" id="galleryNext" aria-label="Foto berikutnya">›</button>
              <span class="gallery-counter" id="galleryCounter"></span>
            ` : ""}
          </div>
          <div class="gallery-caption-bar">
            <span id="galleryCaption"></span>
            <span class="gallery-zoom-hint" id="galleryZoomHint" hidden>Klik foto untuk perbesar</span>
          </div>
          ${gallery.length > 1 ? `
            <div class="gallery-thumbs">
              ${gallery.map((g, i) => `
                <button type="button" class="gallery-thumb-btn${i === 0 ? " active" : ""}" data-gidx="${i}" aria-label="${esc(g.caption || `Foto ${i + 1}`)}">
                  <span>#${i + 1}</span>
                  <img src="${esc(g.src)}" alt="${esc(g.caption || "")}" onerror="this.remove()" />
                </button>`).join("")}
            </div>
          ` : ""}
        </div>
        <div class="detail-features">
          <h4>☆ Key Features</h4>
          <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
      </div>`;

    const mainImg = box.querySelector("#galleryMainImg");
    const phTitle = box.querySelector("#galleryPhTitle");
    const phHint = box.querySelector("#galleryPhHint");
    const captionEl = box.querySelector("#galleryCaption");
    const counterEl = box.querySelector("#galleryCounter");
    const zoomHint = box.querySelector("#galleryZoomHint");

    const showSlide = (idx) => {
      activeIdx = (idx + gallery.length) % gallery.length;
      const item = gallery[activeIdx];
      const expectedSrc = item.src;
      phTitle.textContent = item.caption || `Foto Hasil #${activeIdx + 1}`;
      phHint.textContent = `Upload: ${item.hint || expectedSrc.replace(/^\.\//, "")}`;
      captionEl.textContent = item.caption || `Foto Hasil #${activeIdx + 1}`;
      if (counterEl) counterEl.textContent = `${activeIdx + 1} / ${gallery.length}`;
      zoomHint.hidden = true;
      mainImg.hidden = true;
      mainImg.onload = () => {
        if (mainImg.getAttribute("src") !== expectedSrc) return;
        mainImg.hidden = false;
        zoomHint.hidden = false;
      };
      mainImg.onerror = () => {
        mainImg.hidden = true;
        zoomHint.hidden = true;
      };
      mainImg.alt = item.caption || p.title;
      mainImg.src = expectedSrc;

      box.querySelectorAll(".gallery-thumb-btn").forEach((b, i) => {
        b.classList.toggle("active", i === activeIdx);
      });
    };

    mainImg.addEventListener("click", () => {
      if (!mainImg.hidden) openLightbox(gallery[activeIdx].src, gallery[activeIdx].caption || p.title);
    });
    box.querySelector("#galleryPrev")?.addEventListener("click", () => showSlide(activeIdx - 1));
    box.querySelector("#galleryNext")?.addEventListener("click", () => showSlide(activeIdx + 1));
    box.querySelectorAll(".gallery-thumb-btn").forEach((b) => {
      b.addEventListener("click", () => showSlide(Number(b.dataset.gidx)));
    });

    overlay.onclick = (e) => {
      if (e.target === overlay) {
        overlay.hidden = true;
        document.body.style.overflow = "";
      }
    };

    showSlide(0);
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
      <article class="project-card" data-id="${esc(p.id)}" role="button" tabindex="0">
        <div class="project-thumb">
          <span class="thumb-label">${esc(p.title)}</span>
          <img src="${esc(p.image)}" alt="${esc(p.title)}" onerror="this.remove()" />
        </div>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.short)}</p>
          <div class="project-actions">
            ${p.demo ? `<a class="link-demo" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>` : `<span style="font-size:0.78rem;color:var(--muted)">${(p.gallery || []).length} Foto Hasil</span>`}
            <button type="button" class="btn-details" data-id="${esc(p.id)}">Details →</button>
          </div>
        </div>
      </article>`).join("");

    pGrid.querySelectorAll(".project-card").forEach((card) => {
      const openCard = () => {
        const found = DEFAULT_DATA.projects.find((x) => x.id === card.dataset.id);
        if (found) openDetail(found);
      };
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openCard();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a, button")) return;
          e.preventDefault();
          openCard();
        }
      });
    });

    // Certificates (placeholder template + auto image)
    document.getElementById("certsGrid").innerHTML = DEFAULT_DATA.certificates.map((c) => `
      <div class="cert-card">
        <div class="cert-placeholder">
          <span style="font-size:1.5rem">🏅</span>
          <strong>${esc(c.title)}</strong>
          <span>${esc(c.sub)}</span>
        </div>
        <img src="${esc(c.img)}" alt="${esc(c.title)}" onerror="this.remove()" />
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
        { label: "Ramah Tamah HMME ITB — Sesi Kegiatan", hint: "assets/img/org/ramtam-itb-1.jpeg", src: "./assets/img/org/ramtam-itb-1.jpeg" },
        { label: "Ramah Tamah HMME ITB — Foto Bersama", hint: "assets/img/org/ramtam-itb-2.jpeg", src: "./assets/img/org/ramtam-itb-2.jpeg" },
        { label: "HIMASAKA Visit 2025 — Kunjungan ke BMKG Maritim Lampung", hint: "assets/img/org/himasaka-visit-1.jpeg", src: "./assets/img/org/himasaka-visit-1.jpeg" },
        { label: "HIMASAKA Visit 2025 — BRMP Lampung (Balai Besar Penerapan Modernisasi Pertanian Lampung)", hint: "assets/img/org/himasaka-visit-2.jpeg", src: "./assets/img/org/himasaka-visit-2.jpeg" },
        { label: "HIMASAKA Mengabdi 2025 — Foto 1", hint: "assets/img/org/himasaka-mengabdi-1.jpeg", src: "./assets/img/org/himasaka-mengabdi-1.jpeg" },
        { label: "HIMASAKA Mengabdi 2025 — Foto 2", hint: "assets/img/org/himasaka-mengabdi-2.jpeg", src: "./assets/img/org/himasaka-mengabdi-2.jpeg" }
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
        { label: "CUI PPLK 2024 / 2025 — Foto 1", hint: "assets/img/org/cui-pplk-1.jpeg", src: "./assets/img/org/cui-pplk-1.jpeg" },
        { label: "CUI PPLK 2024 / 2025 — Foto 2", hint: "assets/img/org/cui-pplk-2.jpeg", src: "./assets/img/org/cui-pplk-2.jpeg" },
        { label: "ITERA Art Contest — Foto 1", hint: "assets/img/org/itera-art-contest-1.jpeg", src: "./assets/img/org/itera-art-contest-1.jpeg" },
        { label: "ITERA Art Contest — Foto 2", hint: "assets/img/org/itera-art-contest-2.jpeg", src: "./assets/img/org/itera-art-contest-2.jpeg" },
        { label: "IKM Baliak Nagari 2025", hint: "assets/img/org/ikm-baliak-nagari-2025.jpeg", src: "./assets/img/org/ikm-baliak-nagari-2025.jpeg" },
        { label: "Dies IKM ITERA ke-10", hint: "assets/img/org/dies-ikm-itera-10.jpeg", src: "./assets/img/org/dies-ikm-itera-10.jpeg" }
      ]
    }
  ];

  const renderOrganizations = () => {
    const wrap = document.getElementById("orgList");
    if (!wrap) return;

    const showOrgZoom = (src, caption) => {
      let lb = document.getElementById("imgLightbox");
      if (!lb) {
        lb = document.createElement("div");
        lb.id = "imgLightbox";
        lb.className = "img-lightbox";
        lb.hidden = true;
        lb.innerHTML = `<button type="button" class="lightbox-close" aria-label="Tutup pratinjau">×</button><img alt="" /><p class="lightbox-caption"></p>`;
        lb.addEventListener("click", (e) => {
          if (e.target === lb || e.target.closest(".lightbox-close")) lb.hidden = true;
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && !lb.hidden) {
            lb.hidden = true;
            e.stopImmediatePropagation();
          }
        }, true);
        document.body.appendChild(lb);
      }
      const img = lb.querySelector("img");
      img.src = src;
      img.alt = caption || "";
      lb.querySelector(".lightbox-caption").textContent = caption || "";
      lb.hidden = false;
    };

    wrap.innerHTML = ORG_DATA.map((o) => {
      const gridCls = o.photos.length >= 2 && o.photos.length !== 3 ? "org-gallery org-gallery-2" : "org-gallery";
      return `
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
        <div class="${gridCls}">
          ${o.photos.map((ph) => `
            <div class="org-photo" data-src="${ph.src}" data-label="${ph.label}">
              <div class="org-photo-ph">
                <span style="font-size:1.35rem">📷</span>
                <strong>${ph.label}</strong>
                <span>${ph.hint}</span>
              </div>
              <img src="${ph.src}" alt="${ph.label}" onerror="this.remove()" />
              <span class="org-photo-cap">${ph.label}</span>
            </div>`).join("")}
        </div>
      </article>`;
    }).join("");

    wrap.querySelectorAll(".org-photo").forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (img && img.complete && img.naturalWidth > 0) {
          showOrgZoom(card.dataset.src, card.dataset.label);
        }
      });
    });
  };
  document.addEventListener("DOMContentLoaded", renderOrganizations);

