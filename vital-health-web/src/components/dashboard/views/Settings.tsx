"use client";

import { Icon, type IconName } from "@/components/primitives/Icon";
import { ViewShell } from "../PageHeader";
import { cardSurface, ghostBtn, sectionLabel } from "../styles";
import { useToast } from "../feedback";
import { useRegisterPageHeader } from "@/lib/page-header-store";

interface Row {
  id: string;
  icon: IconName;
  label: string;
  value: string;
  hint?: string;
}

interface Group {
  title: string;
  description: string;
  rows: Row[];
}

const ACCOUNT: Group = {
  title: "Account",
  description: "Identity, contact, and the basics of who you are on Vital.",
  rows: [
    { id: "name",   icon: "user",     label: "Full name",     value: "Gnanasampanthar Vithuran" },
    { id: "email",  icon: "share",    label: "Email",         value: "vithuran@vital.app",         hint: "Verified" },
    { id: "phone",  icon: "phone",    label: "Phone",         value: "+91 98765 43210",            hint: "Used for emergency contact" },
    { id: "id",     icon: "qr",       label: "Vital ID",      value: "VTL · VTHRN · v3.5",         hint: "Public on shared cards" },
  ],
};

const SECURITY: Group = {
  title: "Security",
  description: "Lock down access to your private sections and the device session.",
  rows: [
    { id: "passcode", icon: "lock",   label: "Private sections passcode", value: "Set",   hint: "Required for labs + insurance" },
    { id: "2fa",      icon: "shield", label: "Two-factor authentication", value: "On",    hint: "Authenticator app" },
    { id: "biometric", icon: "scan",  label: "Biometric unlock",          value: "Face ID" },
    { id: "sessions", icon: "layers", label: "Active sessions",           value: "2",     hint: "Web + iPhone" },
  ],
};

const NOTIFICATIONS: Group = {
  title: "Notifications",
  description: "How and when Vital pings you.",
  rows: [
    { id: "scans",       icon: "qr",       label: "When my card is scanned", value: "All scans"        },
    { id: "refills",     icon: "pill",     label: "Refill reminders",         value: "7 days before"   },
    { id: "lab-results", icon: "flask",    label: "New lab results",          value: "Push + email"     },
    { id: "appointments", icon: "activity", label: "Appointment reminders",   value: "24h + 1h before" },
  ],
};

const DATA: Group = {
  title: "Data & export",
  description: "Your record belongs to you. Export at any time, switch providers without losing history.",
  rows: [
    { id: "export",    icon: "share",  label: "Download full record",     value: "PDF + FHIR JSON" },
    { id: "backup",    icon: "layers", label: "Cloud backup",             value: "On",  hint: "Encrypted, daily" },
    { id: "delete",    icon: "close",  label: "Delete account",           value: "30-day grace period" },
  ],
};

function RowItem({ row, last }: { row: Row; last: boolean }) {
  const { toast } = useToast();
  return (
    <button
      onClick={() => toast({
        title: row.label,
        description: `${row.value}${row.hint ? ` · ${row.hint}` : ""}`,
        tone: row.id === "delete" ? "danger" : "info",
        icon: row.icon,
      })}
      style={{
        all: "unset",
        cursor: "pointer",
        display: "grid",
        gridTemplateColumns: "auto 1fr auto auto",
        gap: 14,
        padding: "14px 0",
        alignItems: "center",
        borderBottom: last ? "none" : "1px solid #ECE9E1",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: "var(--canvas-warm)",
          color: "var(--ink-1)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Icon name={row.icon} size={15} sw={1.75} />
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14 }}>
          {row.label}
        </div>
        {row.hint && (
          <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{row.hint}</div>
        )}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-2)" }}>
        {row.value}
      </div>
      <Icon name="chev" size={14} style={{ color: "var(--ink-3)" }} />
    </button>
  );
}

function GroupCard({ g }: { g: Group }) {
  return (
    <section style={cardSurface}>
      <header style={{ marginBottom: 8 }}>
        <h3
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: "-0.005em",
          }}
        >
          {g.title}
        </h3>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4 }}>{g.description}</div>
      </header>
      {g.rows.map((r, i) => (
        <RowItem key={r.id} row={r} last={i === g.rows.length - 1} />
      ))}
    </section>
  );
}

export function SettingsView() {
  const { toast } = useToast();
  useRegisterPageHeader({
    eyebrow: "Account",
    title: "Settings",
    description: "Identity, security, and account preferences.",
  });
  return (
    <ViewShell>
      {/* Plan card */}
      <section
        style={{
          background: "var(--surface-dark)",
          color: "var(--canvas-warm)",
          borderRadius: 24,
          padding: 24,
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--pro-accent)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <Icon name="crown" size={12} sw={2} /> Pro plan
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: "-0.01em",
              marginTop: 6,
            }}
          >
            Renews 14 Mar 2027 · Rs. 2,499 / year
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-inverse-2)", marginTop: 4 }}>
            Includes 5 profiles, NFC card, unlimited hospitals, private vault.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => toast({
              title: "Invoice history",
              description: "3 invoices · auto-emailed to vithuran@vital.app",
              tone: "info",
              icon: "share",
            })}
            style={{
              background: "transparent",
              color: "var(--canvas-warm)",
              border: "1px solid #3A372F",
              padding: "9px 14px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            Invoices
          </button>
          <button
            onClick={() => toast({
              title: "Plan management",
              description: "Switch plans, change payment, cancel auto-renew.",
              tone: "info",
              icon: "crown",
            })}
            style={{
              background: "var(--brand-lime)",
              color: "var(--brand-ink)",
              border: "none",
              padding: "9px 14px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            Manage plan
          </button>
        </div>
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
        }}
      >
        <GroupCard g={ACCOUNT} />
        <GroupCard g={SECURITY} />
        <GroupCard g={NOTIFICATIONS} />
        <GroupCard g={DATA} />
      </div>

      <section
        style={{
          ...cardSurface,
          padding: "16px 22px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div>
          <div style={sectionLabel}>Region</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginTop: 4 }}>
            India · Tamil Nadu
          </div>
        </div>
        <div>
          <div style={sectionLabel}>Language</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginTop: 4 }}>
            English (IN)
          </div>
        </div>
        <button
          onClick={() => toast({
            title: "Region & language",
            description: "Tamil (த) coming Q1 2026. Marathi + Hindi shortly after.",
            tone: "info",
            icon: "globe",
          })}
          style={{ ...ghostBtn, justifySelf: "end" }}
        >
          <Icon name="globe" size={13} sw={2} /> Change
        </button>
      </section>
    </ViewShell>
  );
}
