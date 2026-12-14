export interface FeatureItem {
  title: string;
  description: string;
}

export interface StepItem {
  image: string;
  width: number;
  height: number;
  alt: string;
  label: string;
}

export interface FlavorItem {
  name: string;
  meta: string;
  note: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  bestSeller?: boolean;
}

export interface PriceValue {
  strike: string;
  sale: string;
}

export interface PriceRow {
  variant: string;
  bestSeller?: boolean;
  p115?: PriceValue;
  p210: PriceValue;
}

export interface BundleCard {
  title: string;
  strike: string;
  sale: string;
  side: "left" | "right";
}

export interface ReviewImage {
  src: string;
  width: number;
  height: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = "6289681962091";
export const DISPLAY_PHONE = "0896-8196-2091";

export const FEATURES: FeatureItem[] = [
  {
    title: "Nggak perlu ngulek dari awal",
    description: "Bumbu siap pakai untuk stok di dapur.",
  },
  {
    title: "Nggak perlu lama nyiapin makanan",
    description: "Tinggal cemplungin bumbu, sat-set langsung jadi.",
  },
  {
    title: "Dibuat dari bawang dan cabai segar",
    description: "Tanpa pengawet, jadi lebih alami dan aman untuk kesehatan.",
  },
];

export const STEPS: StepItem[] = [
  {
    image: "/assets/figma/nasi-putih.webp",
    width: 450,
    height: 298,
    alt: "Semangkuk nasi putih",
    label: "Siapkan nasi dan lauk",
  },
  {
    image: "/assets/figma/original.webp",
    width: 540,
    height: 540,
    alt: "Botol bumbu Bumbusego",
    label: "Tambahkan Bumbusego",
  },
  {
    image: "/assets/figma/nasi-goreng.webp",
    width: 790,
    height: 440,
    alt: "Sepiring nasi goreng",
    label: "Masak, lalu sajikan",
  },
];

export const FLAVORS: FlavorItem[] = [
  {
    name: "Original",
    meta: "Tidak pedas · 210gr",
    note: "Bisa untuk bumbu masak",
    image: "/assets/figma/original.webp",
    width: 540,
    height: 540,
    alt: "Bumbu Nasi Goreng Original",
    bestSeller: true,
  },
  {
    name: "Jawa Jadul",
    meta: "Sedang · 115gr · 210gr",
    note: "Rasa nasgor klasik",
    image: "/assets/figma/jawa-jadul.webp",
    width: 540,
    height: 540,
    alt: "Bumbu Nasi Goreng Jawa Jadul",
    bestSeller: true,
  },
  {
    name: "Sereh Daun Jeruk",
    meta: "Sedang · 115gr · 210gr",
    note: "Wangi aroma yang khas",
    image: "/assets/figma/sereh-daun-jeruk.webp",
    width: 540,
    height: 540,
    alt: "Bumbu Nasi Goreng Sereh Daun Jeruk",
  },
  {
    name: "Teri Medan",
    meta: "Sedang · 115gr · 210gr",
    note: "Sudah ada teri di dalamnya",
    image: "/assets/figma/teri-medan.webp",
    width: 540,
    height: 540,
    alt: "Bumbu Nasi Goreng Teri Medan",
  },
  {
    name: "Padang",
    meta: "Pedas · 115gr · 210gr",
    note: "Rasa khas Padang yang kuat",
    image: "/assets/figma/padang.webp",
    width: 540,
    height: 540,
    alt: "Bumbu Nasi Goreng Padang",
  },
  {
    name: "Tongkol",
    meta: "Pedas · 115gr · 210gr",
    note: "Bisa jadi sambal",
    image: "/assets/figma/tongkol.webp",
    width: 540,
    height: 357,
    alt: "Bumbu Nasi Goreng Tongkol",
  },
];

export const PRICE_ROWS: PriceRow[] = [
  {
    variant: "Original",
    bestSeller: true,
    p210: { strike: "Rp40.000", sale: "Rp35.900" },
  },
  {
    variant: "Jawa Jadul",
    bestSeller: true,
    p115: { strike: "Rp40.000", sale: "Rp26.900" },
    p210: { strike: "Rp60.000", sale: "Rp36.900" },
  },
  {
    variant: "Sereh",
    p115: { strike: "Rp40.000", sale: "Rp25.900" },
    p210: { strike: "Rp60.000", sale: "Rp35.900" },
  },
  {
    variant: "Teri Medan",
    p115: { strike: "Rp40.000", sale: "Rp26.900" },
    p210: { strike: "Rp60.000", sale: "Rp38.900" },
  },
  {
    variant: "Padang",
    p115: { strike: "Rp40.000", sale: "Rp27.900" },
    p210: { strike: "Rp60.000", sale: "Rp40.900" },
  },
  {
    variant: "Tongkol",
    p115: { strike: "Rp40.000", sale: "Rp27.900" },
    p210: { strike: "Rp60.000", sale: "Rp41.900" },
  },
];

export const BUNDLES: BundleCard[] = [
  {
    title: "Paket 3 Rasa 115gr",
    strike: "Rp120.000",
    sale: "Rp78.900",
    side: "left",
  },
  {
    title: "Paket 2 Rasa 210gr",
    strike: "Rp120.000",
    sale: "Rp74.900",
    side: "right",
  },
];

export const REVIEWS: ReviewImage[] = [
  { src: "/assets/figma/review-0790.webp", width: 1088, height: 554 },
  { src: "/assets/figma/review-0789.webp", width: 1004, height: 530 },
  { src: "/assets/figma/review-0796.webp", width: 1086, height: 608 },
  { src: "/assets/figma/review-0793.webp", width: 1086, height: 502 },
  { src: "/assets/figma/review-0792.webp", width: 1092, height: 426 },
  { src: "/assets/figma/review-0794.webp", width: 1088, height: 448 },
];

export const FAQS: FaqItem[] = [
  {
    question: "Varian mana yang tidak pedas?",
    answer:
      "Original tidak pedas. Jawa Jadul, Sereh Daun Jeruk, dan Teri Medan pedas sedang. Padang dan Tongkol pedas. Periksa komposisi serta informasi alergen pada kemasan sesuai kebutuhan keluarga.",
  },
  {
    question: "Apakah Bumbusego bisa langsung dimakan?",
    answer:
      "Bisa. Bumbunya sudah matang, jadi bisa langsung disantap seperti sambal atau pendamping nasi. Setelah dibuka, simpan sesuai petunjuk kemasan.",
  },
  {
    question: "Bagaimana takaran penggunaannya?",
    answer:
      "Ikuti takaran dan petunjuk memasak pada label kemasan sesuai ukuran botol. Jumlah porsi bergantung pada takaran yang digunakan.",
  },
  {
    question: "Bagaimana cara menyimpannya?",
    answer:
      "Gunakan sendok yang bersih dan kering, lalu tutup kemasan rapat. Ikuti petunjuk penyimpanan dan tanggal kedaluwarsa pada kemasan.",
  },
  {
    question: "Dikirim dari mana? Berapa ongkirnya?",
    answer:
      "Pengiriman dari Temanggung, Jawa Tengah. Ongkir dan estimasi tiba dikonfirmasi melalui WhatsApp sesuai alamat tujuan.",
  },
  {
    question: "Bagaimana cara memesannya?",
    answer:
      "Pilih varian, ukuran, dan jumlah botol di bawah. Tombol pemesanan membuka WhatsApp dengan rincian pilihan Bunda. Tekan Kirim di WhatsApp, lalu konfirmasikan pesanan dengan admin.",
  },
];

export const ORDER_VARIANTS: string[] = [
  "Original",
  "Jawa Jadul",
  "Sereh Daun Jeruk",
  "Teri Medan",
  "Padang",
  "Tongkol",
  "Paket 3 Rasa 115gr",
  "Paket 2 Rasa 210gr",
  "Custom Bundling",
];
