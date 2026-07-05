"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";

// =====================================================================
// Toast — bottom-right slide-in feedback. Auto-dismiss after 3.5s.
// =====================================================================

interface ToastInput {
  title: string;
  description?: string;
  tone?: "info" | "success" | "warning" | "danger";
  icon?: IconName;
}

interface Toast extends Required<Pick<ToastInput, "title">> {
  id: number;
  description?: string;
  tone: "info" | "success" | "warning" | "danger";
  icon?: IconName;
}

interface ToastApi {
  toast: (t: ToastInput) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    // Fallback so a missing provider doesn't crash — just log.
    return {
      toast: t => {
        if (typeof console !== "undefined") {
          console.warn("[toast — no provider]", t.title);
        }
      },
    };
  }
  return ctx;
}

const TONE_STYLE = {
  info:    { bg: "var(--surface)",       border: "var(--border-strong)", ink: "var(--ink-1)",          accent: "var(--ink-1)" },
  success: { bg: "var(--healthy-bg)",    border: "var(--healthy)",       ink: "var(--healthy-ink)",    accent: "var(--healthy)" },
  warning: { bg: "var(--warning-bg)",    border: "var(--warning)",       ink: "var(--warning-ink)",    accent: "var(--warning)" },
  danger:  { bg: "var(--emergency-bg)",  border: "var(--emergency)",     ink: "var(--emergency-ink)",  accent: "var(--emergency)" },
} as const;

