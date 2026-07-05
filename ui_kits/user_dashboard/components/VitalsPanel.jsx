// Vital Dashboard — Vitals strip with mini sparklines

const VITALS = [
  { id: "bp",  label: "Blood pressure", value: "118/76", unit: "mmHg",
    status: "normal", trend: [120, 124, 118, 122, 119, 116, 118],
    bg: "#DCEDD7", ink: "#1F4A2C", line: "#2E8B5E" },
  { id: "hr",  label: "Resting heart rate", value: "64", unit: "bpm",
    status: "normal", trend: [68, 70, 66, 64, 65, 64, 64],
    bg: "#FFF",    ink: "#0E0E0C", line: "#0E0E0C" },
  { id: "glu", label: "Fasting glucose", value: "112", unit: "mg/dL",
    status: "watch", trend: [98, 102, 106, 108, 112, 110, 112],
    bg: "#F8E5A1", ink: "#5A4308", line: "#D69A1B" },
  { id: "wt",  label: "Weight", value: "72.4", unit: "kg",
    status: "normal", trend: [73.8, 73.4, 73.1, 72.8, 72.6, 72.5, 72.4],
    bg: "#CDE7F1", ink: "#14425A", line: "#2F6FCE" },
];

function VitalsPanel() {
  return (
    <section className="dash-vitals" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {VITALS.map(v => <VitalTile key={v.id} {...v} />)}
    </section>
  );
}

function VitalTile({ label, value, unit, status, trend, bg, ink, line }) {
  return (
    <div style={{
      background: bg, color: ink, borderRadius: 20, padding: 16,
      border: bg === "#FFF" ? "1px solid #E8E4D8" : "none",
      display: "flex", flexDirection: "column", gap: 10, minHeight: 138,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase",
          letterSpacing: "0.06em", opacity: 0.75 }}>{label}</span>
        {status === "watch" && (
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#D69A1B",
            boxShadow: "0 0 0 0 rgba(214,154,27,0.6)",
            animation: "hosLive 1.8s cubic-bezier(0.22,1,0.36,1) infinite" }}/>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 30,
          letterSpacing: "-0.02em", lineHeight: 1 }}>{value}</span>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, opacity: 0.7 }}>{unit}</span>
      </div>
      <Sparkline points={trend} color={line}/>
    </div>
  );
}

function Sparkline({ points, color }) {
  const W = 200, H = 32;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const stepX = W / (points.length - 1);
  const path = points.map((p, i) => {
    const x = i * stepX;
    const y = H - ((p - min) / range) * (H - 4) - 2;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  // Last-point dot
  const lastX = (points.length - 1) * stepX;
  const lastY = H - ((points[points.length - 1] - min) / range) * (H - 4) - 2;
  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
      style={{ display: "block", marginTop: "auto" }}>
      <path d={path} fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={lastX} cy={lastY} r="2.5" fill={color}/>
    </svg>
  );
}

Object.assign(window, { VitalsPanel, VitalTile, Sparkline });
