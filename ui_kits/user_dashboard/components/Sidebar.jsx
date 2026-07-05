// Vital — User Dashboard Sidebar
// Profile switcher + nav + completion + plan badge

function DashSidebar({ active = "overview", onChange = () => {}, completion = 78 }) {
  const sections = [
    { group: "Overview", items: [
      { id: "overview",  icon: "layers",   label: "Overview" },
      { id: "card",      icon: "qr",       label: "My health card" },
    ]},
    { group: "Health data", items: [
      { id: "allergies",   icon: "alert",     label: "Allergies",     count: 2 },
      { id: "conditions",  icon: "activity",  label: "Conditions",    count: 2 },
      { id: "medications", icon: "pill",      label: "Medications",   count: 3 },
      { id: "labs",        icon: "flask",     label: "Lab reports",   count: 14 },
      { id: "vitals",      icon: "sparkles",  label: "Vitals" },
    ]},
    { group: "Network", items: [
      { id: "hospitals",  icon: "hospital",  label: "Hospitals",  count: 1 },
      { id: "insurance",  icon: "shield",    label: "Insurance",  count: 1 },
      { id: "people",     icon: "user",      label: "Profiles",   count: 3 },
    ]},
    { group: "Account", items: [
      { id: "share",       icon: "share",     label: "Share & privacy" },
      { id: "settings",    icon: "settings",  label: "Settings" },
    ]},
  ];

  return (
    <aside style={{
      width: 268, background: "#F6F4EF", borderRight: "1px solid #ECEAE4",
      display: "flex", flexDirection: "column", padding: "20px 14px 16px",
      gap: 18, flexShrink: 0, position: "sticky", top: 0, height: "100vh",
      overflowY: "auto",
    }}>
      {/* Brand lockup */}
      <div style={{ padding: "4px 6px" }}>
        <BrandLockup surface="Dashboard" size={32}/>
      </div>

      {/* Profile switcher with completion ring */}
      <button style={{
        display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
        background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 18,
        cursor: "pointer", textAlign: "left",
      }}>
        <CompletionRing percent={completion} size={42} stroke={4}>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13, color: "#0E0E0C" }}>
            GV
          </span>
        </CompletionRing>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14,
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            Vithuran G.
          </div>
          <div style={{ fontSize: 11, color: "#6B6A63" }}>{completion}% complete</div>
        </div>
        <Icon name="chevDown" size={14} style={{ color: "#A8A69D" }}/>
      </button>

      {/* Nav groups */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        {sections.map(s => (
          <div key={s.group}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#A8A69D",
              letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "0 10px 6px" }}>
              {s.group}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {s.items.map(item => (
                <button key={item.id} onClick={() => onChange(item.id)} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
                  border: "none", borderRadius: 10, cursor: "pointer",
                  background: active === item.id ? "#161512" : "transparent",
                  color: active === item.id ? "#F4F2EC" : "#0E0E0C",
                  fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13.5, textAlign: "left",
                  transition: "background 0.15s ease",
                }}>
                  <Icon name={item.icon} size={15} sw={1.75}/>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.count != null && (
                    <span style={{
                      fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                      color: active === item.id ? "#B5B3AB" : "#A8A69D",
                    }}>{item.count}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Pro upsell */}
      <div style={{
        background: "#161512", color: "#F4F2EC", borderRadius: 16, padding: 14,
        display: "flex", flexDirection: "column", gap: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="crown" size={14} style={{ color: "#D9B45F", flexShrink: 0 }}/>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 11,
            color: "#D9B45F", letterSpacing: "0.06em", textTransform: "uppercase",
            whiteSpace: "nowrap" }}>Pro plan</span>
        </div>
        <div style={{ fontFamily: "Bricolage Grotesque", fontSize: 13, lineHeight: 1.35, color: "#F4F2EC" }}>
          NFC card ships <span style={{ color: "#D9B45F" }}>tomorrow</span>.
        </div>
        <button style={{
          background: "transparent", border: "1px solid #3A372F", color: "#F4F2EC",
          padding: "6px 10px", borderRadius: 999, cursor: "pointer",
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11,
          alignSelf: "flex-start",
        }}>Track shipment →</button>
      </div>
    </aside>
  );
}

// Reusable: circular progress ring
function CompletionRing({ percent = 0, size = 48, stroke = 4, color = "#2E8B5E", track = "#E8E4D8", children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ width: size, height: size, position: "relative", flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)" }}/>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
        {children}
      </div>
    </div>
  );
}

Object.assign(window, { DashSidebar, CompletionRing });
