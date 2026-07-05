"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";

type TabId = "org" | "staff" | "integrations" | "audit" | "billing";

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: "org",          label: "Organisation",   icon: "hospital" },
  { id: "staff",        label: "Staff & roles",  icon: "user" },
  { id: "integrations", label: "Integrations",   icon: "share" },
  { id: "audit",        label: "Audit log",      icon: "layers" },
  { id: "billing",      label: "Billing",        icon: "crown" },
];

export function SettingsView() {
  const [tab, setTab] = useState<TabId>("org");

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
      <header>
        <div style={{
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24,
          letterSpacing: "-0.015em",
        }}>
          Settings
        </div>
        <div style={{ color: "var(--ink-2)", marginTop: 6, fontSize: 13.5, maxWidth: 580 }}>
          Apollo Hospital · org-level configuration. Changes here affect every staff member
          and every patient record this org touches.
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20, alignItems: "flex-start" }}>
        {/* Vertical tabs */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {TABS.map(t => {
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                  border: "none", borderRadius: 12, cursor: "pointer",
                  background: isActive ? "var(--surface-dark)" : "transparent",
                  color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
                  fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 13.5,
                  textAlign: "left", transition: "all 0.15s ease",
                }}
              >
                <Icon name={t.icon} size={15} style={{ color: isActive ? "var(--canvas-warm)" : "var(--ink-1)" }} />
                <span style={{ flex: 1 }}>{t.label}</span>
              </button>
            );
          })}
          <div style={{
            marginTop: 12, padding: "10px 12px", fontSize: 11, color: "var(--ink-3)",
            fontFamily: "var(--font-mono)", letterSpacing: "0.04em",
          }}>
            org-id · apollo-chennai-01
          </div>
        </nav>

        <main>
          {tab === "org"          && <OrgPanel />}
          {tab === "staff"        && <StaffPanel />}
          {tab === "integrations" && <IntegrationsPanel />}
          {tab === "audit"        && <AuditPanel />}
          {tab === "billing"      && <BillingPanel />}
        </main>
      </div>
    </div>
  );
}

// =====================================================================
// Org panel
// =====================================================================
function OrgPanel() {
  const rows: { label: string; value: string; hint?: string }[] = [
    { label: "Organisation name", value: "Apollo Hospital · Chennai", hint: "Shown on every record pushed by this org" },
    { label: "Registered address", value: "21 Greams Lane, Chennai 600 006", hint: "Tamil Nadu, India" },
    { label: "Type",               value: "Multi-specialty hospital",       hint: "Determines available record types + claim categories" },
    { label: "GST",                value: "33AAACA1234B1Z9",                hint: "Used on auto-generated invoices to insurers" },
    { label: "Primary contact",    value: "Dr. Ramya P. · COO",             hint: "ramya@apollochennai.in · +91 98XXX 99100" },
    { label: "Time zone",          value: "Asia/Kolkata (UTC+05:30)",       hint: "Affects timestamps on every pushed record" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <SectionHeader title="Organisation" subtitle="Identity, contact, and the basics." />
      <Card>
        {rows.map((r, i) => (
          <Row key={r.label} label={r.label} value={r.value} hint={r.hint} last={i === rows.length - 1} />
        ))}
      </Card>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 4px", fontSize: 12, color: "var(--ink-3)",
      }}>
        <span>Verified Apollo HQ · 18 Mar 2024</span>
        <button style={primaryBtn}>Save changes</button>
      </div>
    </div>
  );
}

// =====================================================================
// Staff panel
// =====================================================================
interface StaffMember {
  id: string;
  name: string;
  initials: string;
  role: "Admin" | "Clinician" | "Lab" | "Billing" | "Viewer";
  email: string;
  status: "active" | "invited" | "suspended";
  lastSeen: string;
  bg: string;
  ink: string;
}

