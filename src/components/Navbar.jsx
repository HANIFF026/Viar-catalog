export default function Navbar({
  activeTab,
  setActiveTab,
  isDark,
  onToggleDark,
}) {
  const menus = [
    { id: "dashboard", label: "Dashboard" },
    { id: "explore", label: "Explore" },
    { id: "manage", label: "Kelola Unit" },
    { id: "about", label: "Tentang" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-600 text-white font-black flex items-center justify-center">
            V
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
            ViarCatalog
          </span>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2 flex-wrap justify-end">
          {menus.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveTab(m.id)}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                activeTab === m.id
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {m.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onToggleDark}
            className="ml-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium transition cursor-pointer"
          >
            {isDark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
