// RecapCard - Rekap hafalan harian, mingguan, dan bulanan
import React, { useState } from "react";
import "../styles/RecapCard.css";

const RecapCard = ({ hafalanData, darkMode }) => {
  const [activeTab, setActiveTab] = useState("harian");

  const today = new Date();

  // ===== REKAP HARIAN =====
  // Kelompokkan hafalan per hari menggunakan .reduce()
  const rekapHarian = hafalanData.reduce((acc, h) => {
    const tgl = new Date(h.tanggal).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const key = new Date(h.tanggal).toDateString();
    if (!acc[key]) {
      acc[key] = { tanggal: tgl, key, items: [], totalAyat: 0 };
    }
    acc[key].items.push(h);
    acc[key].totalAyat += h.jumlahAyat;
    return acc;
  }, {});

  const harian = Object.values(rekapHarian)
    .sort((a, b) => new Date(b.key) - new Date(a.key))
    .slice(0, 7); // 7 hari terakhir

  // ===== REKAP MINGGUAN =====
  const getWeekNumber = (date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 4 - (d.getDay() || 7));
    const yearStart = new Date(d.getFullYear(), 0, 1);
    return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  };

  const rekapMingguan = hafalanData.reduce((acc, h) => {
    const d = new Date(h.tanggal);
    const week = getWeekNumber(d);
    const year = d.getFullYear();
    const key = `${year}-W${week}`;

    if (!acc[key]) {
      // Hitung tanggal awal minggu
      const startOfWeek = new Date(d);
      startOfWeek.setDate(d.getDate() - d.getDay() + 1);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      acc[key] = {
        key,
        label: `Minggu ke-${week} (${startOfWeek.toLocaleDateString("id-ID", { day: "numeric", month: "short" })} - ${endOfWeek.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })})`,
        items: [],
        totalAyat: 0,
        hariAktif: new Set(),
      };
    }
    acc[key].items.push(h);
    acc[key].totalAyat += h.jumlahAyat;
    acc[key].hariAktif.add(new Date(h.tanggal).toDateString());
    return acc;
  }, {});

  const mingguan = Object.values(rekapMingguan)
    .map((w) => ({ ...w, hariAktif: w.hariAktif.size }))
    .sort((a, b) => b.key.localeCompare(a.key))
    .slice(0, 4); // 4 minggu terakhir

  // ===== REKAP BULANAN =====
  const rekapBulanan = hafalanData.reduce((acc, h) => {
    const d = new Date(h.tanggal);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const label = d.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

    if (!acc[key]) {
      acc[key] = { key, label, items: [], totalAyat: 0, hariAktif: new Set() };
    }
    acc[key].items.push(h);
    acc[key].totalAyat += h.jumlahAyat;
    acc[key].hariAktif.add(new Date(h.tanggal).toDateString());
    return acc;
  }, {});

  const bulanan = Object.values(rekapBulanan)
    .map((b) => ({ ...b, hariAktif: b.hariAktif.size }))
    .sort((a, b) => b.key.localeCompare(a.key))
    .slice(0, 6); // 6 bulan terakhir

  const tabs = [
    { id: "harian", label: "📅 Harian", data: harian },
    { id: "mingguan", label: "📆 Mingguan", data: mingguan },
    { id: "bulanan", label: "🗓️ Bulanan", data: bulanan },
  ];

  const activeData = tabs.find((t) => t.id === activeTab)?.data || [];

  return (
    <div className={`recap-container ${darkMode ? "dark" : ""}`}>
      <div className="recap-header">
        <h2>📅 Rekap Hafalan</h2>
        <p>Pantau konsistensi hafalan kamu dari waktu ke waktu</p>
      </div>

      {/* Tab Selector */}
      <div className="recap-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`recap-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Konten Rekap */}
      {activeData.length === 0 ? (
        <div className="recap-empty">
          <div className="empty-icon">📋</div>
          <p>Belum ada data rekap</p>
          <span>Mulai tambahkan hafalan untuk melihat rekap</span>
        </div>
      ) : (
        <div className="recap-list">
          {activeData.map((item, idx) => (
            <div key={item.key || idx} className="recap-item">
              <div className="recap-item-header">
                <div className="recap-date">
                  {activeTab === "harian" ? (
                    <>
                      <span className="recap-day-icon">
                        {new Date(item.key).toDateString() === today.toDateString()
                          ? "🌟"
                          : "📅"}
                      </span>
                      <span>{item.tanggal}</span>
                      {new Date(item.key).toDateString() === today.toDateString() && (
                        <span className="today-badge">Hari Ini</span>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="recap-day-icon">
                        {idx === 0 ? "🌟" : "📅"}
                      </span>
                      <span>{item.label}</span>
                    </>
                  )}
                </div>
                <div className="recap-total">
                  <span className="recap-ayat">{item.totalAyat}</span>
                  <span className="recap-ayat-label">ayat</span>
                </div>
              </div>

              {/* Detail per sesi */}
              <div className="recap-sessions">
                {item.items.map((h) => (
                  <div key={h.id} className="recap-session-item">
                    <span className="session-surah">{h.surahNama}</span>
                    <span className="session-ayat">
                      Ayat {h.ayatMulai}-{h.ayatSelesai}
                    </span>
                    <span className={`session-kualitas kualitas-${h.kualitas}`}>
                      {h.kualitas === "lancar"
                        ? "🟢"
                        : h.kualitas === "baik"
                        ? "🟡"
                        : "🔴"}
                    </span>
                  </div>
                ))}
              </div>

              {/* Info tambahan untuk mingguan/bulanan */}
              {activeTab !== "harian" && (
                <div className="recap-extra">
                  <span>📅 {item.hariAktif} hari aktif</span>
                  <span>📝 {item.items.length} sesi</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecapCard;
