// Vital Dashboard — Connections, Share, Activity, Health card preview

function ConnectionsPanel() {
  const connections = [
    { name: "Apollo Hospital",      kind: "Hospital",  city: "Chennai", status: "connected",
      since: "Oct 2024", color: "#FBE5E1", ink: "#5A1410", logo: "AH" },
    { name: "Apollo Diagnostics",   kind: "Lab",       city: "Chennai", status: "connected",
      since: "Oct 2024", color: "#CDE7F1", ink: "#14425A", logo: "AD" },
    { name: "Star Health",          kind: "Insurance", city: "Policy ending 2027", status: "connected",
      since: "Jan 2025", color: "#DCEDD7", ink: "#1F4A2C", logo: "★" },
    { name: "Medplus",              kind: "Pharmacy",  city: "Anna Nagar",  status: "pending",
      since: "Awaiting consent",   color: "#F8E5A1", ink: "#5A4308", logo: "M" },
  ];
  return (
    <PanelCard title="Connections" count={connections.length} addLabel="Add provider"
      icon="hospital" iconColor="#0E0E0C">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {connections.map(c => (
          <div key={c.name} style={{
            display: "grid", gridTemplateColumns: "auto 1fr auto auto",
            gap: 12, padding: "10px 8px 10px 4px", alignItems: "center",
            borderBottom: "1px solid #ECE9E1",
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12, background: c.color, color: c.ink,
              display: "grid", placeItems: "center",
              fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 14,
            }}>{c.logo}</div>
            <div>
              <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 14 }}>{c.name}</div>
              <div style={{ fontSize: 11, color: "#6B6A63" }}>
                {c.kind} · {c.city}
              </div>
            </div>
            <span style={c.status === "connected" ? statusPill("normal") : statusPill("watch")}>
              {c.status === "connected" ? "● Connected" : "○ Pending"}
            </span>
            <Icon name="chev" size={14} style={{ color: "#A8A69D" }}/>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

function SharePanel() {
  return (
    <section style={{
      background: "#161512", color: "#F4F2EC", borderRadius: 22, padding: 22,
      display: "flex", flexDirection: "column", gap: 16,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Icon name="qr" size={16} sw={2}/>
        <h3 style={{ margin: 0, fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 17,
          color: "#F4F2EC" }}>
          My health card
        </h3>
        <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 600,
          background: "#2E2A22", color: "#D9B45F", padding: "3px 9px", borderRadius: 999,
          letterSpacing: "0.06em", textTransform: "uppercase" }}>Pro</span>
      </div>

      <div style={{
        background: "#262522", borderRadius: 18, padding: 16, display: "flex", gap: 14, alignItems: "center",
      }}>
        <MiniQR/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16 }}>Vithuran G.</div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#B5B3AB",
            letterSpacing: "0.06em", marginTop: 4 }}>
            HOS · VTHRN · A+
          </div>
          <div style={{ fontSize: 11, color: "#B5B3AB", marginTop: 6 }}>
            Scanned 14 times · Last: Apollo ER, 12 Oct
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#262522", borderRadius: 14, overflow: "hidden" }}>
        {[
          { name: "Allergies",   state: "public" },
          { name: "Conditions",  state: "public" },
          { name: "Medications", state: "public" },
          { name: "Lab reports", state: "private" },
          { name: "Insurance",   state: "private" },
        ].map((row, i, arr) => (
          <div key={row.name} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 14px", background: "#2E2A22",
            borderBottom: i < arr.length - 1 ? "1px solid #161512" : "none",
          }}>
            <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 13 }}>{row.name}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600,
              background: row.state === "public" ? "#DCEDD7" : "#3A372F",
              color: row.state === "public" ? "#1F4A2C" : "#B5B3AB",
            }}>
              <Icon name={row.state === "public" ? "globe" : "lock"} size={11} sw={2}/>
              {row.state === "public" ? "Public" : "Private"}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button style={{
          flex: 1, background: "#F4F2EC", color: "#0E0E0C", border: "none",
          padding: "10px 14px", borderRadius: 12,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13, cursor: "pointer",
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          <Icon name="share" size={13} sw={2}/>
          Share link
        </button>
        <button style={{
          background: "transparent", color: "#F4F2EC", border: "1px solid #3A372F",
          padding: "10px 14px", borderRadius: 12,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13, cursor: "pointer",
          display: "inline-flex", alignItems: "center", gap: 6,
        }}>
          <Icon name="nfc" size={13} sw={2}/>
          NFC card
        </button>
      </div>
    </section>
  );
}

