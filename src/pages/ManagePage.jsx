import { useState } from "react";
import UnitForm from "../components/UnitForm";
import { formatRupiah } from "../data/units";

export default function ManagePage({
  units,
  onAddUnit,
  onUpdateUnit,
  onDeleteUnit,
  onResetDefault,
}) {
  const [editingUnit, setEditingUnit] = useState(null);

  const handleSave = (payload) => {
    if (editingUnit) {
      onUpdateUnit({ ...editingUnit, ...payload });
      setEditingUnit(null);
    } else {
      onAddUnit(payload);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Kelola Unit
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Tambah unit baru, ubah data & gambar unit, atau hapus unit dari
            katalog.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingUnit(null);
            onResetDefault();
          }}
          className="text-xs font-medium px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
        >
          Reset Data Awal
        </button>
      </div>

      <UnitForm
        initialUnit={editingUnit}
        onSubmitUnit={handleSave}
        onCancel={() => setEditingUnit(null)}
      />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs transition-colors">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Daftar Unit ({units.length})
          </h2>
        </div>

        {units.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Belum ada data unit. Silakan tambah unit baru lewat form di atas.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {units.map((unit) => (
              <div
                key={unit.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={unit.gambar}
                    alt={unit.nama}
                    className="w-20 h-14 rounded-lg object-cover bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700"
                  />

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {unit.nama}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                        {unit.kategori}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                        {unit.status}
                      </span>
                      {unit.unggulan && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                          ★ Unggulan
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {formatRupiah(unit.harga)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingUnit(unit);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (editingUnit?.id === unit.id) setEditingUnit(null);
                      onDeleteUnit(unit.id);
                    }}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/70 dark:text-rose-300 dark:hover:bg-rose-950 transition cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
