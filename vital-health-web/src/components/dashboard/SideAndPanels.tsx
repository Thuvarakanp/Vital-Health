"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/Icon";
import { PanelCard, statusPill } from "./PanelCard";
import { CompletionRing } from "./CompletionRing";
import { useToast } from "./feedback";
import { AddProfileModal, ConnectProviderModal } from "./AddItemModals";
import { SharePopup } from "@/components/share/SharePopup";

// =====================================================================
// CONNECTIONS
// =====================================================================

interface Connection {
  name: string;
  kind: string;
  city: string;
  status: "connected" | "pending";
  since: string;
  color: string;
  ink: string;
  logo: string;
}

export function ConnectionsPanel() {
  const { toast } = useToast();
  const [openAdd, setOpenAdd] = useState(false);
  const connections: Connection[] = [
    { name: "Apollo Hospital",    kind: "Hospital",  city: "Chennai",                 status: "connected", since: "Oct 2024", color: "var(--emergency-bg)", ink: "var(--emergency-ink)", logo: "AH" },
    { name: "Apollo Diagnostics", kind: "Lab",       city: "Chennai",                 status: "connected", since: "Oct 2024", color: "var(--sky)",          ink: "var(--sky-ink)",       logo: "AD" },
    { name: "Star Health",        kind: "Insurance", city: "Policy ending 2027",      status: "connected", since: "Jan 2025", color: "var(--mint)",         ink: "var(--mint-ink)",      logo: "★" },
    { name: "Medplus",            kind: "Pharmacy",  city: "Anna Nagar",              status: "pending",   since: "Awaiting consent", color: "var(--butter)",   ink: "var(--butter-ink)",    logo: "M" },
  ];
  return (
    <>
      <PanelCard
        title="Connections"
        summary={`${connections.length} providers · hospitals, labs, pharmacies syncing to your record`}
        addLabel="Add provider"
        onAdd={() => setOpenAdd(true)}
      >
        <div className="health-section-rows">
          {connections.map(c => (
            <div
              key={c.name}
              role="button"
              tabIndex={0}
              onClick={() => toast({
                title: c.name,
                description: `${c.kind} · ${c.city} · ${c.status === "connected" ? `connected ${c.since}` : c.since}`,
                tone: "info",
                icon: "hospital",
              })}
              className="health-item-card"
              style={{ cursor: "pointer" }}
            >
              <div
                className="health-item-icon"
                style={{
                  background: c.color, color: c.ink,
                  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14,
                }}
              >
                {c.logo}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: "var(--ink-1)" }}>
                  {c.name}
                </div>
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 2 }}>
                  {c.kind} · {c.city}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={c.status === "connected" ? statusPill("normal") : statusPill("watch")}>
                  {c.status === "connected" ? "● Connected" : "○ Pending"}
                </span>
                <Icon name="chev" size={14} style={{ color: "var(--ink-3)" }} />
              </div>
            </div>
          ))}
        </div>
      </PanelCard>
      <ConnectProviderModal open={openAdd} onClose={() => setOpenAdd(false)} />
    </>
  );
}

// =====================================================================
// SHARE / MY HEALTH CARD
// =====================================================================

