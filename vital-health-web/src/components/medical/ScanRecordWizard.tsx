"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Modal, useToast } from "@/components/dashboard/feedback";
import { Icon, type IconName } from "@/components/primitives/Icon";
import {
  addAllergy,
  addDrug,
  addFh,
  addPmh,
  addPsh,
} from "@/lib/medical-history-store";
import type {
  AllergyCategory,
  DrugCategory,
  PmhCode,
  Severity,
} from "@/lib/medical-history";

/* =============================================================
   ScanRecordWizard

   3-step modal: Capture → Review → Save.

   OCR is stubbed for MVP — the upload step accepts any image
   then returns a hardcoded set of "detected" entries. Swap the
   `runStubOcr()` call for a real call to a vision LLM (Claude
   vision / Google Vision + LLM extraction) when ready.

   The Review step never auto-saves; the user must confirm and
   tick each row. This is non-negotiable for medical safety.
   ============================================================= */

type ExtractedKind = "pmh" | "psh" | "fh" | "allergy" | "drug";

interface BaseExtracted {
  id: string;
  kind: ExtractedKind;
  label: string;
  detail: string;
  confidence: "high" | "low";
  selected: boolean;
  isPublic: boolean;
}

interface ExtractedPmh extends BaseExtracted {
  kind: "pmh";
  code: PmhCode;
  diagnosedYear?: number;
}
interface ExtractedPsh extends BaseExtracted {
  kind: "psh";
  procedure: string;
  year?: number;
  hospital?: string;
}
interface ExtractedFh extends BaseExtracted {
  kind: "fh";
  condition: string;
  relation: string;
  ageAtEvent?: number;
}
interface ExtractedAllergy extends BaseExtracted {
  kind: "allergy";
  category: AllergyCategory;
  substance: string;
  reaction: string;
  severity: Severity;
}
interface ExtractedDrug extends BaseExtracted {
  kind: "drug";
  category: DrugCategory;
  name: string;
  dose?: string;
  frequency?: string;
  reason?: string;
}

type Extracted = ExtractedPmh | ExtractedPsh | ExtractedFh | ExtractedAllergy | ExtractedDrug;

type Step = "capture" | "processing" | "review";

const KIND_META: Record<ExtractedKind, { label: string; icon: IconName; bg: string; ink: string }> = {
  pmh:     { label: "Condition",  icon: "activity", bg: "var(--mint)",         ink: "var(--mint-ink)" },
  psh:     { label: "Surgery",    icon: "hospital", bg: "var(--lilac)",        ink: "var(--lilac-ink)" },
  fh:      { label: "Family",     icon: "user",     bg: "var(--sky)",          ink: "var(--sky-ink)" },
  allergy: { label: "Allergy",    icon: "alert",    bg: "var(--emergency-bg)", ink: "var(--emergency-ink)" },
  drug:    { label: "Drug",       icon: "pill",     bg: "var(--butter)",       ink: "var(--butter-ink)" },
};

// =====================================================================
// Stub OCR — replace with a real call when a backend lands.
// Returns a plausible set of entries you'd find on a Sri Lankan
// patient's BHT or clinic note.
// =====================================================================
function runStubOcr(): Promise<Extracted[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          id: "ex-1",
          kind: "pmh",
          code: "diabetes",
          label: "Diabetes type 2",
          detail: "Diagnosed 2024 · On Glimepiride 1 mg OD",
          diagnosedYear: 2024,
          confidence: "high",
          selected: true,
          isPublic: true,
        },
        {
          id: "ex-2",
          kind: "allergy",
          category: "drug",
          substance: "Sulfa drugs",
          reaction: "Skin rash · 2022",
          severity: "moderate",
          label: "Sulfa drugs (drug allergy)",
          detail: "Moderate · skin rash",
          confidence: "high",
          selected: true,
          isPublic: true,
        },
        {
          id: "ex-3",
          kind: "drug",
          category: "prescription",
          name: "Glimepiride",
          dose: "1 mg",
          frequency: "OD (morning)",
          reason: "T2DM",
          label: "Glimepiride 1 mg OD",
          detail: "Prescription · for T2DM",
          confidence: "high",
          selected: true,
          isPublic: true,
        },
        {
          id: "ex-4",
          kind: "drug",
          category: "otc",
          name: "Aspirin",
          dose: "75 mg",
          label: "Aspirin?",
          detail: "Low confidence — handwriting unclear. Please verify.",
          confidence: "low",
          selected: false,
          isPublic: false,
        },
      ] as Extracted[]);
    }, 1400);
  });
}