const STAFF: StaffMember[] = [
  { id: "u1", name: "Dr. Ramya P.",  initials: "RP", role: "Admin",     email: "ramya@apollochennai.in",  status: "active",  lastSeen: "Online now",     bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  { id: "u2", name: "Dr. K. Iyer",   initials: "KI", role: "Clinician", email: "iyer@apollochennai.in",   status: "active",  lastSeen: "2 minutes ago",  bg: "var(--mint)",         ink: "var(--mint-ink)" },
  { id: "u3", name: "Dr. R. Menon",  initials: "RM", role: "Clinician", email: "menon@apollochennai.in",  status: "active",  lastSeen: "18 minutes ago", bg: "var(--sky)",          ink: "var(--sky-ink)" },
  { id: "u4", name: "Dr. S. Pillai", initials: "SP", role: "Clinician", email: "pillai@apollochennai.in", status: "active",  lastSeen: "1 hour ago",     bg: "var(--lilac)",        ink: "var(--lilac-ink)" },
  { id: "u5", name: "Apollo Labs",   initials: "AL", role: "Lab",       email: "labs-svc@apollochennai.in", status: "active", lastSeen: "Continuous sync", bg: "var(--butter)",     ink: "var(--butter-ink)" },
  { id: "u6", name: "Anita J.",      initials: "AJ", role: "Billing",   email: "anita@apollochennai.in",  status: "active",  lastSeen: "Yesterday",      bg: "var(--peach)",        ink: "var(--peach-ink)" },
  { id: "u7", name: "Vinod K.",      initials: "VK", role: "Billing",   email: "vinod@apollochennai.in",  status: "invited", lastSeen: "Invite sent 2d ago", bg: "var(--canvas-warm)", ink: "var(--ink-2)" },
  { id: "u8", name: "Old account",   initials: "??", role: "Viewer",    email: "former-staff@apollochennai.in", status: "suspended", lastSeen: "Suspended 14 Sep", bg: "var(--canvas-sunk)", ink: "var(--ink-3)" },
];

const ROLE_META: Record<StaffMember["role"], { bg: string; ink: string }> = {
  Admin:     { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  Clinician: { bg: "var(--mint)",         ink: "var(--mint-ink)" },
  Lab:       { bg: "var(--butter)",       ink: "var(--butter-ink)" },
  Billing:   { bg: "var(--peach)",        ink: "var(--peach-ink)" },
  Viewer:    { bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
};

const STATUS_TONE: Record<StaffMember["status"], { bg: string; ink: string; dot: string; label: string }> = {
  active:    { bg: "var(--healthy-bg)",   ink: "var(--healthy-ink)",   dot: "var(--healthy)",   label: "Active" },
  invited:   { bg: "var(--warning-bg)",   ink: "var(--warning-ink)",   dot: "var(--warning)",   label: "Invited" },
  suspended: { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", dot: "var(--emergency)", label: "Suspended" },
};

function StaffPanel() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <SectionHeader
          title="Staff & roles"
          subtitle="Apollo staff with access to this org. Roles control which views and which patient data they see."
        />
        <button style={primaryBtn}>
          <Icon name="plus" size={13} sw={2.2} style={{ color: "var(--canvas-warm)" }} /> Invite staff
        </button>
      </div>
      <Card>
        <div style={{
          display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 30px",
          padding: "10px 16px", borderBottom: "1px solid #ECE9E1",
          fontSize: 11, fontWeight: 500, color: "var(--ink-2)",
          letterSpacing: "0.06em", textTransform: "uppercase",
        }}>
          <div>Person</div>
          <div>Role</div>
          <div>Status</div>
          <div>Last seen</div>
          <div></div>
        </div>
        {STAFF.map((s, i) => {
          const role = ROLE_META[s.role];
          const status = STATUS_TONE[s.status];
          return (
            <div key={s.id} style={{
              display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 30px",
              padding: "12px 16px", alignItems: "center", gap: 12,
              borderBottom: i < STAFF.length - 1 ? "1px solid #ECE9E1" : "none",
              opacity: s.status === "suspended" ? 0.65 : 1,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: s.bg, color: s.ink,
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12,
                }}>
                  {s.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5,
                  }}>
                    {s.name}
                  </div>
                  <div style={{
                    fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)", marginTop: 2,
                  }}>
                    {s.email}
                  </div>
                </div>
              </div>
              <span style={{
                background: role.bg, color: role.ink,
                padding: "3px 9px", borderRadius: 999,
                fontSize: 11, fontWeight: 600, width: "fit-content",
              }}>
                {s.role}
              </span>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                padding: "3px 9px", borderRadius: 999,
                background: status.bg, color: status.ink,
                fontSize: 11, fontWeight: 600, width: "fit-content",
              }}>
                <span style={{
                  width: 5, height: 5, borderRadius: 999, background: status.dot,
                }} />
                {status.label}
              </span>
              <span style={{ fontSize: 12, color: "var(--ink-2)" }}>{s.lastSeen}</span>
              <Icon name="chev" size={14} style={{ color: "var(--ink-3)" }} />
            </div>
          );
        })}
      </Card>
    </div>
  );
}

// =====================================================================
// Integrations panel
// =====================================================================
interface Integration {
  id: string;
  name: string;
  icon: IconName;
  bg: string;
  ink: string;
  description: string;
  status: "live" | "ready" | "configure";
  lastSync?: string;
}

