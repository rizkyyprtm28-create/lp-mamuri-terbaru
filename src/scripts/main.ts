import { WHATSAPP_NUMBER } from "../data/bumbusego";

const PRICE_MAP: Record<string, Record<string, number>> = {
  "Original": { "210gr": 35900 },
  "Jawa Jadul": { "115gr": 26900, "210gr": 36900 },
  "Sereh Daun Jeruk": { "115gr": 25900, "210gr": 35900 },
  "Teri Medan": { "115gr": 26900, "210gr": 38900 },
  "Padang": { "115gr": 27900, "210gr": 40900 },
  "Tongkol": { "115gr": 27900, "210gr": 41900 },
  "Paket 3 Rasa 115gr": { "115gr": 78900 },
  "Paket 2 Rasa 210gr": { "210gr": 74900 },
  "Custom Bundling": { "115gr": 41000, "210gr": 41000 },
};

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
  const form = document.getElementById("order-form") as HTMLFormElement | null;
  const statusEl = document.getElementById("form-status");
  const varianSelect = document.getElementById("varian") as HTMLSelectElement | null;
  const ukuranSelect = document.getElementById("ukuran") as HTMLSelectElement | null;

  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const isWhatsAppReady = /^62[1-9]\d{7,12}$/.test(cleanNumber);

  function syncSizes(): void {
    if (!varianSelect || !ukuranSelect) return;
    const prices = PRICE_MAP[varianSelect.value];

    Array.from(ukuranSelect.options).forEach((opt) => {
      if (!opt.value) return;
      opt.disabled = prices ? !prices[opt.value] : false;
    });

    if (prices) {
      const availableSizes = Object.keys(prices);
      if (availableSizes.length === 1) {
        ukuranSelect.value = availableSizes[0];
      } else if (ukuranSelect.value && !prices[ukuranSelect.value]) {
        ukuranSelect.value = "";
      }
    }
  }

  function showStatus(text: string): void {
    if (statusEl) statusEl.textContent = text;
  }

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
      const variant = String(data.get("varian") ?? "");
      const size = String(data.get("ukuran") ?? "");
      const qty = Number(data.get("jumlah")) || 1;
      const note = String(data.get("catatan") ?? "").trim();

      const lines = [
        "Halo Bumbusego, saya ingin pesan:",
        `Nama: ${nama}`,
        `Varian: ${variant}`,
        `Ukuran: ${size}`,
        `Jumlah: ${qty} botol`,
      ];

      if (note) {
        lines.push(`Catatan: ${note}`);
      }

      lines.push("", "Mohon konfirmasi ongkir dan cara pembayarannya.");
      openWhatsAppChat(cleanNumber, lines.join("\n"));
    });
  }

  document.querySelectorAll<HTMLElement>(".flavour, .custom-card").forEach((card) => {
    card.addEventListener("click", () => {
      const heading = card.querySelector("h3");
      const name = card.dataset.variant || heading?.textContent?.trim() || "";
      if (varianSelect && name) {
        varianSelect.value = name;
        syncSizes();
      }
    });
  });

  varianSelect?.addEventListener("change", syncSizes);
  syncSizes();

  if (!isWhatsAppReady) {
    showStatus("Pratinjau: nomor WhatsApp toko belum diatur.");
  }

  initMotion();
}

function initMotion(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const groups: Array<[string, number]> = [
    [".feature", 70],
    [".step", 70],
    [".flavour", 55],
    [".prow", 35],
    [".pack", 45],
    [".custom-card", 0],
    [".review-collage img", 40],
    [".faq-card", 45],
  ];

  groups.forEach(([selector, delayStep]) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el, index) => {
      el.style.setProperty("--d", `${index * delayStep}ms`);
      el.classList.add("reveal");
    });
  });

  const singleReveals = [
    ".how-title",
    ".how .hl",
    ".how-per-portion",
    ".flavours-title",
    ".flavors .hl",
    ".prices-title",
    ".prices .hl",
    ".price-head",
    ".serving-tip",
    ".reviews-ribbon",
    ".reviews-count",
    ".reviews-sub",
    ".faq-ribbon",
    ".faq-title",
    ".order-title",
    ".closing-title",
    ".closing-copy",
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
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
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
    .querySelectorAll(".hl, .best-seller, .ambient-float, .faq-card")
    .forEach((el) => ambientObserver.observe(el));

  const countEl = document.querySelector<HTMLElement>(".reviews-count");
  if (countEl) {
    const target = 60000;
    const formatter = new Intl.NumberFormat("id-ID");
    let hasAnimated = false;

    const countObserver = new IntersectionObserver(
      (entries) => {
        if (hasAnimated || !entries.some((entry) => entry.isIntersecting)) return;
        hasAnimated = true;
        countObserver.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 800);
          const eased = 1 - Math.pow(1 - progress, 3);
          countEl.textContent = `${formatter.format(Math.round(target * eased))}+`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    countObserver.observe(countEl);
  }
}

initLandingPage();
