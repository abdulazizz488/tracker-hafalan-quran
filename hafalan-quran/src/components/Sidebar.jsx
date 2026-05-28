// Sidebar - Navigasi utama dengan tombol collapse/expand
import React from "react";
import "../styles/Sidebar.css";

const menuItems = [
  { id: "dashboard", icon: "🏠", label: "Dashboard" },
  { id: "tambah",    icon: "➕", label: "Tambah Hafalan" },
  { id: "progress",  icon: "📊", label: "Progress Juz" },
  { id: "murojaah",  icon: "🔄", label: "Murojaah" },
  { id: "recap",     icon: "📅", label: "Rekap" },
  { id: "riwayat",   icon: "📜", label: "Riwayat" },
  { id: "statistik", icon: "📈", label: "Statistik" },
];

const Sidebar = ({
  activeMenu, setActiveMenu, darkMode,
  sidebarOpen, setSidebarOpen,
  sidebarCollapsed, setSidebarCollapsed,
}) => {
  return (
    <>
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarCollapsed ? "collapsed" : ""} ${sidebarOpen ? "open" : ""}`}>

        {/* Brand + tombol collapse */}
        <div className="sidebar-brand">
          <div className="brand-icon">☪</div>
          {!sidebarCollapsed && (
            <div className="brand-text">
              <span className="brand-title">HafalanKu</span>
              <span className="brand-sub">Qur'an Tracker</span>
            </div>
          )}
          {/* Tombol collapse — hanya desktop */}
          <button
            className="collapse-btn"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? "Perluas Sidebar" : "Ciutkan Sidebar"}
          >
            {sidebarCollapsed ? "▶" : "◀"}
          </button>
        </div>

        {/* Navigasi */}
        <nav className="sidebar-nav">
          {!sidebarCollapsed && <p className="nav-label">MENU UTAMA</p>}
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeMenu === item.id ? "active" : ""} ${sidebarCollapsed ? "icon-only" : ""}`}
              onClick={() => { setActiveMenu(item.id); setSidebarOpen(false); }}
              title={sidebarCollapsed ? item.label : ""}
            >
              <span className="nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="nav-text">{item.label}</span>}
              {!sidebarCollapsed && activeMenu === item.id && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        {/* Footer */}
        {!sidebarCollapsed && (
          <div className="sidebar-footer">
            <div className="sidebar-quote">
              <p>"وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا"</p>
              <span>QS. Al-Muzzammil: 4</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
