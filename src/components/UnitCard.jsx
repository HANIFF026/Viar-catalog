import { formatRupiah } from "../data/units";

export default function UnitCard({
  unit,
  isCompared,
  onToggleCompare,
  onToggleFeatured,
}) {
  const statusBadge =
    unit.status === "Tersedia"
      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/90 dark:text-emerald-300"
      : unit.status === "Indent"
        ? "bg-amber-100 text-amber-800 dark:bg-amber-950/90 dark:text-amber-300"
        : "bg-rose-100 text-rose-800 dark:bg-rose-950/90 dark:text-rose-300";

  return (
    <article
      className={`bg-white dark:bg-slate-900 border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${
        isCompared
          ? "border-sky-500 ring-2 ring-sky-500/30"
          : "border-slate-200 dark:border-slate-800"
      }`}
    >
      <div>
        <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <img
            src={unit.gambar}
            alt={unit.nama}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = `https://placehold.co/640x360/0f172a/f8fafc?text=${encodeURIComponent(
                unit.nama,
              )}`;
            }}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-white backdrop-blur-xs">
            {unit.kategori}
          </span>

          <span
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadge}`}
          >
            {unit.status}
          </span>
        </div>

        <div className="p-4 space-y-2.5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {unit.nama}
            </h2>
            <p className="text-base font-bold text-sky-600 dark:text-sky-400">
              {formatRupiah(unit.harga)}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
              {unit.tenaga}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
              {unit.jarakAtauKapasitas}
            </span>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
            {unit.deskripsi}
          </p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onToggleFeatured(unit.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
            unit.unggulan
              ? "bg-amber-100 border-amber-300 text-amber-900 dark:bg-amber-950/70 dark:border-amber-700 dark:text-amber-300"
              : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          {unit.unggulan ? "★ Unggulan" : "☆ Unggulan"}
        </button>

        <button
          type="button"
          onClick={() => onToggleCompare(unit.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
            isCompared
              ? "bg-sky-600 border-sky-600 text-white"
              : "bg-slate-900 border-slate-900 text-white hover:bg-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-700"
          }`}
        >
          {isCompared ? "✓ Dibandingkan" : "+ Bandingkan"}
        </button>
      </div>
    </article>
  );
}
