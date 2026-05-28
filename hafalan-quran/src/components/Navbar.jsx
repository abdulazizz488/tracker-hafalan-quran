// Navbar - Header dengan toggle sidebar, dark mode, tanggal
import React from "react";
import "../styles/Navbar.css";

const Navbar = ({
  darkMode, setDarkMode,
  setSidebarOpen, sidebarOpen,
  sidebarCollapsed, setSidebarCollapsed,
}) => {
  const today = new Date();
  const dateStr = today.toLocaleDateString("id-ID", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
  const hijriDate = new Intl.DateTimeFormat("id-u-ca-islamic", {
    day: "numeric", month: "long", year: "numeric",
  }).format(today);

  return (
    <header className={`navbar ${darkMode ? "dark" : ""}`}>
      {/* Kiri: hamburger mobile + tombol toggle sidebar desktop + tanggal */}
      <div className="navbar-left">
        {/* Hamburger — mobile */}
        <button
          className="hamburger-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Sidebar"
        >
          <span></span><span></span><span></span>
        </button>

        {/* Toggle sidebar desktop */}
        <button
          className="sidebar-toggle-btn"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          title={sidebarCollapsed ? "Tampilkan Sidebar" : "Sembunyikan Sidebar"}
        >
          <span className="toggle-bars">
            <span></span><span></span><span></span>
          </span>
        </button>

        <div className="navbar-date">
          <span className="date-masehi">📅 {dateStr}</span>
          <span className="date-hijri">🌙 {hijriDate}</span>
        </div>
      </div>

      {/* Kanan: dark mode + avatar */}
      <div className="navbar-right">
        <button
          className={`dark-toggle ${darkMode ? "active" : ""}`}
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Mode Terang" : "Mode Gelap"}
        >
          <span className="toggle-icon">{darkMode ? "☀️" : "🌙"}</span>
          <span className="toggle-label">{darkMode ? "Light" : "Dark"}</span>
        </button>

        <div className="navbar-avatar">
          <span>🕌</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
