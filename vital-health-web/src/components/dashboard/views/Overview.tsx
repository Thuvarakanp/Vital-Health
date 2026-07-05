"use client";

/* =============================================================
   Overview — decision-driving dashboard.

   Designed as the patient's daily landing page. Not a catalog —
   every card answers "what should I do next?". Full lists live
   in the dedicated tabs (Health profile, Medications, Lab report,
   Hospitals, Family profiles). This page only surfaces:

     1. Status hero        — am I OK? sync + completion ring
     2. Needs your attention — derived live from the store
     3. At a glance         — count tiles that link into deep tabs
     4. Recent activity     — last few events (kept; no dedicated tab)
     5. Quick actions       — share / upload / scan / connect pills
   ============================================================= */

import { useMemo, type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { CompletionRing } from "../CompletionRing";
import { ActivityPanel } from "../SideAndPanels";
import { useToast } from "../feedback";
import { useMedicalHistory, refillDrug } from "@/lib/medical-history-store";
import { useRegisterPageHeader } from "@/lib/page-header-store";
import {
  addPill,
  cardSurface,
  sectionHeader,
  sectionSummary,
  sectionTitle,
} from "../styles";

const LOW_SUPPLY_THRESHOLD = 7;

interface OverviewViewProps {
  /** Switches the active dashboard section. Wired by /dashboard. */
  onNavigate?: (section: string) => void;
}

export function OverviewView({ onNavigate = () => {} }: OverviewViewProps) {
  const { toast } = useToast();
  const record = useMedicalHistory();

  useRegisterPageHeader({
    eyebrow: "Dashboard",
    title: "Overview",
    description: "What needs your attention today.",
  });

  // ---- Profile completion: how filled-in is the identity card?
  const identityCompletion = useMemo(() => {
    const id = record.identity;
    const fields = [id.name, id.nic, id.dob, id.sex, id.blood, id.address,
                    id.languages?.length ? "y" : null, id.religion];
    const filled = fields.filter(v => v != null && v !== "").length;
    return Math.round((filled / fields.length) * 100);
  }, [record.identity]);

  // ---- Attention items: derived live from the store
  const lowSupplyMeds = record.drugs.filter(
    d => (d.daysLeft ?? Infinity) <= LOW_SUPPLY_THRESHOLD,
  );
  const flaggedLabs = record.labs.filter(l => l.status !== "normal");
  const missingIce = !record.emergencyContact?.phone;

  const attentionCount =
    lowSupplyMeds.length + (flaggedLabs.length > 0 ? 1 : 0) + (missingIce ? 1 : 0);

  // ---- At-a-glance tile data
  const severeAllergies = record.allergies.filter(a => a.severity === "severe").length;
  const activeMeds = record.drugs.filter(
    d => d.category === "prescription" || d.category === "ayurvedic",
  ).length;
  const latestLab = record.labs[0];

  return (
    <div
      className="app-content"
      style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}
    >
      <StatusHero
        name={record.identity.name.split(" ")[0] || "there"}
        completion={identityCompletion}
        onFinishSetup={() => onNavigate("history")}
      />

      <AttentionCard
        count={attentionCount}
        lowSupplyMeds={lowSupplyMeds}
        flaggedLabs={flaggedLabs}
        missingIce={missingIce}
        onRefill={(id, name, pharmacy) => {
          refillDrug(id);
          toast({
            title: `Refill requested · ${name}`,
            description: pharmacy ?? "Sent to your linked pharmacy.",
            tone: "success",
            icon: "pill",
          });
        }}
        onReviewLabs={() => onNavigate("labs")}
        onAddIce={() => onNavigate("history")}
      />

      <AtAGlance
        tiles={[
          {
            value: record.pmh.length, label: "Conditions", section: "history",
            icon: "activity",
            bg: "var(--mint)", ink: "var(--mint-ink)",
          },
          {
            value: record.allergies.length,
            label: "Allergies",
            note: severeAllergies > 0 ? `${severeAllergies} severe` : undefined,
            noteTone: severeAllergies > 0 ? "alert" : undefined,
            section: "history",
            icon: "alert",
            bg: "var(--emergency-bg)", ink: "var(--emergency-ink)",
          },
          {
            value: activeMeds, label: "Medications", section: "medications",
            icon: "pill",
            bg: "var(--sky)", ink: "var(--sky-ink)",
          },
          {
            value: latestLab ? `${latestLab.value} ${latestLab.unit}` : "—",
            label: latestLab ? `Latest · ${latestLab.name}` : "No labs yet",
            note: latestLab?.status !== "normal" ? "review" : undefined,
            noteTone: latestLab && latestLab.status !== "normal" ? "alert" : undefined,
            section: "labs",
            icon: "flask",
            bg: "var(--butter)", ink: "var(--butter-ink)",
          },
        ]}
        onNavigate={onNavigate}
      />

      <ActivityPanel />

      <QuickActions
        onShare={() => onNavigate("share")}
        onUpload={() =>
          toast({
            title: "Upload a file",
            description: "PDF / image / DICOM up to 50 MB. Drag-and-drop also works.",
            tone: "info",
            icon: "upload",
          })
        }
        onAddCondition={() => onNavigate("history")}
        onConnectProvider={() => onNavigate("hospitals")}
      />
    </div>
  );
}

