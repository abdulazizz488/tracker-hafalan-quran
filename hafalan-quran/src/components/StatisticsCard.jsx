// StatisticsCard - Menampilkan statistik hafalan lengkap
import React from "react";
import "../styles/StatisticsCard.css";

const StatisticsCard = ({ hafalanData, darkMode }) => {
  const today = new Date();
  const todayStr = today.toDateString();

  // Statistik menggunakan .filter() dan .reduce()
  const hafalanHariIni = hafalanData.filter(
    (h) => new Date(h.tanggal).toDateString() === todayStr
  );

  const totalAyatHariIni = hafalanHariIni.reduce(
    (sum, h) => sum + h.jumlahAyat, 0
  );

  const totalAyatKeseluruhan = hafalanData.reduce(
    (sum, h) => sum + h.jumlahAyat, 0
  );

  const totalHalamanKeseluruhan = hafalanData.reduce(
    (sum, h) => sum + (h.jumlahHalaman || 0), 0
  );

  // Juz unik yang sudah dihafal
  const juzUnik = [...new Set(hafalanData.map((h) => h.juz))];

  // Surah unik
  const surahUnik = [...new Set(hafalanData.map((h) => h.surahNama))];

  // Streak hari berturut-turut
  const getStreak = () => {
    if (hafalanData.length === 0) return 0;
    const dates = [...new Set(
      hafalanData.map((h) => new Date(h.tanggal).toDateString())
    )].sort((a, b) => new Date(b) - new Date(a));

    let streak = 0;
    let current = new Date();
    current.setHours(0, 0, 0, 0);

    for (const dateStr of dates) {
      const d = new Date(dateStr);
      d.setHours(0, 0, 0, 0);
      const diff = Math.round((current - d) / (1000 * 60 * 60 * 24));
      if (diff === 0 || diff === streak) {
        streak++;
        current = d;
      } else {
        break;
      }
    }
    return streak;
  };

  // Kualitas hafalan
  const kualitasCount = hafalanData.reduce((acc, h) => {
    acc[h.kualitas] = (acc[h.kualitas] || 0) + 1;
    return acc;
  }, {});

  // Rata-rata ayat per hari
  const hariAktif = [...new Set(
    hafalanData.map((h) => new Date(h.tanggal).toDateString())
  )].length;
  const rataAyatPerHari = hariAktif > 0
    ? Math.round(totalAyatKeseluruhan / hariAktif)
    : 0;

  // Target mingguan (default 50 ayat/minggu)
  const TARGET_MINGGUAN = 50;
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const hafalanMingguIni = hafalanData.filter(
    (h) => new Date(h.tanggal) >= startOfWeek
  );
  const ayatMingguIni = hafalanMingguIni.reduce(
    (sum, h) => sum + h.jumlahAyat, 0
  );
  const progressTarget = Math.min(
    Math.round((ayatMingguIni / TARGET_MINGGUAN) * 100), 100
  );

  const stats = [
    {
      icon: "📿",
      label: "Total Ayat Dihafal",
      value: totalAyatKeseluruhan,
      unit: "ayat",
      color: "emerald",
    },
    {
      icon: "📖",
      label: "Juz Aktif",
      value: juzUnik.length,
      unit: "juz",
      color: "gold",
    },
    {
      icon: "📜",
      label: "Surah Dihafal",
      value: surahUnik.length,
      unit: "surah",
      color: "teal",
    },
    {
      icon: "🔥",
      label: "Streak Hari Ini",
      value: getStreak(),
      unit: "hari",
      color: "orange",
    },
    {
      icon: "📄",
      label: "Total Halaman",
      value: totalHalamanKeseluruhan,
      unit: "hal",
      color: "purple",
    },
    {
      icon: "📊",
      label: "Rata-rata/Hari",
      value: rataAyatPerHari,
      unit: "ayat",
      color: "blue",
    },
  ];

  return (
    <div className={`statistics-container ${darkMode ? "dark" : ""}`}>
      <div className="statistics-header">
        <h2>📈 Statistik Hafalan</h2>
        <p>Ringkasan lengkap perjalanan hafalan kamu</p>
      </div>

      {/* Grid Statistik */}
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className={`stat-card stat-${stat.color}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value.toLocaleString()}</div>
              <div className="stat-unit">{stat.unit}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
            <div className="stat-glow" />
          </div>
        ))}
      </div>

      {/* Target Mingguan */}
      <div className="target-section">
        <div className="target-header">
          <h3>🎯 Target Mingguan</h3>
          <span className="target-value">{ayatMingguIni} / {TARGET_MINGGUAN} ayat</span>
        </div>
        <div className="target-bar-wrapper">
          <div
            className="target-bar-fill"
            style={{ width: `${progressTarget}%` }}
          />
        </div>
        <div className="target-footer">
          <span>{progressTarget}% tercapai</span>
          {progressTarget >= 100 ? (
            <span className="target-achieved">🏆 Target Tercapai!</span>
          ) : (
            <span>{TARGET_MINGGUAN - ayatMingguIni} ayat lagi</span>
          )}
        </div>
      </div>

      {/* Kualitas Hafalan */}
      <div className="kualitas-section">
        <h3>⭐ Distribusi Kualitas</h3>
        <div className="kualitas-bars">
          {[
            { key: "lancar", label: "Lancar", color: "#10b981", icon: "🟢" },
            { key: "baik", label: "Baik", color: "#f59e0b", icon: "🟡" },
            { key: "perlu-ulang", label: "Perlu Ulang", color: "#ef4444", icon: "🔴" },
          ].map((k) => {
            const count = kualitasCount[k.key] || 0;
            const total = hafalanData.length || 1;
            const persen = Math.round((count / total) * 100);
            return (
              <div key={k.key} className="kualitas-bar-item">
                <div className="kualitas-bar-label">
                  <span>{k.icon} {k.label}</span>
                  <span>{count} sesi ({persen}%)</span>
                </div>
                <div className="kualitas-bar-track">
                  <div
                    className="kualitas-bar-fill"
                    style={{ width: `${persen}%`, background: k.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hari Aktif */}
      <div className="active-days">
        <div className="active-days-icon">📅</div>
        <div>
          <div className="active-days-num">{hariAktif}</div>
          <div className="active-days-label">Hari Aktif Menghafal</div>
        </div>
        <div className="active-days-icon">✨</div>
        <div>
          <div className="active-days-num">{totalAyatHariIni}</div>
          <div className="active-days-label">Ayat Hari Ini</div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCard;
