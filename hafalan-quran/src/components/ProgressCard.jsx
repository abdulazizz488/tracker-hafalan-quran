// ProgressCard - Menampilkan progress hafalan per juz
import React, { useState } from "react";
import "../styles/ProgressCard.css";

// Estimasi total ayat per juz (rata-rata ~200 ayat per juz)
const AYAT_PER_JUZ = {
  1: 286, 2: 286, 3: 200, 4: 176, 5: 120,
  6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
  11: 123, 12: 111, 13: 43, 14: 99, 15: 111,
  16: 128, 17: 111, 18: 110, 19: 98, 20: 135,
  21: 112, 22: 78, 23: 118, 24: 64, 25: 77,
  26: 227, 27: 93, 28: 88, 29: 69, 30: 60,
};

const ProgressCard = ({ hafalanData, darkMode }) => {
  const [filterJuz, setFilterJuz] = useState("semua");

  // Hitung progress per juz menggunakan .reduce()
  const progressPerJuz = hafalanData.reduce((acc, item) => {
    const juz = item.juz;
    if (!acc[juz]) {
      acc[juz] = { juz, totalAyat: 0, entries: [], surahSet: new Set() };
    }
    acc[juz].totalAyat += item.jumlahAyat;
    acc[juz].entries.push(item);
    acc[juz].surahSet.add(item.surahNama);
    return acc;
  }, {});

  // Konversi ke array dan hitung persentase
  const juzProgress = Object.values(progressPerJuz)
    .map((p) => ({
      ...p,
      surahList: [...p.surahSet],
      persentase: Math.min(
        Math.round((p.totalAyat / (AYAT_PER_JUZ[p.juz] || 200)) * 100),
        100
      ),
    }))
    .sort((a, b) => a.juz - b.juz);

  // Filter berdasarkan pilihan
  const filteredProgress =
    filterJuz === "semua"
      ? juzProgress
      : filterJuz === "selesai"
      ? juzProgress.filter((p) => p.persentase >= 100)
      : juzProgress.filter((p) => p.persentase < 100 && p.persentase > 0);

  // Warna progress bar berdasarkan persentase
  const getProgressColor = (persen) => {
    if (persen >= 100) return "var(--color-gold)";
    if (persen >= 75) return "var(--color-emerald)";
    if (persen >= 50) return "var(--color-teal)";
    if (persen >= 25) return "var(--color-blue)";
    return "var(--color-purple)";
  };

  const getProgressLabel = (persen) => {
    if (persen >= 100) return "✅ Selesai";
    if (persen >= 75) return "🔥 Hampir";
    if (persen >= 50) return "📈 Setengah";
    if (persen >= 25) return "🌱 Mulai";
    return "⏳ Baru";
  };

  return (
    <div className={`progress-container ${darkMode ? "dark" : ""}`}>
      <div className="progress-header">
        <h2>📊 Progress Hafalan Per Juz</h2>
        <p>Pantau perkembangan hafalan kamu di setiap juz</p>
      </div>

      {/* Filter */}
      <div className="progress-filter">
        {["semua", "selesai", "proses"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filterJuz === f ? "active" : ""}`}
            onClick={() => setFilterJuz(f)}
          >
            {f === "semua" ? "🌐 Semua" : f === "selesai" ? "✅ Selesai" : "⏳ Proses"}
          </button>
        ))}
      </div>

      {/* Daftar Progress */}
      {filteredProgress.length === 0 ? (
        <div className="progress-empty">
          <div className="empty-icon">📖</div>
          <p>Belum ada data hafalan</p>
          <span>Mulai tambahkan hafalan kamu!</span>
        </div>
      ) : (
        <div className="progress-list">
          {filteredProgress.map((item) => (
            <div key={item.juz} className="progress-item">
              <div className="progress-item-header">
                <div className="juz-badge">Juz {item.juz}</div>
                <div className="progress-meta">
                  <span className="progress-label" style={{ color: getProgressColor(item.persentase) }}>
                    {getProgressLabel(item.persentase)}
                  </span>
                  <span className="progress-persen">{item.persentase}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="progress-bar-wrapper">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${item.persentase}%`,
                    background: getProgressColor(item.persentase),
                  }}
                />
              </div>

              {/* Detail */}
              <div className="progress-detail">
                <span>📿 {item.totalAyat} ayat dihafal</span>
                <span>📜 {item.surahList.length} surah</span>
                <span>📝 {item.entries.length} sesi</span>
              </div>

              {/* Surah yang dihafal */}
              <div className="surah-tags">
                {item.surahList.map((s) => (
                  <span key={s} className="surah-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary total */}
      {juzProgress.length > 0 && (
        <div className="progress-summary">
          <div className="summary-item">
            <span className="summary-num">{juzProgress.length}</span>
            <span className="summary-label">Juz Aktif</span>
          </div>
          <div className="summary-item">
            <span className="summary-num">
              {juzProgress.filter((p) => p.persentase >= 100).length}
            </span>
            <span className="summary-label">Juz Selesai</span>
          </div>
          <div className="summary-item">
            <span className="summary-num">
              {juzProgress.reduce((sum, p) => sum + p.totalAyat, 0)}
            </span>
            <span className="summary-label">Total Ayat</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressCard;
