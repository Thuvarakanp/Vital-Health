"use client";

import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/primitives/Icon";
import { BloodBadge } from "@/components/primitives/BloodBadge";

interface Patient {
  id: string;
  name: string;
  age: number;
  sex: "M" | "F";
  blood: string;
  flags: Array<"allergy" | "condition">;
  last: string;
  linked: string;
  status: "active" | "pending";
  initials: string;
  avatarBg: string;
  avatarFg: string;
}

const PATIENTS: Patient[] = [
  { id: "VTHRN-001", name: "Gnanasampanthar Vithuran", age: 32, sex: "M", blood: "A+",
    flags: ["allergy"], last: "12 Oct 2026 · 10:32", linked: "Apollo · Dr. K. Iyer", status: "active",
    initials: "GV", avatarBg: "var(--emergency-bg)", avatarFg: "var(--emergency-ink)" },
  { id: "PRIYA-014", name: "Priya Gnanasampanthar", age: 28, sex: "F", blood: "B−",
    flags: [], last: "08 Oct 2026 · 14:08", linked: "Apollo · Dr. R. Menon", status: "active",
    initials: "PG", avatarBg: "var(--mint)", avatarFg: "var(--mint-ink)" },
  { id: "AMMA-009",  name: "Lakshmi Devi",            age: 61, sex: "F", blood: "O+",
    flags: ["condition", "allergy"], last: "02 Oct 2026 · 09:15", linked: "Apollo · Dr. K. Iyer", status: "active",
    initials: "LD", avatarBg: "var(--sky)", avatarFg: "var(--sky-ink)" },
  { id: "ARUN-122",  name: "Arun Krishnan",           age: 45, sex: "M", blood: "AB+",
    flags: ["condition"], last: "28 Sep 2026 · 18:44", linked: "Apollo · Dr. S. Pillai", status: "pending",
    initials: "AK", avatarBg: "var(--lilac)", avatarFg: "var(--lilac-ink)" },
  { id: "SARA-077",  name: "Sara Mathew",             age: 38, sex: "F", blood: "A−",
    flags: [], last: "21 Sep 2026 · 11:20", linked: "Apollo · Dr. R. Menon", status: "active",
    initials: "SM", avatarBg: "var(--butter)", avatarFg: "var(--butter-ink)" },
  { id: "RAVI-256",  name: "Ravi Kumar",              age: 52, sex: "M", blood: "O−",
    flags: ["allergy"], last: "14 Sep 2026 · 16:02", linked: "Apollo · Dr. K. Iyer", status: "active",
    initials: "RK", avatarBg: "var(--peach)", avatarFg: "var(--peach-ink)" },
];

const FILTERS = [
  { id: "all",     label: "All",        count: 1284 },
  { id: "linked",  label: "Linked",     count: 1207 },
  { id: "pending", label: "Pending",    count: 64   },
  { id: "alert",   label: "Has alerts", count: 13   },
] as const;

function paginationBtn(primary = false): CSSProperties {
  return {
    background: primary ? "var(--surface-dark)" : "var(--surface)",
    color: primary ? "var(--canvas-warm)" : "var(--ink-1)",
    border: primary ? "1px solid var(--surface-dark)" : "1px solid var(--border-strong)",
    padding: "6px 14px",
    borderRadius: 999,
    cursor: "pointer",
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 12,
  };
}

export function PatientsTable() {
  const [selected, setSelected] = useState("VTHRN-001");
  const [filter, setFilter] = useState<string>("all");

  return (
    <div style={{ padding: 24, display: "flex", gap: 20, alignItems: "flex-start" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, alignItems: "center" }}>
          {FILTERS.map(f => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                style={{
                  padding: "6px 12px", borderRadius: 999, cursor: "pointer",
                  background: isActive ? "var(--surface-dark)" : "var(--surface)",
                  color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
                  border: isActive
                    ? "1px solid var(--surface-dark)"
                    : "1px solid var(--border-strong)",
                  fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 12,
                  display: "inline-flex", gap: 6, alignItems: "center",
                }}
              >
                {f.label}
                <span style={{
                  fontFamily: "var(--font-mono)", fontSize: 10,
                  color: isActive ? "var(--ink-inverse-2)" : "var(--ink-2)",
                }}>
                  {f.count}
                </span>
              </button>
            );
          })}
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <button style={{
              padding: "6px 12px", borderRadius: 999,
              background: "var(--surface)", border: "1px solid var(--border-strong)",
              fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 12,
              cursor: "pointer",
            }}>
              Export CSV
            </button>
          </div>
        </div>

        <div style={{
          background: "var(--surface)", border: "1px solid var(--border-strong)",
          borderRadius: 18, overflow: "hidden",
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 0.8fr 0.6fr 1.4fr 1.4fr 0.9fr",
            padding: "10px 18px", borderBottom: "1px solid #ECE9E1",
            fontSize: 11, fontWeight: 500, color: "var(--ink-2)",
            letterSpacing: "0.06em", textTransform: "uppercase",
          }}>
            <div>Patient</div><div>Vital ID</div><div>Blood</div>
            <div>Last sync</div><div>Linked clinician</div><div>Status</div>
          </div>
          {PATIENTS.map((p, i) => {
            const isSelected = selected === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                style={{
                  all: "unset", cursor: "pointer", display: "grid",
                  gridTemplateColumns: "1.6fr 0.8fr 0.6fr 1.4fr 1.4fr 0.9fr",
                  padding: "12px 18px", alignItems: "center",
                  borderBottom: i < PATIENTS.length - 1 ? "1px solid #ECE9E1" : "none",
                  background: isSelected ? "var(--canvas-warm)" : "transparent",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10,
                    background: p.avatarBg, color: p.avatarFg,
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12,
                  }}>
                    {p.initials}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--ink-2)" }}>
                      Age {p.age} · {p.sex}
                      {p.flags.includes("allergy") && (
                        <span style={{ marginLeft: 6, color: "var(--emergency)" }}>● allergy</span>
                      )}
                      {p.flags.includes("condition") && (
                        <span style={{ marginLeft: 6, color: "var(--warning)" }}>● condition</span>
                      )}
                    </div>
                  </div>
                </div>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)",
                }}>
                  {p.id}
                </div>
                <div>
                  <BloodBadge
                    type={p.blood} size={34}
                    tone={p.blood.endsWith("+") ? "emergency" : "sky"}
                  />
                </div>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)",
                }}>
                  {p.last}
                </div>
                <div style={{ fontSize: 12 }}>{p.linked}</div>
                <div>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 5,
                    padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600,
                    background: p.status === "active" ? "var(--healthy-bg)" : "var(--warning-bg)",
                    color: p.status === "active" ? "var(--healthy-ink)" : "var(--warning-ink)",
                  }}>
                    <span style={{
                      width: 5, height: 5, borderRadius: 999,
                      background: p.status === "active" ? "var(--healthy)" : "var(--warning)",
                    }} />
                    {p.status === "active" ? "Active" : "Pending"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div style={{
          display: "flex", justifyContent: "space-between", marginTop: 12,
          color: "var(--ink-2)", fontSize: 12,
        }}>
          <span>Showing 6 of 1,284 patients</span>
          <span style={{ display: "flex", gap: 8 }}>
            <button style={paginationBtn(false)}>Previous</button>
            <button style={paginationBtn(true)}>Next</button>
          </span>
        </div>
      </div>

      <PatientDrawer patient={PATIENTS.find(p => p.id === selected)} />
    </div>
  );
}