// =====================================================================
// Wizard
// =====================================================================
export interface ScanRecordWizardProps {
  open: boolean;
  onClose: () => void;
}

export function ScanRecordWizard({ open, onClose }: ScanRecordWizardProps) {
  const [step, setStep] = useState<Step>("capture");
  const [preview, setPreview] = useState<string | null>(null);
  const [items, setItems] = useState<Extracted[]>([]);
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  // Reset on close
  useEffect(() => {
    if (!open) {
      setStep("capture");
      setPreview(null);
      setItems([]);
    }
  }, [open]);

  const onPickFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    setStep("processing");
    runStubOcr().then(extracted => {
      setItems(extracted);
      setStep("review");
    });
  };

  const onPasteText = () => {
    // No image — straight to processing with the same stub.
    setStep("processing");
    runStubOcr().then(extracted => {
      setItems(extracted);
      setStep("review");
    });
  };

  const toggleItem = (id: string) =>
    setItems(arr => arr.map(x => x.id === id ? { ...x, selected: !x.selected } : x));

  const togglePublic = (id: string) =>
    setItems(arr => arr.map(x => x.id === id ? { ...x, isPublic: !x.isPublic } : x));

  const save = () => {
    const selected = items.filter(x => x.selected);
    selected.forEach(item => {
      switch (item.kind) {
        case "pmh":
          addPmh({
            code: item.code,
            name: item.label.replace(/\?$/, ""),
            diagnosedYear: item.diagnosedYear,
            control: "controlled",
            details: item.detail,
            public: item.isPublic,
          });
          break;
        case "psh":
          addPsh({
            procedure: item.procedure,
            year: item.year,
            hospital: item.hospital,
            public: item.isPublic,
          });
          break;
        case "fh":
          addFh({
            condition: item.condition,
            relation: item.relation,
            ageAtEvent: item.ageAtEvent,
            public: item.isPublic,
          });
          break;
        case "allergy":
          addAllergy({
            category: item.category,
            substance: item.substance,
            reaction: item.reaction,
            severity: item.severity,
            public: item.isPublic,
          });
          break;
        case "drug":
          addDrug({
            category: item.category,
            name: item.name,
            dose: item.dose,
            frequency: item.frequency,
            reason: item.reason,
            public: item.isPublic,
          });
          break;
      }
    });
    toast({
      title: `${selected.length} ${selected.length === 1 ? "entry" : "entries"} saved`,
      description: "Visible in your medical history now.",
      tone: "success",
      icon: "scan",
    });
    onClose();
  };

  const stepNum = step === "capture" ? 1 : step === "processing" ? 2 : 3;
  const selectedCount = items.filter(x => x.selected).length;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Scan medical record"
      description="Photograph a page of your medical book, prescription, or lab report. We extract the entries; you confirm before saving."
      primaryAction={
        step === "review"
          ? { label: `Save ${selectedCount}`, onClick: save }
          : undefined
      }
      secondaryAction={{ label: step === "capture" ? "Cancel" : "Back", onClick: () => step === "capture" ? onClose() : setStep("capture") }}
    >
      <Stepper current={stepNum} />

      {step === "capture" && (
        <CaptureStep
          onPickFile={f => onPickFile(f)}
          onPasteText={onPasteText}
          fileRef={fileRef}
        />
      )}

      {step === "processing" && <ProcessingStep preview={preview} />}

      {step === "review" && (
        <ReviewStep items={items} onToggle={toggleItem} onTogglePublic={togglePublic} preview={preview} />
      )}
    </Modal>
  );
}

