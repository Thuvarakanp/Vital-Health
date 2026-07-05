interface StatTileProps {
  bg: string;
  ink: string;
  label: string;
  value: string;
  delta: string;
}

function StatTile({ bg, ink, label, value, delta }: StatTileProps) {
  return (
    <div style={{ background: bg, color: ink, borderRadius: 18, padding: 16 }}>
      <div style={{
        fontSize: 11, fontWeight: 500, textTransform: "uppercase",
        letterSpacing: "0.06em", opacity: 0.75,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30,
        letterSpacing: "-0.02em", marginTop: 6,
      }}>
        {value}
      </div>
      <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>{delta}</div>
    </div>
  );
}

const ACTIVITY = [
  { who: "Dr. K. Iyer",   what: "pushed HbA1c report to Vithuran G.",     when: "9:42" },
  { who: "Lab",           what: "synced 14 results into Vital",            when: "9:08" },
  { who: "Priya G.",      what: "accepted clinic invitation",              when: "8:55" },
  { who: "Dr. R. Menon",  what: "renewed prescription for Sara Mathew",    when: "Yesterday" },
  { who: "System",        what: "flagged 2 patients with new allergy data", when: "Yesterday" },
];

const PENDING = [
  { name: "Arun Krishnan", since: "2d", color: "var(--lilac)",  ink: "var(--lilac-ink)" },
  { name: "Meera S.",      since: "1d", color: "var(--peach)",  ink: "var(--peach-ink)" },
  { name: "Vivek N.",      since: "5h", color: "var(--butter)", ink: "var(--butter-ink)" },
];

export function AdminDashboard() {
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28,
            letterSpacing: "-0.02em", lineHeight: 1.1,
          }}>
            Good morning,<br />Dr. Ramya
          </div>
          <div style={{ color: "var(--ink-2)", marginTop: 8, fontSize: 14 }}>
            Apollo Hospital · Chennai · Tuesday, 26 May 2026
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{
            background: "var(--healthy-bg)", color: "var(--healthy-ink)",
            padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 600,
          }}>
            ● Sync healthy
          </span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <StatTile bg="var(--mint)"   ink="var(--mint-ink)"   label="Active patients" value="1,284" delta="+24 this week" />
        <StatTile bg="var(--peach)"  ink="var(--peach-ink)"  label="Pending invites" value="64"    delta="3 expire today" />
        <StatTile bg="var(--sky)"    ink="var(--sky-ink)"    label="Reports pushed"  value="312"   delta="vs 286 last week" />
        <StatTile bg="var(--butter)" ink="var(--butter-ink)" label="Allergy alerts"  value="13"    delta="Awaiting review" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12 }}>
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border-strong)",
          borderRadius: 18, padding: 18,
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
            <h3 style={{
              margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16,
            }}>
              Recent activity
            </h3>
            <button style={{
              marginLeft: "auto", background: "transparent", border: "none",
              color: "var(--ink-2)", fontSize: 12, cursor: "pointer",
            }}>
              View all →
            </button>
          </div>
          <ul style={{
            margin: 0, padding: 0, listStyle: "none",
            display: "flex", flexDirection: "column", gap: 12,
          }}>
            {ACTIVITY.map((a, i) => (
              <li key={`${a.who}-${i}`} style={{
                display: "flex", gap: 12, padding: "8px 0",
                borderBottom: i < ACTIVITY.length - 1 ? "1px solid #ECE9E1" : "none",
                alignItems: "center",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: "var(--canvas-warm)",
                  display: "grid", placeItems: "center", color: "var(--ink-1)",
                  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11,
                }}>
                  {a.who.split(" ").map(s => s[0]).slice(0, 2).join("")}
                </div>
                <div style={{ flex: 1, fontSize: 13 }}>
                  <span style={{ fontWeight: 600 }}>{a.who}</span>{" "}
                  <span style={{ color: "var(--ink-2)" }}>{a.what}</span>
                </div>
                <div style={{
                  fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--font-mono)",
                }}>
                  {a.when}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div style={{
          background: "var(--surface)", border: "1px solid var(--border-strong)",
          borderRadius: 18, padding: 18,
        }}>
          <h3 style={{
            margin: "0 0 12px", fontFamily: "var(--font-display)",
            fontWeight: 700, fontSize: 16,
          }}>
            Awaiting consent
          </h3>
          <ul style={{
            margin: 0, padding: 0, listStyle: "none",
            display: "flex", flexDirection: "column", gap: 8,
          }}>
            {PENDING.map(p => (
              <li key={p.name} style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "var(--canvas-warm)", borderRadius: 12, padding: "8px 12px",
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 10,
                  background: p.color, color: p.ink,
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11,
                }}>
                  {p.name.split(" ").map(s => s[0]).slice(0, 2).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-2)" }}>
                    Invited {p.since} ago
                  </div>
                </div>
                <button style={{
                  background: "var(--surface-dark)", color: "var(--canvas-warm)",
                  border: "none", borderRadius: 999,
                  padding: "5px 12px", fontFamily: "var(--font-display)", fontWeight: 600,
                  fontSize: 11, cursor: "pointer",
                }}>
                  Nudge
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
