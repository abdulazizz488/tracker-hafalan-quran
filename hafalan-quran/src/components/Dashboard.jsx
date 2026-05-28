// Dashboard - Halaman utama dengan ringkasan semua data
import React from "react";
import "../styles/Dashboard.css";

const Dashboard = ({ hafalanData, darkMode }) => {
  const today = new Date();
  const todayStr = today.toDateString();

  // Hitung statistik menggunakan .filter() dan .reduce()
  const hafalanHariIni = hafalanData.filter(
    (h) => new Date(h.tanggal).toDateString() === todayStr
  );
  const ayatHariIni = hafalanHariIni.reduce((sum, h) => sum + h.jumlahAyat, 0);
  const totalAyat = hafalanData.reduce((sum, h) => sum + h.jumlahAyat, 0);
  const juzUnik = [...new Set(hafalanData.map((h) => h.juz))];
  const surahUnik = [...new Set(hafalanData.map((h) => h.surahNama))];

  // Juz selesai (estimasi: total ayat juz >= 200)
  const juzSelesai = juzUnik.filter((juz) => {
    const ayatJuz = hafalanData
      .filter((h) => h.juz === juz)
      .reduce((sum, h) => sum + h.jumlahAyat, 0);
    return ayatJuz >= 200;
  }).length;

  // Progress keseluruhan (total Al-Qur'an ~6236 ayat)
  const TOTAL_AYAT_QURAN = 6236;
  const progressKeseluruhan = Math.min(
    Math.round((totalAyat / TOTAL_AYAT_QURAN) * 100), 100
  );

  // Target mingguan
  const TARGET_MINGGUAN = 50;
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const ayatMingguIni = hafalanData
    .filter((h) => new Date(h.tanggal) >= startOfWeek)
    .reduce((sum, h) => sum + h.jumlahAyat, 0);
  const progressTarget = Math.min(
    Math.round((ayatMingguIni / TARGET_MINGGUAN) * 100), 100
  );

  // Aktivitas terbaru (5 terakhir)
  const aktivitasTerbaru = [...hafalanData]
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
    .slice(0, 5);

  // Streak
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
      if (diff === 0 || diff === streak) { streak++; current = d; }
      else break;
    }
    return streak;
  };

  const streak = getStreak();

  // Greeting berdasarkan waktu
  const getGreeting = () => {
    const hour = today.getHours();
    if (hour < 12) return { text: "Selamat Pagi", icon: "🌅" };
    if (hour < 15) return { text: "Selamat Siang", icon: "☀️" };
    if (hour < 18) return { text: "Selamat Sore", icon: "🌤️" };
    return { text: "Selamat Malam", icon: "🌙" };
  };
  const greeting = getGreeting();

  const statCards = [
    {
      icon: "📖",
      label: "Total Juz Aktif",
      value: juzUnik.length,
      unit: "juz",
      sub: `${juzSelesai} selesai`,
      color: "emerald",
    },
    {
      icon: "📿",
      label: "Hafalan Hari Ini",
      value: ayatHariIni,
      unit: "ayat",
      sub: `${hafalanHariIni.length} sesi`,
      color: "gold",
    },
    {
      icon: "🔥",
      label: "Streak",
      value: streak,
      unit: "hari",
      sub: "berturut-turut",
      color: "orange",
    },
    {
      icon: "📜",
      label: "Surah Dihafal",
      value: surahUnik.length,
      unit: "surah",
      sub: `dari 114 surah`,
      color: "teal",
    },
  ];

  return (
    <div className={`dashboard-container ${darkMode ? "dark" : ""}`}>
      {/* Hero Section */}
      <div className="dashboard-hero">
        <div className="hero-content">
          <div className="hero-greeting">
            <span className="greeting-icon">{greeting.icon}</span>
            <div>
              <h1>{greeting.text}, Hafidz! 👋</h1>
              <p>
                {today.toLocaleDateString("id-ID", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
          <div className="hero-quote">
            <p className="arabic-text">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
            <p className="quote-text">"Sebaik-baik kalian adalah yang mempelajari Al-Qur'an dan mengajarkannya"</p>
            <span className="quote-source">— HR. Bukhari</span>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="hero-circle c1" />
          <div className="hero-circle c2" />
          <div className="hero-circle c3" />
          <span className="hero-icon-big">☪</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="dashboard-stats">
        {statCards.map((card, idx) => (
          <div key={idx} className={`dash-stat-card color-${card.color}`}>
            <div className="dash-stat-icon">{card.icon}</div>
            <div className="dash-stat-body">
              <div className="dash-stat-value">{card.value}</div>
              <div className="dash-stat-unit">{card.unit}</div>
              <div className="dash-stat-label">{card.label}</div>
              <div className="dash-stat-sub">{card.sub}</div>
            </div>
            <div className="dash-stat-glow" />
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div className="dashboard-progress-row">
        {/* Progress Keseluruhan */}
        <div className="progress-widget">
          <div className="pw-header">
            <h3>🌟 Progress Al-Qur'an</h3>
            <span className="pw-persen">{progressKeseluruhan}%</span>
          </div>
          <div className="pw-bar-track">
            <div
              className="pw-bar-fill"
              style={{ width: `${progressKeseluruhan}%` }}
            />
          </div>
          <div className="pw-footer">
            <span>{totalAyat.toLocaleString()} / {TOTAL_AYAT_QURAN.toLocaleString()} ayat</span>
            <span>{TOTAL_AYAT_QURAN - totalAyat > 0 ? `${(TOTAL_AYAT_QURAN - totalAyat).toLocaleString()} ayat lagi` : "🎉 Khatam!"}</span>
          </div>
        </div>

        {/* Target Mingguan */}
        <div className="progress-widget target">
          <div className="pw-header">
            <h3>🎯 Target Minggu Ini</h3>
            <span className="pw-persen">{progressTarget}%</span>
          </div>
          <div className="pw-bar-track">
            <div
              className="pw-bar-fill target-fill"
              style={{ width: `${progressTarget}%` }}
            />
          </div>
          <div className="pw-footer">
            <span>{ayatMingguIni} / {TARGET_MINGGUAN} ayat</span>
            {progressTarget >= 100 ? (
              <span className="target-done">🏆 Tercapai!</span>
            ) : (
              <span>{TARGET_MINGGUAN - ayatMingguIni} ayat lagi</span>
            )}
          </div>
        </div>
      </div>

      {/* Aktivitas Terbaru */}
      <div className="recent-activity">
        <h3>⚡ Aktivitas Terbaru</h3>
        {aktivitasTerbaru.length === 0 ? (
          <div className="activity-empty">
            <span>📭</span>
            <p>Belum ada aktivitas. Yuk mulai menghafal!</p>
          </div>
        ) : (
          <div className="activity-list">
            {aktivitasTerbaru.map((h) => (
              <div key={h.id} className="activity-item">
                <div className="activity-dot" />
                <div className="activity-content">
                  <div className="activity-title">
                    <span className="activity-surah">{h.surahNama}</span>
                    <span className="activity-juz">Juz {h.juz}</span>
                    <span className={`activity-kualitas kualitas-${h.kualitas}`}>
                      {h.kualitas === "lancar" ? "🟢" : h.kualitas === "baik" ? "🟡" : "🔴"}
                    </span>
                  </div>
                  <div className="activity-meta">
                    <span>Ayat {h.ayatMulai}-{h.ayatSelesai} ({h.jumlahAyat} ayat)</span>
                    <span>
                      {new Date(h.tanggal).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Motivasi */}
      <div className="motivation-banner">
        <div className="motivation-content">
          <span className="motivation-icon">✨</span>
          <div>
            <p className="motivation-text">
              {hafalanData.length === 0
                ? "Mulailah perjalanan hafalan Al-Qur'an kamu hari ini!"
                : streak > 0
                ? `Luar biasa! Kamu sudah ${streak} hari berturut-turut menghafal. Pertahankan!`
                : "Jangan lupa menghafal hari ini untuk menjaga streak kamu!"}
            </p>
          </div>
          <span className="motivation-icon">🌟</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
