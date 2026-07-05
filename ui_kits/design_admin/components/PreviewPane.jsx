// Vital Design Studio — Right-side preview pane

function PreviewPane({ context = "colors" }) {
  return (
    <aside style={{
      width: 380, flexShrink: 0,
      background: "#F6F4EF", borderLeft: "1px solid #ECEAE4",
      position: "sticky", top: 56, height: "calc(100vh - 56px)",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{
        display: "flex", alignItems: "center", padding: "14px 18px",
        borderBottom: "1px solid #ECE9E1",
      }}>
        <div>
          <div style={{ fontSize: 10, color: "#A8A69D", letterSpacing: "0.1em",
            textTransform: "uppercase", fontWeight: 600 }}>
            Live preview
          </div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 14, marginTop: 2 }}>
            {previewTitle(context)}
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4,
          background: "#F4F2EC", borderRadius: 999, padding: 3 }}>
          {["Phone","Web"].map((m, i) => (
            <button key={m} style={{
              border: "none", padding: "4px 10px", borderRadius: 999, cursor: "pointer",
              background: i === 0 ? "#FFF" : "transparent",
              color: i === 0 ? "#0E0E0C" : "#6B6A63",
              fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11,
              boxShadow: i === 0 ? "0 1px 3px rgba(14,14,12,0.08)" : "none",
            }}>{m}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "18px",
        display: "flex", flexDirection: "column", alignItems: "center" }}>
        <PreviewBody context={context}/>
      </div>

      <div style={{ padding: "10px 18px", borderTop: "1px solid #ECE9E1",
        display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63" }}>
          components/EmergencyProfile.jsx
        </span>
        <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 5,
          fontSize: 11, fontWeight: 600, color: "#1F4A2C" }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#2E8B5E" }}/>
          Synced
        </span>
      </div>
    </aside>
  );
}

function previewTitle(ctx) {
  return {
    brand: "Brand identity",
    colors: "Emergency profile mock",
    type: "Type specimen",
    spacing: "Card geometry",
    components: "Component sample",
    "profile-schema": "How a profile renders",
    "admin-schema": "Patient table preview",
  }[ctx] || "Preview";
}

// --------------------------------------------------------------
// Body — phone-shaped mockup of the affected surface

function PreviewBody({ context }) {
  if (context === "profile-schema" || context === "colors") return <ProfileMock/>;
  if (context === "admin-schema") return <AdminTableMock/>;
  if (context === "type") return <TypeMock/>;
  if (context === "components") return <ComponentMock/>;
  return <ProfileMock/>;
}

