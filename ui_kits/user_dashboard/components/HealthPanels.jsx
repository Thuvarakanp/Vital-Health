// Vital Dashboard — Health data panels (allergies, conditions, medications, labs)

function AllergiesPanel() {
  return (
    <PanelCard title="Drug allergies" count="2" addLabel="Add allergy" icon="alert" iconColor="#E14A3F">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <AllergyRow name="Penicillin" reaction="Anaphylaxis — needs epinephrine" level="Severe"
          tags={["β-lactams", "Amoxicillin", "Cephalosporins"]}/>
        <AllergyRow name="Aspirin" reaction="GI bleed history · 2023" level="Moderate" tags={["NSAIDs"]}/>
      </div>
    </PanelCard>
  );
}

function AllergyRow({ name, reaction, level, tags = [] }) {
  const palette = level === "Severe"
    ? { bg: "#FBE5E1", ink: "#5A1410", chip: "#E14A3F", chipInk: "#FFF" }
    : { bg: "#FFF",   ink: "#0E0E0C", chip: "#F8E5A1", chipInk: "#5A4308" };
  return (
    <div style={{
      background: palette.bg, color: palette.ink,
      border: palette.bg === "#FFF" ? "1px solid #E8E4D8" : "none",
      borderRadius: 16, padding: "14px 16px",
      display: "flex", flexDirection: "column", gap: 8,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 7, height: 7, borderRadius: 999,
          background: level === "Severe" ? "#E14A3F" : "#D69A1B" }}/>
        <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 17,
          letterSpacing: "-0.005em", flex: 1 }}>{name}</span>
        <span style={{
          background: palette.chip, color: palette.chipInk, padding: "3px 10px",
          borderRadius: 999, fontSize: 11, fontWeight: 600,
        }}>{level}</span>
      </div>
      <div style={{ fontSize: 13, opacity: 0.78 }}>{reaction}</div>
      {tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {tags.map(t => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 500,
              padding: "3px 8px", borderRadius: 6,
              background: "rgba(255,255,255,0.55)",
              fontFamily: "JetBrains Mono, monospace",
              letterSpacing: "0.02em", opacity: 0.85,
            }}>{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function MedicationsPanel() {
  return (
    <PanelCard title="Active medications" count="3" addLabel="Add medication" icon="pill" iconColor="#2F6FCE">
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        <MedRow name="Metformin"   strength="500 mg" schedule="2× daily · with meals" days={4} prescriber="Dr. K. Iyer"/>
        <MedRow name="Amlodipine"  strength="5 mg"   schedule="Morning"                days={18} prescriber="Dr. K. Iyer"/>
        <MedRow name="Atorvastatin" strength="10 mg"  schedule="Night"                  days={26} prescriber="Dr. R. Menon" last/>
      </div>
    </PanelCard>
  );
}

function MedRow({ name, strength, schedule, days, prescriber, last }) {
  const lowSupply = days <= 7;
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "auto 1fr auto",
      gap: 14, padding: "12px 4px",
      borderBottom: last ? "none" : "1px solid #ECE9E1",
      alignItems: "center",
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 12, background: "#CDE7F1", color: "#14425A",
        display: "grid", placeItems: "center",
      }}>
        <Icon name="pill" size={16} sw={2}/>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 15 }}>{name}</span>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63" }}>{strength}</span>
        </div>
        <div style={{ fontSize: 12, color: "#6B6A63" }}>
          {schedule} · {prescriber}
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{
          fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13,
          color: lowSupply ? "#E14A3F" : "#0E0E0C",
        }}>{days}d left</div>
        <button style={{
          background: lowSupply ? "#E14A3F" : "transparent",
          color: lowSupply ? "#FFF" : "#0E0E0C",
          border: lowSupply ? "none" : "1px solid #E8E4D8",
          padding: "3px 10px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11,
          marginTop: 4, cursor: "pointer",
        }}>{lowSupply ? "Refill" : "Refill"}</button>
      </div>
    </div>
  );
}

function ConditionsPanel() {
  return (
    <PanelCard title="Conditions" count="2" addLabel="Add" icon="activity" iconColor="#2E8B5E">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { name: "Hypertension",   since: "2021", note: "Stage 1 · controlled with Amlodipine", code: "I10" },
          { name: "Type 2 Diabetes", since: "2021", note: "HbA1c 5.8 · last checked 12 Oct",       code: "E11" },
        ].map(c => (
          <div key={c.name} style={{
            background: "#DCEDD7", color: "#1F4A2C", borderRadius: 14, padding: "12px 14px",
          }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
              <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16 }}>{c.name}</span>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, opacity: 0.6 }}>ICD-{c.code}</span>
            </div>
            <div style={{ fontSize: 12, marginTop: 4, opacity: 0.78 }}>{c.note}</div>
            <div style={{ fontSize: 11, marginTop: 6, opacity: 0.6 }}>Diagnosed {c.since}</div>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

function LabsPanel() {
  return (
    <PanelCard title="Recent labs" count="14" addLabel="Upload report" icon="flask" iconColor="#2F6FCE">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { name: "HbA1c",         value: "5.8",   unit: "%",       status: "normal", date: "12 Oct" },
          { name: "Total cholesterol", value: "182", unit: "mg/dL",  status: "normal", date: "12 Oct" },
          { name: "Fasting glucose",   value: "112", unit: "mg/dL",  status: "watch",  date: "12 Oct" },
          { name: "Vitamin D",     value: "22",    unit: "ng/mL",   status: "low",    date: "28 Sep" },
        ].map((l, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: 14,
            padding: "8px 4px", alignItems: "center",
            borderBottom: i < 3 ? "1px solid #ECE9E1" : "none",
          }}>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13.5 }}>{l.name}</span>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, fontWeight: 600 }}>
              {l.value} <span style={{ opacity: 0.6, fontWeight: 400 }}>{l.unit}</span>
            </span>
            <span style={statusPill(l.status)}>{l.status}</span>
            <span style={{ fontSize: 11, color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>{l.date}</span>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

function statusPill(status) {
  const palette = {
    normal: { bg: "#DCEDD7", ink: "#1F4A2C", label: "in range" },
    watch:  { bg: "#F8E5A1", ink: "#5A4308", label: "watch" },
    low:    { bg: "#FBE5E1", ink: "#5A1410", label: "low" },
    high:   { bg: "#FBE5E1", ink: "#5A1410", label: "high" },
  };
  const p = palette[status] || palette.normal;
  return {
    background: p.bg, color: p.ink,
    padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
  };
}

// Reusable container
function PanelCard({ title, count, addLabel, icon, iconColor, children }) {
  return (
    <section style={{
      background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 20, padding: 20,
      display: "flex", flexDirection: "column", gap: 14,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: iconColor, color: "#FFF",
          display: "grid", placeItems: "center" }}>
          <Icon name={icon} size={16} sw={2}/>
        </div>
        <h3 style={{ margin: 0, fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 17,
          letterSpacing: "-0.005em" }}>{title}</h3>
        {count && (
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A8A69D" }}>
            {count}
          </span>
        )}
        {addLabel && (
          <button style={{
            marginLeft: "auto", background: "#F4F2EC", color: "#0E0E0C", border: "none",
            padding: "6px 12px", borderRadius: 999,
            fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
            display: "inline-flex", gap: 5, alignItems: "center", cursor: "pointer",
            whiteSpace: "nowrap", flexShrink: 0,
          }}>
            <Icon name="plus" size={11} sw={2.4}/>
            {addLabel}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

Object.assign(window, {
  AllergiesPanel, MedicationsPanel, ConditionsPanel, LabsPanel, PanelCard, statusPill,
});