const INTEGRATIONS: Integration[] = [
  { id: "vital-studio", name: "Vital Design Studio",     icon: "sparkles", bg: "var(--brand-paper)", ink: "var(--brand-ink)",  description: "Design tokens push from the Studio land here at the next session reload.", status: "live",      lastSync: "Last publish · 12 Oct" },
  { id: "labs",          name: "Apollo Diagnostics",      icon: "flask",    bg: "var(--sky)",        ink: "var(--sky-ink)",    description: "Lab results sync automatically to patient Vital records.",                  status: "live",      lastSync: "Continuous sync" },
  { id: "imaging",       name: "Apollo Imaging",          icon: "scan",     bg: "var(--lilac)",      ink: "var(--lilac-ink)",  description: "MRI / CT / X-ray reports push as DICOM + summary PDF.",                     status: "live",      lastSync: "Last batch · 2h ago" },
  { id: "star",          name: "Star Health portal",      icon: "shield",   bg: "var(--mint)",       ink: "var(--mint-ink)",   description: "Direct claim filing + status updates for Star Health policies.",            status: "live",      lastSync: "Synced 11 Oct 4:18 PM" },
  { id: "icici",         name: "ICICI Lombard portal",    icon: "shield",   bg: "var(--mint)",       ink: "var(--mint-ink)",   description: "Direct claim filing for ICICI Lombard policies.",                            status: "ready",     lastSync: "Activate to enable" },
  { id: "abdm",          name: "ABDM · Ayushman Bharat",  icon: "globe",    bg: "var(--peach)",      ink: "var(--peach-ink)",  description: "Push records into the national Ayushman Bharat Digital Mission registry.",   status: "configure", lastSync: "Setup pending · contact ops" },
];

const INT_STATUS_META: Record<Integration["status"], { bg: string; ink: string; dot: string; label: string }> = {
  live:      { bg: "var(--healthy-bg)", ink: "var(--healthy-ink)", dot: "var(--healthy)", label: "Live" },
  ready:     { bg: "var(--sky)",        ink: "var(--sky-ink)",     dot: "var(--info)",    label: "Ready" },
  configure: { bg: "var(--warning-bg)", ink: "var(--warning-ink)", dot: "var(--warning)", label: "Setup pending" },
};

function IntegrationsPanel() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <SectionHeader
        title="Integrations"
        subtitle="External systems that read from or write into Vital records for this org."
      />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {INTEGRATIONS.map(int => {
          const status = INT_STATUS_META[int.status];
          return (
            <article key={int.id} style={{
              background: "var(--surface)", border: "1px solid var(--border-strong)",
              borderRadius: 16, padding: 16,
              display: "flex", flexDirection: "column", gap: 10,
            }}>
              <header style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: int.bg, color: int.ink,
                  display: "grid", placeItems: "center",
                }}>
                  <Icon name={int.icon} size={16} sw={1.8} style={{ color: int.ink }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14,
                  }}>
                    {int.name}
                  </div>
                  {int.lastSync && (
                    <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
                      {int.lastSync}
                    </div>
                  )}
                </div>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 9px", borderRadius: 999,
                  background: status.bg, color: status.ink,
                  fontSize: 11, fontWeight: 600,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: 999, background: status.dot }} />
                  {status.label}
                </span>
              </header>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.5 }}>
                {int.description}
              </p>
              <div style={{ marginTop: "auto", display: "flex", gap: 6 }}>
                <button style={{
                  ...ghostBtn,
                  padding: "5px 10px", fontSize: 11.5,
                }}>
                  {int.status === "live" ? "Configure" : int.status === "ready" ? "Activate" : "Set up"}
                </button>
                <button style={{
                  background: "transparent", border: "none", color: "var(--ink-2)",
                  fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11.5,
                  cursor: "pointer", padding: "5px 10px",
                }}>
                  Docs →
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

// =====================================================================
// Audit log panel
// =====================================================================
const AUDIT_ENTRIES = [
  { who: "Dr. K. Iyer",      what: "pushed lab report to VTHRN-001",                   when: "9:42 AM",   ip: "10.0.0.12" },
  { who: "Anita J.",         what: "filed claim CLM-2026-1042 to Star Health",         when: "8:21 AM",   ip: "10.0.0.18" },
  { who: "Dr. Ramya P.",     what: "approved invite for Vinod K. (Billing)",           when: "Yesterday · 4:52 PM", ip: "10.0.0.4" },
  { who: "Vital Studio",     what: "published v3.5 token bundle (3 colour edits)",     when: "Yesterday · 2:14 PM", ip: "publish-svc" },
  { who: "Dr. S. Pillai",    what: "viewed Lakshmi Devi's emergency profile",          when: "Yesterday · 1:08 PM", ip: "10.0.0.31" },
  { who: "Apollo Labs",      what: "synced 14 lab results (batch)",                    when: "Yesterday · 9:08 AM", ip: "lab-svc" },
  { who: "Dr. Ramya P.",     what: "suspended 'Old account' staff record",             when: "14 Sep · 11:32 AM",  ip: "10.0.0.4" },
];