export function SharePanel() {
  const { toast } = useToast();
  const [shareOpen, setShareOpen] = useState(false);
  const rows: { name: string; state: "public" | "private" }[] = [
    { name: "Allergies",   state: "public" },
    { name: "Conditions",  state: "public" },
    { name: "Medications", state: "public" },
    { name: "Lab reports", state: "private" },
    { name: "Insurance",   state: "private" },
  ];

  const copyLink = () => setShareOpen(true);

  const orderNfc = () => {
    toast({
      title: "NFC card included with Pro",
      description: "Ships in 3–5 working days. Tracking by SMS.",
      tone: "info",
      icon: "nfc",
    });
  };

  return (
    <>
    <SharePopup open={shareOpen} onClose={() => setShareOpen(false)} />
    <section style={{
      background: "var(--surface)", color: "var(--ink-1)",
      borderRadius: 24, padding: 24,
      display: "flex", flexDirection: "column", gap: 20,
    }}>
      <header style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{
            margin: 0, fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: 24, lineHeight: 1.15, letterSpacing: "-0.02em", color: "var(--ink-1)",
          }}>
            My health card
          </h2>
          <p style={{
            margin: "8px 0 0", fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5,
          }}>
            Scanned 14 times this week
          </p>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 600,
          background: "var(--butter)", color: "var(--butter-ink)",
          padding: "4px 10px", borderRadius: 999,
          letterSpacing: "0.06em", textTransform: "uppercase",
          flexShrink: 0,
        }}>
          Pro
        </span>
      </header>

      <div style={{
        background: "var(--canvas-sunk)", borderRadius: 16, padding: 16,
        display: "flex", gap: 16, alignItems: "center",
      }}>
        <MiniQR />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--ink-1)" }}>
            Vithuran G.
          </div>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)",
            letterSpacing: "0.06em", marginTop: 4,
          }}>
            VTL · VTHRN · A+
          </div>
          <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 6 }}>
            Scanned 14 times · Last: Apollo ER, 12 Oct
          </div>
        </div>
      </div>

      <div style={{
        display: "flex", flexDirection: "column", gap: 1,
        background: "var(--canvas-sunk)", borderRadius: 16, overflow: "hidden",
      }}>
        {rows.map((row, i) => (
          <div key={row.name} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 14px", background: "var(--surface)",
            borderBottom: i < rows.length - 1 ? "1px solid var(--divider)" : "none",
          }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 13, color: "var(--ink-1)" }}>
              {row.name}
            </span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600,
              background: row.state === "public" ? "var(--healthy-bg)" : "var(--canvas-sunk)",
              color:      row.state === "public" ? "var(--healthy-ink)" : "var(--ink-2)",
            }}>
              <Icon name={row.state === "public" ? "globe" : "lock"} size={11} sw={2} />
              {row.state === "public" ? "Public" : "Private"}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={copyLink}
          style={{
            flex: 1, background: "var(--ink-1)", color: "var(--ink-inverse)", border: "none",
            padding: "10px 16px", borderRadius: 16,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, cursor: "pointer",
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          <Icon name="share" size={13} sw={2} />
          Share link
        </button>
        <button
          onClick={orderNfc}
          style={{
            background: "var(--canvas-sunk)", color: "var(--ink-1)", border: "none",
            padding: "10px 16px", borderRadius: 16,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, cursor: "pointer",
            display: "inline-flex", alignItems: "center", gap: 8,
          }}
        >
          <Icon name="nfc" size={13} sw={2} />
          NFC card
        </button>
      </div>
    </section>
    </>
  );
}

// MiniQR — deterministic pseudo-QR for visual prototype.
const MINI_QR_N = 21;
const MINI_QR_CELLS: number[] = (() => {
  let s = 0x9e3779b1;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return ((s >>> 0) / 0xffffffff);
  };
  const arr: number[] = [];
  for (let y = 0; y < MINI_QR_N; y++) {
    for (let x = 0; x < MINI_QR_N; x++) {
      const inFinder =
        (x < 7 && y < 7) ||
        (x >= MINI_QR_N - 7 && y < 7) ||
        (x < 7 && y >= MINI_QR_N - 7);
      if (inFinder) {
        const lx = x >= MINI_QR_N - 7 ? x - (MINI_QR_N - 7) : x;
        const ly = y >= MINI_QR_N - 7 ? y - (MINI_QR_N - 7) : y;
        const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
        const inner = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
        arr.push(border || inner ? 1 : 0);
      } else {
        arr.push(rnd() > 0.5 ? 1 : 0);
      }
    }
  }
  return arr;
})();

function MiniQR({ size = 76 }: { size?: number }) {
  return (
    <div
      style={{
        width: size + 12,
        height: size + 12,
        background: "var(--canvas-warm)",
        padding: 6,
        borderRadius: 12,
        display: "grid",
        gridTemplateColumns: `repeat(${MINI_QR_N}, 1fr)`,
        gridTemplateRows: `repeat(${MINI_QR_N}, 1fr)`,
        gap: 0,
      }}
      aria-hidden="true"
    >
      {MINI_QR_CELLS.map((v, i) => (
        <div key={i} style={{ background: v ? "var(--ink-1)" : "transparent" }} />
      ))}
    </div>
  );
}

// =====================================================================
// RECENT ACTIVITY
// =====================================================================

interface ActivityEvent {
  who: string;
  what: string;
  when: string;
  color: string;
  ink: string;
}

