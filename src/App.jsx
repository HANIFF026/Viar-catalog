import { useState, useEffect } from "react";
import { initialUnits } from "./data/units";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import ExplorePage from "./pages/ExplorePage";
import ManagePage from "./pages/ManagePage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("viar-theme");
    return saved ? saved === "dark" : true;
  });

  const [units, setUnits] = useState(() => {
    const saved = localStorage.getItem("viar-units");
    return saved ? JSON.parse(saved) : initialUnits;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("viar-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("viar-theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("viar-units", JSON.stringify(units));
  }, [units]);

  const handleToggleFeatured = (id) => {
    setUnits((prev) =>
      prev.map((u) => (u.id === id ? { ...u, unggulan: !u.unggulan } : u))
    );
  };

  const handleAddUnit = (payload) => {
    setUnits((prev) => [{ ...payload, id: Date.now() }, ...prev]);
  };

  const handleUpdateUnit = (updated) => {
    setUnits((prev) =>
      prev.map((u) => (u.id === updated.id ? updated : u))
    );
  };

  const handleDeleteUnit = (id) => {
    setUnits((prev) => prev.filter((u) => u.id !== id));
  };

  const handleResetDefault = () => {
    setUnits(initialUnits);
    localStorage.removeItem("viar-units");
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === "dashboard" && (
          <DashboardPage
            units={units}
            onGoExplore={() => setActiveTab("explore")}
            onGoManage={() => setActiveTab("manage")}
          />
        )}

        {activeTab === "explore" && (
          <ExplorePage
            units={units}
            onToggleFeatured={handleToggleFeatured}
          />
        )}

        {activeTab === "manage" && (
          <ManagePage
            units={units}
            onAddUnit={handleAddUnit}
            onUpdateUnit={handleUpdateUnit}
            onDeleteUnit={handleDeleteUnit}
            onResetDefault={handleResetDefault}
          />
        )}

        {activeTab === "about" && (
          <AboutPage
            onGoDashboard={() => setActiveTab("dashboard")}
            onGoExplore={() => setActiveTab("explore")}
            onGoManage={() => setActiveTab("manage")}
          />
        )}
      </main>
    </div>
  );
}