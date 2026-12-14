const makePosterImage = (kategori, nama, badge, bgA, bgB, accent) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgA}"/>
        <stop offset="100%" stop-color="${bgB}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#grad)"/>
    <circle cx="530" cy="70" r="130" fill="${accent}" fill-opacity="0.18"/>
    <circle cx="110" cy="310" r="110" fill="${accent}" fill-opacity="0.12"/>
    <rect x="32" y="28" width="170" height="32" rx="16" fill="${accent}" fill-opacity="0.22"/>
    <text x="117" y="49" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="13" font-weight="700">${kategori.toUpperCase()}</text>
    <text x="320" y="172" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="36" font-weight="800">${nama}</text>
    <text x="320" y="212" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="16" font-weight="600">${badge}</text>
    <rect x="220" y="242" width="200" height="6" rx="3" fill="${accent}"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const initialUnits = [
  {
    id: 1,
    nama: "Viar Karya 150",
    kategori: "Roda Tiga",
    status: "Tersedia",
    harga: "34.500.000",
    unggulan: true,
    tenaga: "150 cc",
    jarakAtauKapasitas: "Angkut 500 kg",
    transmisi: "Manual 5-Speed + Mundur",
    gambar: makePosterImage(
      "Roda Tiga",
      "Viar Karya 150",
      "Niaga Angkut • Bak Luas",
      "#0f172a",
      "#1e293b",
      "#f59e0b",
    ),
    deskripsi: "Cocok untuk angkut galon, gas, atau logistik usaha harian.",
  },
  {
    id: 2,
    nama: "Viar Q1",
    kategori: "Motor Listrik",
    status: "Tersedia",
    harga: "21.000.000",
    unggulan: true,
    tenaga: "800 Watt",
    jarakAtauKapasitas: "Jarak 60 km",
    transmisi: "Otomatis",
    gambar: makePosterImage(
      "Motor Listrik",
      "Viar Q1",
      "Electric Scooter • Ramah Lingkungan",
      "#082f49",
      "#0f172a",
      "#38bdf8",
    ),
    deskripsi: "Praktis untuk mobilitas harian dalam kota tanpa BBM.",
  },
  {
    id: 3,
    nama: "Viar U1",
    kategori: "Sepeda Listrik",
    status: "Tersedia",
    harga: "8.500.000",
    unggulan: false,
    tenaga: "350 Watt",
    jarakAtauKapasitas: "Jarak 45 km",
    transmisi: "Otomatis",
    gambar: makePosterImage(
      "Sepeda Listrik",
      "Viar U1",
      "Compact E-Bike • Jarak Dekat",
      "#064e3b",
      "#0f172a",
      "#34d399",
    ),
    deskripsi: "Ringkas untuk jarak dekat dan area kompleks.",
  },
  {
    id: 4,
    nama: "Viar Cross X 150",
    kategori: "Trail",
    status: "Indent",
    harga: "24.000.000",
    unggulan: true,
    tenaga: "150 cc",
    jarakAtauKapasitas: "Tangki 5,5 L",
    transmisi: "Manual 5-Speed",
    gambar: makePosterImage(
      "Trail",
      "Viar Cross X 150",
      "Off-Road • Upside Down",
      "#4c0519",
      "#0f172a",
      "#fb7185",
    ),
    deskripsi: "Pilihan untuk jalur off-road dan medan menanjak.",
  },
  {
    id: 5,
    nama: "Viar Karya Bit 100",
    kategori: "Roda Tiga",
    status: "Tersedia",
    harga: "29.500.000",
    unggulan: false,
    tenaga: "100 cc",
    jarakAtauKapasitas: "Angkut 300 kg",
    transmisi: "Manual 4-Speed + Mundur",
    gambar: makePosterImage(
      "Roda Tiga",
      "Viar Karya Bit 100",
      "Niaga Ramping • Gang Sempit",
      "#431407",
      "#0f172a",
      "#fb923c",
    ),
    deskripsi: "Ukuran lebih ringkas untuk jalan sempit atau gang.",
  },
  {
    id: 6,
    nama: "Viar New Q1L",
    kategori: "Motor Listrik",
    status: "Habis",
    harga: "22.500.000",
    unggulan: false,
    tenaga: "800 Watt (Dual Slot)",
    jarakAtauKapasitas: "Hingga 120 km",
    transmisi: "Otomatis",
    gambar: makePosterImage(
      "Motor Listrik",
      "Viar New Q1L",
      "Dual Battery Ready • Long Range",
      "#1e1b4b",
      "#0f172a",
      "#a5b4fc",
    ),
    deskripsi: "Opsi dual baterai untuk jarak tempuh lebih jauh.",
  },
];

export const formatRupiah = (nilai) => {
  if (nilai === undefined || nilai === null || String(nilai).trim() === "") {
    return "-";
  }
  const teks = String(nilai).trim();
  if (/^\d+$/.test(teks)) {
    return `Rp ${new Intl.NumberFormat("id-ID").format(Number(teks))}`;
  }
  return teks.toLowerCase().startsWith("rp") ? teks : `Rp ${teks}`;
};