export function ActivityPanel() {
  const { toast } = useToast();
  const events: ActivityEvent[] = [
    { who: "Apollo Hospital", what: "uploaded HbA1c report",            when: "9:42 AM",  color: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
    { who: "Dr. K. Iyer",     what: "renewed Metformin prescription",   when: "Yesterday", color: "var(--mint)",         ink: "var(--mint-ink)" },
    { who: "You",             what: "added Hypertension to conditions", when: "21 May",   color: "var(--sky)",          ink: "var(--sky-ink)" },
    { who: "Apollo Labs",     what: "synced 4 new results",             when: "18 May",   color: "var(--butter)",       ink: "var(--butter-ink)" },
    { who: "Star Health",     what: "renewed insurance policy to 2027", when: "12 May",   color: "var(--lilac)",        ink: "var(--lilac-ink)" },
  ];
  const openFullLog = () => toast({
    title: "Full activity log",
    description: "7-year retention. Read-only.",
    tone: "info",
    icon: "layers",
  });

  return (
    <PanelCard
      title="Recent activity"
      summary={`${events.length} events · who touched your record and when`}
      headerAction={
        <button
          onClick={openFullLog}
          style={{
            background: "var(--canvas-sunk)",
            color: "var(--ink-1)",
            border: "none",
            padding: "8px 14px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 13,
            cursor: "pointer",
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          View all <Icon name="arrow" size={12} sw={2.2} />
        </button>
      }
    >
      <ul style={{
        margin: 0, padding: 0, listStyle: "none",
        display: "flex", flexDirection: "column", gap: 0,
      }}>
        {events.map((e, i) => (
          <li
            key={`${e.who}-${i}`}
            style={{
              display: "grid", gridTemplateColumns: "auto 1fr auto",
              gap: 12, padding: "10px 0", alignItems: "center",
              borderBottom: i < events.length - 1 ? "1px solid var(--divider)" : "none",
            }}
          >
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: e.color, color: e.ink,
              display: "grid", placeItems: "center",
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11,
            }}>
              {e.who === "You" ? "GV" : e.who.split(" ").map(s => s[0]).slice(0, 2).join("")}
            </div>
            <div style={{ fontSize: 13 }}>
              <span style={{ fontWeight: 600 }}>{e.who}</span>{" "}
              <span style={{ color: "var(--ink-2)" }}>{e.what}</span>
            </div>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)",
            }}>
              {e.when}
            </span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

// =====================================================================
// PROFILES
// =====================================================================

interface Profile {
  name: string;
  role: string;
  blood: string;
  color: string;
  ink: string;
  complete: number;
}

export function ProfilesPanel() {
  const { toast } = useToast();
  const [openAdd, setOpenAdd] = useState(false);
  const profiles: Profile[] = [
    { name: "Vithuran G.", role: "You",    blood: "A+", color: "var(--emergency-bg)", ink: "var(--emergency-ink)", complete: 78 },
    { name: "Priya G.",    role: "Sister", blood: "B−", color: "var(--mint)",         ink: "var(--mint-ink)",      complete: 92 },
    { name: "Amma",        role: "Mother", blood: "O+", color: "var(--sky)",          ink: "var(--sky-ink)",       complete: 54 },
  ];
  return (
    <>
      <PanelCard
        title="Profiles you manage"
        summary={`${profiles.length} profiles · family members whose records you keep`}
        addLabel="Add profile"
        onAdd={() => setOpenAdd(true)}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {profiles.map(p => (
            <button
              key={p.name}
              onClick={() => toast({
                title: `Opening ${p.name}'s profile`,
                description: `${p.role} · Blood ${p.blood} · ${p.complete}% complete`,
                tone: "info",
                icon: "user",
              })}
              style={{
                all: "unset", cursor: "pointer",
                background: "var(--canvas-warm)", borderRadius: 16, padding: 14,
                display: "flex", flexDirection: "column", gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <CompletionRing percent={p.complete} size={38} stroke={3.5}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 10,
                    background: p.color, color: p.ink,
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11,
                  }}>
                    {p.name.split(" ").map(s => s[0]).slice(0, 2).join("")}
                  </div>
                </CompletionRing>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5,
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--ink-2)" }}>
                    {p.role} · {p.blood}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-2)" }}>{p.complete}% complete</div>
            </button>
          ))}
        </div>
      </PanelCard>
      <AddProfileModal open={openAdd} onClose={() => setOpenAdd(false)} />
    </>
  );
}
