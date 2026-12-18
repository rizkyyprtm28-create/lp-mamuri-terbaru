export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export interface StepItem {
  step: number;
  image: string;
  width: number;
  height: number;
  alt: string;
  label: string;
}

export interface VariantItem {
  id: "msg" | "non-msg";
  name: string;
  badge: string;
  weight: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  accent: "red" | "green";
  defaultCombo: string;
}

export interface OfferPackage {
  id: "coba-coba" | "hemat";
  label: string;
  qtyLabel: string;
  price: number;
  priceFormatted: string;
  strikePrice?: string;
  savingsBadge?: string;
  lead: string;
  choiceNote: string;
  bullets: string[];
  cta: string;
  featured?: boolean;
  combos: string[];
}

export const BRAND_NAME = "Mamuri";
export const BRAND_TAGLINE = "Bumbu Ajaib Serbaguna";
export const WHATSAPP_NUMBER = "6282227776521";
export const DISPLAY_PHONE = "0822-2777-6521";

export const HERO = {
  eyebrow: "Bumbu Ajaib Serbaguna · 195g",
  title: "Masak enak nggak harus ribet dan boros!",
  highlight: "SATU BUMBU, 1001 MENU",
  description:
    "Cukup satu bumbu untuk 1001 menu masakan. Nggak perlu repot ngulek, racik banyak bumbu, atau pusing atur takaran setiap hari.",
  offerNote:
    "Mulai Rp35.000, sudah dapat Bumbu Ajaib Mamuri, akses e-course & member area, serta konsultasi dengan chef.",
  cta: "MAU MASAK LEBIH PRAKTIS!",
};

export const PROBLEMS: string[] = [
  "Harus menyiapkan banyak macam bumbu.",
  "Waktu habis buat mengupas, mengiris, dan mengulek.",
  "Belanja bumbu makin banyak setiap ganti menu.",
  "Bingung menentukan takaran dan ide masakan.",
];

export const SOLUTION = {
  eyebrow: "SOLUSI DAPUR PRAKTIS",
  title: "Kenalin, Bumbu Ajaib Mamuri!",
  description:
    "Bumbu serbaguna dari bahan dan rempah pilihan yang bikin urusan masak sehari-hari lebih simpel. Cukup tambahkan Mamuri sesuai takaran dan selera, lalu olah bahan favoritmu.",
  punchline: "Lebih sedikit persiapan, lebih banyak waktu buat keluarga.",
};

export const BENEFITS: string[] = [
  "Nggak perlu repot ngulek dan meracik banyak bumbu.",
  "Bisa digunakan untuk berbagai menu masakan.",
  "Hemat waktu persiapan di dapur.",
  "Membantu menjaga konsistensi rasa masakan.",
  "Bisa digunakan hingga 20 kali masak per botol.",
  "Tersedia varian MSG dan Non-MSG.",
];

export const VALUE_ITEMS: ValueItem[] = [
  {
    number: "01",
    title: "Bumbu Ajaib Mamuri",
    description:
      "Satu botol bisa digunakan hingga 20 kali masak. Ganti menu sesukamu tanpa harus repot racik banyak bumbu.",
  },
  {
    number: "02",
    title: "FREE akses e-course & member area",
    description:
      "Nggak perlu bingung cari resep setiap hari. Temukan inspirasi menu, tutorial memasak, dan tips dapur praktis yang bisa kamu akses saat membutuhkan ide.",
  },
  {
    number: "03",
    title: "FREE konsultasi dengan chef",
    description:
      "Bingung besok mau masak apa? Punya bahan di kulkas tapi nggak tahu mau diolah jadi apa? Diskusikan langsung dengan chef untuk mendapatkan inspirasi dan solusi memasak.",
  },
];

export const MENU_IDEAS: string[] = [
  "Nasi goreng",
  "Bihun goreng",
  "Sayur sop",
  "Tumis kangkung",
  "Ayam lada hitam",
  "Aneka tumisan",
];

