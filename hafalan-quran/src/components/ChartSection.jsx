// ChartSection - Grafik progress hafalan sederhana menggunakan CSS
import React, { useState } from "react";
import "../styles/ChartSection.css";

const ChartSection = ({ hafalanData, darkMode }) => {
  const [chartType, setChartType] = useState("bar");

  // Data 7 hari terakhir
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const label = d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric" });
      const key = d.toDateString();

      const ayat = hafalanData
        .filter((h) => new Date(h.tanggal).toDateString() === key)
        .reduce((sum, h) => sum + h.jumlahAyat, 0);

      days.push({ label, ayat, key, isToday: i === 0 });
    }
    return days;
  };

  // Data per juz
  const getJuzData = () => {
    const juzMap = hafalanData.reduce((acc, h) => {
      acc[h.juz] = (acc[h.juz] || 0) + h.jumlahAyat;
      return acc;
    }, {});

    return Object.entries(juzMap)
      .map(([juz, ayat]) => ({ label: `Juz ${juz}`, ayat, juz: Number(juz) }))
      .sort((a, b) => a.juz - b.juz)
      .slice(0, 10);
  };

  const dailyData = getLast7Days();
  const juzData = getJuzData();

  const activeData = chartType === "bar" ? dailyData : juzData;
  const maxVal = Math.max(...activeData.map((d) => d.ayat), 1);

  // Warna bar berdasarkan nilai
  const getBarColor = (val, max, isToday) => {
    if (isToday) return "var(--color-gold)";
    const ratio = val / max;
    if (ratio >= 0.8) return "var(--color-emerald)";
    if (ratio >= 0.5) return "var(--color-teal)";
    if (ratio >= 0.2) return "var(--color-blue)";
    return "var(--color-purple)";
  };

  // Hitung total dan rata-rata
  const totalAyat = activeData.reduce((sum, d) => sum + d.ayat, 0);
  const avgAyat = activeData.length > 0 ? Math.round(totalAyat / activeData.length) : 0;
  const maxAyat = Math.max(...activeData.map((d) => d.ayat), 0);

  return (
    <div className={`chart-container ${darkMode ? "dark" : ""}`}>
      <div className="chart-header">
        <h2>📊 Grafik Progress</h2>
        <p>Visualisasi hafalan kamu secara grafis</p>
      </div>

      {/* Toggle Chart Type */}
      <div className="chart-toggle">
        <button
          className={`chart-btn ${chartType === "bar" ? "active" : ""}`}
          onClick={() => setChartType("bar")}
        >
          📅 7 Hari Terakhir
        </button>
        <button
          className={`chart-btn ${chartType === "juz" ? "active" : ""}`}
          onClick={() => setChartType("juz")}
        >
          📖 Per Juz
        </button>
      </div>

      {/* Summary Cards */}
      <div className="chart-summary">
        <div className="chart-summary-item">
          <span className="cs-icon">📿</span>
          <div>
            <div className="cs-value">{totalAyat}</div>
            <div className="cs-label">Total Ayat</div>
          </div>
        </div>
        <div className="chart-summary-item">
          <span className="cs-icon">📊</span>
          <div>
            <div className="cs-value">{avgAyat}</div>
            <div className="cs-label">Rata-rata</div>
          </div>
        </div>
        <div className="chart-summary-item">
          <span className="cs-icon">🏆</span>
          <div>
            <div className="cs-value">{maxAyat}</div>
            <div className="cs-label">Terbanyak</div>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="chart-area">
        {/* Y-axis labels */}
        <div className="y-axis">
          {[100, 75, 50, 25, 0].map((pct) => (
            <div key={pct} className="y-label">
              {Math.round((maxVal * pct) / 100)}
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="bars-wrapper">
          {/* Grid lines */}
          <div className="grid-lines">
            {[0, 25, 50, 75, 100].map((pct) => (
              <div key={pct} className="grid-line" style={{ bottom: `${pct}%` }} />
            ))}
          </div>

          {activeData.map((item, idx) => {
            const heightPct = maxVal > 0 ? (item.ayat / maxVal) * 100 : 0;
            const color = getBarColor(item.ayat, maxVal, item.isToday);

            return (
              <div key={idx} className="bar-item">
                <div className="bar-tooltip">
                  {item.ayat} ayat
                </div>
                <div className="bar-track">
                  <div
                    className={`bar-fill ${item.isToday ? "today" : ""}`}
                    style={{
                      height: `${heightPct}%`,
                      background: color,
                      boxShadow: `0 0 12px ${color}80`,
                    }}
                  />
                </div>
                <div className={`bar-label ${item.isToday ? "today-label" : ""}`}>
                  {item.label}
                </div>
                {item.ayat > 0 && (
                  <div className="bar-value">{item.ayat}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Heatmap aktivitas sederhana */}
      <div className="activity-section">
        <h3>🔥 Aktivitas 30 Hari Terakhir</h3>
        <div className="activity-grid">
          {Array.from({ length: 30 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (29 - i));
            const key = d.toDateString();
            const ayat = hafalanData
              .filter((h) => new Date(h.tanggal).toDateString() === key)
              .reduce((sum, h) => sum + h.jumlahAyat, 0);

            let intensity = "none";
            if (ayat > 0) intensity = "low";
            if (ayat >= 10) intensity = "medium";
            if (ayat >= 20) intensity = "high";
            if (ayat >= 30) intensity = "max";

            return (
              <div
                key={i}
                className={`activity-cell intensity-${intensity}`}
                title={`${d.toLocaleDateString("id-ID")}: ${ayat} ayat`}
              />
            );
          })}
        </div>
        <div className="activity-legend">
          <span>Sedikit</span>
          {["none", "low", "medium", "high", "max"].map((l) => (
            <div key={l} className={`legend-cell intensity-${l}`} />
          ))}
          <span>Banyak</span>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
