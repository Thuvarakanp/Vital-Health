// Vital Dashboard — Top bar + Hero greeting block

function DashTopBar({ title = "Overview" }) {
  return (
    <header className="dash-topbar" style={{
      display: "flex", alignItems: "center", gap: 16, padding: "16px 32px",
      borderBottom: "1px solid #ECEAE4", background: "rgba(255,255,255,0.85)",
      backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 10,
    }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 11, color: "#6B6A63", textTransform: "uppercase",
          letterSpacing: "0.08em", fontWeight: 500 }}>Dashboard</div>
        <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 18, letterSpacing: "-0.005em" }}>
          {title}
        </div>
      </div>

      <div className="dash-search" style={{
        flex: 1, maxWidth: 460, marginLeft: 32, position: "relative",
        background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 999, padding: "9px 14px 9px 38px",
        display: "flex", alignItems: "center",
      }}>
        <Icon name="search" size={14} style={{ position: "absolute", left: 14, color: "#6B6A63" }} sw={2}/>
        <input placeholder="Search anything in your health record" style={{
          border: "none", outline: "none", background: "transparent", flex: 1,
          fontFamily: "Bricolage Grotesque", fontSize: 13, color: "#0E0E0C",
        }}/>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#A8A69D",
          background: "#F4F2EC", padding: "2px 6px", borderRadius: 6 }}>⌘K</span>
      </div>

      <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
        <button data-cta="scan" style={{
          background: "#FFF", color: "#0E0E0C", border: "1px solid #E8E4D8",
          padding: "8px 14px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
          display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
        }}>
          <Icon name="scan" size={14} sw={2}/>
          Scan report
        </button>
        <button style={{
          background: "#161512", color: "#F4F2EC", border: "none",
          padding: "9px 16px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
          display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
        }}>
          <Icon name="share" size={14} sw={2}/>
          Share card
        </button>
        <IconButton name="bell" badge={3}/>
      </div>
    </header>
  );
}

function DashHero({ name = "Vithuran" }) {
  return (
    <section className="dash-hero" style={{
      background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 24, padding: 28,
      display: "grid", gridTemplateColumns: "1fr auto", gap: 28, alignItems: "center",
    }}>
      <div>
        <div style={{
          fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13, color: "#6B6A63",
          letterSpacing: "0.06em", textTransform: "uppercase",
        }}>
          Tuesday · 26 May 2026 · Chennai
        </div>
        <h1 style={{
          margin: "6px 0 0", fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 40,
          letterSpacing: "-0.025em", lineHeight: 1.05,
        }}>
          Good morning, <span style={{ color: "#6B6A63" }}>{name}.</span><br/>
          Your record is <span style={{ background: "#DCEDD7", color: "#1F4A2C", padding: "0 10px",
            borderRadius: 14, display: "inline-block" }}>up to date</span>.
        </h1>
        <div style={{ display: "flex", gap: 20, marginTop: 20, flexWrap: "wrap" }}>
          <KPI label="Profile" value="78%" hint="3 fields to add"/>
          <KPI label="Synced" value="Just now" hint="Apollo Hospital"/>
          <KPI label="Next refill" value="9 Jun" hint="Metformin · 500 mg"/>
          <KPI label="Last visit" value="12 Oct" hint="Dr. K. Iyer, GP"/>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }} className="dash-hero-ring">
        <CompletionRing percent={78} size={132} stroke={10} color="#2E8B5E" track="#ECE9E1">
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 28,
              letterSpacing: "-0.02em", lineHeight: 1, color: "#0E0E0C" }}>78%</div>
            <div style={{ fontSize: 10, color: "#6B6A63", letterSpacing: "0.08em",
              textTransform: "uppercase", marginTop: 4 }}>Complete</div>
          </div>
        </CompletionRing>
        <button style={{
          background: "transparent", border: "none", color: "#0E0E0C",
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
          textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer",
        }}>Finish setup →</button>
      </div>
    </section>
  );
}

function KPI({ label, value, hint }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: "#A8A69D", textTransform: "uppercase",
        letterSpacing: "0.08em", fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 22,
        letterSpacing: "-0.01em", marginTop: 2 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#6B6A63", marginTop: 2 }}>{hint}</div>
    </div>
  );
}

Object.assign(window, { DashTopBar, DashHero, KPI });
