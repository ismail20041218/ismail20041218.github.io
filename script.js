(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 1. Navbar fixed + glassmorphism saat scroll
  const header = document.getElementById("header");
  if (header) {
    const syncNavbar = () => {
      header.classList.toggle("navbar-fixed", window.scrollY > 0);
    };
    syncNavbar();
    window.addEventListener("scroll", syncNavbar, { passive: true });
  }

  // 2. Hamburger menu toggle (mobile)
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  if (hamburger && navMenu) {
    const closeMenu = () => {
      hamburger.classList.remove("hamburger-active");
      navMenu.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    };

    hamburger.addEventListener("click", () => {
      const open = hamburger.classList.toggle("hamburger-active");
      navMenu.classList.toggle("is-open", open);
      hamburger.setAttribute("aria-expanded", String(open));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // 3. Filter proyek
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".proj-card");
  const applyFilter = (filter) => {
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((card) => {
      const cats = (card.dataset.category || "").split(/\s+/);
      card.classList.toggle("is-hidden", filter !== "all" && !cats.includes(filter));
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
  });

  // 4. Tombol pada kartu Keahlian & Footer langsung menyaring Proyek
  document.querySelectorAll("[data-jump-filter]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetFilter = el.getAttribute("data-jump-filter") || "all";
      applyFilter(targetFilter);
      const section = document.getElementById("portfolio");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 5. Form kontak -> membuka draf email terisi otomatis
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:ismail.20041218@gmail.com?subject=${subject}&body=${body}`;
      if (note) note.textContent = "Membuka aplikasi email Anda...";
    });
  }

  // 6. Tombol salin email
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn && note) {
    const addr = copyBtn.dataset.email || "ismail.20041218@gmail.com";
    copyBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(addr);
        } else {
          const tmp = document.createElement("textarea");
          tmp.value = addr;
          tmp.style.position = "fixed";
          tmp.style.opacity = "0";
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        note.textContent = "Email tersalin.";
        setTimeout(() => { note.textContent = ""; }, 2200);
      } catch (_) {
        note.textContent = "Salin manual: " + addr;
      }
    });
  }
})();
