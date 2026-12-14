import { useState, useEffect } from "react";

const defaultForm = {
  nama: "",
  kategori: "Roda Tiga",
  status: "Tersedia",
  harga: "",
  tenaga: "",
  jarakAtauKapasitas: "",
  transmisi: "",
  gambar: "",
  deskripsi: "",
  unggulan: false,
};

export default function UnitForm({ initialUnit, onSubmitUnit, onCancel }) {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (initialUnit) {
      setForm({
        nama: initialUnit.nama || "",
        kategori: initialUnit.kategori || "Roda Tiga",
        status: initialUnit.status || "Tersedia",
        harga: initialUnit.harga ?? "",
        tenaga: initialUnit.tenaga || "",
        jarakAtauKapasitas: initialUnit.jarakAtauKapasitas || "",
        transmisi: initialUnit.transmisi || "",
        gambar: initialUnit.gambar || "",
        deskripsi: initialUnit.deskripsi || "",
        unggulan: Boolean(initialUnit.unggulan),
      });
    } else {
      setForm(defaultForm);
    }
  }, [initialUnit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nama.trim()) return;

    onSubmitUnit({
      ...form,
      harga: String(form.harga).trim(),
      gambar:
        form.gambar.trim() ||
        `https://placehold.co/640x360/0f172a/f8fafc?text=${encodeURIComponent(
          form.nama.trim(),
        )}`,
    });

    if (!initialUnit) setForm(defaultForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4 shadow-xs transition-colors"
    >
      <h2 className="font-semibold text-slate-900 dark:text-white">
        {initialUnit ? `Edit Unit: ${initialUnit.nama}` : "Tambah Unit Baru"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          type="text"
          required
          placeholder="Nama Unit (mis. Viar Q1)"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Harga bebas (tulis apa saja, mis. 21000000 atau Rp 21 juta)"
          value={form.harga}
          onChange={(e) => setForm({ ...form, harga: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />

        <select
          value={form.kategori}
          onChange={(e) => setForm({ ...form, kategori: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        >
          <option value="Roda Tiga">Roda Tiga</option>
          <option value="Motor Listrik">Motor Listrik</option>
          <option value="Sepeda Listrik">Sepeda Listrik</option>
          <option value="Trail">Trail</option>
        </select>

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        >
          <option value="Tersedia">Tersedia</option>
          <option value="Indent">Indent</option>
          <option value="Habis">Habis</option>
        </select>

        <input
          type="text"
          placeholder="Tenaga Mesin / Motor (mis. 800 Watt)"
          value={form.tenaga}
          onChange={(e) => setForm({ ...form, tenaga: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Jarak Tempuh / Daya Angkut (mis. 60 km)"
          value={form.jarakAtauKapasitas}
          onChange={(e) =>
            setForm({ ...form, jarakAtauKapasitas: e.target.value })
          }
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Transmisi (mis. Otomatis)"
          value={form.transmisi}
          onChange={(e) => setForm({ ...form, transmisi: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="URL Gambar atau /images/nama-file.jpg"
          value={form.gambar}
          onChange={(e) => setForm({ ...form, gambar: e.target.value })}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />

        <textarea
          rows="2"
          placeholder="Deskripsi singkat unit..."
          value={form.deskripsi}
          onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
          className="md:col-span-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={form.unggulan}
            onChange={(e) => setForm({ ...form, unggulan: e.target.checked })}
            className="rounded accent-sky-600"
          />
          Tandai sebagai unit unggulan
        </label>

        <div className="flex items-center gap-2">
          {initialUnit && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-lg text-sm border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              Batal
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-sky-600 text-white hover:bg-sky-500 transition cursor-pointer"
          >
            {initialUnit ? "Simpan Perubahan" : "Tambah Unit"}
          </button>
        </div>
      </div>
    </form>
  );
}
