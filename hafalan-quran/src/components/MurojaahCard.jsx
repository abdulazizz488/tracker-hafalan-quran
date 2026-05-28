// MurojaahCard - Checklist murojaah hafalan
import React, { useState } from "react";
import "../styles/MurojaahCard.css";

const MurojaahCard = ({ hafalanData, onToggleMurojaah, darkMode }) => {
  const [filterStatus, setFilterStatus] = useState("semua");

  // Kelompokkan per surah untuk murojaah
  const surahMap = hafalanData.reduce((acc, h) => {
    const key = `${h.juz}-${h.surahNama}`;
    if (!acc[key]) {
      acc[key] = {
        key,
        juz: h.juz,
        surahNama: h.surahNama,
        items: [],
        totalAyat: 0,
      };
    }
    acc[key].items.push(h);
    acc[key].totalAyat += h.jumlahAyat;
    return acc;
  }, {});

  const surahList = Object.values(surahMap).sort((a, b) => a.juz - b.juz);

  // Cek apakah semua item dalam surah sudah murojaah
  const isSurahMurojaah = (surah) =>
    surah.items.every((h) => h.murojaah);

  const filtered = surahList.filter((s) => {
    if (filterStatus === "sudah") return isSurahMurojaah(s);
    if (filterStatus === "belum") return !isSurahMurojaah(s);
    return true;
  });

  const totalSudah = surahList.filter(isSurahMurojaah).length;
  const progressMurojaah =
    surahList.length > 0
      ? Math.round((totalSudah / surahList.length) * 100)
      : 0;

  // Toggle semua item dalam surah
  const handleToggleSurah = (surah) => {
    const allDone = isSurahMurojaah(surah);
    surah.items.forEach((h) => {
      if (allDone ? h.murojaah : !h.murojaah) {
        onToggleMurojaah(h.id);
      }
    });
  };

  return (
    <div className={`murojaah-container ${darkMode ? "dark" : ""}`}>
      <div className="murojaah-header">
        <h2>🔄 Checklist Murojaah</h2>
        <p>Tandai hafalan yang sudah kamu ulang hari ini</p>
      </div>

      {/* Progress Murojaah */}
      <div className="murojaah-progress">
        <div className="mp-header">
          <span>Progress Murojaah</span>
          <span className="mp-persen">{progressMurojaah}%</span>
        </div>
        <div className="mp-bar-track">
          <div
            className="mp-bar-fill"
            style={{ width: `${progressMurojaah}%` }}
          />
        </div>
        <div className="mp-footer">
          <span>{totalSudah} dari {surahList.length} surah sudah murojaah</span>
        </div>
      </div>

      {/* Filter */}
      <div className="murojaah-filter">
        {[
          { id: "semua", label: "📋 Semua" },
          { id: "belum", label: "⏳ Belum" },
          { id: "sudah", label: "✅ Sudah" },
        ].map((f) => (
          <button
            key={f.id}
            className={`filter-btn ${filterStatus === f.id ? "active" : ""}`}
            onClick={() => setFilterStatus(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* List Murojaah */}
      {filtered.length === 0 ? (
        <div className="murojaah-empty">
          <div className="empty-icon">📖</div>
          <p>
            {hafalanData.length === 0
              ? "Belum ada hafalan untuk dimurojaah"
              : "Tidak ada data untuk filter ini"}
          </p>
        </div>
      ) : (
        <div className="murojaah-list">
          {filtered.map((surah) => {
            const done = isSurahMurojaah(surah);
            return (
              <div
                key={surah.key}
                className={`murojaah-item ${done ? "done" : ""}`}
              >
                <div className="murojaah-item-header">
                  <div className="murojaah-info">
                    <span className="murojaah-juz-badge">Juz {surah.juz}</span>
                    <span className="murojaah-surah">{surah.surahNama}</span>
                    <span className="murojaah-ayat">{surah.totalAyat} ayat</span>
                  </div>
                  <button
                    className={`murojaah-toggle ${done ? "done" : ""}`}
                    onClick={() => handleToggleSurah(surah)}
                  >
                    {done ? "✅ Sudah" : "🔄 Belum"}
                  </button>
                </div>

                {/* Detail sesi */}
                <div className="murojaah-sessions">
                  {surah.items.map((h) => (
                    <div
                      key={h.id}
                      className={`murojaah-session ${h.murojaah ? "done" : ""}`}
                      onClick={() => onToggleMurojaah(h.id)}
                    >
                      <span className="session-check">
                        {h.murojaah ? "✅" : "⬜"}
                      </span>
                      <span>Ayat {h.ayatMulai}-{h.ayatSelesai}</span>
                      <span className={`session-kualitas kualitas-${h.kualitas}`}>
                        {h.kualitas === "lancar" ? "🟢" : h.kualitas === "baik" ? "🟡" : "🔴"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tips Murojaah */}
      <div className="murojaah-tips">
        <h4>💡 Tips Murojaah</h4>
        <ul>
          <li>🌅 Murojaah di pagi hari setelah Subuh lebih efektif</li>
          <li>🔁 Ulang minimal 3x setiap sesi murojaah</li>
          <li>👂 Dengarkan murottal untuk membantu ingatan</li>
          <li>📝 Catat ayat yang masih sering salah</li>
        </ul>
      </div>
    </div>
  );
};

export default MurojaahCard;
