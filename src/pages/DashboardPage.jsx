import { formatRupiah } from "../data/units";

export default function DashboardPage({ units, onGoExplore, onGoManage }) {
  const totalUnit = units.length;
  const totalUnggulan = units.filter((u) => u.unggulan).length;
  const tersediaCount = units.filter((u) => u.status === "Tersedia").length;
  const rataHarga =
    totalUnit > 0
      ? Math.round(
          units.reduce((acc, item) => acc + (Number(item.harga) || 0), 0) /
            totalUnit,
        )
      : 0;

  const kategoriList = [
    "Roda Tiga",
    "Motor Listrik",
    "Sepeda Listrik",
    "Trail",
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Dashboard ViarCatalog
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Ringkasan stok, unit unggulan, dan sebaran kategori katalog Viar.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onGoExplore}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-sky-600 text-white hover:bg-sky-500 transition cursor-pointer"
          >
            Buka Katalog
          </button>
          <button
            type="button"
            onClick={onGoManage}
            className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            Kelola Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Unit
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalUnit} Unit
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Unit Unggulan
          </p>
          <p className="text-2xl font-extrabold text-amber-500 mt-1">
            ★ {totalUnggulan}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Stok Tersedia
          </p>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {tersediaCount} Unit
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Rata-rata Harga
          </p>
          <p className="text-xl font-extrabold text-sky-600 dark:text-sky-400 mt-1">
            {formatRupiah(rataHarga)}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h2 className="font-bold text-slate-900 dark:text-white">
          Sebaran Unit per Kategori
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {kategoriList.map((kat) => {
            const count = units.filter((u) => u.kategori === kat).length;
            return (
              <div
                key={kat}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
              >
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {kat}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                  {count} unit
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
