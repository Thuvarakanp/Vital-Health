export interface PreviewPaneProps {
  context?: string;
}

const TITLES: Record<string, string> = {
  brand: "Brand identity",
  colors: "Emergency profile mock",
  type: "Type specimen",
  spacing: "Card geometry",
  components: "Component sample",
  "profile-schema": "How a profile renders",
  "admin-schema": "Patient table preview",
};

function previewTitle(ctx: string): string {
  return TITLES[ctx] ?? "Preview";
}

function ProfileMock() {
  return (
    <div style={{
      width: 280, background: "var(--canvas-warm)",
      border: "8px solid var(--surface-dark)", borderRadius: 32,
      padding: "16px 14px", boxShadow: "0 16px 32px rgba(14,14,12,0.12)",
      display: "flex", flexDirection: "column", gap: 10,
    }}>
      <div style={{ display: "flex", justifyContent: "center", paddingBottom: 4 }}>
        <div style={{
          width: 80, height: 14, borderRadius: 999, background: "var(--surface-dark)",
        }} />
      </div>
      <div style={{
        fontSize: 9, color: "var(--ink-2)", letterSpacing: "0.08em",
        textTransform: "uppercase", fontWeight: 600,
      }}>
        If found, this person needs:
      </div>
      <div style={{
        background: "var(--surface)", borderRadius: 16, padding: 12,
        display: "flex", gap: 10, alignItems: "center",
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 9, color: "var(--ink-3)", letterSpacing: "0.08em",
            textTransform: "uppercase", fontWeight: 600,
          }}>
            Patient
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13,
            letterSpacing: "-0.005em", marginTop: 2,
          }}>
            Vithuran G.
          </div>
          <div style={{ fontSize: 10, color: "var(--ink-2)", marginTop: 2 }}>32 · Male</div>
        </div>
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: "var(--emergency-bg)", color: "var(--emergency)",
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22,
        }}>
          A+
        </div>
      </div>
      <div style={{
        fontSize: 9, color: "var(--emergency-ink)", letterSpacing: "0.08em",
        textTransform: "uppercase", fontWeight: 600,
      }}>
        Drug allergies
      </div>
      <div style={{ background: "var(--emergency-bg)", borderRadius: 14, padding: 12 }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18,
            letterSpacing: "-0.02em", color: "var(--emergency-ink)", lineHeight: 1,
          }}>
            Penicillin
          </div>
          <span style={{
            background: "var(--emergency)", color: "var(--ink-inverse)",
            padding: "2px 8px", borderRadius: 999, fontSize: 9, fontWeight: 700,
            letterSpacing: "0.04em",
          }}>
            SEVERE
          </span>
        </div>
        <div style={{
          fontSize: 10, color: "var(--emergency-ink)", opacity: 0.78, marginTop: 4,
        }}>
          Anaphylaxis — needs epinephrine
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        <div style={{
          background: "var(--mint)", color: "var(--mint-ink)",
          borderRadius: 12, padding: 10,
        }}>
          <div style={{
            fontSize: 9, fontWeight: 600, letterSpacing: "0.08em",
            textTransform: "uppercase", opacity: 0.75,
          }}>
            Conditions
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11, marginTop: 4,
          }}>
            Hypertension
          </div>
        </div>
        <div style={{
          background: "var(--sky)", color: "var(--sky-ink)",
          borderRadius: 12, padding: 10,
        }}>
          <div style={{
            fontSize: 9, fontWeight: 600, letterSpacing: "0.08em",
            textTransform: "uppercase", opacity: 0.75,
          }}>
            Meds
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11, marginTop: 4,
          }}>
            Metformin
          </div>
        </div>
      </div>
    </div>
  );
}

interface AdminMockRow {
  i: string;
  n: string;
  c: string;
  ck: string;
  b: string;
  s: "active" | "pending";
}

function AdminTableMock() {
  const rows: AdminMockRow[] = [
    { i: "GV", n: "Vithuran G.", c: "var(--emergency-bg)", ck: "var(--emergency-ink)", b: "A+",  s: "active" },
    { i: "PG", n: "Priya G.",    c: "var(--mint)",         ck: "var(--mint-ink)",      b: "B−",  s: "active" },
    { i: "LD", n: "Lakshmi D.",  c: "var(--sky)",          ck: "var(--sky-ink)",       b: "O+",  s: "active" },
    { i: "AK", n: "Arun K.",     c: "var(--lilac)",        ck: "var(--lilac-ink)",     b: "AB+", s: "pending" },
  ];
  return (
    <div style={{
      width: 340, background: "#FFFCF6", border: "1px solid var(--border-strong)",
      borderRadius: 12, padding: 12, fontSize: 11,
      fontFamily: "var(--font-display)",
    }}>
      <div style={{
        display: "grid", gridTemplateColumns: "auto 1fr 50px 50px", gap: 8,
        padding: "6px 4px", borderBottom: "1px solid #ECE9E1",
        fontSize: 9, fontWeight: 600, color: "var(--ink-2)",
        letterSpacing: "0.06em", textTransform: "uppercase",
      }}>
        <div></div><div>Patient</div><div>Blood</div><div>Status</div>
      </div>
      {rows.map((r, i) => (
        <div key={r.i} style={{
          display: "grid", gridTemplateColumns: "auto 1fr 50px 50px",
          gap: 8, padding: "8px 4px", alignItems: "center",
          borderBottom: i < rows.length - 1 ? "1px solid #ECE9E1" : "none",
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: 7,
            background: r.c, color: r.ck,
            display: "grid", placeItems: "center", fontWeight: 700, fontSize: 10,
          }}>
            {r.i}
          </div>
          <div style={{ fontSize: 11, fontWeight: 600 }}>{r.n}</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}>{r.b}</div>
          <span style={{
            fontSize: 9, fontWeight: 600,
            background: r.s === "active" ? "var(--healthy-bg)" : "var(--warning-bg)",
            color: r.s === "active" ? "var(--healthy-ink)" : "var(--warning-ink)",
            padding: "1px 6px", borderRadius: 999, justifySelf: "start",
          }}>
            {r.s}
          </span>
        </div>
      ))}
    </div>
  );
}