// =====================================================================
// Stepper
// =====================================================================
function Stepper({ current }: { current: number }) {
  const steps = ["Capture", "Read", "Review"];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "var(--space-1)",
        marginBottom: "var(--space-2)",
      }}
    >
      {steps.map((label, i) => {
        const n = i + 1;
        const isActive = n === current;
        const isDone = n < current;
        return (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              opacity: isActive || isDone ? 1 : 0.4,
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: "var(--r-pill)",
                background: isActive ? "var(--emergency)" : isDone ? "var(--healthy)" : "var(--canvas-warm)",
                color: isActive || isDone ? "var(--ink-inverse)" : "var(--ink-2)",
                display: "grid",
                placeItems: "center",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "var(--t-meta)",
              }}
            >
              {isDone ? "✓" : n}
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "var(--t-label)",
                color: "var(--ink-1)",
              }}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// =====================================================================
// Capture
// =====================================================================
function CaptureStep({
  onPickFile,
  onPasteText,
  fileRef,
}: {
  onPickFile: (file: File) => void;
  onPasteText: () => void;
  fileRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-2)",
        padding: "var(--space-3) var(--space-2)",
        border: "2px dashed var(--border-strong)",
        borderRadius: "var(--r-lg)",
        background: "var(--canvas-warm)",
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "var(--r-pill)",
          background: "var(--emergency)",
          display: "grid",
          placeItems: "center",
          color: "var(--ink-inverse)",
        }}
      >
        <Icon name="scan" size={22} />
      </div>
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "var(--t-subtitle)",
          color: "var(--ink-1)",
          textAlign: "center",
        }}
      >
        Take or upload a photo
      </p>
      <p
        style={{
          margin: 0,
          fontSize: "var(--t-meta)",
          color: "var(--ink-2)",
          textAlign: "center",
          maxWidth: 320,
          lineHeight: 1.5,
        }}
      >
        Works with your medical book page, a discharge summary, a doctor&apos;s prescription, or a lab report.
      </p>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: "none" }}
        onChange={e => {
          const file = e.target.files?.[0];
          if (file) onPickFile(file);
        }}
      />

      <div style={{ display: "flex", gap: "var(--space-1)", flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => fileRef.current?.click()} style={primaryBtn}>
          <Icon name="scan" size={13} />
          Take or upload photo
        </button>
        <button onClick={onPasteText} style={ghostBtn}>
          <Icon name="edit" size={13} />
          Paste text instead
        </button>
      </div>

      <p
        style={{
          margin: 0,
          marginTop: "var(--space-1)",
          fontSize: "var(--t-meta)",
          color: "var(--ink-3)",
          textAlign: "center",
          maxWidth: 320,
        }}
      >
        Tip: hold the page flat in good light. Handwritten entries work — we&apos;ll flag low-confidence ones for you to verify.
      </p>
    </div>
  );
}