function PatientDrawer({ patient }: { patient: Patient | undefined }) {
  if (!patient) return null;
  return (
    <aside style={{
      width: 340, flexShrink: 0,
      background: "var(--surface)", border: "1px solid var(--border-strong)",
      borderRadius: 22, padding: 18,
      display: "flex", flexDirection: "column", gap: 16,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 18,
          background: patient.avatarBg, color: patient.avatarFg,
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20,
        }}>
          {patient.initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16,
            letterSpacing: "-0.01em", lineHeight: 1.15,
          }}>
            {patient.name}
          </div>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)",
          }}>
            {patient.id}
          </div>
        </div>
        <BloodBadge type={patient.blood} size={48} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Stat label="Age"     value={String(patient.age)} />
        <Stat label="Sex"     value={patient.sex === "M" ? "Male" : "Female"} />
        <Stat label="Visits"  value="14" />
        <Stat label="Reports" value="9" />
      </div>

      <div style={{
        background: "var(--emergency-bg)", borderRadius: 14, padding: "12px 14px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <Icon name="alert" size={14} sw={2} style={{ color: "var(--emergency)" }} />
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13,
            color: "var(--emergency-ink)",
          }}>
            Drug allergies
          </span>
          <span style={{
            marginLeft: "auto", fontSize: 11, color: "var(--emergency)", fontWeight: 600,
          }}>
            2 recorded
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["Penicillin", "Aspirin"].map(a => (
            <span key={a} style={{
              background: "rgba(255,255,255,0.6)", padding: "3px 9px",
              borderRadius: 999, fontSize: 11, fontWeight: 500,
              color: "var(--emergency-ink)",
            }}>
              {a}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button style={{
          flex: 1, background: "var(--surface-dark)", color: "var(--canvas-warm)",
          border: "none", padding: "10px 14px", borderRadius: 12,
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, cursor: "pointer",
        }}>
          Open record
        </button>
        <button style={{
          background: "var(--surface)", color: "var(--ink-1)",
          border: "1px solid var(--border-strong)",
          padding: "10px 14px", borderRadius: 12,
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, cursor: "pointer",
        }}>
          Push report
        </button>
      </div>

      <div style={{ borderTop: "1px solid #ECE9E1", paddingTop: 12 }}>
        <div style={{
          fontSize: 11, fontWeight: 500, color: "var(--ink-2)",
          textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8,
        }}>
          Recent activity
        </div>
        <ul style={{
          margin: 0, padding: 0, listStyle: "none",
          display: "flex", flexDirection: "column", gap: 8,
        }}>
          {[
            { t: "Lab report uploaded · HbA1c 5.8",          when: "2h ago" },
            { t: "Prescription renewed · Metformin 500 mg",  when: "1d ago" },
            { t: "Appointment booked · 22 Oct 11:00",        when: "3d ago" },
          ].map((a, i) => (
            <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{
                width: 6, height: 6, borderRadius: 999,
                background: "var(--ink-3)", marginTop: 7,
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12 }}>{a.t}</div>
                <div style={{ fontSize: 11, color: "var(--ink-3)" }}>{a.when}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      background: "var(--canvas-warm)", borderRadius: 12, padding: "8px 12px",
    }}>
      <div style={{
        fontSize: 10, color: "var(--ink-2)",
        textTransform: "uppercase", letterSpacing: "0.06em",
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginTop: 2,
      }}>
        {value}
      </div>
    </div>
  );
}
