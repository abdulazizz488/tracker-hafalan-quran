// HafalanCard - Form tambah hafalan dengan selector compact
import React, { useState, useRef, useEffect } from "react";
import { surahList, juzList, getSurahByJuz } from "../data/quranData";
import "../styles/HafalanCard.css";

const HafalanCard = ({ onTambahHafalan, darkMode }) => {
  const [selectedJuz,   setSelectedJuz]   = useState("");
  const [selectedSurah, setSelectedSurah] = useState("");
  const [ayatMulai,     setAyatMulai]     = useState("");
  const [ayatSelesai,   setAyatSelesai]   = useState("");
  const [jumlahHalaman, setJumlahHalaman] = useState("");
  const [catatan,       setCatatan]       = useState("");
  const [kualitas,      setKualitas]      = useState("baik");
  const [success,       setSuccess]       = useState(false);

  const [juzOpen,   setJuzOpen]   = useState(false);
  const [surahOpen, setSurahOpen] = useState(false);
  const [surahQ,    setSurahQ]    = useState("");

  const juzRef   = useRef(null);
  const surahRef = useRef(null);

  // Tutup dropdown saat klik luar
  useEffect(() => {
    const handler = (e) => {
      if (juzRef.current   && !juzRef.current.contains(e.target))   setJuzOpen(false);
      if (surahRef.current && !surahRef.current.contains(e.target)) { setSurahOpen(false); setSurahQ(""); }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const surahTersedia = selectedJuz ? getSurahByJuz(Number(selectedJuz)) : [];
  const surahFiltered = surahTersedia.filter(
    (s) => s.name.toLowerCase().includes(surahQ.toLowerCase()) || String(s.id).includes(surahQ)
  );
  const surahDipilih = surahList.find((s) => s.id === Number(selectedSurah));
  const maxAyat      = surahDipilih?.totalAyat ?? 0;
  const jumlahPreview =
    ayatMulai && ayatSelesai && Number(ayatSelesai) >= Number(ayatMulai)
      ? Number(ayatSelesai) - Number(ayatMulai) + 1 : 0;

  const pilihJuz = (juz) => {
    setSelectedJuz(String(juz));
    setSelectedSurah(""); setAyatMulai(""); setAyatSelesai(""); setSurahQ("");
    setJuzOpen(false);
  };

  const pilihSurah = (s) => {
    setSelectedSurah(String(s.id));
    setAyatMulai(""); setAyatSelesai(""); setSurahQ("");
    setSurahOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedJuz || !selectedSurah) { alert("Pilih Juz dan Surah dulu!"); return; }
    if (!ayatMulai || !ayatSelesai)     { alert("Isi Ayat Mulai dan Ayat Selesai!"); return; }
    const mulai = Number(ayatMulai), selesai = Number(ayatSelesai);
    if (mulai < 1)          { alert("Ayat mulai minimal 1!"); return; }
    if (mulai > selesai)    { alert("Ayat mulai tidak boleh lebih besar dari ayat selesai!"); return; }
    if (maxAyat && selesai > maxAyat) { alert(`Maks ayat surah ini: ${maxAyat}`); return; }

    onTambahHafalan({
      id: Date.now(),
      juz: Number(selectedJuz),
      surahId: Number(selectedSurah),
      surahNama: surahDipilih?.name || "",
      ayatMulai: mulai, ayatSelesai: selesai,
      jumlahAyat: selesai - mulai + 1,
      jumlahHalaman: Number(jumlahHalaman) || 0,
      catatan, kualitas,
      tanggal: new Date().toISOString(),
      murojaah: false,
    });

    setSelectedJuz(""); setSelectedSurah(""); setAyatMulai(""); setAyatSelesai("");
    setJumlahHalaman(""); setCatatan(""); setKualitas("baik"); setSurahQ("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className={`hf-card ${darkMode ? "dark" : ""}`}>
      <div className="hf-header">
        <h2>✨ Tambah Hafalan Baru</h2>
        <p>Catat progress hafalan Al-Qur'an kamu hari ini</p>
      </div>

      {success && (
        <div className="hf-success">
          ✅ Hafalan berhasil ditambahkan! Barakallahu fiik 🌟
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="hf-form">
        {/* Row 1: Juz + Surah */}
        <div className="hf-row">

          {/* Pilih Juz */}
          <div className="hf-field" ref={juzRef}>
            <label className="hf-label">📖 Juz <span className="req">*</span></label>
            <button
              type="button"
              className={`hf-select-btn ${juzOpen ? "open" : ""} ${selectedJuz ? "has-val" : ""}`}
              onClick={() => setJuzOpen(!juzOpen)}
            >
              <span>{selectedJuz ? `Juz ${selectedJuz}` : "Pilih Juz"}</span>
              <span className={`arr ${juzOpen ? "up" : ""}`}>▾</span>
            </button>

            {juzOpen && (
              <div className="hf-dropdown juz-dd">
                <div className="juz-grid">
                  {juzList.map((j) => (
                    <button
                      key={j} type="button"
                      className={`juz-cell ${String(j) === selectedJuz ? "active" : ""}`}
                      onClick={() => pilihJuz(j)}
                    >{j}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pilih Surah */}
          <div className={`hf-field hf-field-wide ${!selectedJuz ? "hf-disabled" : ""}`} ref={surahRef}>
            <label className="hf-label">📜 Surah <span className="req">*</span></label>
            <button
              type="button"
              className={`hf-select-btn ${surahOpen ? "open" : ""} ${selectedSurah ? "has-val" : ""}`}
              onClick={() => { if (selectedJuz) setSurahOpen(!surahOpen); }}
              disabled={!selectedJuz}
            >
              <span className="btn-text">
                {surahDipilih
                  ? `${surahDipilih.id}. ${surahDipilih.name}`
                  : selectedJuz ? "Pilih Surah" : "Pilih Juz dulu"}
              </span>
              <span className={`arr ${surahOpen ? "up" : ""}`}>▾</span>
            </button>

            {surahOpen && (
              <div className="hf-dropdown surah-dd">
                <div className="surah-search">
                  <span>🔍</span>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Cari surah..."
                    value={surahQ}
                    onChange={(e) => setSurahQ(e.target.value)}
                  />
                  {surahQ && <button type="button" onClick={() => setSurahQ("")}>✕</button>}
                </div>
                <div className="surah-list">
                  {surahFiltered.length === 0
                    ? <div className="surah-empty">Tidak ditemukan</div>
                    : surahFiltered.map((s) => (
                      <button
                        key={s.id} type="button"
                        className={`surah-opt ${String(s.id) === selectedSurah ? "active" : ""}`}
                        onClick={() => pilihSurah(s)}
                      >
                        <span className="s-num">{s.id}</span>
                        <span className="s-name">{s.name}</span>
                        <span className="s-ayat">{s.totalAyat}a</span>
                      </button>
                    ))
                  }
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Row 2: Ayat Mulai + Ayat Selesai + Halaman */}
        <div className="hf-row">
          <div className="hf-field">
            <label className="hf-label">Ayat Mulai <span className="req">*</span></label>
            <input
              type="number" min="1" max={maxAyat || undefined}
              value={ayatMulai}
              onChange={(e) => setAyatMulai(e.target.value)}
              placeholder="1"
              disabled={!selectedSurah}
              className="hf-input"
            />
          </div>
          <div className="hf-sep">→</div>
          <div className="hf-field">
            <label className="hf-label">Ayat Selesai <span className="req">*</span></label>
            <input
              type="number" min="1" max={maxAyat || undefined}
              value={ayatSelesai}
              onChange={(e) => setAyatSelesai(e.target.value)}
              placeholder={maxAyat > 0 ? `maks ${maxAyat}` : "10"}
              disabled={!selectedSurah}
              className="hf-input"
            />
          </div>
          <div className="hf-field">
            <label className="hf-label">📄 Halaman</label>
            <input
              type="number" min="0" max="20"
              value={jumlahHalaman}
              onChange={(e) => setJumlahHalaman(e.target.value)}
              placeholder="0"
              className="hf-input"
            />
          </div>
        </div>

        {/* Hint total ayat */}
        {maxAyat > 0 && (
          <p className="hf-hint">
            Total ayat {surahDipilih?.name}: <strong>{maxAyat} ayat</strong>
            {jumlahPreview > 0 && <span className="hf-preview-badge">{jumlahPreview} ayat dipilih</span>}
          </p>
        )}

        {/* Row 3: Kualitas */}
        <div className="hf-field">
          <label className="hf-label">⭐ Kualitas Hafalan</label>
          <div className="kualitas-row">
            {[
              { key: "lancar",      icon: "🟢", label: "Lancar" },
              { key: "baik",        icon: "🟡", label: "Baik" },
              { key: "perlu-ulang", icon: "🔴", label: "Perlu Ulang" },
            ].map((k) => (
              <button
                key={k.key} type="button"
                className={`kual-btn ${kualitas === k.key ? `active kual-${k.key}` : ""}`}
                onClick={() => setKualitas(k.key)}
              >
                {k.icon} {k.label}
              </button>
            ))}
          </div>
        </div>

        {/* Catatan */}
        <div className="hf-field">
          <label className="hf-label">📝 Catatan (opsional)</label>
          <textarea
            className="hf-textarea"
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="Tambahkan catatan..."
            rows={2}
          />
        </div>

        {/* Preview */}
        {selectedJuz && surahDipilih && jumlahPreview > 0 && (
          <div className="hf-preview">
            <span className="prev-chip">Juz {selectedJuz}</span>
            <span className="prev-dot">•</span>
            <span className="prev-chip">{surahDipilih.name}</span>
            <span className="prev-dot">•</span>
            <span className="prev-chip">Ayat {ayatMulai}–{ayatSelesai}</span>
            <span className="prev-dot">•</span>
            <span className="prev-chip green">{jumlahPreview} ayat</span>
          </div>
        )}

        <button type="submit" className="hf-submit">
          ✨ Simpan Hafalan
        </button>
      </form>
    </div>
  );
};

export default HafalanCard;