export const STEPS: StepItem[] = [
  {
    step: 1,
    image: "/assets/mamuri/nasi-putih.webp",
    width: 450,
    height: 298,
    alt: "Bahan masakan favorit siap diolah",
    label: "Siapkan bahan masakan favoritmu.",
  },
  {
    step: 2,
    image: "/assets/mamuri/mamuri-msg.webp",
    width: 800,
    height: 800,
    alt: "Botol Bumbu Ajaib Mamuri",
    label: "Tambahkan Bumbu Ajaib Mamuri sesuai takaran dan selera.",
  },
  {
    step: 3,
    image: "/assets/mamuri/nasi-goreng.webp",
    width: 800,
    height: 450,
    alt: "Hidangan matang siap disajikan dengan Bumbu Ajaib Mamuri",
    label: "Masak hingga matang, lalu sajikan.",
  },
];

export const VARIANTS: VariantItem[] = [
  {
    id: "msg",
    name: "Mamuri MSG",
    badge: "Gurih Pas",
    weight: "Berat Bersih 195g · Hingga 20x Masak",
    description:
      "Rasa gurih untuk melengkapi berbagai masakan sehari-hari. Cocok buat kamu yang ingin masak praktis dengan cita rasa yang pas.",
    image: "/assets/mamuri/mamuri-msg.webp",
    width: 800,
    height: 800,
    alt: "Botol Bumbu Ajaib Serbaguna Mamuri MSG 195g",
    accent: "red",
    defaultCombo: "1 MSG",
  },
  {
    id: "non-msg",
    name: "Mamuri Non-MSG",
    badge: "Tanpa MSG",
    weight: "Berat Bersih 195g · Hingga 20x Masak",
    description:
      "Pilihan praktis untuk kamu yang menginginkan bumbu tanpa MSG tambahan. Tetap bisa berkreasi dengan berbagai menu favorit keluarga.",
    image: "/assets/mamuri/mamuri-non-msg.webp",
    width: 800,
    height: 800,
    alt: "Botol Bumbu Ajaib Serbaguna Mamuri Non-MSG 195g",
    accent: "green",
    defaultCombo: "1 Non-MSG",
  },
];

export const TRUST_BADGES: Array<{ label: string; detail: string }> = [
  { label: "Halal", detail: "Aman dikonsumsi sekeluarga" },
  { label: "BPOM", detail: "Terdaftar & terjamin mutunya" },
  { label: "Tanpa Pengawet", detail: "Dari bahan & rempah pilihan" },
];

export const OFFERS: OfferPackage[] = [
  {
    id: "coba-coba",
    label: "PAKET COBA-COBA",
    qtyLabel: "1 BOTOL",
    price: 35000,
    priceFormatted: "Rp35.000",
    strikePrice: "Rp55.000",
    savingsBadge: "HEMAT Rp20.000",
    lead: "Baru pertama kali coba Mamuri? Rasakan sendiri praktisnya!",
    choiceNote: "Pilih: 1 MSG atau 1 Non-MSG.",
    bullets: [
      "Hingga 20 kali masak (estimasi Rp1.750 sekali masak).",
      "FREE e-course & member area.",
      "FREE konsultasi dengan chef.",
    ],
    cta: "AKU MAU COBA DULU!",
    combos: ["1 MSG", "1 Non-MSG"],
  },
  {
    id: "hemat",
    label: "PAKET HEMAT",
    qtyLabel: "2 BOTOL",
    price: 68000,
    priceFormatted: "Rp68.000",
    strikePrice: "Rp110.000",
    savingsBadge: "HEMAT Rp42.000",
    lead: "Hemat Rp42.000 dari harga normal dua botol!",
    choiceNote: "Bebas pilih kombinasi: 2 MSG, 2 Non-MSG, atau 1 MSG + 1 Non-MSG.",
    bullets: [
      "Hingga 40 kali masak (estimasi Rp1.700 sekali masak).",
      "FREE e-course & member area.",
      "FREE konsultasi dengan chef.",
      "Stok lebih banyak, harga per botol lebih hemat.",
    ],
    cta: "AKU MAU PAKET HEMAT!",
    featured: true,
    combos: ["1 MSG + 1 Non-MSG", "2 MSG", "2 Non-MSG"],
  },
];
