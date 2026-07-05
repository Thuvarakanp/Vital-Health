// Vital — Design Studio top bar

function StudioTopBar({ admin = "Ramya P." }) {
  return (
    <header style={{
      display: "flex", alignItems: "center", gap: 16, padding: "10px 20px",
      borderBottom: "1px solid #ECEAE4", background: "#FFFFFF",
      position: "sticky", top: 0, zIndex: 20, height: 56, boxSizing: "border-box",
    }}>
      <BrandLockup surface="Studio" size={26}/>

      {/* Breadcrumb / version */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        marginLeft: 20, padding: "5px 12px", borderRadius: 999,
        background: "#F4F2EC", border: "1px solid #E8E4D8",
      }}>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63" }}>
          v3.4
        </span>
        <span style={{ color: "#A8A69D" }}>→</span>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#0E0E0C", fontWeight: 600 }}>
          v3.5-draft
        </span>
      </div>

      <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
        <button style={{
          background: "#FFF", color: "#0E0E0C", border: "1px solid #E8E4D8",
          padding: "7px 12px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
          display: "inline-flex", alignItems: "center", gap: 5, cursor: "pointer",
        }}>
          <Icon name="share" size={12} sw={2}/>
          Preview
        </button>
        <button style={{
          background: "#FFF", color: "#0E0E0C", border: "1px solid #E8E4D8",
          padding: "7px 12px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
          display: "inline-flex", alignItems: "center", gap: 5, cursor: "pointer",
        }}>
          Discard
        </button>
        <button style={{
          background: "#161512", color: "#F4F2EC", border: "none",
          padding: "8px 16px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
          display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
        }}>
          Publish v3.5 →
        </button>
        <div style={{ width: 32, height: 32, borderRadius: 999, background: "#FBE5E1", color: "#5A1410",
          display: "grid", placeItems: "center",
          fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 12 }}>
          {admin.split(" ").map(s => s[0]).slice(0,2).join("")}
        </div>
      </div>
    </header>
  );
}

Object.assign(window, { StudioTopBar });
