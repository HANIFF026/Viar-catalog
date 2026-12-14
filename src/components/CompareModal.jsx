import { formatRupiah } from "../data/units";

export default function CompareModal({
  units,
  onClose,
  onRemoveUnit,
  onClear,
}) {
  if (!units || units.length === 0) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Perbandingan Unit Viar ({units.length}/3)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bandingkan spesifikasi dan harga sebelum memilih unit terbaik.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClear}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 cursor-pointer"
            >
              Hapus Semua
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-5 overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr>
                <th className="p-3 w-40 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  Spesifikasi
                </th>
                {units.map((u) => (
                  <th
                    key={u.id}
                    className="p-3 min-w-[200px] border-b border-slate-200 dark:border-slate-800 align-top"
                  >
                    <div className="space-y-2">
                      <img
                        src={u.gambar}
                        alt={u.nama}
                        className="w-full h-28 object-cover rounded-xl bg-slate-800"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {u.nama}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveUnit(u.id)}
                          className="text-xs text-rose-500 hover:underline cursor-pointer"
                        >
                          Lepas
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">
                  Harga OTR
                </td>
                {units.map((u) => (
                  <td
                    key={u.id}
                    className="p-3 font-bold text-sky-600 dark:text-sky-400"
                  >
                    {formatRupiah(u.harga)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">
                  Kategori
                </td>
                {units.map((u) => (
                  <td key={u.id} className="p-3">
                    {u.kategori}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">
                  Status Stok
                </td>
                {units.map((u) => (
                  <td key={u.id} className="p-3">
                    {u.status}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">
                  Mesin / Motor
                </td>
                {units.map((u) => (
                  <td key={u.id} className="p-3">
                    {u.tenaga || "-"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">
                  Kapasitas / Jarak
                </td>
                {units.map((u) => (
                  <td key={u.id} className="p-3">
                    {u.jarakAtauKapasitas || "-"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">
                  Transmisi
                </td>
                {units.map((u) => (
                  <td key={u.id} className="p-3">
                    {u.transmisi || "-"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
