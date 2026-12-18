import { OFFERS, WHATSAPP_NUMBER } from "../data/mamuri";

const OFFER_MAP = new Map(OFFERS.map((offer) => [offer.id, offer]));
const currencyFormatter = new Intl.NumberFormat("id-ID");

function formatRupiah(amount: number): string {
  return `Rp${currencyFormatter.format(amount)}`;
}

function openWhatsAppChat(phone: string, message: string): void {
  const url = `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  const win = window.open(url, "_blank");
  if (win) {
    win.opener = null;
  } else {
    window.location.assign(url);
  }
}

export function initLandingPage(): void {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }

  window.addEventListener("pageshow", () => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  });

  const form = document.getElementById("order-form") as HTMLFormElement | null;
  const statusEl = document.getElementById("form-status");
  const paketSelect = document.getElementById("paket") as HTMLSelectElement | null;
  const comboSelect = document.getElementById("kombinasi") as HTMLSelectElement | null;
  const jumlahInput = document.getElementById("jumlah") as HTMLInputElement | null;
  const totalEl = document.getElementById("order-total");

  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const isWhatsAppReady = /^62[1-9]\d{7,12}$/.test(cleanNumber);

  function showStatus(text: string): void {
    if (statusEl) statusEl.textContent = text;
  }

  function updateTotal(): void {
    if (!paketSelect || !jumlahInput || !totalEl) return;
    const offer = OFFER_MAP.get(paketSelect.value as "coba-coba" | "hemat");
    const qty = Math.max(1, Math.min(20, Number(jumlahInput.value) || 1));
    if (!offer) return;
    totalEl.textContent = formatRupiah(offer.price * qty);
  }

  function syncCombos(preferredCombo?: string): void {
    if (!paketSelect || !comboSelect) return;
    const offer = OFFER_MAP.get(paketSelect.value as "coba-coba" | "hemat");
    if (!offer) return;

    const current = preferredCombo || comboSelect.value;
    comboSelect.innerHTML = "";
    offer.combos.forEach((combo) => {
      const opt = document.createElement("option");
      opt.value = combo;
      opt.textContent = combo;
      if (combo === current) opt.selected = true;
      comboSelect.appendChild(opt);
    });

    if (!offer.combos.includes(comboSelect.value)) {
      comboSelect.value = offer.combos[0];
    }

    updateTotal();
  }

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href")?.slice(1);
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll<HTMLElement>("[data-select-package]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const pkgId = trigger.dataset.selectPackage;
      const combo = trigger.dataset.selectCombo;
      if (paketSelect && pkgId && OFFER_MAP.has(pkgId as "coba-coba" | "hemat")) {
        paketSelect.value = pkgId;
        syncCombos(combo);
      }
    });
  });

  paketSelect?.addEventListener("change", () => syncCombos());
  jumlahInput?.addEventListener("input", updateTotal);
  syncCombos();

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-submitted");

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (!isWhatsAppReady) {
        showStatus("Pratinjau: nomor WhatsApp toko belum diatur.");
        return;
      }

      const data = new FormData(form);
      const nama = String(data.get("nama") ?? "").trim();
      const paketId = String(data.get("paket") ?? "hemat") as "coba-coba" | "hemat";
      const offer = OFFER_MAP.get(paketId);
      const combo = String(data.get("kombinasi") ?? "");
      const qty = Math.max(1, Number(data.get("jumlah")) || 1);
      const note = String(data.get("catatan") ?? "").trim();
      const total = offer ? formatRupiah(offer.price * qty) : "";

      const lines = [
        "Halo Mamuri, saya ingin pesan Bumbu Ajaib Mamuri:",
        `Nama: ${nama}`,
        `Paket: ${offer ? `${offer.label} (${offer.qtyLabel})` : paketId}`,
        `Varian/Kombinasi: ${combo}`,
        `Jumlah: ${qty} paket`,
      ];

      if (total) {
        lines.push(`Estimasi Total: ${total} (belum termasuk ongkir)`);
      }

      if (note) {
        lines.push(`Catatan: ${note}`);
      }

      lines.push(
        "",
        "Mohon info ongkir, cara pembayaran, serta aktivasi bonus e-course & konsultasi chef ya."
      );
      openWhatsAppChat(cleanNumber, lines.join("\n"));
    });
  }

  if (!isWhatsAppReady) {
    showStatus("Pratinjau: nomor WhatsApp toko belum diatur.");
  }

  initCountdown();
  initProofSlider();
  initMotion();
}

function initProofSlider(): void {
  const slider = document.getElementById("proof-slider");
  const prevBtn = document.getElementById("proof-prev");
  const nextBtn = document.getElementById("proof-next");
  const dots = document.querySelectorAll<HTMLElement>("#proof-dots span");
  if (!slider) return;

  const slideCount = dots.length || 4;

  const updateDots = () => {
    const width = slider.clientWidth || 1;
    const idx = Math.max(0, Math.min(slideCount - 1, Math.round(slider.scrollLeft / width)));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
  };

  prevBtn?.addEventListener("click", () => {
    const width = slider.clientWidth;
    if (slider.scrollLeft <= 10) {
      slider.scrollTo({ left: width * (slideCount - 1), behavior: "smooth" });
    } else {
      slider.scrollBy({ left: -width, behavior: "smooth" });
    }
  });

  nextBtn?.addEventListener("click", () => {
    const width = slider.clientWidth;
    if (slider.scrollLeft + width >= slider.scrollWidth - 10) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: width, behavior: "smooth" });
    }
  });

  slider.addEventListener("scroll", updateDots, { passive: true });
}

function initCountdown(): void {
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  if (!hoursEl || !minutesEl || !secondsEl) return;

  const STORAGE_KEY = "mamuri_promo_end";
  const DURATION_MS = 2 * 60 * 60 * 1000 + 15 * 60 * 1000;

  let endTime = Number(localStorage.getItem(STORAGE_KEY) || 0);
  if (!endTime || endTime <= Date.now()) {
    endTime = Date.now() + DURATION_MS;
    localStorage.setItem(STORAGE_KEY, String(endTime));
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  const render = () => {
    let diff = endTime - Date.now();
    if (diff <= 0) {
      endTime = Date.now() + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(endTime));
      diff = DURATION_MS;
    }

    const totalSec = Math.floor(diff / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    hoursEl.textContent = pad(hrs);
    minutesEl.textContent = pad(mins);
    secondsEl.textContent = pad(secs);
  };

  render();
  window.setInterval(render, 1000);
}

function initMotion(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const groups: Array<[string, number]> = [
    [".problem-item", 65],
    [".benefit-tile", 55],
    [".value-card", 75],
    [".menu-chip", 35],
    [".step-row", 75],
    [".variant-card", 80],
    [".trust-badge", 60],
    [".offer-card", 90],
  ];

  groups.forEach(([selector, delayStep]) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el, index) => {
      el.style.setProperty("--d", `${index * delayStep}ms`);
      el.classList.add("reveal");
    });
  });

  const singleReveals = [
    ".section-title",
    ".section-lead",
    ".solution-stage",
    ".proof-stage",
    ".order-card",
    ".closing-card",
  ];

  singleReveals.forEach((selector) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      el.classList.add("reveal");
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const ambientObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-live", entry.isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  document
    .querySelectorAll(".hl, .ambient-float")
    .forEach((el) => ambientObserver.observe(el));
}

initLandingPage();
