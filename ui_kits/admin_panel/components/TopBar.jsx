// Vital Admin Panel — Top bar (search + actions + user)

function AdminTopBar({ title = "Patients" }) {
  return (
    <div className="ap-topbar" style={{
      display: "flex", alignItems: "center", padding: "16px 24px",
      borderBottom: "1px solid #ECEAE4", gap: 16, background: "#FFFFFF",
    }}>
      <h1 style={{ margin: 0, fontFamily: "Bricolage Grotesque", fontWeight: 700,
        fontSize: 22, letterSpacing: "-0.01em" }}>{title}</h1>

      {/* Search */}
      <div className="ap-search" style={{
        flex: 1, maxWidth: 480, marginLeft: 24, position: "relative",
        background: "#F4F2EC", borderRadius: 999, padding: "8px 14px 8px 38px",
        display: "flex", alignItems: "center",
      }}>
        <Icon name="search" size={14} style={{ position: "absolute", left: 14, color: "#6B6A63" }} sw={2}/>
        <input placeholder="Search patient name, ID, phone…" style={{
          border: "none", outline: "none", background: "transparent", flex: 1,
          fontFamily: "Bricolage Grotesque", fontSize: 13, color: "#0E0E0C",
        }}/>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A8A69D",
          background: "#FFF", border: "1px solid #E8E4D8", padding: "2px 6px", borderRadius: 6 }}>⌘K</span>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center", marginLeft: "auto" }}>
        <button style={{
          background: "#161512", color: "#F4F2EC", border: "none",
          padding: "9px 16px", borderRadius: 999,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
          display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
        }}>
          <Icon name="plus" size={14} sw={2.2}/>
          Add patient
        </button>
        <IconButton name="bell" badge={3}/>
        <div style={{ width: 36, height: 36, borderRadius: 999, background: "#F8E5A1", color: "#5A4308",
          display: "grid", placeItems: "center", fontFamily: "Bricolage Grotesque",
          fontWeight: 700, fontSize: 13 }}>DR</div>
      </div>
    </div>
  );
}

Object.assign(window, { AdminTopBar });