// =====================================================================
// Processing
// =====================================================================
function ProcessingStep({ preview }: { preview: string | null }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-2)",
        padding: "var(--space-3) var(--space-2)",
      }}
    >
      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt="Captured page"
          style={{
            maxWidth: "100%",
            maxHeight: 180,
            borderRadius: "var(--r-md)",
            border: "1px solid var(--border)",
          }}
        />
      )}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "var(--r-pill)",
          border: "3px solid var(--canvas-warm)",
          borderTopColor: "var(--emergency)",
          animation: "scanSpin 0.8s linear infinite",
        }}
        aria-hidden="true"
      />
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "var(--t-subtitle)",
          color: "var(--ink-1)",
        }}
      >
        Reading the page…
      </p>
      <p
        style={{ margin: 0, fontSize: "var(--t-meta)", color: "var(--ink-2)" }}
      >
        Detecting medical entries.
      </p>
      <style>{`@keyframes scanSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// =====================================================================
// Review
// =====================================================================
function ReviewStep({
  items,
  onToggle,
  onTogglePublic,
  preview,
}: {
  items: Extracted[];
  onToggle: (id: string) => void;
  onTogglePublic: (id: string) => void;
  preview: string | null;
}) {
  const selectedCount = items.filter(x => x.selected).length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-1)",
          padding: "var(--space-1) var(--space-2)",
          background: "var(--canvas-warm)",
          borderRadius: "var(--r-md)",
        }}
      >
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt=""
            style={{
              width: 40,
              height: 40,
              objectFit: "cover",
              borderRadius: "var(--r-sm)",
              border: "1px solid var(--border)",
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "var(--t-label)",
              color: "var(--ink-1)",
            }}
          >
            Found {items.length} {items.length === 1 ? "entry" : "entries"} · {selectedCount} selected
          </p>
          <p style={{ margin: 0, fontSize: "var(--t-meta)", color: "var(--ink-2)" }}>
            Untick anything wrong. Tap Public / Private to set visibility.
          </p>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-0_5)", marginTop: "var(--space-1)" }}>
        {items.map(item => (
          <ReviewRow
            key={item.id}
            item={item}
            onToggle={() => onToggle(item.id)}
            onTogglePublic={() => onTogglePublic(item.id)}
          />
        ))}
      </div>

      <p
        style={{
          margin: "var(--space-1) 0 0",
          fontSize: "var(--t-meta)",
          color: "var(--ink-3)",
          textAlign: "center",
        }}
      >
        Low-confidence items start unticked. Always verify before saving.
      </p>
    </div>
  );
}

function ReviewRow({
  item,
  onToggle,
  onTogglePublic,
}: {
  item: Extracted;
  onToggle: () => void;
  onTogglePublic: () => void;
}) {
  const meta = KIND_META[item.kind];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto auto 1fr auto",
        gap: "var(--space-1)",
        alignItems: "center",
        background: item.selected ? "var(--surface)" : "var(--canvas-warm)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-md)",
        padding: "var(--space-1) var(--space-2)",
        opacity: item.selected ? 1 : 0.7,
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={item.selected ? "Skip this entry" : "Include this entry"}
        style={{
          width: 22,
          height: 22,
          borderRadius: "var(--r-sm)",
          border: item.selected ? "1px solid var(--emergency)" : "1px solid var(--border-strong)",
          background: item.selected ? "var(--emergency)" : "var(--surface)",
          color: "var(--ink-inverse)",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
        }}
      >
        {item.selected && <Icon name="shield" size={11} />}
      </button>
      <div
        style={{
          padding: "2px var(--space-1)",
          borderRadius: "var(--r-pill)",
          background: meta.bg,
          color: meta.ink,
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "var(--t-meta)",
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Icon name={meta.icon} size={11} />
        {meta.label}
      </div>
      <div style={{ minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "var(--t-small)",
            color: "var(--ink-1)",
          }}
        >
          {item.label}
          {item.confidence === "low" && (
            <span
              style={{
                marginLeft: 6,
                padding: "1px 6px",
                borderRadius: "var(--r-pill)",
                background: "var(--butter)",
                color: "var(--butter-ink)",
                fontSize: "var(--t-meta)",
                fontWeight: 600,
              }}
            >
              Low confidence
            </span>
          )}
        </p>
        <p style={{ margin: 0, fontSize: "var(--t-meta)", color: "var(--ink-2)" }}>
          {item.detail}
        </p>
      </div>
      <button
        type="button"
        onClick={onTogglePublic}
        style={{
          padding: "2px var(--space-1)",
          borderRadius: "var(--r-pill)",
          border: item.isPublic ? "1px solid transparent" : "1px solid var(--border)",
          background: item.isPublic ? "var(--emergency-bg)" : "var(--surface)",
          color: item.isPublic ? "var(--emergency-ink)" : "var(--ink-2)",
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "var(--t-meta)",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Icon name={item.isPublic ? "globe" : "lock"} size={11} />
        {item.isPublic ? "Public" : "Private"}
      </button>
    </div>
  );
}

// =====================================================================
// Buttons
// =====================================================================
const primaryBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: "var(--emergency)",
  color: "var(--ink-inverse)",
  border: "1px solid var(--emergency)",
  padding: "var(--space-1) var(--space-2)",
  borderRadius: "var(--r-pill)",
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: "var(--t-label)",
  cursor: "pointer",
};

const ghostBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: "var(--surface)",
  color: "var(--ink-1)",
  border: "1px solid var(--border-strong)",
  padding: "var(--space-1) var(--space-2)",
  borderRadius: "var(--r-pill)",
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: "var(--t-label)",
  cursor: "pointer",
};
