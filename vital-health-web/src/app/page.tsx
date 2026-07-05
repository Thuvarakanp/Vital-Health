import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { Icon } from "@/components/primitives/Icon";

// =====================================================================
// Production web routes (this app)
// =====================================================================
const ROUTES = [
  {
    href: "/dashboard",
    surface: "Dashboard",
    description:
      "The patient command center — vitals, allergies, medications, lab reports, connections, and the share card.",
    status: "ready",
  },
  {
    href: "/c/vthrn",
    surface: "Emergency",
    description:
      "Public emergency profile — what scanners land on when they tap the NFC card or scan the QR. Mobile-first, print-friendly.",
    status: "ready",
  },
  {
    href: "/admin",
    surface: "Admin",
    description:
      "Partner hospital / lab / insurance staff panel. Patient roster with drawer, dashboard, sidebar nav.",
    status: "ready",
  },
  {
    href: "/studio",
    surface: "Studio",
    description:
      "Internal Design Studio — brand identity, tokens (colors, type, icons, spacing/radii, shadows, motion), component library, dynamic schemas, marketing campaign.",
    status: "ready",
  },
] as const;

// =====================================================================
// Shared styles
// =====================================================================
const sectionLabel: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 11,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--ink-3)",
  marginBottom: 12,
};

const cardSurface: CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border-strong)",
  borderRadius: 20,
  padding: 22,
  display: "grid",
  gridTemplateColumns: "1fr auto",
  gap: 18,
  alignItems: "center",
  textDecoration: "none",
  color: "inherit",
};

function Pill({
  children,
  bg = "var(--canvas-warm)",
  fg = "var(--ink-2)",
}: {
  children: ReactNode;
  bg?: string;
  fg?: string;
}) {
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: fg,
        background: bg,
        padding: "2px 8px",
        borderRadius: 6,
      }}
    >
      {children}
    </span>
  );
}

// =====================================================================
// Page
// =====================================================================
export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--canvas-sunk)",
        padding: "64px 32px 96px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: 760, display: "flex", flexDirection: "column", gap: 36 }}>
        {/* ---------- Header ---------- */}
        <header style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <BrandLockup size={48} align="stacked" />
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "var(--ink-1)",
            }}
          >
            Production app skeleton.
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: "var(--ink-2)", maxWidth: 600 }}>
            The Next.js port of the Vital UI kits. All three surfaces are wired end-to-end —
            click through to the dashboard, admin panel, or design studio. Mobile runs on a
            device via Expo.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Link
              href="/login"
              style={{
                background: "var(--ink-1)",
                color: "var(--ink-inverse)",
                padding: "10px 20px",
                borderRadius: 999,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              style={{
                background: "var(--surface)",
                color: "var(--ink-1)",
                border: "1px solid var(--border-strong)",
                padding: "10px 20px",
                borderRadius: 999,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              Create account
            </Link>
          </div>
        </header>

        {/* ---------- Production web ---------- */}
        <section>
          <div style={sectionLabel}>Production web · this app</div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
            {ROUTES.map(r => {
              const isReady = r.status === "ready";
              return (
                <li key={r.href} style={{ listStyle: "none" }}>
                  <Link
                    href={isReady ? r.href : "#"}
                    style={{
                      ...cardSurface,
                      opacity: isReady ? 1 : 0.6,
                      pointerEvents: isReady ? "auto" : "none",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <Pill>{r.href}</Pill>
                        <span
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: 700,
                            fontSize: 18,
                            letterSpacing: "-0.005em",
                          }}
                        >
                          HealthOS · {r.surface}
                        </span>
                        {!isReady && (
                          <Pill bg="var(--warning-bg)" fg="var(--warning-ink)">
                            Pending
                          </Pill>
                        )}
                      </div>
                      <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.5 }}>
                        {r.description}
                      </div>
                    </div>
                    <Icon name="chev" size={18} style={{ color: "var(--ink-3)" }} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ---------- Mobile app ---------- */}
        <section>
          <div style={sectionLabel}>Production mobile · Expo</div>
          <article
            style={{
              ...cardSurface,
              gridTemplateColumns: "1fr",
              gap: 14,
              alignItems: "flex-start",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Pill>vital-health-mobile</Pill>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: "-0.005em",
                }}
              >
                HealthOS · Mobile
              </span>
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.55 }}>
              React Native + Expo Router. Two screens: Home, Emergency profile. No clickable
              URL — you run it on a device. Two paths:
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                width: "100%",
              }}
            >
              <RunCmd
                title="Phone (recommended)"
                steps={[
                  "Install Expo Go on your phone",
                  "cd vital-health-mobile",
                  "npm start",
                  "Scan the QR with Expo Go",
                ]}
              />
              <RunCmd
                title="Android emulator"
                steps={[
                  "Open Android Studio → AVD Manager",
                  "Start any emulator",
                  "cd vital-health-mobile",
                  "npm run android",
                ]}
              />
            </div>
          </article>
        </section>

        {/* ---------- Footer help ---------- */}
        <footer
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "var(--ink-3)",
            fontSize: 12,
            paddingTop: 8,
          }}
        >
          <span>
            Token edits → sync to{" "}
            <Pill>colors_and_type.css</Pill>{" "}
            <Pill>globals.css</Pill>{" "}
            <Pill>theme/index.ts</Pill>
          </span>
          <span style={{ fontFamily: "var(--font-mono)" }}>v3.5-draft</span>
        </footer>
      </div>
    </div>
  );
}

// =====================================================================
// Sub-components
// =====================================================================
function RunCmd({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div
      style={{
        background: "var(--canvas-warm)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: 14,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 12,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: "var(--ink-2)",
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <ol
        style={{
          margin: 0,
          paddingLeft: 18,
          fontSize: 12,
          color: "var(--ink-1)",
          lineHeight: 1.65,
        }}
      >
        {steps.map((s, i) => (
          <li key={i}>
            {s.startsWith("cd ") || s.startsWith("npm ") ? (
              <code
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11.5,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  padding: "1px 5px",
                  borderRadius: 4,
                }}
              >
                {s}
              </code>
            ) : (
              s
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
