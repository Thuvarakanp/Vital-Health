"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/Icon";
import { PanelCard, statusPill, STATUS_PALETTE, type StatusKey } from "./PanelCard";
import { useToast } from "./feedback";
import {
  AddAllergyHistoryModal,
  AddDrugHistoryModal,
  AddPmhModal,
} from "@/components/medical/AddHistoryModals";
import {
  refillDrug,
  useMedicalHistory,
} from "@/lib/medical-history-store";
import { TrendPill } from "./CardPrimitives";
import type {
  AllergyRecord,
  ConditionRecord,
  DrugRecord,
  LabResult,
  Severity,
} from "@/lib/medical-history";

/* All four panels read from a single source of truth — `useMedicalHistory()`.
   Adding/editing here propagates to /admin Medical history, /dashboard
   Medical history, the public emergency profile, and the HealthCard view's
   "What scanners see" matrix in the same render cycle.
   The previous file held hardcoded ALLERGIES / INITIAL_MEDS / conditions /
   labs arrays; all removed. */

// =====================================================================
// ALLERGIES
// =====================================================================
export function AllergiesPanel() {
  const [openAdd, setOpenAdd] = useState(false);
  const record = useMedicalHistory();
  const sevRank = (s: Severity) => (s === "severe" ? 0 : s === "moderate" ? 1 : 2);
  // Show every allergy, severity-first, no tab gating.
  const list = [...record.allergies].sort(
    (a, b) => sevRank(a.severity) - sevRank(b.severity),
  );

  return (
    <>
      <PanelCard
        title="Allergies"
        summary={
          list.length === 0
            ? "Nothing recorded yet."
            : `${list.length} ${list.length === 1 ? "entry" : "entries"} on file`
        }
        addLabel="Add allergy"
        onAdd={() => setOpenAdd(true)}
      >
        {list.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
        ) : (
          <div className="health-section-rows">
            {list.map(a => (
              <AllergyRow key={a.id} allergy={a} />
            ))}
          </div>
        )}
      </PanelCard>
      <AddAllergyHistoryModal open={openAdd} onClose={() => setOpenAdd(false)} />
    </>
  );
}

function AllergyRow({ allergy }: { allergy: AllergyRecord }) {
  const sev = allergy.severity;
  const sevPalette =
    sev === "severe"
      ? { chip: "var(--emergency)",   chipInk: "var(--ink-inverse)" }
      : sev === "moderate"
      ? { chip: "var(--warning-bg)",  chipInk: "var(--warning-ink)" }
      : { chip: "var(--canvas-warm)", chipInk: "var(--ink-2)" };
  // Icon swatch by category — sourced once so all allergy rows agree.
  const catPalette = ALLERGY_PALETTE[allergy.category] ?? ALLERGY_PALETTE.other;
  return (
    <article className="health-item-card">
      <div
        className="health-item-icon"
        style={{ background: catPalette.bg, color: catPalette.ink }}
      >
        <Icon name={catPalette.icon} size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
              lineHeight: 1.3,
            }}
          >
            {allergy.substance}
          </span>
          <span
            style={{
              background: sevPalette.chip,
              color: sevPalette.chipInk,
              padding: "2px 9px",
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {sev}
          </span>
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>
          {allergy.reaction}
          {allergy.notes && (
            <span style={{ display: "block", color: "var(--ink-3)" }}>{allergy.notes}</span>
          )}
        </div>
      </div>
    </article>
  );
}

const ALLERGY_PALETTE: Record<
  AllergyRecord["category"],
  { icon: "pill" | "sparkles" | "shield" | "globe" | "alert"; bg: string; ink: string }
> = {
  drug:          { icon: "pill",     bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  food:          { icon: "sparkles", bg: "var(--butter)",       ink: "var(--butter-ink)" },
  plaster:       { icon: "shield",   bg: "var(--peach)",        ink: "var(--peach-ink)" },
  environmental: { icon: "globe",    bg: "var(--sky)",          ink: "var(--sky-ink)" },
  other:         { icon: "alert",    bg: "var(--canvas-warm)",  ink: "var(--ink-2)" },
};

// =====================================================================
// MEDICATIONS — single list of every active prescription / Ayurvedic
// drug, matching the Health profile section pattern. (Past meds live on
// the dedicated /medications page.)
// =====================================================================
export function MedicationsPanel() {
  const [openAdd, setOpenAdd] = useState(false);
  const [refilling, setRefilling] = useState<string | null>(null);
  const { toast } = useToast();
  const record = useMedicalHistory();
  const active = record.drugs.filter(
    d => d.category === "prescription" || d.category === "ayurvedic",
  );

  const requestRefill = (med: DrugRecord) => {
    if (!med.daysLeft) return;
    setRefilling(med.id);
    refillDrug(med.id);
    toast({
      title: `Refill requested · ${med.name}`,
      description: `${med.pharmacy ?? "Linked pharmacy"} · ${med.dose ?? ""}`,
      tone: "success",
      icon: "pill",
    });
    setTimeout(() => setRefilling(null), 900);
  };

  return (
    <>
      <PanelCard
        title="Medications"
        summary={
          active.length === 0
            ? "Nothing on file yet."
            : `${active.length} ${active.length === 1 ? "medication" : "medications"} currently taking`
        }
        addLabel="Add medication"
        onAdd={() => setOpenAdd(true)}
      >
        {active.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
        ) : (
          <div className="health-section-rows">
            {active.map(m => (
              <MedRow
                key={m.id}
                med={m}
                onRefill={() => requestRefill(m)}
                isRefilling={refilling === m.id}
              />
            ))}
          </div>
        )}
      </PanelCard>
      <AddDrugHistoryModal open={openAdd} onClose={() => setOpenAdd(false)} />
    </>
  );
}

