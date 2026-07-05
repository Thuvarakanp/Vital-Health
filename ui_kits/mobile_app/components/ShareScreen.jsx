// Vital — Share screen (QR + Link + NFC)

function ShareScreen({ onBack }) {
  const [tab, setTab] = React.useState("qr");
  return (
    <div style={{ padding: "0 20px 130px", display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8 }}>
        <IconButton name="chev" onClick={onBack} style={{ transform: "rotate(180deg)" }}/>
        <IconButton name="settings"/>
      </div>

      <div style={{ paddingTop: 4 }}>
        <div style={{ fontFamily: "Bricolage Grotesque", fontSize: 32, fontWeight: 700,
          letterSpacing: "-0.02em", lineHeight: 1.05, color: "#0E0E0C" }}>
          Share your<br/>emergency card
        </div>
        <div style={{ fontSize: 14, color: "#6B6A63", marginTop: 8 }}>
          Show this to a responder, doctor, or family member. They see only what you mark Public.
        </div>
      </div>

      {/* Segmented */}
      <div style={{ display: "inline-flex", background: "#ECE9E1", borderRadius: 999, padding: 4, alignSelf: "flex-start" }}>
        {[
          { id: "qr",   label: "QR code" },
          { id: "link", label: "Link"    },
          { id: "nfc",  label: "NFC card" },
        ].map(s => (
          <button key={s.id} onClick={() => setTab(s.id)} style={{
            border: "none", padding: "8px 16px", borderRadius: 999, cursor: "pointer",
            background: tab === s.id ? "#FFF" : "transparent",
            color: tab === s.id ? "#0E0E0C" : "#6B6A63",
            fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
            boxShadow: tab === s.id ? "0 1px 3px rgba(14,14,12,0.08)" : "none",
          }}>{s.label}</button>
        ))}
      </div>

      {/* QR */}
      {tab === "qr" && (
        <div style={{
          background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 26, padding: 22,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
        }}>
          <FakeQR/>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#6B6A63", letterSpacing: "0.08em" }}>
            HOS · VTHRN · A+
          </div>
          <button style={{
            background: "#161512", color: "#F4F2EC", border: "none", padding: "12px 22px",
            borderRadius: 999, fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14,
            display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer",
          }}>
            <Icon name="share" size={16} sw={2}/>
            Share QR
          </button>
        </div>
      )}

      {tab === "link" && (
        <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 22, padding: 16,
          display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 12, color: "#6B6A63", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>
            Your link
          </div>
          <div style={{
            background: "#F4F2EC", borderRadius: 14, padding: "12px 14px",
            fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#0E0E0C",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <span>healthos.app/v/AB9-XR2</span>
            <button style={{ border: "none", background: "transparent", color: "#0E0E0C", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Copy</button>
          </div>
          <div style={{ fontSize: 12, color: "#6B6A63" }}>
            Link expires in 24h unless you mark it permanent in settings.
          </div>
        </div>
      )}

      {tab === "nfc" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <div style={{
            width: 280, height: 170, borderRadius: 22,
            background: "linear-gradient(135deg, #161512, #2E2A22)",
            color: "#F4F2EC", padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between",
            boxShadow: "0 16px 36px rgba(14,14,12,0.28)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <VitalMark size={28} bg="#F4F2EC" fg="#0E0E0C" sparkle={false}/>
              <Icon name="nfc" size={26} sw={1.6} style={{ color: "#B5B3AB" }}/>
            </div>
            <div>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 18 }}>Vithuran G.</div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#B5B3AB", letterSpacing: "0.1em", marginTop: 4 }}>
                HEALTHOS · A+ · TAP TO VIEW
              </div>
            </div>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999,
            background: "#2E2A22", color: "#D9B45F", fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 12 }}>
            <Icon name="crown" size={12} sw={2}/>
            Pro · Order physical card
          </div>
        </div>
      )}

      {/* Section toggles */}
      <div style={{
        background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 22, padding: 4,
        display: "flex", flexDirection: "column",
      }}>
        {[
          { name: "Allergies",    state: "public" },
          { name: "Conditions",   state: "public" },
          { name: "Medications",  state: "public" },
          { name: "Lab reports",  state: "private" },
          { name: "Insurance",    state: "private" },
        ].map((row, i, arr) => (
          <div key={row.name} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 14px",
            borderBottom: i < arr.length - 1 ? "1px solid #ECE9E1" : "none",
          }}>
            <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 14 }}>{row.name}</div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600,
              background: row.state === "public" ? "#DCEDD7" : "#ECE9E1",
              color: row.state === "public" ? "#1F4A2C" : "#6B6A63",
            }}>
              <Icon name={row.state === "public" ? "globe" : "lock"} size={12} sw={2}/>
              {row.state === "public" ? "Public" : "Private"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FakeQR() {
  // Procedural QR-looking grid — 21×21 with finder patterns
  const grid = React.useMemo(() => {
    const seed = 0x9e3779b1;
    let s = seed;
    const rnd = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return ((s >>> 0) / 0xffffffff); };
    const N = 21;
    const cells = [];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const inFinder = (x < 7 && y < 7) || (x >= N-7 && y < 7) || (x < 7 && y >= N-7);
        if (inFinder) {
          const lx = x >= N-7 ? x - (N-7) : x;
          const ly = y >= N-7 ? y - (N-7) : y;
          const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
          const inner = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
          cells.push(border || inner ? 1 : 0);
        } else {
          cells.push(rnd() > 0.5 ? 1 : 0);
        }
      }
    }
    return cells;
  }, []);
  const N = 21, S = 9;
  return (
    <div style={{ width: N*S, height: N*S, display: "grid",
      gridTemplateColumns: `repeat(${N}, ${S}px)`, gridTemplateRows: `repeat(${N}, ${S}px)` }}>
      {grid.map((v, i) => (
        <div key={i} style={{ background: v ? "#0E0E0C" : "transparent" }}/>
      ))}
    </div>
  );
}

Object.assign(window, { ShareScreen });
