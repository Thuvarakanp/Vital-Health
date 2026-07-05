// Vital Admin Panel — Patients table + detail drawer

const PATIENTS = [
  { id: "VTHRN-001", name: "Gnanasampanthar Vithuran", age: 32, sex: "M", blood: "A+",
    flags: ["allergy"], last: "12 Oct 2026 · 10:32", linked: "Apollo · Dr. K. Iyer", status: "active",
    initials: "GV", avatarBg: "#FBE5E1", avatarFg: "#5A1410" },
  { id: "PRIYA-014", name: "Priya Gnanasampanthar", age: 28, sex: "F", blood: "B−",
    flags: [], last: "08 Oct 2026 · 14:08", linked: "Apollo · Dr. R. Menon", status: "active",
    initials: "PG", avatarBg: "#DCEDD7", avatarFg: "#1F4A2C" },
  { id: "AMMA-009",  name: "Lakshmi Devi",            age: 61, sex: "F", blood: "O+",
    flags: ["condition","allergy"], last: "02 Oct 2026 · 09:15", linked: "Apollo · Dr. K. Iyer", status: "active",
    initials: "LD", avatarBg: "#CDE7F1", avatarFg: "#14425A" },
  { id: "ARUN-122",  name: "Arun Krishnan",           age: 45, sex: "M", blood: "AB+",
    flags: ["condition"], last: "28 Sep 2026 · 18:44", linked: "Apollo · Dr. S. Pillai", status: "pending",
    initials: "AK", avatarBg: "#DCD3F0", avatarFg: "#341A6E" },
  { id: "SARA-077",  name: "Sara Mathew",             age: 38, sex: "F", blood: "A−",
    flags: [], last: "21 Sep 2026 · 11:20", linked: "Apollo · Dr. R. Menon", status: "active",
    initials: "SM", avatarBg: "#F8E5A1", avatarFg: "#5A4308" },
  { id: "RAVI-256",  name: "Ravi Kumar",              age: 52, sex: "M", blood: "O−",
    flags: ["allergy"], last: "14 Sep 2026 · 16:02", linked: "Apollo · Dr. K. Iyer", status: "active",
    initials: "RK", avatarBg: "#FDD9C4", avatarFg: "#6E2B0E" },
];

