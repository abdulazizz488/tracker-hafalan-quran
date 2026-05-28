// App.jsx - Komponen utama aplikasi Tracker Hafalan Qur'an
import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import HafalanCard from "./components/HafalanCard";
import ProgressCard from "./components/ProgressCard";
import MurojaahCard from "./components/MurojaahCard";
import RecapCard from "./components/RecapCard";
import ChartSection from "./components/ChartSection";
import HistoryCard from "./components/HistoryCard";
import StatisticsCard from "./components/StatisticsCard";
import "./styles/variables.css";
import "./App.css";

function App() {
  const [activeMenu, setActiveMenu]     = useState("dashboard");
  const [darkMode, setDarkMode]         = useState(false);
  const [sidebarOpen, setSidebarOpen]   = useState(false);
  // State toggle sidebar desktop
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [hafalanData, setHafalanData] = useState(() => {
    try {
      const saved = localStorage.getItem("hafalan-quran-data");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    const savedDark = localStorage.getItem("hafalan-dark-mode");
    if (savedDark === "true") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("hafalan-quran-data", JSON.stringify(hafalanData));
  }, [hafalanData]);

  useEffect(() => {
    localStorage.setItem("hafalan-dark-mode", darkMode);
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  const handleTambahHafalan   = (h)  => setHafalanData((p) => [...p, h]);
  const handleHapusHafalan    = (id) => setHafalanData((p) => p.filter((h) => h.id !== id));
  const handleToggleMurojaah  = (id) => setHafalanData((p) => p.map((h) => h.id === id ? { ...h, murojaah: !h.murojaah } : h));
  const handleResetAll        = ()   => setHafalanData([]);

  const renderContent = () => {
    const props = { hafalanData, darkMode };
    switch (activeMenu) {
      case "dashboard":  return <Dashboard {...props} />;
      case "tambah":     return <HafalanCard {...props} onTambahHafalan={handleTambahHafalan} />;
      case "progress":   return <ProgressCard {...props} />;
      case "murojaah":   return <MurojaahCard {...props} onToggleMurojaah={handleToggleMurojaah} />;
      case "recap":      return <RecapCard {...props} />;
      case "riwayat":    return <HistoryCard {...props} onHapus={handleHapusHafalan} onToggleMurojaah={handleToggleMurojaah} onResetAll={handleResetAll} />;
      case "statistik":  return <div className="statistik-page"><StatisticsCard {...props} /><ChartSection {...props} /></div>;
      default:           return <Dashboard {...props} />;
    }
  };

  return (
    <div className={`app-wrapper ${darkMode ? "dark" : ""} ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        darkMode={darkMode}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />

      <div className="main-area">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />

        <main className="page-content">
          <div className="content-wrapper">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
