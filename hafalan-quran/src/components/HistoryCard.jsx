// HistoryCard - Riwayat hafalan dengan fitur hapus dan murojaah
import React, { useState } from "react";
import "../styles/HistoryCard.css";

const HistoryCard = ({ hafalanData, onHapus, onToggleMurojaah, onResetAll, darkMode }) => {
  const [search, setSearch] = useState("");
  const [filterKualitas, setFilterKualitas] = useState("semua");
  const [sortBy, setSortBy] = useState("terbaru");
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [showConfirmHapus, setShowConfirmHapus] = useState(null);

  // Filter menggunakan .filter()
  const filtered = hafalanData
    .filter((h) => {
      const matchSearch =
        h.surahNama.toLowerCase().includes(search.toLowerCase()) ||
        `juz ${h.juz}`.includes(search.toLowerCase());
      const matchKualitas =
        filterKualitas === "semua" || h.kualitas === filterKualitas;
      return matchSearch && matchKualitas;
    })
    .sort((a, b) => {
      if (sortBy === "terbaru") return new Date(b.tanggal) - new Date(a.tanggal);
      if (sortBy === "terlama") return new Date(a.tanggal) - new Date(b.tanggal);
      if (sortBy === "terbanyak") return b.jumlahAyat - a.jumlahAyat;
      return 0;
    });

  const formatTanggal = (iso) => {
    return new Date(iso).toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getKualitasInfo = (k) => {
    if (k === "lancar") return { icon: "🟢", label: "Lancar", cls: "lancar" };
    if (k === "baik") return { icon: "🟡", label: "Baik", cls: "baik" };
    return { icon: "🔴", label: "Perlu Ulang", cls: "perlu-ulang" };
  };

  return (
    <div className={`history-container ${darkMode ? "dark" : ""}`}>
      <div className="history-header">
        <div>
          <h2>📜 Riwayat Hafalan</h2>
          <p>Total {hafalanData.length} catatan hafalan</p>
        </div>
        {hafalanData.length > 0 && (
          <button
            className="reset-btn"
            onClick={() => setShowConfirmReset(true)}
          >
            🗑️ Reset Semua
          </button>
        )}
      </div>

      {/* Konfirmasi Reset */}
      {showConfirmReset && (
        <div className="confirm-modal">
          <div className="confirm-box">
            <div className="confirm-icon">⚠️</div>
            <h3>Reset Semua Data?</h3>
            <p>Semua data hafalan akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.</p>
            <div className="confirm-actions">
              <button
                className="confirm-yes"
                onClick={() => {
                  onResetAll();
                  setShowConfirmReset(false);
                }}
              >
                Ya, Hapus Semua
              </button>
              <button
                className="confirm-no"
                onClick={() => setShowConfirmReset(false)}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Konfirmasi Hapus Item */}
      {showConfirmHapus && (
        <div className="confirm-modal">
          <div className="confirm-box">
            <div className="confirm-icon">🗑️</div>
            <h3>Hapus Hafalan Ini?</h3>
            <p>Data hafalan ini akan dihapus permanen.</p>
            <div className="confirm-actions">
              <button
                className="confirm-yes"
                onClick={() => {
                  onHapus(showConfirmHapus);
                  setShowConfirmHapus(null);
                }}
              >
                Ya, Hapus
              </button>
              <button
                className="confirm-no"
                onClick={() => setShowConfirmHapus(null)}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toolbar: Search + Filter + Sort */}
      <div className="history-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari surah atau juz..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        <div className="toolbar-filters">
          <select
            value={filterKualitas}
            onChange={(e) => setFilterKualitas(e.target.value)}
          >
            <option value="semua">⭐ Semua Kualitas</option>
            <option value="lancar">🟢 Lancar</option>
            <option value="baik">🟡 Baik</option>
            <option value="perlu-ulang">🔴 Perlu Ulang</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="terbaru">🕐 Terbaru</option>
            <option value="terlama">🕐 Terlama</option>
            <option value="terbanyak">📈 Terbanyak</option>
          </select>
        </div>
      </div>

      {/* Hasil filter */}
      {filtered.length === 0 ? (
        <div className="history-empty">
          <div className="empty-icon">📭</div>
          <p>{hafalanData.length === 0 ? "Belum ada riwayat hafalan" : "Tidak ada hasil pencarian"}</p>
          <span>{hafalanData.length === 0 ? "Mulai tambahkan hafalan kamu!" : "Coba kata kunci lain"}</span>
        </div>
      ) : (
        <div className="history-list">
          {filtered.map((h) => {
            const kualitas = getKualitasInfo(h.kualitas);
            return (
              <div key={h.id} className={`history-item ${h.murojaah ? "murojaah-done" : ""}`}>
                {/* Header item */}
                <div className="history-item-header">
                  <div className="history-item-title">
                    <span className="juz-chip">Juz {h.juz}</span>
                    <span className="surah-name">{h.surahNama}</span>
                    <span className={`kualitas-chip kualitas-${kualitas.cls}`}>
                      {kualitas.icon} {kualitas.label}
                    </span>
                  </div>
                  <div className="history-item-actions">
                    {/* Toggle Murojaah */}
                    <button
                      className={`murojaah-btn ${h.murojaah ? "done" : ""}`}
                      onClick={() => onToggleMurojaah(h.id)}
                      title={h.murojaah ? "Batalkan murojaah" : "Tandai sudah murojaah"}
                    >
                      {h.murojaah ? "✅" : "🔄"}
                    </button>
                    {/* Hapus */}
                    <button
                      className="hapus-btn"
                      onClick={() => setShowConfirmHapus(h.id)}
                      title="Hapus hafalan ini"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {/* Detail */}
                <div className="history-item-detail">
                  <span>📿 Ayat {h.ayatMulai} - {h.ayatSelesai}</span>
                  <span>🔢 {h.jumlahAyat} ayat</span>
                  {h.jumlahHalaman > 0 && <span>📄 {h.jumlahHalaman} hal</span>}
                  <span>🕐 {formatTanggal(h.tanggal)}</span>
                </div>

                {/* Catatan */}
                {h.catatan && (
                  <div className="history-item-catatan">
                    <span>📝</span>
                    <span>{h.catatan}</span>
                  </div>
                )}

                {/* Badge murojaah */}
                {h.murojaah && (
                  <div className="murojaah-badge">✅ Sudah Murojaah</div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Info hasil filter */}
      {filtered.length > 0 && (
        <div className="history-footer">
          Menampilkan {filtered.length} dari {hafalanData.length} hafalan
        </div>
      )}
    </div>
  );
};

export default HistoryCard;
