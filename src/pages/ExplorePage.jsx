import { useState } from "react";
import UnitCard from "../components/UnitCard";

export default function ExplorePage({ units = [], onToggleFeatured }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const categories = [
    "Semua",
    "Roda Tiga",
    "Motor Listrik",
    "Sepeda Listrik",
    "Trail",
  ];

  const safeUnits = Array.isArray(units) ? units : [];

  const filteredUnits = safeUnits.filter((unit) => {
    const nama = String(unit?.nama || "").toLowerCase();
    const matchesSearch = nama.includes(searchQuery.trim().toLowerCase());
    const matchesCategory =
      selectedCategory === "Semua" || unit?.kategori === selectedCategory;
    const matchesFeatured = !onlyFeatured || Boolean(unit?.unggulan);
    return matchesSearch && matchesCategory && matchesFeatured;
  });

  const handleResetFilter = () => {
    setSearchQuery("");
    setSelectedCategory("Semua");
    setOnlyFeatured(false);
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Katalog Unit Viar
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Cari unit, saring kategori, atau tandai unit unggulan.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-center shadow-xs transition-colors">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nama unit (mis. Karya, Q1)..."
          className="md:col-span-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "Semua" ? "Semua Kategori" : cat}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyFeatured((prev) => !prev)}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium border transition cursor-pointer ${
              onlyFeatured
                ? "bg-amber-100 border-amber-300 text-amber-900 dark:bg-amber-950/70 dark:border-amber-700 dark:text-amber-300"
                : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            {onlyFeatured ? "★ Unggulan" : "Semua Unit"}
          </button>

          <button
            type="button"
            onClick={handleResetFilter}
            className="px-3 py-2 rounded-lg text-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {filteredUnits.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-2 transition-colors">
          <p className="font-semibold text-slate-800 dark:text-white">
            Tidak ada unit yang cocok
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Coba ubah kata kunci pencarian atau klik tombol Reset.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredUnits.map((unit) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              onToggleFeatured={onToggleFeatured}
            />
          ))}
        </div>
      )}
    </section>
  );
}
