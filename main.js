// Kingston YMCA — Shared Interactions (v1.0)
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle + Instant Page Prefetch
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const prefetched = new Set();
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    const prefetch = () => {
      const href = link.getAttribute("href");
      if (!href || prefetched.has(href)) return;
      prefetched.add(href);
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = href;
      document.head.appendChild(l);
    };
    link.addEventListener("pointerenter", prefetch, { once: true });
    link.addEventListener("touchstart", prefetch, { once: true, passive: true });
  });

  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const track = document.getElementById("program-carousel");
  const dots = document.querySelectorAll(".carousel-dot");
  if (prevBtn && nextBtn && track) {
    const slides = track.querySelectorAll(".split-slide");
    let idx = 0;
    const goTo = (n) => {
      idx = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    prevBtn.addEventListener("click", () => goTo(idx - 1));
    nextBtn.addEventListener("click", () => goTo(idx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));
  }

  // 2. Programs Search & Category Filter (programs.html)
  const searchInput = document.getElementById("program-search");
  const pills = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  const emptyState = document.getElementById("programs-empty");
  let activeCategory = "all";

  function filterPrograms() {
    if (!cards.length) return;
    const q = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const cat = card.dataset.category || "";
      const text = card.textContent.toLowerCase();
      const matchCat = activeCategory === "all" || cat === activeCategory;
      const matchQuery = !q || text.includes(q);
      const show = matchCat && matchQuery;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    if (emptyState) emptyState.style.display = visible === 0 ? "block" : "none";
  }

  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      filterPrograms();
    });
  });
  if (searchInput) searchInput.addEventListener("input", filterPrograms);

  // 3. Inline Blur Validation & Double-Submit Protection (community.html)
  const form = document.getElementById("involved-form");
  if (form) {
    const inputs = form.querySelectorAll(".input-field[required]");
    inputs.forEach((input) => {
      input.addEventListener("blur", () => {
        const group = input.closest(".form-group");
        if (!group) return;
        group.classList.toggle("invalid", !input.checkValidity());
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      inputs.forEach((input) => {
        const group = input.closest(".form-group");
        const ok = input.checkValidity();
        if (group) group.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const status = document.getElementById("form-status");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      setTimeout(() => {
        if (status) {
          status.textContent = "Thank you! Your message for Kingston YMCA has been recorded.";
          status.style.display = "block";
        }
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }, 450);
    });
  }
});
