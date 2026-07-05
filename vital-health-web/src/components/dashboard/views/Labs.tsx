"use client";

import { Icon } from "@/components/primitives/Icon";
import { ViewShell } from "../PageHeader";
import { cardSurface, ghostBtn, primaryBtn, sectionLabel } from "../styles";
import { useToast } from "../feedback";
import { useMedicalHistory, toggleLabPublic } from "@/lib/medical-history-store";
import { useRegisterPageHeader } from "@/lib/page-header-store";
import type { LabStatus } from "@/lib/medical-history";

const LAB_PALETTE: Record<LabStatus, { bg: string; ink: string; label: string }> = {
  normal: { bg: "var(--healthy-bg)",   ink: "var(--healthy-ink)",   label: "in range" },
  watch:  { bg: "var(--warning-bg)",   ink: "var(--warning-ink)",   label: "watch" },
  low:    { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", label: "low" },
  high:   { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", label: "high" },
};

function statusPill(status: LabStatus) {
  const p = LAB_PALETTE[status];
  return (
    <span
      style={{
        background: p.bg,
        color: p.ink,
        padding: "3px 9px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 600,
        width: "fit-content",
      }}
    >
      {p.label}
    </span>
  );
}

function privacyChip(isPublic: boolean, onClick: () => void) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        borderRadius: 999,
        border: isPublic ? "1px solid transparent" : "1px solid var(--border)",
        background: isPublic ? "var(--emergency-bg)" : "var(--surface)",
        color: isPublic ? "var(--emergency-ink)" : "var(--ink-2)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 11,
        cursor: "pointer",
      }}
    >
      <Icon name={isPublic ? "globe" : "lock"} size={10} />
      {isPublic ? "Public" : "Private"}
    </button>
  );
}

export function LabsView() {
  const { toast } = useToast();
  const record = useMedicalHistory();
  const labs = record.labs;
  const watchCount = labs.filter(l => l.status !== "normal").length;
  const categories = [...new Set(labs.map(l => l.category))];

  useRegisterPageHeader({
    eyebrow: "Health data",
    title: "Lab reports",
    description: "Lab values with per-row privacy.",
    actions: (
      <button
        onClick={() => toast({
          title: "Add lab results",
          description: "Enter values manually or paste from a lab PDF.",
          tone: "info",
          icon: "flask",
        })}
        style={primaryBtn}
      >
        <Icon name="plus" size={13} sw={2.2} /> Add lab results
      </button>
    ),
  });
  return (
    <ViewShell>

      {/* Stat strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
        }}
      >
        <StatTile bg="var(--mint)"         ink="var(--mint-ink)"     label="In range"     value={labs.filter(l => l.status === "normal").length} />
        <StatTile bg="var(--butter)"       ink="var(--butter-ink)"   label="Watch"        value={labs.filter(l => l.status === "watch").length} />
        <StatTile bg="var(--emergency-bg)" ink="var(--emergency-ink)" label="Out of range" value={labs.filter(l => l.status === "low" || l.status === "high").length} />
        <StatTile bg="var(--sky)"          ink="var(--sky-ink)"      label="Categories"   value={categories.length} />
      </div>

      {watchCount > 0 && (
        <div
          style={{
            background: "var(--butter)",
            color: "var(--warning-ink)",
            borderRadius: 14,
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Icon name="alert" size={16} sw={2} />
          <div style={{ flex: 1, fontSize: 13.5 }}>
            <strong>{watchCount} result{watchCount > 1 ? "s" : ""}</strong> need attention.
            Discuss with your physician at the next visit.
          </div>
        </div>
      )}

      <section style={cardSurface}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 0.8fr 0.9fr 1.1fr 1fr 0.8fr",
            gap: 14,
            padding: "10px 18px",
            borderBottom: "1px solid var(--divider)",
            fontSize: 11,
            fontWeight: 500,
            color: "var(--ink-2)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <div>Result</div>
          <div>Value</div>
          <div>Ref</div>
          <div>Status</div>
          <div>Date</div>
          <div>Source</div>
          <div>Privacy</div>
        </div>
        {labs.map((l, i) => (
          <div
            key={l.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr 0.8fr 0.9fr 1.1fr 1fr 0.8fr",
              gap: 14,
              padding: "12px 18px",
              alignItems: "center",
              borderBottom: i < labs.length - 1 ? "1px solid var(--divider)" : "none",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13.5,
                }}
              >
                {l.name}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-3)" }}>{l.category}</div>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {l.value}{" "}
              <span style={{ opacity: 0.6, fontWeight: 400 }}>{l.unit}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--ink-2)", fontFamily: "var(--font-mono)" }}>
              {l.ref}
            </div>
            <div>{statusPill(l.status)}</div>
            <div style={{ fontSize: 12, color: "var(--ink-2)", fontFamily: "var(--font-mono)" }}>
              {l.date}
            </div>
            <div style={{ fontSize: 12, color: "var(--ink-2)" }}>{l.source}</div>
            <div>{privacyChip(l.public, () => {
              toggleLabPublic(l.id);
              toast({
                title: `${l.name} is now ${l.public ? "private" : "public"}`,
                description: l.public
                  ? "Hidden from scanners."
                  : "Visible on your emergency card.",
                tone: l.public ? "success" : "info",
                icon: l.public ? "lock" : "globe",
              });
            })}</div>
          </div>
        ))}
      </section>
    </ViewShell>
  );
}

function StatTile({
  bg, ink, label, value,
}: {
  bg: string;
  ink: string;
  label: string;
  value: number;
}) {
  return (
    <div style={{ background: bg, color: ink, borderRadius: 18, padding: 16 }}>
      <div style={sectionLabel}>{label}</div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 28,
          marginTop: 4,
        }}
      >
        {value}
      </div>
    </div>
  );
}
