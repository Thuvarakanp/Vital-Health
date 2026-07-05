"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { ViewShell } from "../PageHeader";
import {
  addPill,
  cardSurface,
  meta,
  primaryBtn,
  sectionHeader,
  sectionLabel,
  sectionSummary,
  sectionTitle,
} from "../styles";
import { useToast } from "../feedback";
import { ConnectProviderModal } from "../AddItemModals";
import { useRegisterPageHeader } from "@/lib/page-header-store";

interface Provider {
  id: string;
  name: string;
  type: "Hospital" | "Lab" | "Pharmacy" | "Clinic";
  icon: IconName;
  city: string;
  joined: string;
  primary: boolean;
  swatch: string;
  ink: string;
  staff: string[];
  recentSync: string;
  recordsCount: number;
}

const PROVIDERS: Provider[] = [
  {
    id: "apollo",
    name: "Apollo Hospital",
    type: "Hospital",
    icon: "hospital",
    city: "Greams Road, Chennai",
    joined: "Oct 2024",
    primary: true,
    swatch: "var(--emergency-bg)",
    ink: "var(--emergency-ink)",
    staff: ["Dr. K. Iyer (GP)", "Dr. R. Menon (Cardiology)", "Dr. S. Pillai (Endocrinology)"],
    recentSync: "Pushed HbA1c report · 2h ago",
    recordsCount: 48,
  },
  {
    id: "apollo-dx",
    name: "Apollo Diagnostics",
    type: "Lab",
    icon: "flask",
    city: "Multiple branches, Chennai",
    joined: "Oct 2024",
    primary: false,
    swatch: "var(--sky)",
    ink: "var(--sky-ink)",
    staff: [],
    recentSync: "Synced 4 new results · 18 May",
    recordsCount: 22,
  },
  {
    id: "medplus",
    name: "Medplus",
    type: "Pharmacy",
    icon: "pill",
    city: "Anna Nagar",
    joined: "Awaiting consent",
    primary: false,
    swatch: "var(--butter)",
    ink: "var(--butter-ink)",
    staff: [],
    recentSync: "Invite sent · 5h ago",
    recordsCount: 0,
  },
];

const PENDING_INVITES = [
  { from: "Fortis Malar Hospital", role: "Hospital", when: "2d ago" },
  { from: "Dr. Anand (Dermatology)", role: "Clinician", when: "5d ago" },
];

function ProviderCard({ p }: { p: Provider }) {
  const { toast } = useToast();
  const isPending = p.joined === "Awaiting consent";
  return (
    <article
      className="health-item-card"
      style={{
        gridTemplateColumns: "auto 1fr auto",
        gap: 18,
        alignItems: "flex-start",
        padding: "16px 18px",
        borderRadius: 16,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: p.swatch,
          color: p.ink,
          display: "grid",
          placeItems: "center",
        }}
      >
        <Icon name={p.icon} size={24} sw={1.8} />
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "-0.01em",
            }}
          >
            {p.name}
          </span>
          {p.primary && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                background: "var(--healthy-bg)",
                color: "var(--healthy-ink)",
                padding: "2px 7px",
                borderRadius: 5,
              }}
            >
              Primary
            </span>
          )}
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4 }}>
          {p.type} · {p.city}
        </div>
        <div style={{ ...meta, marginTop: 6 }}>{p.recentSync}</div>

        {p.staff.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <div style={{ ...sectionLabel, marginBottom: 6 }}>Your clinicians here</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.staff.map(s => (
                <span
                  key={s}
                  style={{
                    background: "var(--canvas-warm)",
                    color: "var(--ink-1)",
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 8,
          minWidth: 120,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 11px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 600,
            background: isPending ? "var(--warning-bg)" : "var(--healthy-bg)",
            color: isPending ? "var(--warning-ink)" : "var(--healthy-ink)",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: isPending ? "var(--warning)" : "var(--healthy)",
            }}
          />
          {isPending ? "Pending" : "Connected"}
        </span>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: "-0.01em",
          }}
        >
          {p.recordsCount}
        </div>
        <div style={{ fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          records
        </div>
        <button
          onClick={() => toast({
            title: `Manage ${p.name}`,
            description: `${p.staff.length > 0 ? `${p.staff.length} linked clinician${p.staff.length > 1 ? "s" : ""}` : "Connection settings"} · ${p.recordsCount} records`,
            tone: "info",
            icon: "settings",
          })}
          style={{
            background: "transparent",
            border: "1px solid var(--border-strong)",
            color: "var(--ink-1)",
            padding: "5px 12px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 11,
            cursor: "pointer",
            marginTop: 4,
          }}
        >
          Manage
        </button>
      </div>
    </article>
  );
}

export function HospitalsView() {
  const { toast } = useToast();
  const [openAdd, setOpenAdd] = useState(false);
  const [pending, setPending] = useState(PENDING_INVITES);

  const respond = (from: string, accept: boolean) => {
    setPending(prev => prev.filter(p => p.from !== from));
    toast({
      title: accept ? `Accepted ${from}` : `Declined ${from}`,
      description: accept
        ? "They can now push records into your Vital."
        : "They won't be able to invite you again.",
      tone: accept ? "success" : "info",
      icon: accept ? "hospital" : "close",
    });
  };

  useRegisterPageHeader({
    eyebrow: "Network",
    title: "Hospitals & providers",
    description: "Providers connected to your record.",
    actions: (
      <button onClick={() => setOpenAdd(true)} style={primaryBtn}>
        <Icon name="plus" size={13} sw={2.2} /> Connect provider
      </button>
    ),
  });
  return (
    <ViewShell>
      <ConnectProviderModal open={openAdd} onClose={() => setOpenAdd(false)} />

      {/* Connected providers — proper Section container */}
      <section style={cardSurface}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitle}>Connected providers</h2>
            <p style={sectionSummary}>
              {PROVIDERS.length} {PROVIDERS.length === 1 ? "provider" : "providers"} syncing to your record
            </p>
          </div>
          <button onClick={() => setOpenAdd(true)} style={addPill}>
            <Icon name="plus" size={12} sw={2.2} /> Add
          </button>
        </header>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {PROVIDERS.map(p => (
            <ProviderCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section style={cardSurface}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitle}>Pending invitations</h2>
            <p style={sectionSummary}>
              {pending.length === 0
                ? "All caught up."
                : `${pending.length} ${pending.length === 1 ? "request" : "requests"} waiting on you`}
            </p>
          </div>
        </header>
        {pending.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
        ) : (
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {pending.map((i, idx) => (
              <li
                key={i.from}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto auto",
                  gap: 12,
                  padding: "10px 0",
                  alignItems: "center",
                  borderBottom: idx < pending.length - 1 ? "1px solid #ECE9E1" : "none",
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5 }}>
                    {i.from}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--ink-2)" }}>
                    {i.role} · invited {i.when}
                  </div>
                </div>
                <button
                  onClick={() => respond(i.from, true)}
                  style={{
                    background: "var(--surface-dark)",
                    color: "var(--canvas-warm)",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  Accept
                </button>
                <button
                  onClick={() => respond(i.from, false)}
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border-strong)",
                    color: "var(--ink-2)",
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  Decline
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </ViewShell>
  );
}

