"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/Icon";
import { ViewShell } from "../PageHeader";
import {
  addPill,
  cardSurface,
  meta,
  primaryBtn,
  sectionHeader,
  sectionSummary,
  sectionTitle,
} from "../styles";
import { useToast } from "../feedback";
import { useMedicalHistory, refillDrug } from "@/lib/medical-history-store";
import { useRegisterPageHeader } from "@/lib/page-header-store";
import type { DrugRecord } from "@/lib/medical-history";
import { AddDrugHistoryModal } from "@/components/medical/AddHistoryModals";

const LOW_SUPPLY_THRESHOLD = 7;

function MedCard({ m }: { m: DrugRecord }) {
  const { toast } = useToast();
  const hasSupply = m.daysLeft != null && m.pillsRemaining != null;
  const lowSupply = (m.daysLeft ?? Infinity) <= LOW_SUPPLY_THRESHOLD;
  const isAyurvedic = m.category === "ayurvedic";

  return (
    <article
      className="health-item-card"
      style={{
        gridTemplateColumns: "auto 1fr auto",
        gap: 18,
        alignItems: "center",
        padding: "16px 18px",
        borderRadius: 16,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: isAyurvedic ? "var(--mint)" : "var(--sky)",
          color: isAyurvedic ? "var(--mint-ink)" : "var(--sky-ink)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Icon name="pill" size={22} sw={2} />
      </div>

      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              color: "var(--ink-1)",
            }}
          >
            {m.name}
          </h3>
          {m.dose && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 13,
                color: "var(--ink-2)",
              }}
            >
              {m.dose}
            </span>
          )}
          {isAyurvedic && (
            <span
              style={{
                padding: "2px 8px",
                borderRadius: 999,
                background: "var(--mint)",
                color: "var(--mint-ink)",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Ayurvedic
            </span>
          )}
          {!m.public && (
            <span
              style={{
                padding: "2px 8px",
                borderRadius: 999,
                background: "var(--canvas-warm)",
                color: "var(--ink-2)",
                fontSize: 11,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Icon name="lock" size={10} /> Private
            </span>
          )}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4 }}>
          {m.frequency ?? "Frequency not set"}
          {m.reason && <> · for <strong style={{ color: "var(--ink-1)" }}>{m.reason}</strong></>}
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 6, display: "flex", gap: 12, flexWrap: "wrap" }}>
          {m.prescriber && <span>Prescribed by {m.prescriber}</span>}
          {m.pharmacy && <span>· {m.pharmacy}</span>}
          {m.practitioner && <span>{m.practitioner}</span>}
          {m.since && <span>· since {m.since}</span>}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 6,
          minWidth: 132,
        }}
      >
        {hasSupply && (
          <>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 22,
                color: lowSupply ? "var(--emergency)" : "var(--ink-1)",
                lineHeight: 1,
              }}
            >
              {m.daysLeft}<span style={{ fontSize: 12, color: "var(--ink-2)", fontWeight: 500, marginLeft: 4 }}>days</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--ink-3)" }}>
              {m.pillsRemaining} pills · {m.refillsLeft ?? 0} refills left
            </div>
            <button
              onClick={() => {
                refillDrug(m.id);
                toast({
                  title: `${m.name} refill requested`,
                  description: m.pharmacy ?? "Sent to your linked pharmacy.",
                  tone: "success",
                  icon: "pill",
                });
              }}
              style={{
                background: lowSupply ? "var(--emergency)" : "var(--surface-dark)",
                color: "var(--canvas-warm)",
                border: "none",
                padding: "8px 14px",
                borderRadius: 999,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 12,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Icon name="phone" size={11} sw={2} />
              {lowSupply ? "Refill now" : "Request refill"}
            </button>
          </>
        )}
        {!hasSupply && (
          <span style={{ fontSize: 11, color: "var(--ink-3)", textAlign: "right", maxWidth: 132 }}>
            Self-managed — no refill tracking
          </span>
        )}
      </div>
    </article>
  );
}

export function MedicationsView() {
  const { toast } = useToast();
  const [openAdd, setOpenAdd] = useState(false);
  const record = useMedicalHistory();

  // Current meds = prescription + ayurvedic (things the patient is actively taking)
  const current = record.drugs.filter(
    d => d.category === "prescription" || d.category === "ayurvedic",
  );
  // Past meds = recent (no-longer-continuing) and OTC (ad-hoc)
  const past = record.drugs.filter(d => d.category === "recent");

  const lowSupply = current.filter(m => (m.daysLeft ?? Infinity) <= LOW_SUPPLY_THRESHOLD);

  useRegisterPageHeader({
    eyebrow: "Health data",
    title: "Medications",
    description: "Your active prescriptions and Ayurvedic medicines.",
    actions: (
      <button onClick={() => setOpenAdd(true)} style={primaryBtn}>
        <Icon name="plus" size={13} sw={2.2} /> Add medication
      </button>
    ),
  });
  return (
    <ViewShell>
      <AddDrugHistoryModal open={openAdd} onClose={() => setOpenAdd(false)} />

      {lowSupply.length > 0 && (
        <div
          style={{
            background: "var(--emergency-bg)",
            color: "var(--emergency-ink)",
            border: "1px solid rgba(225,74,63,0.3)",
            borderRadius: 16,
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Icon name="alert" size={16} sw={2} style={{ color: "var(--emergency)" }} />
          <div style={{ flex: 1, fontSize: 13.5 }}>
            <strong>{lowSupply.length} medication{lowSupply.length > 1 ? "s" : ""}</strong> running
            low on supply. Refill before they run out to avoid gaps.
          </div>
          <button
            onClick={() => {
              lowSupply.forEach(m => refillDrug(m.id));
              toast({
                title: `${lowSupply.length} refill${lowSupply.length > 1 ? "s" : ""} requested`,
                description: "Sent to your linked pharmacy. SMS confirmation incoming.",
                tone: "success",
                icon: "pill",
              });
            }}
            style={{
              background: "var(--emergency)",
              color: "var(--ink-inverse)",
              border: "none",
              padding: "7px 14px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            Refill all
          </button>
        </div>
      )}

      {/* Active medications — proper container with Section header style */}
      <section style={cardSurface}>
        <header style={sectionHeader}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={sectionTitle}>Active medications</h2>
            <p style={sectionSummary}>
              {current.length === 0
                ? "Nothing on file yet."
                : `${current.length} ${current.length === 1 ? "medication" : "medications"} currently taking`}
            </p>
          </div>
          <button onClick={() => setOpenAdd(true)} style={addPill}>
            <Icon name="plus" size={12} sw={2.2} /> Add
          </button>
        </header>
        {current.length === 0 ? (
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>No data</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {current.map(m => (
              <MedCard key={m.id} m={m} />
            ))}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section style={cardSurface}>
          <header style={sectionHeader}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2 style={sectionTitle}>Past medications</h2>
              <p style={sectionSummary}>
                {past.length} {past.length === 1 ? "entry" : "entries"} no longer in use
              </p>
            </div>
          </header>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {past.map((p, i) => (
              <li
                key={p.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 12,
                  padding: "12px 0",
                  alignItems: "center",
                  borderBottom: i < past.length - 1 ? "1px solid var(--divider)" : "none",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    {p.name}
                    {p.dose && (
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-2)", marginLeft: 8 }}>
                        {p.dose}
                      </span>
                    )}
                  </div>
                  {p.reason && (
                    <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2 }}>
                      {p.reason}
                    </div>
                  )}
                </div>
                {p.since && <span style={meta}>{p.since}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </ViewShell>
  );
}

