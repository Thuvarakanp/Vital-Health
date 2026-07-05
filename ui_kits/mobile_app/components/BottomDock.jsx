// Vital — Bottom dock (pill nav)
// 3 sections + floating add FAB on the right

function BottomDock({ active = "home", onChange = () => {}, onAdd = () => {} }) {
  const tabs = [
    { id: "home",     icon: "layers" },
    { id: "profile",  icon: "user" },
  ];
  return (
    <div style={{
      position: "absolute", left: 20, right: 20, bottom: 24,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      pointerEvents: "none",
    }}>
      <div style={{
        display: "flex", alignItems: "center", padding: 6, gap: 4,
        background: "#161512", borderRadius: 999,
        boxShadow: "0 8px 24px rgba(14,14,12,0.18)",
        pointerEvents: "auto",
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            width: 48, height: 48, borderRadius: 999, border: "none",
            background: active === t.id ? "#FFFFFF" : "transparent",
            color: active === t.id ? "#0E0E0C" : "#B5B3AB",
            display: "grid", placeItems: "center", cursor: "pointer",
            transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)",
          }}>
            <Icon name={t.icon} size={20} sw={2}/>
          </button>
        ))}
      </div>
      <button onClick={onAdd} style={{
        width: 60, height: 60, borderRadius: 999, border: "none",
        background: "#161512", color: "#F4F2EC",
        display: "grid", placeItems: "center",
        boxShadow: "0 8px 24px rgba(14,14,12,0.18)",
        cursor: "pointer", pointerEvents: "auto",
      }}>
        <Icon name="plus" size={22} sw={2.2}/>
      </button>
    </div>
  );
}

Object.assign(window, { BottomDock });