function MedRow({
  med, onRefill, isRefilling,
}: {
  med: DrugRecord;
  onRefill: () => void;
  isRefilling: boolean;
}) {
  const hasSupply = med.daysLeft != null;
  const lowSupply = (med.daysLeft ?? Infinity) <= 7;
  const isAyurvedic = med.category === "ayurvedic";
  return (
    <article className="health-item-card">
      <div
        className="health-item-icon"
        style={{
          background: isAyurvedic ? "var(--mint)" : "var(--sky)",
          color: isAyurvedic ? "var(--mint-ink)" : "var(--sky-ink)",
        }}
      >
        <Icon name="pill" size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
              lineHeight: 1.3,
            }}
          >
            {med.name}
          </span>
          {med.dose && (
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-2)" }}>
              {med.dose}
            </span>
          )}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>
          {med.frequency ?? "—"}
          {med.prescriber && ` · ${med.prescriber}`}
          {med.practitioner && ` · ${med.practitioner}`}
        </div>
      </div>
      {hasSupply ? (
        <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 13,
              color: lowSupply ? "var(--emergency)" : "var(--ink-1)",
            }}
          >
            {med.daysLeft}d left
          </div>
          <button
            onClick={onRefill}
            disabled={isRefilling}
            style={{
              background: lowSupply ? "var(--emergency)" : "var(--canvas-sunk)",
              color: lowSupply ? "var(--ink-inverse)" : "var(--ink-1)",
              border: "none",
              padding: "4px 10px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 11,
              cursor: isRefilling ? "wait" : "pointer",
              opacity: isRefilling ? 0.7 : 1,
            }}
          >
            {isRefilling ? "Requesting…" : "Refill"}
          </button>
        </div>
      ) : (
        <span style={{ fontSize: 11, color: "var(--ink-3)", textAlign: "right" }}>
          Self-managed
        </span>
      )}
    </article>
  );
}

// =====================================================================
// CONDITIONS
// =====================================================================
export function ConditionsPanel() {
  const [openAdd, setOpenAdd] = useState(false);
  const record = useMedicalHistory();
  const conditions = record.pmh;
  return (
    <>
      <PanelCard
        title="Conditions"
        summary={
          conditions.length === 0
            ? "Nothing recorded yet."
            : `${conditions.length} ${conditions.length === 1 ? "condition" : "conditions"} on file`
        }
        addLabel="Add condition"
        onAdd={() => setOpenAdd(true)}
      >
        {conditions.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
        ) : (
          <div className="health-section-rows">
            {conditions.map(c => (
              <ConditionRow key={c.id} c={c} />
            ))}
          </div>
        )}
      </PanelCard>
      <AddPmhModal open={openAdd} onClose={() => setOpenAdd(false)} />
    </>
  );
}

function ConditionRow({ c }: { c: ConditionRecord }) {
  return (
    <article className="health-item-card">
      <div
        className="health-item-icon"
        style={{ background: "var(--mint)", color: "var(--mint-ink)" }}
      >
        <Icon name="activity" size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
              lineHeight: 1.3,
            }}
          >
            {c.name}
          </span>
          {c.shortName && (
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
              {c.shortName}
            </span>
          )}
        </div>
        {(c.details || c.diagnosedYear) && (
          <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>
            {c.details}
            {c.diagnosedYear && (
              <span style={{ display: "block", color: "var(--ink-3)", marginTop: 2 }}>
                Diagnosed {c.diagnosedYear}
                {c.control && ` · ${c.control}`}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

// =====================================================================
// LABS
// =====================================================================
export function LabsPanel() {
  const { toast } = useToast();
  const record = useMedicalHistory();
  const labs = record.labs.slice(0, 5);

  return (
    <PanelCard
      title="Recent labs"
      summary={
        record.labs.length === 0
          ? "No reports uploaded yet."
          : `Showing ${labs.length} of ${record.labs.length} ${record.labs.length === 1 ? "result" : "results"}`
      }
      addLabel="Add lab results"
      onAdd={() =>
        toast({
          title: "Upload report",
          description: "Scan via Medical history → Scan record. Detected values land here.",
          tone: "info",
          icon: "flask",
        })
      }
    >
      {labs.length === 0 ? (
        <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
      ) : (
        <div className="health-section-rows">
          {labs.map(l => (
            <LabRow key={l.id} lab={l} />
          ))}
        </div>
      )}
    </PanelCard>
  );
}

function LabRow({ lab }: { lab: LabResult }) {
  const status: StatusKey =
    lab.status === "normal" ? "normal" :
    lab.status === "watch"  ? "watch"  :
    "low";
  return (
    <article className="health-item-card">
      <div
        className="health-item-icon"
        style={{ background: "var(--sky)", color: "var(--sky-ink)" }}
      >
        <Icon name="flask" size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15.5,
              color: "var(--ink-1)",
              lineHeight: 1.3,
            }}
          >
            {lab.name}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: "var(--ink-1)" }}>
            {lab.value} <span style={{ opacity: 0.6, fontWeight: 400 }}>{lab.unit}</span>
          </span>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 4, fontFamily: "var(--font-mono)" }}>
          {lab.date}
        </div>
      </div>
      <span style={statusPill(status)}>{STATUS_PALETTE[status].label}</span>
    </article>
  );
}