function ToastCard({ t, onClose }: { t: Toast; onClose: () => void }) {
  const tone = TONE_STYLE[t.tone];
  useEffect(() => {
    const id = setTimeout(onClose, 3500);
    return () => clearTimeout(id);
  }, [onClose]);
  return (
    <div
      role="status"
      style={{
        background: tone.bg,
        border: `1px solid ${tone.border}`,
        borderRadius: 14,
        padding: "12px 14px",
        minWidth: 280,
        maxWidth: 360,
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        boxShadow: "0 8px 24px rgba(14,14,12,0.12)",
        color: tone.ink,
        animation: "vitalToastIn 240ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      {t.icon && (
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: tone.accent,
            color: "#FFFFFF",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <Icon name={t.icon} size={14} sw={2} style={{ color: "#FFFFFF" }} />
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 13,
            lineHeight: 1.2,
          }}
        >
          {t.title}
        </div>
        {t.description && (
          <div style={{ fontSize: 12, marginTop: 4, lineHeight: 1.4, opacity: 0.85 }}>
            {t.description}
          </div>
        )}
      </div>
      <button
        onClick={onClose}
        aria-label="Dismiss"
        style={{
          background: "transparent",
          border: "none",
          color: tone.ink,
          opacity: 0.6,
          cursor: "pointer",
          padding: 2,
        }}
      >
        <Icon name="close" size={14} sw={2} />
      </button>
      <style>{`
        @keyframes vitalToastIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export function ToasterProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((t: ToastInput) => {
    setToasts(prev => [
      ...prev,
      {
        id: prev.length === 0 ? 1 : prev[prev.length - 1].id + 1,
        title: t.title,
        description: t.description,
        tone: t.tone ?? "info",
        icon: t.icon,
      },
    ]);
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        style={{
          position: "fixed",
          right: 24,
          bottom: 24,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          zIndex: 1000,
          pointerEvents: "none",
        }}
      >
        {toasts.map(t => (
          <div key={t.id} style={{ pointerEvents: "auto" }}>
            <ToastCard t={t} onClose={() => dismiss(t.id)} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// =====================================================================
// Modal — centered card with backdrop. Escape + backdrop click close.
// =====================================================================

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  primaryAction?: { label: string; onClick: () => void; tone?: "default" | "danger" };
  secondaryAction?: { label: string; onClick: () => void };
  /** Anchored to the LEFT of the footer — for destructive "Delete" in edit modals. */
  dangerAction?: { label: string; onClick: () => void; icon?: IconName };
  maxWidth?: number;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  primaryAction,
  secondaryAction,
  dangerAction,
  maxWidth = 460,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock the page body so the underlying dashboard doesn't scroll while
  // the modal is open. Preserve the scrollbar gutter so the layout
  // doesn't jump when we toggle it.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadRight = body.style.paddingRight;
    const sbWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (sbWidth > 0) body.style.paddingRight = `${sbWidth}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadRight;
    };
  }, [open]);

  if (!open) return null;

  const hasFooter = !!(primaryAction || secondaryAction || dangerAction);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(14,14,12,0.40)",
        display: "grid",
        placeItems: "center",
        /* 80px breathing room at top + bottom of the viewport. */
        padding: "80px 24px",
        zIndex: 900,
        animation: "vitalModalFadeIn 200ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          background: "var(--surface)",
          borderRadius: 24,
          width: "100%",
          maxWidth,
          /* Fill the gap left by 80px above + below the viewport. */
          maxHeight: "calc(100vh - 160px)",
          boxShadow: "0 24px 48px rgba(14,14,12,0.24)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          animation: "vitalModalIn 240ms cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* Header — sticky at top of dialog */}
        <header
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            padding: "24px 24px 16px",
            borderBottom: "1px solid var(--divider)",
            flexShrink: 0,
          }}
        >
          <div style={{ flex: 1 }}>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: "-0.015em",
              }}
            >
              {title}
            </h2>
            {description && (
              <p
                style={{
                  margin: "6px 0 0",
                  fontSize: 13,
                  color: "var(--ink-2)",
                  lineHeight: 1.5,
                }}
              >
                {description}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--ink-2)",
              cursor: "pointer",
              padding: 4,
            }}
          >
            <Icon name="close" size={18} sw={2} />
          </button>
        </header>

        {/* Body — the ONLY scrollable region inside the dialog */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: hasFooter ? "20px 24px" : "20px 24px 24px",
            minHeight: 0,
          }}
        >
          {children}
        </div>

        {hasFooter && (
          <footer
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              padding: "16px 24px",
              borderTop: "1px solid var(--divider)",
              background: "var(--surface)",
              flexShrink: 0,
            }}
          >
            {dangerAction && (
              <ModalDangerButton
                label={dangerAction.label}
                icon={dangerAction.icon ?? "trash"}
                onConfirm={dangerAction.onClick}
              />
            )}
            <div style={{ flex: 1 }} />
            {secondaryAction && (
              <button
                onClick={secondaryAction.onClick}
                style={{
                  background: "transparent",
                  color: "var(--ink-1)",
                  border: "1px solid var(--border-strong)",
                  padding: "9px 16px",
                  borderRadius: 999,
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {secondaryAction.label}
              </button>
            )}
            {primaryAction && (
              <button
                onClick={primaryAction.onClick}
                style={{
                  background:
                    primaryAction.tone === "danger"
                      ? "var(--emergency)"
                      : "var(--surface-dark)",
                  color: "var(--canvas-warm)",
                  border: "none",
                  padding: "9px 16px",
                  borderRadius: 999,
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {primaryAction.label}
              </button>
            )}
          </footer>
        )}
      </div>
      <style>{`
        @keyframes vitalModalFadeIn {
          from { background: rgba(14,14,12,0); }
          to   { background: rgba(14,14,12,0.40); }
        }
        @keyframes vitalModalIn {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

/* Left-anchored destructive button — single tap arms, second tap confirms.
   Pattern matches the View modal so users learn it once across the app. */
function ModalDangerButton({
  label,
  icon,
  onConfirm,
}: {
  label: string;
  icon: IconName;
  onConfirm: () => void;
}) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <button
      type="button"
      onClick={() => {
        if (armed) {
          onConfirm();
          setArmed(false);
        } else {
          setArmed(true);
        }
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: armed ? "var(--emergency)" : "transparent",
        color: armed ? "var(--ink-inverse)" : "var(--emergency)",
        border: `1px solid ${armed ? "var(--emergency)" : "var(--emergency-bg)"}`,
        padding: "9px 14px",
        borderRadius: 999,
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 13,
        cursor: "pointer",
        transition: "background var(--dur) var(--ease-out)",
      }}
    >
      <Icon name={icon} size={12} sw={2.2} />
      {armed ? "Tap to confirm" : label}
    </button>
  );
}

// =====================================================================
// Common form inputs reused across the Add-Item modals
// =====================================================================

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        fontSize: 12,
        color: "var(--ink-2)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      <span>{label}</span>
      {children}
      {hint && (
        <span
          style={{
            fontSize: 11,
            color: "var(--ink-3)",
            fontWeight: 400,
            textTransform: "none",
            letterSpacing: 0,
          }}
        >
          {hint}
        </span>
      )}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        background: "var(--canvas-warm)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "10px 14px",
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: 14,
        color: "var(--ink-1)",
        outline: "none",
        ...props.style,
      }}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      style={{
        background: "var(--canvas-warm)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "10px 14px",
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: 14,
        color: "var(--ink-1)",
        outline: "none",
        appearance: "none",
        ...props.style,
      }}
    />
  );
}