function TypeMock() {
  return (
    <div style={{
      width: 340, display: "flex", flexDirection: "column", gap: 14,
      background: "var(--surface)", border: "1px solid var(--border-strong)",
      borderRadius: 16, padding: 18,
    }}>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 38,
        letterSpacing: "-0.02em", lineHeight: 1, color: "var(--ink-1)",
      }}>
        How can I help
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24,
        letterSpacing: "-0.01em", color: "var(--ink-3)", lineHeight: 1.05,
      }}>
        Hi Vithuran,
      </div>
      <div style={{ fontSize: 13, color: "var(--ink-1)", lineHeight: 1.5 }}>
        Severe reaction to penicillin · anaphylaxis recorded on 12 Oct.
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-2)" }}>
        HbA1c · 5.8 mmol/L
      </div>
      <div style={{
        fontSize: 11, fontWeight: 500, letterSpacing: "0.08em",
        textTransform: "uppercase", color: "var(--ink-2)",
      }}>
        Blood type · A+
      </div>
    </div>
  );
}

function ComponentMock() {
  return (
    <div style={{ width: 340, display: "flex", flexDirection: "column", gap: 12 }}>
      <button style={{
        background: "var(--surface-dark)", color: "var(--canvas-warm)", border: "none",
        padding: "12px 18px", borderRadius: 999,
        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
        alignSelf: "flex-start", cursor: "pointer",
      }}>
        Share emergency card →
      </button>
      <div style={{ display: "flex", gap: 8 }}>
        <span style={{
          background: "var(--emergency-bg)", color: "var(--emergency-ink)",
          padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
        }}>
          ● Severe
        </span>
        <span style={{
          background: "var(--warning-bg)", color: "var(--warning-ink)",
          padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
        }}>
          ● Moderate
        </span>
        <span style={{
          background: "var(--healthy-bg)", color: "var(--healthy-ink)",
          padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
        }}>
          ● Mild
        </span>
      </div>
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border-strong)",
        borderRadius: 16, padding: 14,
      }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>
          Drug allergies
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4 }}>2 recorded</div>
      </div>
    </div>
  );
}

function PreviewBody({ context }: { context: string }) {
  if (context === "admin-schema") return <AdminTableMock />;
  if (context === "type") return <TypeMock />;
  if (context === "components") return <ComponentMock />;
  return <ProfileMock />;
}

export function PreviewPane({ context = "colors" }: PreviewPaneProps) {
  return (
    <aside style={{
      width: 380, flexShrink: 0,
      background: "var(--canvas-sunk)", borderLeft: "1px solid var(--border)",
      position: "sticky", top: 56, height: "calc(100vh - 56px)",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{
        display: "flex", alignItems: "center", padding: "14px 18px",
        borderBottom: "1px solid #ECE9E1",
      }}>
        <div>
          <div style={{
            fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.1em",
            textTransform: "uppercase", fontWeight: 600,
          }}>
            Live preview
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginTop: 2,
          }}>
            {previewTitle(context)}
          </div>
        </div>
        <div style={{
          marginLeft: "auto", display: "flex", gap: 4,
          background: "var(--canvas-warm)", borderRadius: 999, padding: 3,
        }}>
          {["Phone", "Web"].map((m, i) => (
            <button
              key={m}
              style={{
                border: "none", padding: "4px 10px", borderRadius: 999, cursor: "pointer",
                background: i === 0 ? "var(--surface)" : "transparent",
                color: i === 0 ? "var(--ink-1)" : "var(--ink-2)",
                fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11,
                boxShadow: i === 0 ? "0 1px 3px rgba(14,14,12,0.08)" : "none",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div style={{
        flex: 1, overflowY: "auto", padding: "18px",
        display: "flex", flexDirection: "column", alignItems: "center",
      }}>
        <PreviewBody context={context} />
      </div>

      <div style={{
        padding: "10px 18px", borderTop: "1px solid #ECE9E1",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{
          fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)",
        }}>
          components/EmergencyProfile.tsx
        </span>
        <span style={{
          marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 5,
          fontSize: 11, fontWeight: 600, color: "var(--healthy-ink)",
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 999, background: "var(--healthy)",
          }} />
          Synced
        </span>
      </div>
    </aside>
  );
}