function PatientsTable({ onOpen }) {
  const [selected, setSelected] = React.useState("VTHRN-001");
  const [filter, setFilter] = React.useState("all");

  return (
    <div style={{ padding: 24, display: "flex", gap: 20, alignItems: "flex-start" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Filter bar */}
        <div style={{ display: "flex", gap: 6, marginBottom: 14, alignItems: "center" }}>
          {[
            { id: "all",     label: "All",        count: 1284 },
            { id: "linked",  label: "Linked",     count: 1207 },
            { id: "pending", label: "Pending",    count: 64   },
            { id: "alert",   label: "Has alerts", count: 13   },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: "6px 12px", borderRadius: 999, cursor: "pointer",
              background: filter === f.id ? "#161512" : "#FFF",
              color: filter === f.id ? "#F4F2EC" : "#0E0E0C",
              border: filter === f.id ? "1px solid #161512" : "1px solid #E8E4D8",
              fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 12,
              display: "inline-flex", gap: 6, alignItems: "center",
            }}>
              {f.label}
              <span style={{
                fontFamily: "JetBrains Mono, monospace", fontSize: 10,
                color: filter === f.id ? "#B5B3AB" : "#6B6A63",
              }}>{f.count}</span>
            </button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <button style={{
              padding: "6px 12px", borderRadius: 999, background: "#FFF", border: "1px solid #E8E4D8",
              fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 12, cursor: "pointer",
            }}>Export CSV</button>
          </div>
        </div>

        {/* Table */}
        <div style={{ background: "#FFF", border: "1px solid #E8E4D8", borderRadius: 18, overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1.6fr 0.8fr 0.6fr 1.4fr 1.4fr 0.9fr",
            padding: "10px 18px", borderBottom: "1px solid #ECE9E1",
            fontSize: 11, fontWeight: 500, color: "#6B6A63", letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}>
            <div>Patient</div><div>Vital ID</div><div>Blood</div>
            <div>Last sync</div><div>Linked clinician</div><div>Status</div>
          </div>
          {PATIENTS.map((p, i) => (
            <button key={p.id} onClick={() => setSelected(p.id)} style={{
              all: "unset", cursor: "pointer", display: "grid",
              gridTemplateColumns: "1.6fr 0.8fr 0.6fr 1.4fr 1.4fr 0.9fr",
              padding: "12px 18px", alignItems: "center",
              borderBottom: i < PATIENTS.length - 1 ? "1px solid #ECE9E1" : "none",
              background: selected === p.id ? "#F4F2EC" : "transparent",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10,
                  background: p.avatarBg, color: p.avatarFg,
                  display: "grid", placeItems: "center",
                  fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 12 }}>
                  {p.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13,
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#6B6A63" }}>
                    Age {p.age} · {p.sex}
                    {p.flags.includes("allergy")    && <span style={{ marginLeft: 6, color: "#E14A3F" }}>● allergy</span>}
                    {p.flags.includes("condition")  && <span style={{ marginLeft: 6, color: "#D69A1B" }}>● condition</span>}
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63" }}>{p.id}</div>
              <div><BloodBadge type={p.blood} size={34} tone={p.blood.endsWith("+") ? "emergency" : "sky"}/></div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63" }}>{p.last}</div>
              <div style={{ fontSize: 12 }}>{p.linked}</div>
              <div>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600,
                  background: p.status === "active" ? "#DCEDD7" : "#F8E5A1",
                  color:      p.status === "active" ? "#1F4A2C" : "#5A4308",
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: 999,
                    background: p.status === "active" ? "#2E8B5E" : "#D69A1B" }}/>
                  {p.status === "active" ? "Active" : "Pending"}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12,
          color: "#6B6A63", fontSize: 12 }}>
          <span>Showing 6 of 1,284 patients</span>
          <span style={{ display: "flex", gap: 8 }}>
            <button style={paginationBtn()}>Previous</button>
            <button style={paginationBtn(true)}>Next</button>
          </span>
        </div>
      </div>

      {/* Detail drawer */}
      <PatientDrawer patient={PATIENTS.find(p => p.id === selected)} />
    </div>
  );
}

function paginationBtn(primary) {
  return {
    background: primary ? "#161512" : "#FFF",
    color: primary ? "#F4F2EC" : "#0E0E0C",
    border: primary ? "1px solid #161512" : "1px solid #E8E4D8",
    padding: "6px 14px", borderRadius: 999, cursor: "pointer",
    fontFamily: "Bricolage Grotesque", fontWeight: 500, fontSize: 12,
  };
}

function PatientDrawer({ patient }) {
  if (!patient) return null;
  return (
    <aside style={{
      width: 340, flexShrink: 0, background: "#FFF", border: "1px solid #E8E4D8",
      borderRadius: 22, padding: 18, display: "flex", flexDirection: "column", gap: 16,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 56, height: 56, borderRadius: 18,
          background: patient.avatarBg, color: patient.avatarFg,
          display: "grid", placeItems: "center",
          fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 20 }}>
          {patient.initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16,
            letterSpacing: "-0.01em", lineHeight: 1.15 }}>{patient.name}</div>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#6B6A63" }}>{patient.id}</div>
        </div>
        <BloodBadge type={patient.blood} size={48}/>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Stat label="Age" value={patient.age}/>
        <Stat label="Sex" value={patient.sex === "M" ? "Male" : "Female"}/>
        <Stat label="Visits" value="14"/>
        <Stat label="Reports" value="9"/>
      </div>

      {/* Allergies summary */}
      <div style={{ background: "#FBE5E1", borderRadius: 14, padding: "12px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <Icon name="alert" size={14} style={{ color: "#E14A3F" }} sw={2}/>
          <span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 13, color: "#5A1410" }}>
            Drug allergies
          </span>
          <span style={{ marginLeft: "auto", fontSize: 11, color: "#E14A3F", fontWeight: 600 }}>2 recorded</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["Penicillin", "Aspirin"].map(a => (
            <span key={a} style={{ background: "rgba(255,255,255,0.6)", padding: "3px 9px",
              borderRadius: 999, fontSize: 11, fontWeight: 500, color: "#5A1410" }}>{a}</span>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 8 }}>
        <button style={{
          flex: 1, background: "#161512", color: "#F4F2EC", border: "none",
          padding: "10px 14px", borderRadius: 12,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13, cursor: "pointer",
        }}>Open record</button>
        <button style={{
          background: "#FFF", color: "#0E0E0C", border: "1px solid #E8E4D8",
          padding: "10px 14px", borderRadius: 12,
          fontFamily: "Bricolage Grotesque", fontWeight: 600, fontSize: 13, cursor: "pointer",
        }}>Push report</button>
      </div>

      <div style={{ borderTop: "1px solid #ECE9E1", paddingTop: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: "#6B6A63",
          textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
          Recent activity
        </div>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex",
          flexDirection: "column", gap: 8 }}>
          {[
            { t: "Lab report uploaded · HbA1c 5.8",        when: "2h ago" },
            { t: "Prescription renewed · Metformin 500 mg", when: "1d ago" },
            { t: "Appointment booked · 22 Oct 11:00",      when: "3d ago" },
          ].map((a, i) => (
            <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: "#A8A69D", marginTop: 7 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12 }}>{a.t}</div>
                <div style={{ fontSize: 11, color: "#A8A69D" }}>{a.when}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ background: "#F4F2EC", borderRadius: 12, padding: "8px 12px" }}>
      <div style={{ fontSize: 10, color: "#6B6A63", textTransform: "uppercase", letterSpacing: "0.06em" }}>
        {label}
      </div>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 16, marginTop: 2 }}>
        {value}
      </div>
    </div>
  );
}

Object.assign(window, { PatientsTable, PatientDrawer, Stat });
