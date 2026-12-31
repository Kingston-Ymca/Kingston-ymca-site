// Kingston YMCA — Shared Interactions & Booking System
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle + Dropdown + Instant Page Prefetch
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".nav-item > a").forEach((trigger) => {
    trigger.setAttribute("aria-expanded", "false");
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = trigger.parentElement.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.addEventListener("click", (e) => {
    document.querySelectorAll(".nav-item.open").forEach((item) => {
      if (!item.contains(e.target)) {
        item.classList.remove("open");
        item.querySelector(":scope > a")?.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".nav-item.open").forEach((item) => {
        item.classList.remove("open");
        item.querySelector(":scope > a")?.setAttribute("aria-expanded", "false");
      });
    }
  });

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

  // 2. Full-Width Split Carousel (index.html)
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const track = document.getElementById("program-carousel");
  const dots = document.querySelectorAll(".carousel-dot");
  if (prevBtn && nextBtn && track) {
    const slides = track.querySelectorAll(".split-slide");
    if (slides.length > 0) {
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
  }

  // 3. Inline Blur Validation (community.html & corporate-inquiry.html)
  const form = document.getElementById("involved-form");
  if (form) {
    const inputs = form.querySelectorAll(".input-field[required]");
    const checkbox = form.querySelector('input[type="checkbox"][required]');
    const status = document.getElementById("form-status");
    const validateField = (input) => {
      const group = input.closest(".form-group");
      const ok = input.checkValidity();
      if (group) group.classList.toggle("invalid", !ok);
      return ok;
    };
    inputs.forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => validateField(input));
      input.addEventListener("change", () => validateField(input));
    });
    if (checkbox) {
      checkbox.addEventListener("change", () => {
        if (checkbox.checked && status && status.textContent.includes("consent")) {
          status.style.display = "none";
        }
      });
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (status) status.style.display = "none";
      let valid = true;
      inputs.forEach((input) => {
        if (!validateField(input)) valid = false;
      });
      if (checkbox && !checkbox.checked) {
        valid = false;
        if (status) {
          status.style.color = "var(--ymca-red-dark)";
          status.textContent = "Please check the consent box before submitting.";
          status.style.display = "block";
        }
      }
      if (!valid) return;
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : "Send Message";
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }
      setTimeout(() => {
        if (status) {
          status.style.color = "#15803d";
          status.textContent = "Thank you! Your message for Kingston YMCA has been recorded.";
          status.style.display = "block";
        }
        form.reset();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalText; }
      }, 450);
    });
  }

  // 4. Dedicated Booking & Cart System (book.html)
  const bkForm = document.getElementById("bk-form");
  if (bkForm) {
    const params = new URLSearchParams(window.location.search);
    const rawKey = params.get("program") || "juniors";

    const PROGRAMS = {
      toddlers: {
        name: "Toddlers & Parent (9 mths – 3 yrs)",
        hideFreq: true,
        days: [{ value: "saturday", label: "Saturday" }],
        lockDay: true,
        times: { saturday: [{ value: "toddler-9am", label: "9:00 AM – 10:00 AM" }] },
        lockTime: true
      },
      juniors: {
        name: "Learn to Swim — Juniors",
        hideFreq: false,
        days: [
          { value: "weekday", label: "Weekdays (Mon–Fri)" },
          { value: "saturday", label: "Saturday (Separate Session Package)" }
        ],
        times: {
          weekday: [{ value: "wk-3pm", label: "3:00 PM – 4:00 PM" }],
          saturday: [
            { value: "sat-1", label: "Session 1 — 9:00 AM – 10:00 AM", order: 1 },
            { value: "sat-2", label: "Session 2 — 10:15 AM – 11:15 AM", order: 2 },
            { value: "sat-3", label: "Session 3 — 11:30 AM – 12:30 PM", order: 3 },
            { value: "sat-4", label: "Session 4 — 12:45 PM – 1:45 PM", order: 4 },
            { value: "sat-5", label: "Session 5 — 2:00 PM – 3:00 PM", order: 5 }
          ]
        }
      },
      youths: {
        name: "Learn to Swim — Youths (13 yrs+)",
        hideFreq: false,
        days: [
          { value: "weekday", label: "Weekdays (Mon–Fri)" },
          { value: "saturday", label: "Saturday" }
        ],
        times: {
          weekday: [{ value: "youth-5pm", label: "5:00 PM – 7:00 PM" }],
          saturday: [
            { value: "youth-sat-am", label: "7:00 AM – 9:00 AM" },
            { value: "youth-sat-pm", label: "3:00 PM – 5:00 PM" }
          ]
        }
      },
      adult: {
        name: "Adult Swimming (Members Only)",
        membersOnly: true,
        hideFreq: false,
        days: [
          { value: "mwf", label: "Mon, Wed & Fri" },
          { value: "tt", label: "Tue & Thu" },
          { value: "saturday", label: "Saturday (Separate Package)" }
        ],
        times: {
          mwf: [{ value: "adult-mwf", label: "6:00 PM – 8:30 PM" }],
          tt: [{ value: "adult-tt", label: "6:00 PM – 7:00 PM" }],
          saturday: [{ value: "adult-sat", label: "3:00 PM – 5:00 PM" }]
        }
      },
      masters: {
        name: "Masters Swimming (Members Only)",
        membersOnly: true,
        hideFreq: true,
        days: [
          { value: "weekday", label: "Weekdays (Mon–Fri)" },
          { value: "saturday", label: "Saturday" }
        ],
        times: {
          weekday: [{ value: "masters-5am", label: "5:00 AM – 7:00 AM" }],
          saturday: [{ value: "masters-6am", label: "6:00 AM – 9:00 AM" }]
        }
      },
      seniors: {
        name: "Senior Aqua Aerobics",
        hideFreq: true,
        days: [{ value: "mw", label: "Mondays & Wednesdays" }],
        lockDay: true,
        times: { mw: [{ value: "seniors-12pm", label: "12:00 PM – 1:00 PM" }] },
        lockTime: true
      }
    };

    const progKey = PROGRAMS[rawKey] ? rawKey : "juniors";
    const cfg = PROGRAMS[progKey];
    const titleEl = document.getElementById("bk-title");
    if (titleEl) titleEl.textContent = `Book: ${cfg.name}`;

    const tierEl = document.getElementById("bk-tier");
    const freqWrap = document.getElementById("bk-freq-wrap");
    const freqEl = document.getElementById("bk-freq");
    const dayEl = document.getElementById("bk-day");
    const timeEl = document.getElementById("bk-time");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const statusEl = document.getElementById("bk-status");

    if (cfg.membersOnly && tierEl) {
      tierEl.value = "member";
      tierEl.disabled = true;
    }

    if (dayEl) {
      dayEl.innerHTML = cfg.days.map((d) => `<option value="${d.value}">${d.label}</option>`).join("");
      dayEl.disabled = Boolean(cfg.lockDay);
    }

    const BOOKED_COUNTS = { "sat-1": 8, "sat-2": 9, "sat-3": 5, "sat-4": 4, "sat-5": 3, "toddler-9am": 6 };
    let cart = [];
    try {
      const parsed = JSON.parse(localStorage.getItem("kymca_cart_v1") || "[]");
      if (Array.isArray(parsed)) cart = parsed;
    } catch {
      cart = [];
    }

    function showStatus(msg, isError = false) {
      if (!statusEl) return;
      statusEl.style.color = isError ? "var(--ymca-red-dark)" : "#15803d";
      statusEl.textContent = msg;
      statusEl.style.display = "block";
    }

    function populateTimes() {
      if (!dayEl || !timeEl) return;
      const list = cfg.times[dayEl.value] || [];
      timeEl.innerHTML = list.map((t) => `<option value="${t.value}" data-order="${t.order || 0}">${t.label}</option>`).join("");
      timeEl.disabled = Boolean(cfg.lockTime || list.length <= 1);
      if (freqWrap) {
        const isSatJuniors = progKey === "juniors" && dayEl.value === "saturday";
        freqWrap.style.display = (cfg.hideFreq || isSatJuniors) ? "none" : "block";
      }
      updateUI();
    }

    function getPrice() {
      const m = !tierEl || tierEl.value === "member";
      if (progKey === "seniors") return m ? 1500 : 2250;
      if (progKey === "toddlers" || progKey === "masters") return m ? 5000 : 7400;
      if (progKey === "juniors" && dayEl?.value === "saturday") return m ? 5000 : 7400;
      const map = { "1": m ? 5000 : 7400, "2": m ? 7400 : 14200, "3": m ? 9200 : 18200, "4": m ? 10400 : 20200, "ind": m ? 1400 : 2000 };
      return map[freqEl?.value] || 5000;
    }

    function updateUI() {
      if (!timeEl) return;
      const booked = BOOKED_COUNTS[timeEl.value] || 4;
      if (dotsEl) {
        dotsEl.innerHTML = Array.from({ length: 12 }, (_, i) =>
          `<span class="spot-dot ${i < booked ? "booked" : ""}"></span>`
        ).join("");
      }
      if (spotsText) spotsText.textContent = `${booked} of 12 spots booked (${12 - booked} open)`;
      if (totalEl) totalEl.textContent = `J$${getPrice().toLocaleString()}`;
    }

    function renderCart() {
      const countEl = document.getElementById("cart-count");
      const subEl = document.getElementById("cart-subtotal");
      const listEl = document.getElementById("cart-items");
      const btnEl = document.getElementById("cart-checkout-btn");
      if (countEl) countEl.textContent = cart.length;
      const sub = cart.reduce((s, item) => s + item.price, 0);
      if (subEl) subEl.textContent = `J$${sub.toLocaleString()}`;
      if (!listEl || !btnEl) return;
      if (!cart.length) {
        listEl.innerHTML = `<p style="margin:0;">Your cart is empty.</p>`;
        btnEl.style.display = "none";
        return;
      }
      btnEl.style.display = "block";
      listEl.innerHTML = cart.map((item, i) => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem 0; border-bottom:1px solid var(--slate-200);">
          <div><strong>${item.program}</strong><br><small>${item.dayLabel} · ${item.timeLabel} (${item.tier})</small></div>
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <strong>J$${item.price.toLocaleString()}</strong>
            <button type="button" class="btn btn-outline" aria-label="Remove item from cart" style="min-height:32px; padding:0.2rem 0.6rem;" onclick="removeCartItem(${i})">✕</button>
          </div>
        </div>
      `).join("");
    }

    window.removeCartItem = (i) => {
      cart.splice(i, 1);
      localStorage.setItem("kymca_cart_v1", JSON.stringify(cart));
      renderCart();
      if (!cart.length && statusEl) statusEl.style.display = "none";
    };

    function addCurrentToCart() {
      const selectedOpt = timeEl?.options[timeEl.selectedIndex];
      const dayOpt = dayEl?.options[dayEl.selectedIndex];
      if (!selectedOpt || !dayOpt) return false;
      const order = Number(selectedOpt.dataset.order || 0);
      const tierLabel = tierEl?.value === "member" ? "Member" : "Non-Member";
      const timeVal = selectedOpt.value;

      if (cart.some((x) => x.progKey === progKey && x.day === dayEl.value && x.timeVal === timeVal && x.tier === tierLabel)) {
        showStatus("This exact session is already in your cart.", true);
        return false;
      }

      if (progKey === "juniors" && dayEl.value === "saturday") {
        const satOrders = cart.filter((x) => x.progKey === "juniors" && x.day === "saturday").map((x) => x.order);
        if (satOrders.length > 0 && !satOrders.includes(order - 1) && !satOrders.includes(order + 1)) {
          showStatus("Saturday Juniors sessions must be consecutive (e.g., 9:00–10:00 then 10:15–11:15).", true);
          return false;
        }
      }
      cart.push({
        progKey,
        program: cfg.name,
        day: dayEl.value,
        dayLabel: dayOpt.text,
        timeVal,
        timeLabel: selectedOpt.text,
        order,
        tier: tierLabel,
        price: getPrice()
      });
      localStorage.setItem("kymca_cart_v1", JSON.stringify(cart));
      renderCart();
      showStatus("Added to cart!");
      return true;
    }

    dayEl?.addEventListener("change", populateTimes);
    [timeEl, tierEl, freqEl].forEach((el) => el?.addEventListener("change", updateUI));
    document.getElementById("bk-add-cart")?.addEventListener("click", addCurrentToCart);
    bkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (addCurrentToCart()) {
        showStatus("Proceeding to checkout! Online card payment (WiPay/Stripe) will connect here.");
      }
    });
    document.getElementById("cart-checkout-btn")?.addEventListener("click", () => {
      showStatus(`Checking out ${cart.length} item(s) — online card payment (WiPay/Stripe) will connect here.`);
    });

    populateTimes();
    renderCart();
  }
});
