// Kingston YMCA — Shared Interactions (v1.0)
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle + Instant Page Prefetch
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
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
    link.addEventListener("pointerenter", prefetch, { once: true   // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
    link.addEventListener("touchstart", prefetch, { once: true, passive: true   // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
    // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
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
      // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
    if (emptyState) emptyState.style.display = visible === 0 ? "block" : "none";
  }

  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      filterPrograms();
      // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
    // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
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
        // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
      // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      inputs.forEach((input) => {
        const group = input.closest(".form-group");
        const ok = input.checkValidity();
        if (group) group.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
        // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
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
      // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
  }
  // 4. Class Booking & Schedule Modal (programs.html)
  const modal = document.getElementById("booking-modal");
  if (modal) {
    const titleEl = document.getElementById("bk-title");
    const dayEl = document.getElementById("bk-day");
    const satWrap = document.getElementById("bk-sat-wrap");
    const satEl = document.getElementById("bk-sat-session");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const tierEl = document.getElementById("bk-tier");
    const freqEl = document.getElementById("bk-freq");
    const statusEl = document.getElementById("bk-status");

    const BOOKED_COUNTS = {
      "weekday": 6,
      "sat-1": 8,
      "sat-2": 9,
      "sat-3": 5,
      "sat-4": 4,
      "sat-5": 3
    };
    const MAX_SPOTS = 12;

    function updateBookingUI() {
      const isSat = dayEl.value === "saturday";
      satWrap.style.display = isSat ? "block" : "none";
      const key = isSat ? satEl.value : "weekday";
      const booked = BOOKED_COUNTS[key] || 4;
      dotsEl.innerHTML = Array.from({ length: MAX_SPOTS }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}" title="${i < booked ? "Booked" : "Open"}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of ${MAX_SPOTS} spots booked (${MAX_SPOTS - booked} open)`;

      const isMember = tierEl.value === "member";
      const prices = { "1": isMember ? 4800 : 7200, "2": isMember ? 7200 : 14000, "ind": isMember ? 1200 : 1800 };
      totalEl.textContent = `J$${(prices[freqEl.value] || 4800).toLocaleString()}`;
    }

    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        titleEl.textContent = `Book: ${btn.dataset.book}`;
        statusEl.style.display = "none";
        modal.classList.add("open");
        updateBookingUI();
      });
    });

    document.getElementById("bk-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
    [dayEl, satEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateBookingUI));

    document.getElementById("bk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      statusEl.textContent = "Slot reserved! Online card checkout (WiPay/Stripe) will connect here once merchant keys are added.";
      statusEl.style.display = "block";
    });
  }
});
