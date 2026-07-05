"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/Icon";

type ClaimStatus = "draft" | "submitted" | "processing" | "settled" | "rejected" | "needs_info";

interface Claim {
  id: string;
  patient: string;
  patientId: string;
  initials: string;
  patientBg: string;
  patientInk: string;
  insurer: string;
  procedure: string;
  amount: number;
  approved?: number;
  filed: string;
  updated: string;
  status: ClaimStatus;
  clinician: string;
}

const STATUS_META: Record<ClaimStatus, { label: string; bg: string; ink: string; dot: string }> = {
  draft:      { label: "Draft",        bg: "var(--canvas-warm)",  ink: "var(--ink-2)",          dot: "var(--ink-3)" },
  submitted:  { label: "Submitted",    bg: "var(--sky)",          ink: "var(--sky-ink)",        dot: "var(--info)" },
  processing: { label: "Processing",   bg: "var(--warning-bg)",   ink: "var(--warning-ink)",    dot: "var(--warning)" },
  needs_info: { label: "Needs info",   bg: "var(--lilac)",        ink: "var(--lilac-ink)",      dot: "var(--lilac-ink)" },
  settled:    { label: "Settled",      bg: "var(--healthy-bg)",   ink: "var(--healthy-ink)",    dot: "var(--healthy)" },
  rejected:   { label: "Rejected",     bg: "var(--emergency-bg)", ink: "var(--emergency-ink)",  dot: "var(--emergency)" },
};

const CLAIMS: Claim[] = [
  { id: "CLM-2026-1042", patient: "Gnanasampanthar Vithuran", patientId: "VTHRN-001", initials: "GV",
    patientBg: "var(--emergency-bg)", patientInk: "var(--emergency-ink)",
    insurer: "Star Health", procedure: "OPD consult · Endocrinology", amount: 2840, approved: 2840,
    filed: "12 Oct 2026", updated: "12 Oct · 6:14 PM", status: "settled", clinician: "Dr. K. Iyer" },
  { id: "CLM-2026-1041", patient: "Lakshmi Devi", patientId: "AMMA-009", initials: "LD",
    patientBg: "var(--sky)", patientInk: "var(--sky-ink)",
    insurer: "ICICI Lombard", procedure: "MRI · Lumbar spine", amount: 14600, approved: 12800,
    filed: "11 Oct 2026", updated: "12 Oct · 2:32 PM", status: "processing", clinician: "Dr. S. Pillai" },
  { id: "CLM-2026-1040", patient: "Arun Krishnan", patientId: "ARUN-122", initials: "AK",
    patientBg: "var(--lilac)", patientInk: "var(--lilac-ink)",
    insurer: "Star Health", procedure: "Inpatient · 2 nights", amount: 38420, approved: 35200,
    filed: "10 Oct 2026", updated: "11 Oct · 11:08 AM", status: "settled", clinician: "Dr. K. Iyer" },
  { id: "CLM-2026-1039", patient: "Sara Mathew", patientId: "SARA-077", initials: "SM",
    patientBg: "var(--butter)", patientInk: "var(--butter-ink)",
    insurer: "HDFC ERGO", procedure: "Day care · Endoscopy", amount: 8200,
    filed: "9 Oct 2026", updated: "10 Oct · 5:21 PM", status: "needs_info", clinician: "Dr. R. Menon" },
  { id: "CLM-2026-1038", patient: "Ravi Kumar", patientId: "RAVI-256", initials: "RK",
    patientBg: "var(--peach)", patientInk: "var(--peach-ink)",
    insurer: "Star Health", procedure: "Outpatient · Cardiology", amount: 3640,
    filed: "8 Oct 2026", updated: "9 Oct · 10:48 AM", status: "submitted", clinician: "Dr. K. Iyer" },
  { id: "CLM-2026-1037", patient: "Priya Gnanasampanthar", patientId: "PRIYA-014", initials: "PG",
    patientBg: "var(--mint)", patientInk: "var(--mint-ink)",
    insurer: "Bajaj Allianz", procedure: "Consult · ENT", amount: 1900, approved: 0,
    filed: "5 Oct 2026", updated: "8 Oct · 9:14 AM", status: "rejected", clinician: "Dr. R. Menon" },
  { id: "CLM-2026-1036", patient: "Gnanasampanthar Vithuran", patientId: "VTHRN-001", initials: "GV",
    patientBg: "var(--emergency-bg)", patientInk: "var(--emergency-ink)",
    insurer: "Star Health", procedure: "Lab panel · 12 markers", amount: 1280,
    filed: "4 Oct 2026", updated: "4 Oct · 1:02 PM", status: "draft", clinician: "Dr. K. Iyer" },
];

