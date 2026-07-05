// Vital Admin Panel — Dashboard view (stats + recent + pending invites)

function DashboardView() {
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 28, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Good morning,<br/>Dr. Ramya
          </div>
          <div style={{ color: "#6B6A63", marginTop: 8, fontSize: 14 }}>
            Apollo Hospital · Chennai · Tuesday, 26 May 2026
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ background: "#DCEDD7", color: "#1F4A2C", padding: "6px 12px",
            borderRadius: 999, fontSize: 12, fontWeight: 600 }}>● Sync healthy</span>
        </div>
      </div>

      {/* Stat tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <StatTile bg="#DCEDD7" ink="#1F4A2C" label="Active patients" value="1,284" delta="+24 this week"/>
        <StatTile bg="#FDD9C4" ink="#6E2B0E" label="Pending invites" value="64" delta="3 expire today"/>
        <StatTile bg="#CDE7F1" ink="#14425A" label="Reports pushed" value="312" delta="vs 286 last week"/>
        <StatTile bg="#F8E5A1" ink="#5A4308" label="Allergy alerts" value="13" delta="Awaiting review"/>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12 }}>
        {/* Activity feed */}
        <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 18, padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16 }}>
              Recent activity
            </h3>
            <button style={{ marginLeft: "auto", background: "transparent", border: "none",
              color: "#6B6A63", fontSize: 12, cursor: "pointer" }}>View all →</button>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex",
            flexDirection: "column", gap: 12 }}>
            {[
              { who: "Dr. K. Iyer", what: "pushed HbA1c report to Vithuran G.",     when: "9:42" },
              { who: "Lab",        what: "synced 14 results into Vital",             when: "9:08" },
              { who: "Priya G.",   what: "accepted clinic invitation",               when: "8:55" },
              { who: "Dr. R. Menon", what: "renewed prescription for Sara Mathew",  when: "Yesterday" },
              { who: "System",     what: "flagged 2 patients with new allergy data", when: "Yesterday" },
            ].map((a, i) => (
              <li key={i} style={{ display: "flex", gap: 12, padding: "8px 0",
                borderBottom: i < 4 ? "1px solid #ECE9E1" : "none", alignItems: "center" }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: "#F4F2EC",
                  display: "grid", placeItems: "center", color: "#0E0E0C",
                  fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 11 }}>
                  {a.who.split(" ").map(s => s[0]).slice(0,2).join("")}
                </div>
                <div style={{ flex: 1, fontSize: 13 }}>
                  <span style={{ fontWeight: 600 }}>{a.who}</span>{" "}
                  <span style={{ color: "#6B6A63" }}>{a.what}</span>
                </div>
                <div style={{ fontSize: 11, color: "#A8A69D", fontFamily: "JetBrains Mono, monospace" }}>{a.when}</div>
              </li>
            ))}
          </ul>
        </div>

        {/* Pending invites */}
        <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 18, padding: 18 }}>
          <h3 style={{ margin: "0 0 12px", fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16 }}>
            Awaiting consent
          </h3>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { name: "Arun Krishnan",     since: "2d", color: "#DCD3F0", ink: "#341A6E" },
              { name: "Meera S.",          since: "1d", color: "#FDD9C4", ink: "#6E2B0E" },
              { name: "Vivek N.",          since: "5h", color: "#F8E5A1", ink: "#5A4308" },
            ].map((p, i) => (
              <li key={i} style={{ display: "flex", alignItems: "center", gap: 10,
                background: "#F4F2EC", borderRadius: 12, padding: "8px 12px" }}>
                <div style={{ width: 30, height: 30, borderRadius: 10, background: p.color, color: p.ink,
                  display: "grid", placeItems: "center",
                  fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 11 }}>
                  {p.name.split(" ").map(s => s[0]).slice(0,2).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#6B6A63" }}>Invited {p.since} ago</div>
                </div>
                <button style={{
                  background: "#161512", color: "#F4F2EC", border: "none", borderRadius: 999,
                  padding: "5px 12px", fontFamily: "Bricolage Grotesque", fontWeight: 600,
                  fontSize: 11, cursor: "pointer",
                }}>Nudge</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatTile({ bg, ink, label, value, delta }) {
  return (
    <div style={{ background: bg, color: ink, borderRadius: 18, padding: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 500, textTransform: "uppercase",
        letterSpacing: "0.06em", opacity: 0.75 }}>{label}</div>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 30,
        letterSpacing: "-0.02em", marginTop: 6 }}>{value}</div>
      <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>{delta}</div>
    </div>
  );
}

Object.assign(window, { DashboardView });