function ProfileMock() {
  return (
    <div style={{
      width: 280, background: "#F4F2EC",
      border: "8px solid #161512", borderRadius: 32,
      padding: "16px 14px", boxShadow: "0 16px 32px rgba(14,14,12,0.12)",
      display: "flex", flexDirection: "column", gap: 10,
    }}>
      {/* tiny status bar pill */}
      <div style={{ display: "flex", justifyContent: "center", paddingBottom: 4 }}>
        <div style={{ width: 80, height: 14, borderRadius: 999, background: "#161512" }}/>
      </div>
      <div style={{ fontSize: 9, color: "#6B6A63", letterSpacing: "0.08em",
        textTransform: "uppercase", fontWeight: 600 }}>
        If found, this person needs:
      </div>
      <div style={{
        background: "#FFF", borderRadius: 16, padding: 12,
        display: "flex", gap: 10, alignItems: "center",
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, color: "#A8A69D", letterSpacing: "0.08em",
            textTransform: "uppercase", fontWeight: 600 }}>Patient</div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13,
            letterSpacing: "-0.005em", marginTop: 2 }}>Vithuran G.</div>
          <div style={{ fontSize: 10, color: "#6B6A63", marginTop: 2 }}>32 · Male</div>
        </div>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: "#FBE5E1",
          color: "#E14A3F", display: "grid", placeItems: "center",
          fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 22 }}>A+</div>
      </div>
      <div style={{ fontSize: 9, color: "#5A1410", letterSpacing: "0.08em",
        textTransform: "uppercase", fontWeight: 600 }}>Drug allergies</div>
      <div style={{ background: "#FBE5E1", borderRadius: 14, padding: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 18,
            letterSpacing: "-0.02em", color: "#5A1410", lineHeight: 1 }}>Penicillin</div>
          <span style={{ background: "#E14A3F", color: "#FFF",
            padding: "2px 8px", borderRadius: 999, fontSize: 9, fontWeight: 700,
            letterSpacing: "0.04em" }}>SEVERE</span>
        </div>
        <div style={{ fontSize: 10, color: "#5A1410", opacity: 0.78, marginTop: 4 }}>
          Anaphylaxis — needs epinephrine
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        <div style={{ background: "#DCEDD7", color: "#1F4A2C", borderRadius: 12, padding: 10 }}>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.08em",
            textTransform: "uppercase", opacity: 0.75 }}>Conditions</div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11, marginTop: 4 }}>
            Hypertension
          </div>
        </div>
        <div style={{ background: "#CDE7F1", color: "#14425A", borderRadius: 12, padding: 10 }}>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.08em",
            textTransform: "uppercase", opacity: 0.75 }}>Meds</div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 11, marginTop: 4 }}>
            Metformin
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminTableMock() {
  return (
    <div style={{ width: 340, background: "#FFFCF6", border: "1px solid #E8E4D8",
      borderRadius: 12, padding: 12, fontSize: 11,
      fontFamily: "Bricolage Grotesque" }}>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 50px 50px", gap: 8,
        padding: "6px 4px", borderBottom: "1px solid #ECE9E1",
        fontSize: 9, fontWeight: 600, color: "#6B6A63",
        letterSpacing: "0.06em", textTransform: "uppercase" }}>
        <div></div><div>Patient</div><div>Blood</div><div>Status</div>
      </div>
      {[
        { i: "GV", n: "Vithuran G.", c: "#FBE5E1", ck: "#5A1410", b: "A+", s: "active" },
        { i: "PG", n: "Priya G.",    c: "#DCEDD7", ck: "#1F4A2C", b: "B−", s: "active" },
        { i: "LD", n: "Lakshmi D.",  c: "#CDE7F1", ck: "#14425A", b: "O+", s: "active" },
        { i: "AK", n: "Arun K.",     c: "#DCD3F0", ck: "#341A6E", b: "AB+", s: "pending" },
      ].map((r, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr 50px 50px",
          gap: 8, padding: "8px 4px", alignItems: "center",
          borderBottom: i < 3 ? "1px solid #ECE9E1" : "none" }}>
          <div style={{ width: 22, height: 22, borderRadius: 7, background: r.c, color: r.ck,
            display: "grid", placeItems: "center", fontWeight: 700, fontSize: 10 }}>{r.i}</div>
          <div style={{ fontSize: 11, fontWeight: 600 }}>{r.n}</div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10 }}>{r.b}</div>
          <span style={{
            fontSize: 9, fontWeight: 600,
            background: r.s === "active" ? "#DCEDD7" : "#F8E5A1",
            color: r.s === "active" ? "#1F4A2C" : "#5A4308",
            padding: "1px 6px", borderRadius: 999, justifySelf: "start",
          }}>{r.s}</span>
        </div>
      ))}
    </div>
  );
}

function TypeMock() {
  return (
    <div style={{ width: 340, display: "flex", flexDirection: "column", gap: 14,
      background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 16, padding: 18 }}>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 38,
        letterSpacing: "-0.02em", lineHeight: 1, color: "#0E0E0C" }}>
        How can I help
      </div>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 24,
        letterSpacing: "-0.01em", color: "#A8A69D", lineHeight: 1.05 }}>
        Hi Vithuran,
      </div>
      <div style={{ fontSize: 13, color: "#0E0E0C", lineHeight: 1.5 }}>
        Severe reaction to penicillin · anaphylaxis recorded on 12 Oct.
      </div>
      <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#6B6A63" }}>
        HbA1c · 5.8 mmol/L
      </div>
      <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em",
        textTransform: "uppercase", color: "#6B6A63" }}>
        Blood type · A+
      </div>
    </div>
  );
}

function ComponentMock() {
  return (
    <div style={{ width: 340, display: "flex", flexDirection: "column", gap: 12 }}>
      <button style={{
        background: "#161512", color: "#F4F2EC", border: "none", padding: "12px 18px",
        borderRadius: 999, fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
        alignSelf: "flex-start", cursor: "pointer",
      }}>Share emergency card →</button>
      <div style={{ display: "flex", gap: 8 }}>
        <span style={{ background: "#FBE5E1", color: "#5A1410", padding: "4px 10px", borderRadius: 999,
          fontSize: 11, fontWeight: 600 }}>● Severe</span>
        <span style={{ background: "#F8E5A1", color: "#5A4308", padding: "4px 10px", borderRadius: 999,
          fontSize: 11, fontWeight: 600 }}>● Moderate</span>
        <span style={{ background: "#DCEDD7", color: "#1F4A2C", padding: "4px 10px", borderRadius: 999,
          fontSize: 11, fontWeight: 600 }}>● Mild</span>
      </div>
      <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 16, padding: 14 }}>
        <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 14 }}>Drug allergies</div>
        <div style={{ fontSize: 12, color: "#6B6A63", marginTop: 4 }}>2 recorded</div>
      </div>
    </div>
  );
}

Object.assign(window, { PreviewPane });
