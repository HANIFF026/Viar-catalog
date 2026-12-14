
export default function AboutPage({ onGoDashboard, onGoExplore, onGoManage }) {
  const highlights = [
    {
      title: "Dashboard Ringkas",
      desc: "Menampilkan total unit, jumlah unit unggulan, ketersediaan stok, rata-rata harga, dan rekap per kategori.",
    },
    {
      title: "Eksplorasi & Penyaringan",
      desc: "Mencari unit berdasarkan nama, menyaring kategori (Roda Tiga, Motor Listrik, Sepeda Listrik, Trail), dan memfilter unit unggulan.",
    },
    {
      title: "Kelola Unit (CRUD) & Penyimpanan Lokal",
      desc: "Menambah, mengedit, menghapus, dan mereset data unit dengan penyimpanan otomatis di browser menggunakan localStorage.",
    },
    {
      title: "Dark Mode & Light Mode",
      desc: "Tema terang dan gelap yang dapat diganti kapan saja dan tersimpan otomatis preferensinya.",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs transition-colors space-y-3">
        <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
          Tentang Aplikasi
        </span>

        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          ViarCatalog
        </h1>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          ViarCatalog adalah aplikasi katalog unit kendaraan Viar berbasis React,
          Vite, dan Tailwind CSS yang dirancang untuk memudahkan penelusuran
          model kendaraan, pemantauan ringkasan data di dashboard, serta
          pengelolaan daftar unit secara langsung.
        </p>

        <div className="pt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onGoDashboard}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-sky-600 text-white hover:bg-sky-500 transition cursor-pointer"
          >
            Ke Dashboard
          </button>
          <button
            type="button"
            onClick={onGoExplore}
            className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            Lihat Katalog
          </button>
          <button
            type="button"
            onClick={onGoManage}
            className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            Kelola Unit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs transition-colors space-y-1.5"
          >
            <h2 className="font-bold text-slate-900 dark:text-white">
              {item.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
