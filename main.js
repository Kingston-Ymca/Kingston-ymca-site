// Kingston YMCA — Shared Interactions & Booking System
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

  document.querySelectorAll(".nav-item > a").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      trigger.parentElement.classList.toggle("open");
    });
  });

  document.addEventListener("click", (e) => {
    document.querySelectorAll(".nav-item.open").forEach((item) => {
      if (!item.contains(e.target)) item.classList.remove("open");
    });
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

  // 3. Inline Blur Validation (community.html & corporate-inquiry.html)
  const form = document.getElementById("involved-form");
  if (form) {
    const inputs = form.querySelectorAll(".input-field[required]");
    const checkbox = form.querySelector('input[type="checkbox"][required]');
    const status = document.getElementById("form-status");
    inputs.forEach((input) => {
      input.addEventListener("blur", () => {
        const group = input.closest(".form-group");
        if (group) group.classList.toggle("invalid", !input.checkValidity());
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
      if (checkbox && !checkbox.checked) {
        valid = false;
        if (status) {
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
    const progKey = params.get("program") || "juniors";

    const PROGRAMS = {
      toddlers: {
        name: "Toddlers & Parent (9 mths – 3 yrs)",
        hideFreq: true,
        days: [{ value: "saturday", label: "Saturday (Only Day Available)" }],
        lockDay: true,
        times: { saturday: [{ value: "toddler-9am", label: "9:00 AM – 10:00 AM (Fixed)" }] },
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
      adult: {
        name: "Adult Swimming (Members Only)",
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
        days: [{ value: "mw", label: "Mondays & Wednesdays (Only Days Available)" }],
        lockDay: true,
        times: { mw: [{ value: "seniors-12pm", label: "12:00 PM – 1:00 PM (Fixed)" }] },
        lockTime: true
      }
    };

    const cfg = PROGRAMS[progKey] || PROGRAMS.juniors;
    document.getElementById("bk-title").textContent = `Book: ${cfg.name}`;

    const tierEl = document.getElementById("bk-tier");
    const freqWrap = document.getElementById("bk-freq-wrap");
    const freqEl = document.getElementById("bk-freq");
    const dayEl = document.getElementById("bk-day");
    const timeEl = document.getElementById("bk-time");
    const dotsEl = document.getElementById("bk-dots");
    const spotsText = document.getElementById("bk-spots-text");
    const totalEl = document.getElementById("bk-total");
    const statusEl = document.getElementById("bk-status");

    freqWrap.style.display = cfg.hideFreq ? "none" : "block";
    dayEl.innerHTML = cfg.days.map((d) => `<option value="${d.value}">${d.label}</option>`).join("");
    dayEl.disabled = Boolean(cfg.lockDay);

    const BOOKED_COUNTS = { "sat-1": 8, "sat-2": 9, "sat-3": 5, "sat-4": 4, "sat-5": 3, "toddler-9am": 6 };
    let cart = JSON.parse(localStorage.getItem("kymca_cart_v1") || "[]");

    function populateTimes() {
      const list = cfg.times[dayEl.value] || [];
      timeEl.innerHTML = list.map((t) => `<option value="${t.value}" data-order="${t.order || 0}">${t.label}</option>`).join("");
      timeEl.disabled = Boolean(cfg.lockTime || list.length <= 1);
      updateUI();
    }

    function getPrice() {
      const m = tierEl.value === "member";
      if (progKey === "seniors") return m ? 1500 : 2250;
      if (progKey === "toddlers" || progKey === "masters") return m ? 5000 : 7400;
      const map = { "1": m ? 5000 : 7400, "2": m ? 7400 : 14200, "3": m ? 9200 : 18200, "4": m ? 10400 : 20200, "ind": m ? 1400 : 2000 };
      return map[freqEl.value] || 5000;
    }

    function updateUI() {
      const booked = BOOKED_COUNTS[timeEl.value] || 4;
      dotsEl.innerHTML = Array.from({ length: 12 }, (_, i) =>
        `<span class="spot-dot ${i < booked ? "booked" : ""}"></span>`
      ).join("");
      spotsText.textContent = `${booked} of 12 spots booked (${12 - booked} open)`;
      totalEl.textContent = `J$${getPrice().toLocaleString()}`;
    }

    function renderCart() {
      document.getElementById("cart-count").textContent = cart.length;
      const sub = cart.reduce((s, item) => s + item.price, 0);
      document.getElementById("cart-subtotal").textContent = `J$${sub.toLocaleString()}`;
      const listEl = document.getElementById("cart-items");
      const btnEl = document.getElementById("cart-checkout-btn");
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
            <button type="button" class="btn btn-outline" style="min-height:32px; padding:0.2rem 0.6rem;" onclick="removeCartItem(${i})">✕</button>
          </div>
        </div>
      `).join("");
    }

    window.removeCartItem = (i) => {
      cart.splice(i, 1);
      localStorage.setItem("kymca_cart_v1", JSON.stringify(cart));
      renderCart();
    };

    function addCurrentToCart() {
      const selectedOpt = timeEl.options[timeEl.selectedIndex];
      const order = Number(selectedOpt?.dataset.order || 0);
      if (progKey === "juniors" && dayEl.value === "saturday") {
        const satOrders = cart.filter((x) => x.progKey === "juniors" && x.day === "saturday").map((x) => x.order);
        if (satOrders.length > 0 && !satOrders.includes(order - 1) && !satOrders.includes(order + 1)) {
          statusEl.textContent = "Saturday Juniors sessions must be consecutive (e.g., 9:00–10:00 then 10:15–11:15).";
          statusEl.style.display = "block";
          return false;
        }
      }
      cart.push({
        progKey,
        program: cfg.name,
        day: dayEl.value,
        dayLabel: dayEl.options[dayEl.selectedIndex].text,
        timeLabel: selectedOpt.text,
        order,
        tier: tierEl.value === "member" ? "Member" : "Non-Member",
        price: getPrice()
      });
      localStorage.setItem("kymca_cart_v1", JSON.stringify(cart));
      renderCart();
      statusEl.textContent = "Added to cart!";
      statusEl.style.display = "block";
      return true;
    }

    dayEl.addEventListener("change", populateTimes);
    [timeEl, tierEl, freqEl].forEach((el) => el.addEventListener("change", updateUI));
    document.getElementById("bk-add-cart").addEventListener("click", addCurrentToCart);
    bkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (addCurrentToCart()) {
        statusEl.textContent = "Proceeding to checkout! Online card payment (WiPay/Stripe) will connect here.";
      }
    });
    document.getElementById("cart-checkout-btn").addEventListener("click", () => {
      statusEl.textContent = `Checking out ${cart.length} item(s) — online card payment (WiPay/Stripe) will connect here.`;
      statusEl.style.display = "block";
    });

    populateTimes();
    renderCart();
  }
});