const STAT_TILES = [
  { label: "Open claims",         value: "47",       delta: "₹3.4L outstanding",   bg: "var(--mint)",   ink: "var(--mint-ink)" },
  { label: "Settled this month",  value: "₹14.6L",   delta: "↑ 18% vs Sep",        bg: "var(--sky)",    ink: "var(--sky-ink)" },
  { label: "Avg settlement time", value: "4.2 days", delta: "Star Health fastest", bg: "var(--butter)", ink: "var(--butter-ink)" },
  { label: "Rejection rate",      value: "6%",       delta: "Industry avg: 11%",   bg: "var(--healthy-bg)", ink: "var(--healthy-ink)" },
];

const INSURER_SPLIT = [
  { name: "Star Health",   share: 42, count: 19, color: "var(--mint)" },
  { name: "ICICI Lombard", share: 21, count: 10, color: "var(--sky)" },
  { name: "HDFC ERGO",     share: 18, count: 8,  color: "var(--butter)" },
  { name: "Bajaj Allianz", share: 11, count: 5,  color: "var(--lilac)" },
  { name: "Others",        share: 8,  count: 5,  color: "var(--peach)" },
];

const FILTERS = [
  { id: "all",        label: "All",         count: CLAIMS.length },
  { id: "draft",      label: "Drafts",      count: CLAIMS.filter(c => c.status === "draft").length },
  { id: "submitted",  label: "Submitted",   count: CLAIMS.filter(c => c.status === "submitted").length },
  { id: "processing", label: "Processing",  count: CLAIMS.filter(c => c.status === "processing").length },
  { id: "needs_info", label: "Needs info",  count: CLAIMS.filter(c => c.status === "needs_info").length },
  { id: "settled",    label: "Settled",     count: CLAIMS.filter(c => c.status === "settled").length },
  { id: "rejected",   label: "Rejected",    count: CLAIMS.filter(c => c.status === "rejected").length },
] as const;