/* =============================================================
   1. Status hero — greeting + completion ring + sync status
   ============================================================= */

function StatusHero({
  name,
  completion,
  onFinishSetup,
}: {
  name: string;
  completion: number;
  onFinishSetup: () => void;
}) {
  const hour = 9; // placeholder — would wire to Date.now() once that's allowed
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const isComplete = completion >= 100;

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      style={{
        ...cardSurface,
        padding: 32,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: 32,
        alignItems: "center",
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "5px 12px",
            borderRadius: 999,
            background: "var(--healthy-bg)",
            color: "var(--healthy-ink)",
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 12,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              background: "var(--healthy)",
              boxShadow: "0 0 0 3px rgba(31, 167, 127, 0.22)",
            }}
          />
          Your card is live · Last synced 9:42 AM
        </div>
        <h1
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 36,
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            color: "var(--ink-1)",
          }}
        >
          {greeting}, <span style={{ color: "var(--ink-2)" }}>{name}.</span>
        </h1>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: 15,
            color: "var(--ink-2)",
            lineHeight: 1.5,
            maxWidth: 540,
          }}
        >
          {isComplete
            ? "Your record is up to date. Anything that needs your attention is below."
            : "Finish setting up your profile so your card is complete when scanned."}
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <CompletionRing
          percent={completion}
          size={132}
          stroke={10}
          color={isComplete ? "var(--healthy)" : "var(--warning)"}
          track="var(--canvas-sunk)"
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: "-0.02em",
                lineHeight: 1,
                color: "var(--ink-1)",
              }}
            >
              {completion}%
            </div>
            <div
              style={{
                fontSize: 10,
                color: "var(--ink-2)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              Complete
            </div>
          </div>
        </CompletionRing>
        {!isComplete && (
          <button
            onClick={onFinishSetup}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--ink-1)",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 12,
              textDecoration: "underline",
              textUnderlineOffset: 3,
              cursor: "pointer",
            }}
          >
            Finish setup →
          </button>
        )}
      </div>
    </motion.section>
  );
}

/* =============================================================
   2. Needs your attention — derived live from store
   ============================================================= */

function AttentionCard({
  count,
  lowSupplyMeds,
  flaggedLabs,
  missingIce,
  onRefill,
  onReviewLabs,
  onAddIce,
}: {
  count: number;
  lowSupplyMeds: ReturnType<typeof useMedicalHistory>["drugs"];
  flaggedLabs: ReturnType<typeof useMedicalHistory>["labs"];
  missingIce: boolean;
  onRefill: (id: string, name: string, pharmacy?: string) => void;
  onReviewLabs: () => void;
  onAddIce: () => void;
}) {
  return (
    <section style={cardSurface}>
      <header style={sectionHeader}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={sectionTitle}>Needs your attention</h2>
          <p style={sectionSummary}>
            {count === 0
              ? "You're all caught up."
              : `${count} ${count === 1 ? "item" : "items"} waiting on you`}
          </p>
        </div>
      </header>

      {count === 0 ? (
        <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>
          Nothing pending right now. Your medications are stocked, labs are in range,
          and your emergency contact is on file.
        </p>
      ) : (
        <div className="health-section-rows">
          {lowSupplyMeds.map(m => (
            <AttentionRow
              key={`med-${m.id}`}
              tone="warn"
              icon="pill"
              title={
                <>
                  <strong>{m.name}</strong>
                  {m.dose && (
                    <span style={{ color: "var(--ink-3)", fontWeight: 500, marginLeft: 8 }}>
                      {m.dose}
                    </span>
                  )}
                </>
              }
              subtitle={`${m.daysLeft} day${m.daysLeft === 1 ? "" : "s"} of supply left`}
              actionLabel="Refill"
              onAction={() => onRefill(m.id, m.name, m.pharmacy)}
            />
          ))}

          {flaggedLabs.length > 0 && (
            <AttentionRow
              tone="warn"
              icon="flask"
              title={
                <>
                  <strong>
                    {flaggedLabs.length} lab{flaggedLabs.length === 1 ? "" : "s"}
                  </strong>{" "}
                  outside reference range
                </>
              }
              subtitle={flaggedLabs
                .slice(0, 3)
                .map(l => `${l.name} ${l.value}${l.unit}`)
                .join(" · ")}
              actionLabel="View"
              onAction={onReviewLabs}
            />
          )}

          {missingIce && (
            <AttentionRow
              tone="info"
              icon="phone"
              title={<><strong>Add an emergency contact</strong></>}
              subtitle="Without one, responders can't reach a relative if your card is scanned."
              actionLabel="Add"
              onAction={onAddIce}
            />
          )}
        </div>
      )}
    </section>
  );
}