function MiniQR({ size = 76 }) {
  const N = 21;
  const cells = React.useMemo(() => {
    let s = 0x9e3779b1;
    const rnd = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return ((s >>> 0) / 0xffffffff); };
    const arr = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const inFinder = (x < 7 && y < 7) || (x >= N-7 && y < 7) || (x < 7 && y >= N-7);
      if (inFinder) {
        const lx = x >= N-7 ? x - (N-7) : x;
        const ly = y >= N-7 ? y - (N-7) : y;
        const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
        const inner = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
        arr.push(border || inner ? 1 : 0);
      } else arr.push(rnd() > 0.5 ? 1 : 0);
    }
    return arr;
  }, []);
  const cell = size / N;
  return (
    <div style={{
      width: size + 12, height: size + 12, background: "#F4F2EC", padding: 6, borderRadius: 12,
      display: "grid", gridTemplateColumns: `repeat(${N}, 1fr)`, gridTemplateRows: `repeat(${N}, 1fr)`,
      gap: 0,
    }}>
      {cells.map((v, i) => <div key={i} style={{ background: v ? "#0E0E0C" : "transparent" }}/>)}
    </div>
  );
}

function ActivityPanel() {
  const events = [
    { who: "Apollo Hospital",  what: "uploaded HbA1c report",         when: "9:42 AM", color: "#FBE5E1", ink: "#5A1410" },
    { who: "Dr. K. Iyer",      what: "renewed Metformin prescription", when: "Yesterday", color: "#DCEDD7", ink: "#1F4A2C" },
    { who: "You",              what: "added Hypertension to conditions", when: "21 May",  color: "#CDE7F1", ink: "#14425A" },
    { who: "Apollo Labs",      what: "synced 4 new results",          when: "18 May",  color: "#F8E5A1", ink: "#5A4308" },
    { who: "Star Health",      what: "renewed insurance policy to 2027", when: "12 May",  color: "#DCD3F0", ink: "#341A6E" },
  ];
  return (
    <PanelCard title="Recent activity" icon="sparkles" iconColor="#6B6A63">
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex",
        flexDirection: "column", gap: 0 }}>
        {events.map((e, i, arr) => (
          <li key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto",
            gap: 12, padding: "10px 0", alignItems: "center",
            borderBottom: i < arr.length - 1 ? "1px solid #ECE9E1" : "none" }}>
            <div style={{ width: 30, height: 30, borderRadius: 10, background: e.color, color: e.ink,
              display: "grid", placeItems: "center",
              fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 11 }}>
              {e.who === "You" ? "GV" : e.who.split(" ").map(s => s[0]).slice(0,2).join("")}
            </div>
            <div style={{ fontSize: 13 }}>
              <span style={{ fontWeight: 600 }}>{e.who}</span>{" "}
              <span style={{ color: "#6B6A63" }}>{e.what}</span>
            </div>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A8A69D" }}>{e.when}</span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function ProfilesPanel() {
  const profiles = [
    { name: "Vithuran G.", role: "You",     blood: "A+", color: "#FBE5E1", ink: "#5A1410", complete: 78 },
    { name: "Priya G.",    role: "Sister",  blood: "B−", color: "#DCEDD7", ink: "#1F4A2C", complete: 92 },
    { name: "Amma",        role: "Mother",  blood: "O+", color: "#CDE7F1", ink: "#14425A", complete: 54 },
  ];
  return (
    <PanelCard title="Profiles you manage" count={profiles.length} addLabel="Add profile" icon="user" iconColor="#6B6A63">
      <div className="dash-profiles" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {profiles.map(p => (
          <div key={p.name} style={{
            background: "#F4F2EC", borderRadius: 16, padding: 14,
            display: "flex", flexDirection: "column", gap: 10,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <CompletionRing percent={p.complete} size={38} stroke={3.5}>
                <div style={{
                  width: 30, height: 30, borderRadius: 10, background: p.color, color: p.ink,
                  display: "grid", placeItems: "center",
                  fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 11,
                }}>{p.name.split(" ").map(s => s[0]).slice(0,2).join("")}</div>
              </CompletionRing>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13.5,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#6B6A63" }}>{p.role} · {p.blood}</div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: "#6B6A63" }}>{p.complete}% complete</div>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

Object.assign(window, { ConnectionsPanel, SharePanel, ActivityPanel, ProfilesPanel, MiniQR });
