// Vital Admin Panel — Sidebar nav

function AdminSidebar({ active = "patients", onChange = () => {} }) {
  const items = [
    { id: "dashboard", icon: "activity", label: "Dashboard" },
    { id: "patients",  icon: "user",     label: "Patients", count: 1284 },
    { id: "records",   icon: "flask",    label: "Records",  count: 48 },
    { id: "claims",    icon: "shield",   label: "Claims" },
    { id: "settings",  icon: "settings", label: "Settings" },
  ];
  return (
    <aside className="ap-sidebar" style={{
      width: 240, background: "#F6F4EF", borderRight: "1px solid #ECEAE4",
      display: "flex", flexDirection: "column", padding: "20px 14px",
      gap: 24, flexShrink: 0,
    }}>
      {/* Org switcher */}
      <button style={{
        display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
        background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 14,
        cursor: "pointer", textAlign: "left",
      }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: "#161512",
          color: "#F4F2EC", display: "grid", placeItems: "center",
          fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13 }}>A</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            Apollo Hospital
          </div>
          <div style={{ fontSize: 11, color: "#6B6A63" }}>Chennai · Hospital</div>
        </div>
        <Icon name="chevDown" size={14} style={{ color: "#A8A69D" }}/>
      </button>

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em",
          textTransform: "uppercase", color: "#A8A69D", padding: "4px 10px 8px" }}>
          Manage
        </div>
        {items.map(item => (
          <button key={item.id} onClick={() => onChange(item.id)} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "9px 10px",
            border: "none", borderRadius: 12, cursor: "pointer",
            background: active === item.id ? "#161512" : "transparent",
            color: active === item.id ? "#F4F2EC" : "#0E0E0C",
            fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13.5, textAlign: "left",
            transition: "all 0.15s ease",
          }}>
            <Icon name={item.icon} size={16} sw={1.75}/>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.count != null && (
              <span style={{
                fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                color: active === item.id ? "#B5B3AB" : "#6B6A63",
              }}>{item.count}</span>
            )}
          </button>
        ))}
      </nav>

      <div style={{ marginTop: "auto" }}>
        <div style={{
          background: "#2E2A22", color: "#F4F2EC", borderRadius: 16, padding: 14,
          display: "flex", flexDirection: "column", gap: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="crown" size={14} style={{ color: "#D9B45F" }}/>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
              color: "#D9B45F", letterSpacing: "0.04em", textTransform: "uppercase" }}>Pro</span>
          </div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14, lineHeight: 1.25 }}>
            Verified org · 6 staff seats remaining
          </div>
          <button style={{
            background: "#F4F2EC", color: "#0E0E0C", border: "none", padding: "8px 12px",
            borderRadius: 999, fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12,
            cursor: "pointer", alignSelf: "flex-start",
          }}>Invite staff →</button>
        </div>
      </div>
    </aside>
  );
}

Object.assign(window, { AdminSidebar });