function AuditPanel() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <SectionHeader
        title="Audit log"
        subtitle="Every action that touches a patient record is logged. 7-year retention. Read-only."
      />
      <Card>
        {AUDIT_ENTRIES.map((e, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "1fr 1fr auto",
            gap: 12, padding: "12px 16px", alignItems: "center",
            borderBottom: i < AUDIT_ENTRIES.length - 1 ? "1px solid #ECE9E1" : "none",
          }}>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13 }}>
                {e.who}
              </span>{" "}
              <span style={{ fontSize: 13, color: "var(--ink-2)" }}>
                {e.what}
              </span>
            </div>
            <div style={{
              fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)",
            }}>
              {e.ip}
            </div>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)",
            }}>
              {e.when}
            </span>
          </div>
        ))}
      </Card>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <button style={ghostBtn}>Export CSV</button>
        <button style={ghostBtn}>View full log →</button>
      </div>
    </div>
  );
}

// =====================================================================
// Billing panel
// =====================================================================
function BillingPanel() {
  const billingRows = [
    { label: "Plan",            value: "Vital Partner · Enterprise" },
    { label: "Patient capacity", value: "Unlimited (current usage: 1,284 · 87 % active)" },
    { label: "Staff seats",     value: "12 of 15 used · 3 remaining" },
    { label: "Storage",         value: "48 GB of 500 GB used" },
    { label: "Renewal date",    value: "14 Mar 2027 · auto-renew on" },
    { label: "Annual price",    value: "₹2,40,000 + GST" },
    { label: "Billing contact", value: "billing@apollochennai.in" },
    { label: "PO number",       value: "APOLLO-OPS-2024-118" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <SectionHeader
        title="Billing"
        subtitle="Vital Partner plan details. Invoices are auto-issued to the billing contact on the renewal date."
      />
      <section style={{
        background: "var(--surface-dark)", color: "var(--canvas-warm)",
        borderRadius: 22, padding: 22,
        display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "center",
      }}>
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            color: "var(--pro-accent)", fontSize: 11, fontWeight: 700,
            letterSpacing: "0.08em", textTransform: "uppercase",
          }}>
            <Icon name="crown" size={12} sw={2} style={{ color: "var(--pro-accent)" }} /> Enterprise
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22,
            letterSpacing: "-0.01em", marginTop: 6,
          }}>
            Renews 14 Mar 2027 · ₹2,40,000 / year
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-inverse-2)", marginTop: 4 }}>
            Unlimited patients · 15 staff seats · 500 GB storage · 24×7 support · ABDM bridge.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{
            background: "transparent", color: "var(--canvas-warm)",
            border: "1px solid #3A372F",
            padding: "9px 14px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12, cursor: "pointer",
          }}>
            Invoices
          </button>
          <button style={{
            background: "var(--brand-lime)", color: "var(--brand-ink)",
            border: "none", padding: "9px 14px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, cursor: "pointer",
          }}>
            Manage plan
          </button>
        </div>
      </section>
      <Card>
        {billingRows.map((r, i) => (
          <Row
            key={r.label}
            label={r.label}
            value={r.value}
            last={i === billingRows.length - 1}
          />
        ))}
      </Card>
    </div>
  );
}

// =====================================================================
// Shared sub-components + styles
// =====================================================================
function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17,
        letterSpacing: "-0.005em",
      }}>
        {title}
      </div>
      <div style={{ color: "var(--ink-2)", fontSize: 13, marginTop: 4 }}>{subtitle}</div>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border-strong)",
      borderRadius: 18, overflow: "hidden",
    }}>
      {children}
    </div>
  );
}

function Row({
  label, value, hint, last,
}: { label: string; value: string; hint?: string; last?: boolean }) {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "200px 1fr 20px",
      gap: 16, padding: "14px 16px", alignItems: "center",
      borderBottom: last ? "none" : "1px solid #ECE9E1",
    }}>
      <div style={{ fontSize: 12.5, color: "var(--ink-2)" }}>{label}</div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5 }}>
          {value}
        </div>
        {hint && (
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>{hint}</div>
        )}
      </div>
      <Icon name="chev" size={13} style={{ color: "var(--ink-3)" }} />
    </div>
  );
}

const primaryBtn = {
  background: "var(--surface-dark)",
  color: "var(--canvas-warm)",
  border: "none",
  padding: "8px 14px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
} as const;

const ghostBtn = {
  background: "var(--surface)",
  color: "var(--ink-1)",
  border: "1px solid var(--border-strong)",
  padding: "7px 12px",
  borderRadius: 999,
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 12,
  cursor: "pointer",
} as const;