const formatINR = (n: number) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function ClaimsView() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? CLAIMS : CLAIMS.filter(c => c.status === filter);

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
      <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24,
            letterSpacing: "-0.015em",
          }}>
            Insurance claims
          </div>
          <div style={{ color: "var(--ink-2)", marginTop: 6, fontSize: 13.5, maxWidth: 580 }}>
            Claims filed against partner insurers on behalf of Apollo Hospital patients.
            Status updates flow back from each insurer&apos;s portal.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{
            background: "var(--surface)", color: "var(--ink-1)",
            border: "1px solid var(--border-strong)",
            padding: "9px 14px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
          }}>
            <Icon name="share" size={13} sw={2} /> Reconciliation
          </button>
          <button style={{
            background: "var(--surface-dark)", color: "var(--canvas-warm)",
            border: "none", padding: "9px 16px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
          }}>
            <Icon name="plus" size={14} sw={2.2} /> File claim
          </button>
        </div>
      </header>

      {/* Stat tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {STAT_TILES.map(t => (
          <div key={t.label} style={{ background: t.bg, color: t.ink, borderRadius: 18, padding: 16 }}>
            <div style={{
              fontSize: 11, fontWeight: 500, textTransform: "uppercase",
              letterSpacing: "0.06em", opacity: 0.75,
            }}>
              {t.label}
            </div>
            <div style={{
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28,
              letterSpacing: "-0.02em", marginTop: 6,
            }}>
              {t.value}
            </div>
            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>{t.delta}</div>
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 18, alignItems: "flex-start" }}>
        {/* Left: filters + claims table */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {FILTERS.map(f => {
              const isActive = filter === f.id;
              return (
                <button key={f.id} onClick={() => setFilter(f.id)} style={{
                  padding: "6px 12px", borderRadius: 999, cursor: "pointer",
                  background: isActive ? "var(--surface-dark)" : "var(--surface)",
                  color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
                  border: isActive
                    ? "1px solid var(--surface-dark)"
                    : "1px solid var(--border-strong)",
                  fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 12,
                  display: "inline-flex", gap: 6, alignItems: "center",
                }}>
                  {f.label}
                  <span style={{
                    fontSize: 10, fontFamily: "var(--font-mono)",
                    color: isActive ? "var(--ink-inverse-2)" : "var(--ink-2)",
                  }}>
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div style={{
            background: "var(--surface)", border: "1px solid var(--border-strong)",
            borderRadius: 18, overflow: "hidden",
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1.5fr 1fr 1fr 1fr",
              padding: "10px 18px", borderBottom: "1px solid #ECE9E1",
              fontSize: 11, fontWeight: 500, color: "var(--ink-2)",
              letterSpacing: "0.06em", textTransform: "uppercase",
            }}>
              <div>Patient · ID</div>
              <div>Procedure</div>
              <div>Insurer</div>
              <div>Amount</div>
              <div>Status</div>
            </div>
            {filtered.map((c, i) => {
              const status = STATUS_META[c.status];
              const isLast = i === filtered.length - 1;
              return (
                <button key={c.id} style={{
                  all: "unset", cursor: "pointer", display: "grid",
                  gridTemplateColumns: "1.4fr 1.5fr 1fr 1fr 1fr",
                  padding: "12px 18px", alignItems: "center",
                  borderBottom: isLast ? "none" : "1px solid #ECE9E1",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 10,
                      background: c.patientBg, color: c.patientInk,
                      display: "grid", placeItems: "center",
                      fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12,
                    }}>
                      {c.initials}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      }}>
                        {c.patient}
                      </div>
                      <div style={{
                        fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)", marginTop: 2,
                      }}>
                        {c.id}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: "var(--ink-1)" }}>{c.procedure}</div>
                    <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
                      {c.clinician} · filed {c.filed}
                    </div>
                  </div>
                  <div style={{ fontSize: 12.5 }}>{c.insurer}</div>
                  <div>
                    <div style={{
                      fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14,
                    }}>
                      {formatINR(c.amount)}
                    </div>
                    {c.approved != null && c.approved !== c.amount && (
                      <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>
                        Approved {formatINR(c.approved)}
                      </div>
                    )}
                  </div>
                  <div>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 5,
                      padding: "3px 9px", borderRadius: 999,
                      background: status.bg, color: status.ink,
                      fontSize: 11, fontWeight: 600,
                    }}>
                      <span style={{
                        width: 5, height: 5, borderRadius: 999, background: status.dot,
                      }} />
                      {status.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: insurer split + activity */}
        <aside style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border-strong)",
            borderRadius: 18, padding: 18,
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{
                margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15,
              }}>
                By insurer · this month
              </h3>
              <span style={{
                marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 10,
                color: "var(--ink-3)",
              }}>
                47 total
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {INSURER_SPLIT.map(i => (
                <div key={i.name}>
                  <div style={{
                    display: "flex", justifyContent: "space-between", marginBottom: 4,
                  }}>
                    <span style={{ fontSize: 12.5, fontFamily: "var(--font-display)", fontWeight: 600 }}>
                      {i.name}
                    </span>
                    <span style={{
                      fontSize: 11, color: "var(--ink-2)", fontFamily: "var(--font-mono)",
                    }}>
                      {i.count} · {i.share}%
                    </span>
                  </div>
                  <div style={{
                    height: 6, borderRadius: 999, background: "var(--canvas-warm)", overflow: "hidden",
                  }}>
                    <div style={{
                      width: `${i.share}%`, height: "100%", background: i.color,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            background: "var(--surface)", border: "1px solid var(--border-strong)",
            borderRadius: 18, padding: 18,
          }}>
            <h3 style={{
              margin: "0 0 12px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15,
            }}>
              Needs attention
            </h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { text: "1 claim rejected — appeal window closes in 5 days",     ink: "var(--emergency-ink)", bg: "var(--emergency-bg)" },
                { text: "1 claim needs supporting documents from clinician",      ink: "var(--lilac-ink)",     bg: "var(--lilac)" },
                { text: "3 drafts older than 7 days — submit or discard",         ink: "var(--warning-ink)",   bg: "var(--butter)" },
              ].map((row, i) => (
                <li key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 8,
                  background: row.bg, color: row.ink,
                  borderRadius: 12, padding: "10px 12px",
                  fontSize: 12.5, lineHeight: 1.4,
                }}>
                  <Icon name="alert" size={12} sw={2} style={{ color: row.ink }} />
                  <span style={{ flex: 1 }}>{row.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
