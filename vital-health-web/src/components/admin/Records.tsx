"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";

type RecordKind = "lab" | "imaging" | "prescription" | "discharge" | "consult";
type Status = "delivered" | "pending" | "failed" | "processing";

interface RecordRow {
  id: string;
  patient: string;
  patientId: string;
  patientBg: string;
  patientInk: string;
  initials: string;
  kind: RecordKind;
  title: string;
  uploadedBy: string;
  uploadedAt: string;
  size: string;
  status: Status;
}

const KIND_META: Record<RecordKind, { label: string; icon: IconName; bg: string; ink: string }> = {
  lab:          { label: "Lab report",       icon: "flask",    bg: "var(--sky)",         ink: "var(--sky-ink)" },
  imaging:      { label: "Imaging",          icon: "scan",     bg: "var(--lilac)",       ink: "var(--lilac-ink)" },
  prescription: { label: "Prescription",     icon: "pill",     bg: "var(--mint)",        ink: "var(--mint-ink)" },
  discharge:    { label: "Discharge summary", icon: "hospital", bg: "var(--butter)",      ink: "var(--butter-ink)" },
  consult:      { label: "Consult note",     icon: "edit",     bg: "var(--peach)",       ink: "var(--peach-ink)" },
};

const STATUS_META: Record<Status, { label: string; bg: string; ink: string; dot: string }> = {
  delivered:  { label: "Delivered",  bg: "var(--healthy-bg)",   ink: "var(--healthy-ink)",   dot: "var(--healthy)" },
  pending:    { label: "Pending",    bg: "var(--warning-bg)",   ink: "var(--warning-ink)",   dot: "var(--warning)" },
  failed:     { label: "Failed",     bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", dot: "var(--emergency)" },
  processing: { label: "Processing", bg: "var(--sky)",          ink: "var(--sky-ink)",       dot: "var(--info)" },
};

const RECORDS: RecordRow[] = [
  { id: "REC-2026-0912", patient: "Gnanasampanthar Vithuran", patientId: "VTHRN-001", initials: "GV",
    patientBg: "var(--emergency-bg)", patientInk: "var(--emergency-ink)",
    kind: "lab", title: "HbA1c · 5.8% · Normal range",
    uploadedBy: "Dr. K. Iyer", uploadedAt: "9:42 AM", size: "184 KB", status: "delivered" },
  { id: "REC-2026-0911", patient: "Lakshmi Devi", patientId: "AMMA-009", initials: "LD",
    patientBg: "var(--sky)", patientInk: "var(--sky-ink)",
    kind: "imaging", title: "Chest X-ray · PA view",
    uploadedBy: "Apollo Radiology", uploadedAt: "9:18 AM", size: "12.4 MB", status: "processing" },
  { id: "REC-2026-0910", patient: "Priya Gnanasampanthar", patientId: "PRIYA-014", initials: "PG",
    patientBg: "var(--mint)", patientInk: "var(--mint-ink)",
    kind: "consult", title: "Follow-up — ENT",
    uploadedBy: "Dr. R. Menon", uploadedAt: "8:55 AM", size: "62 KB", status: "delivered" },
  { id: "REC-2026-0909", patient: "Arun Krishnan", patientId: "ARUN-122", initials: "AK",
    patientBg: "var(--lilac)", patientInk: "var(--lilac-ink)",
    kind: "prescription", title: "Metoprolol 25 mg renewed",
    uploadedBy: "Dr. S. Pillai", uploadedAt: "Yesterday · 4:12 PM", size: "28 KB", status: "delivered" },
  { id: "REC-2026-0908", patient: "Sara Mathew", patientId: "SARA-077", initials: "SM",
    patientBg: "var(--butter)", patientInk: "var(--butter-ink)",
    kind: "lab", title: "Lipid panel · 5 markers",
    uploadedBy: "Apollo Diagnostics", uploadedAt: "Yesterday · 3:48 PM", size: "94 KB", status: "delivered" },
  { id: "REC-2026-0907", patient: "Ravi Kumar", patientId: "RAVI-256", initials: "RK",
    patientBg: "var(--peach)", patientInk: "var(--peach-ink)",
    kind: "imaging", title: "MRI · Lumbar spine",
    uploadedBy: "Apollo Imaging", uploadedAt: "Yesterday · 2:30 PM", size: "184 MB", status: "failed" },
  { id: "REC-2026-0906", patient: "Gnanasampanthar Vithuran", patientId: "VTHRN-001", initials: "GV",
    patientBg: "var(--emergency-bg)", patientInk: "var(--emergency-ink)",
    kind: "discharge", title: "OPD discharge · 2026-05-21",
    uploadedBy: "Apollo Admin", uploadedAt: "21 May · 11:02 AM", size: "1.2 MB", status: "delivered" },
  { id: "REC-2026-0905", patient: "Lakshmi Devi", patientId: "AMMA-009", initials: "LD",
    patientBg: "var(--sky)", patientInk: "var(--sky-ink)",
    kind: "lab", title: "Vitamin D · 22 ng/mL · Low",
    uploadedBy: "Apollo Diagnostics", uploadedAt: "20 May · 9:14 AM", size: "76 KB", status: "pending" },
];

const FILTERS = [
  { id: "all",          label: "All",          count: RECORDS.length },
  { id: "lab",          label: "Lab reports",  count: RECORDS.filter(r => r.kind === "lab").length },
  { id: "imaging",      label: "Imaging",      count: RECORDS.filter(r => r.kind === "imaging").length },
  { id: "prescription", label: "Prescriptions", count: RECORDS.filter(r => r.kind === "prescription").length },
  { id: "consult",      label: "Consult notes", count: RECORDS.filter(r => r.kind === "consult").length },
  { id: "discharge",    label: "Discharge",    count: RECORDS.filter(r => r.kind === "discharge").length },
] as const;

const STAT_TILES = [
  { label: "Uploaded today",  value: "312", delta: "+24 vs yesterday",  bg: "var(--mint)",   ink: "var(--mint-ink)" },
  { label: "Pending delivery", value: "8",   delta: "Auto-retry in 5m",  bg: "var(--butter)", ink: "var(--butter-ink)" },
  { label: "Failed (24h)",     value: "2",   delta: "Imaging server",    bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  { label: "Storage used",     value: "48 GB", delta: "of 500 GB · Pro", bg: "var(--sky)",    ink: "var(--sky-ink)" },
];

export function RecordsView() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? RECORDS : RECORDS.filter(r => r.kind === filter);

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
      <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24,
            letterSpacing: "-0.015em",
          }}>
            Records
          </div>
          <div style={{ color: "var(--ink-2)", marginTop: 6, fontSize: 13.5 }}>
            Lab results, imaging, prescriptions, discharge summaries and consult notes pushed
            into patients&apos; Vital records.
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
            <Icon name="layers" size={13} sw={2} /> Batch upload
          </button>
          <button style={{
            background: "var(--surface-dark)", color: "var(--canvas-warm)",
            border: "none", padding: "9px 16px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
          }}>
            <Icon name="plus" size={14} sw={2.2} /> Upload report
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

      {/* Filter chips */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {FILTERS.map(f => {
          const isActive = filter === f.id;
          return (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: "6px 12px", borderRadius: 999, cursor: "pointer",
              background: isActive ? "var(--surface-dark)" : "var(--surface)",
              color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
              border: isActive ? "1px solid var(--surface-dark)" : "1px solid var(--border-strong)",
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
        <button style={{
          marginLeft: "auto",
          padding: "6px 12px", borderRadius: 999,
          background: "var(--surface)", border: "1px solid var(--border-strong)",
          fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 12,
          cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6,
        }}>
          <Icon name="search" size={12} sw={2} /> Search records
        </button>
      </div>

      {/* Records table */}
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border-strong)",
        borderRadius: 18, overflow: "hidden",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1.4fr 1.2fr 1.2fr 0.9fr 30px",
          padding: "10px 18px", borderBottom: "1px solid #ECE9E1",
          fontSize: 11, fontWeight: 500, color: "var(--ink-2)",
          letterSpacing: "0.06em", textTransform: "uppercase",
        }}>
          <div>Patient · type</div>
          <div>Report</div>
          <div>Uploaded by</div>
          <div>When · size</div>
          <div>Status</div>
          <div></div>
        </div>
        {filtered.map((r, i) => {
          const kind = KIND_META[r.kind];
          const status = STATUS_META[r.status];
          return (
            <button key={r.id} style={{
              all: "unset", cursor: "pointer", display: "grid",
              gridTemplateColumns: "1.6fr 1.4fr 1.2fr 1.2fr 0.9fr 30px",
              padding: "12px 18px", alignItems: "center",
              borderBottom: i < filtered.length - 1 ? "1px solid #ECE9E1" : "none",
            }}>
              {/* Patient · type */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: r.patientBg, color: r.patientInk,
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12,
                }}>
                  {r.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  }}>
                    {r.patient}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--ink-2)", display: "flex", gap: 6, alignItems: "center", marginTop: 2 }}>
                    <span style={{ fontFamily: "var(--font-mono)" }}>{r.patientId}</span>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      background: kind.bg, color: kind.ink,
                      padding: "1px 7px", borderRadius: 4,
                      fontSize: 10, fontWeight: 600,
                    }}>
                      <Icon name={kind.icon} size={9} sw={2} style={{ color: kind.ink }} />
                      {kind.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Report title */}
              <div style={{
                fontSize: 13, color: "var(--ink-1)",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {r.title}
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--ink-3)", marginTop: 2,
                }}>
                  {r.id}
                </div>
              </div>

              {/* Uploaded by */}
              <div style={{ fontSize: 12.5, color: "var(--ink-1)" }}>
                {r.uploadedBy}
              </div>

              {/* When · size */}
              <div>
                <div style={{ fontSize: 12, color: "var(--ink-2)" }}>{r.uploadedAt}</div>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", marginTop: 2,
                }}>
                  {r.size}
                </div>
              </div>

              {/* Status pill */}
              <div>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 9px", borderRadius: 999,
                  background: status.bg, color: status.ink,
                  fontSize: 11, fontWeight: 600,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: 999, background: status.dot }} />
                  {status.label}
                </span>
              </div>

              {/* Chev */}
              <Icon name="chev" size={14} style={{ color: "var(--ink-3)" }} />
            </button>
          );
        })}
      </div>

      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        color: "var(--ink-2)", fontSize: 12,
      }}>
        <span>Showing {filtered.length} of {RECORDS.length} records · last 7 days</span>
        <span style={{ display: "flex", gap: 8 }}>
          <button style={{
            background: "var(--surface)", color: "var(--ink-1)",
            border: "1px solid var(--border-strong)",
            padding: "6px 14px", borderRadius: 999, cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 12,
          }}>Export CSV</button>
          <button style={{
            background: "var(--surface-dark)", color: "var(--canvas-warm)",
            border: "1px solid var(--surface-dark)",
            padding: "6px 14px", borderRadius: 999, cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 12,
          }}>View all records →</button>
        </span>
      </div>
    </div>
  );
}