function AttentionRow({
  tone, icon, title, subtitle, actionLabel, onAction,
}: {
  tone: "warn" | "info";
  icon: IconName;
  title: ReactNode;
  subtitle: string;
  actionLabel: string;
  onAction: () => void;
}) {
  const palette =
    tone === "warn"
      ? { bg: "var(--emergency-bg)", ink: "var(--emergency-ink)", btn: "var(--emergency)" }
      : { bg: "var(--sky)",          ink: "var(--sky-ink)",       btn: "var(--ink-1)" };
  return (
    <article className="health-item-card">
      <div className="health-item-icon" style={{ background: palette.bg, color: palette.ink }}>
        <Icon name={icon} size={16} sw={1.9} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 15,
            color: "var(--ink-1)",
            lineHeight: 1.35,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4 }}>{subtitle}</div>
      </div>
      <button
        onClick={onAction}
        style={{
          background: palette.btn,
          color: "var(--ink-inverse)",
          border: "none",
          padding: "8px 16px",
          borderRadius: 999,
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: 13,
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        {actionLabel}
      </button>
    </article>
  );
}

/* =============================================================
   3. At a glance — compact 4-tile row, click-through to deep tabs
   ============================================================= */

interface Tile {
  value: string | number;
  label: string;
  note?: string;
  noteTone?: "alert" | "ok";
  section: string;
  icon: IconName;
  /** Pastel tile background. */
  bg: string;
  /** Ink color paired with the bg — used for the icon and value text. */
  ink: string;
}

function AtAGlance({
  tiles,
  onNavigate,
}: {
  tiles: Tile[];
  onNavigate: (section: string) => void;
}) {
  return (
    <section style={cardSurface}>
      <header style={sectionHeader}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={sectionTitle}>Your record at a glance</h2>
          <p style={sectionSummary}>Tap any tile to open the full view.</p>
        </div>
      </header>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 12,
        }}
      >
        {tiles.map(t => (
          <button
            key={t.label}
            onClick={() => onNavigate(t.section)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              gap: 12,
              padding: 18,
              cursor: "pointer",
              textAlign: "left",
              font: "inherit",
              background: t.bg,
              color: t.ink,
              border: "none",
              borderRadius: 16,
              transition:
                "transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 18px rgba(14,14,12,0.08)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "rgba(255, 255, 255, 0.55)",
                  color: t.ink,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Icon name={t.icon} size={15} sw={1.9} />
              </div>
              <Icon name="chev" size={14} style={{ color: t.ink, opacity: 0.5 }} />
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 28,
                color: t.ink,
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              {t.value}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <div
                style={{
                  fontSize: 13,
                  color: t.ink,
                  opacity: 0.78,
                  fontWeight: 500,
                }}
              >
                {t.label}
              </div>
              {t.note && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 999,
                    background:
                      t.noteTone === "alert"
                        ? "var(--emergency)"
                        : "var(--healthy)",
                    color: "var(--ink-inverse)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {t.note}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =============================================================
   5. Quick actions — small pill strip at the bottom
   ============================================================= */

function QuickActions({
  onShare, onUpload, onAddCondition, onConnectProvider,
}: {
  onShare: () => void;
  onUpload: () => void;
  onAddCondition: () => void;
  onConnectProvider: () => void;
}) {
  const actions: { label: string; icon: IconName; onClick: () => void }[] = [
    { label: "Share card",       icon: "share",    onClick: onShare },
    { label: "Upload report",    icon: "upload",   onClick: onUpload },
    { label: "Add condition",    icon: "plus",     onClick: onAddCondition },
    { label: "Connect provider", icon: "hospital", onClick: onConnectProvider },
  ];
  return (
    <section
      style={{
        ...cardSurface,
        padding: 18,
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <div style={{ ...quickActionLabel }}>Quick actions</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {actions.map(a => (
          <button key={a.label} onClick={a.onClick} style={{ ...addPill }}>
            <Icon name={a.icon} size={12} sw={2.2} /> {a.label}
          </button>
        ))}
      </div>
    </section>
  );
}

const quickActionLabel: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: 11.5,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--ink-3)",
  marginRight: 8,
};
