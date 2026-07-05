// Vital — Home screen
// Nixtio-inspired greeting + 2x2 action tiles + recent profiles list

function HomeScreen({ name = "Vithuran", onGoEmergency, onGoShare }) {
  const tiles = [
    { id: "scan",    icon: "scan",     title: "Scan",    sub: "Lab reports, ID cards…" },
    { id: "edit",    icon: "edit",     title: "Edit",    sub: "Update your profile" },
    { id: "share",   icon: "share",    title: "Share",   sub: "QR · link · NFC card", onClick: onGoShare },
    { id: "ask",     icon: "sparkles", title: "Ask AI",  sub: "Decode reports, vitals" },
  ];
  return (
    <div style={{ padding: "0 20px 120px", display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8 }}>
        <IconButton name="help"/>
        <IconButton name="bell" badge={5}/>
      </div>

      {/* Greeting */}
      <div style={{ paddingTop: 12 }}>
        <div style={{
          fontFamily: "Bricolage Grotesque, sans-serif", fontSize: 36, fontWeight: 700,
          letterSpacing: "-0.02em", color: "#A8A69D", lineHeight: 1,
        }}>Hi {name},</div>
        <div style={{
          fontFamily: "Bricolage Grotesque, sans-serif", fontSize: 38, fontWeight: 700,
          letterSpacing: "-0.02em", color: "#0E0E0C", lineHeight: 1.05, marginTop: 6,
        }}>How can I help<br/>you today?</div>
      </div>

      {/* 2x2 tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {tiles.map(t => (
          <button key={t.id} onClick={t.onClick} style={{
            background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 22,
            padding: "14px 16px", textAlign: "left", cursor: "pointer",
            display: "flex", flexDirection: "column", gap: 28, minHeight: 116,
            transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)",
          }}>
            <Icon name={t.icon} size={22} sw={1.6}/>
            <div>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 17, letterSpacing: "-0.01em" }}>
                {t.title}
              </div>
              <div style={{ fontSize: 12, color: "#6B6A63", marginTop: 2 }}>{t.sub}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Featured emergency card (jumps into emergency profile) */}
      <button onClick={onGoEmergency} style={{
        background: "#FBE5E1", border: "none", borderRadius: 22, padding: 16,
        textAlign: "left", cursor: "pointer", display: "flex", gap: 14, alignItems: "center",
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 14, background: "#E14A3F",
          display: "grid", placeItems: "center", color: "#FFF",
        }}>
          <Icon name="alert" size={20} sw={2}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16, color: "#5A1410" }}>
            Emergency profile
          </div>
          <div style={{ fontSize: 13, color: "#5A1410", opacity: 0.75 }}>
            Tap to preview what responders see
          </div>
        </div>
        <Icon name="chev" size={18} style={{ color: "#E14A3F" }}/>
      </button>

      {/* Profiles */}
      <div>
        <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14, color: "#6B6A63",
          textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
          Profiles · 3
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { name: "Vithuran G.", role: "You",      blood: "A+", color: "#FBE5E1", ink: "#5A1410" },
            { name: "Priya G.",    role: "Sister",   blood: "B−", color: "#DCEDD7", ink: "#1F4A2C" },
            { name: "Amma",        role: "Mother",   blood: "O+", color: "#CDE7F1", ink: "#14425A" },
          ].map((p, i) => (
            <div key={i} style={{
              background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 18,
              padding: "10px 14px", display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: p.color, color: p.ink,
                display: "grid", placeItems: "center",
                fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13 }}>
                {p.name.split(" ").map(s => s[0]).slice(0,2).join("")}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 15 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#6B6A63" }}>{p.role} · Blood {p.blood}</div>
              </div>
              <Icon name="chev" size={16} style={{ color: "#A8A69D" }}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen });
