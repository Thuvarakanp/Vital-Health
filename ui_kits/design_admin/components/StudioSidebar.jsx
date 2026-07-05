// Vital Design Studio — Sidebar nav for admin
// Library is expandable; clicking any component inside sets section to `comp:<id>`

function StudioSidebar({ active = "colors", onChange = () => {} }) {
  const [libOpen, setLibOpen] = React.useState(
    active === "components" || (typeof active === "string" && active.startsWith("cat:"))
  );
  React.useEffect(() => {
    if (active === "components" || (typeof active === "string" && active.startsWith("cat:"))) {
      setLibOpen(true);
    }
  }, [active]);

  const lib = (typeof COMPONENTS_LIB !== "undefined") ? COMPONENTS_LIB : [];
  // Distinct categories with counts
  const categories = [...new Set(lib.map(c => c.group))].map(g => ({
    name: g,
    count: lib.filter(c => c.group === g).length,
    hasNew: lib.some(c => c.group === g && c.status === "new"),
    icon: (typeof CATEGORY_META !== "undefined" && CATEGORY_META[g]?.icon) || "layers",
  }));

  const brandItems = [
    { id: "brand",     icon: "sparkles", label: "Identity" },
    { id: "logo",      icon: "qr",       label: "Logo & marks" },
  ];
  const tokenItems = [
    { id: "colors",    icon: "activity", label: "Colors",    count: 19 },
    { id: "type",      icon: "edit",     label: "Typography",count: 9 },
    { id: "icons",     icon: "sparkles", label: "Icons",     count: 24 },
    { id: "spacing",   icon: "layers",   label: "Spacing & radii" },
    { id: "shadows",   icon: "scan",     label: "Shadows",   count: 6 },
    { id: "motion",    icon: "sparkles", label: "Motion" },
  ];
  const schemaItems = [
    { id: "profile-schema", icon: "user",     label: "Profile fields", count: 14 },
    { id: "admin-schema",   icon: "settings", label: "Admin views",    count: 5  },
    { id: "permissions",    icon: "lock",     label: "Permissions" },
  ];
  const releaseItems = [
    { id: "history",  icon: "activity", label: "Version history" },
    { id: "deploys",  icon: "share",    label: "Environments" },
  ];

  return (
    <aside style={{
      width: 248, background: "#F6F4EF", borderRight: "1px solid #ECEAE4",
      display: "flex", flexDirection: "column", padding: "16px 12px",
      gap: 16, flexShrink: 0, position: "sticky", top: 56, height: "calc(100vh - 56px)",
      overflowY: "auto",
    }}>
      <nav style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <SidebarSection title="Brand"   items={brandItems}   active={active} onChange={onChange}/>
        <SidebarSection title="Tokens"  items={tokenItems}   active={active} onChange={onChange}/>

        {/* Components — Library is expandable */}
        <div>
          <div style={sidebarHeaderStyle}>Components</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>

            {/* Library row */}
            <button onClick={() => { setLibOpen(o => !o); onChange("components"); }}
              style={navItemStyle(active === "components")}>
              <Icon name="layers" size={15} sw={1.75}/>
              <span style={{ flex: 1 }}>Library</span>
              <span style={{
                fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                color: active === "components" ? "#B5B3AB" : "#A8A69D", marginRight: 4,
              }}>{lib.length}</span>
              <span style={{
                display: "inline-flex", transition: "transform 0.18s ease",
                transform: libOpen ? "rotate(0deg)" : "rotate(-90deg)",
                color: active === "components" ? "#B5B3AB" : "#A8A69D",
              }}>
                <Icon name="chevDown" size={12} sw={2}/>
              </span>
            </button>

            {/* Expanded list — categories only */}
            {libOpen && (
              <div style={{
                marginLeft: 10, marginTop: 4, marginBottom: 4,
                borderLeft: "1px solid #ECEAE4", paddingLeft: 8,
                display: "flex", flexDirection: "column", gap: 1,
              }}>
                {categories.map(cat => {
                  const isActive = active === `cat:${cat.name}`;
                  return (
                    <button key={cat.name}
                      onClick={() => onChange(`cat:${cat.name}`)}
                      style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "7px 10px", border: "none", borderRadius: 8, cursor: "pointer",
                        background: isActive ? "#0E0E0C" : "transparent",
                        color: isActive ? "#F4F2EC" : "#0E0E0C",
                        fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13,
                        textAlign: "left", width: "100%",
                      }}>
                      <Icon name={cat.icon} size={14} sw={1.75}/>
                      <span style={{ flex: 1 }}>{cat.name}</span>
                      <span style={{
                        fontSize: 10, fontFamily: "JetBrains Mono, monospace",
                        color: isActive ? "#B5B3AB" : "#A8A69D",
                      }}>{cat.count}</span>
                      {cat.hasNew && (
                        <span style={{
                          width: 6, height: 6, borderRadius: 999,
                          background: "#2E8B5E",
                        }}/>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Content rules */}
            <button onClick={() => onChange("content")} style={navItemStyle(active === "content")}>
              <Icon name="edit" size={15} sw={1.75}/>
              <span style={{ flex: 1 }}>Content rules</span>
            </button>
          </div>
        </div>

        <SidebarSection title="Dynamic schemas" items={schemaItems}  active={active} onChange={onChange}/>
        <SidebarSection title="Release"          items={releaseItems} active={active} onChange={onChange}/>
      </nav>

      {/* Build status */}
      <div style={{
        background: "#FFFFFF", border: "1px solid #ECEAE4", borderRadius: 14,
        padding: 12, display: "flex", flexDirection: "column", gap: 6,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: 999, background: "#D69A1B",
            boxShadow: "0 0 0 0 rgba(214,154,27,0.6)",
            animation: "hosLive 1.8s cubic-bezier(0.22,1,0.36,1) infinite" }}/>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11,
            letterSpacing: "0.06em", color: "#5A4308", textTransform: "uppercase" }}>Unpublished</span>
        </div>
        <div style={{ fontSize: 12, color: "#0E0E0C", fontWeight: 600 }}>4 changes</div>
        <div style={{ fontSize: 11, color: "#6B6A63" }}>3 tokens · 1 schema field</div>
      </div>
    </aside>
  );
}

const sidebarHeaderStyle = {
  fontSize: 10, fontWeight: 600, color: "#A8A69D",
  letterSpacing: "0.1em", textTransform: "uppercase",
  padding: "0 10px 6px",
};

function navItemStyle(active) {
  return {
    display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
    border: "none", borderRadius: 10, cursor: "pointer",
    background: active ? "#161512" : "transparent",
    color: active ? "#F4F2EC" : "#0E0E0C",
    fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13, textAlign: "left",
    transition: "background 0.15s ease",
  };
}

function SidebarSection({ title, items, active, onChange }) {
  return (
    <div>
      <div style={sidebarHeaderStyle}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {items.map(item => (
          <button key={item.id} onClick={() => onChange(item.id)} style={navItemStyle(active === item.id)}>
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
  );
}

Object.assign(window, { StudioSidebar });
