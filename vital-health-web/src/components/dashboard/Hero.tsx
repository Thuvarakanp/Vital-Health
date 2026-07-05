"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/components/primitives/Icon";
import { IconButton } from "@/components/primitives/IconButton";
import { CompletionRing } from "./CompletionRing";
import { useToast } from "./feedback";
import { NotificationsPanel } from "./NotificationsPanel";
import { usePageHeader } from "@/lib/page-header-store";
import { SharePopup } from "@/components/share/SharePopup";

export function DashTopBar({
  onMenuClick,
}: {
  onMenuClick?: () => void;
}) {
  const { toast } = useToast();
  const [notifOpen, setNotifOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const header = usePageHeader();

  const iconBtn = (kind: "ghost" | "dark"): React.CSSProperties => ({
    width: 40,
    height: 40,
    borderRadius: 999,
    border: "none",
    background: kind === "ghost" ? "var(--canvas-sunk)" : "var(--surface-dark)",
    color: kind === "ghost" ? "var(--ink-1)" : "var(--canvas-warm)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0,
  });

  return (
    <>
      <header
        className="app-topbar"
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
          padding: 16,
        }}
      >
        {onMenuClick && (
          <button
            className="app-menu-btn"
            onClick={onMenuClick}
            aria-label="Open navigation"
            style={{ marginTop: 4 }}
          >
            <Icon name="menu" size={18} />
          </button>
        )}

        {/* Left — title + description */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "-0.015em",
              color: "var(--ink-1)",
              lineHeight: 1.2,
            }}
          >
            {header.title || "Vital"}
          </h1>
          {header.description && (
            <p
              style={{
                margin: 0,
                fontSize: 13,
                color: "var(--ink-2)",
                lineHeight: 1.4,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "100%",
              }}
            >
              {header.description}
            </p>
          )}
        </div>

        {/* Right — view actions + global icon buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {header.actions && (
            <>
              <div
                style={{
                  display: "inline-flex",
                  gap: 6,
                  alignItems: "center",
                }}
              >
                {header.actions}
              </div>
              {/* Vertical divider — only shown when there ARE view actions */}
              <span
                aria-hidden="true"
                style={{
                  width: 1,
                  height: 24,
                  background: "var(--border-strong)",
                  margin: "0 8px",
                }}
              />
            </>
          )}
          <button
            onClick={() =>
              toast({
                title: "Upload a file",
                description: "PDF / image / DICOM up to 50 MB. Drag-and-drop also works.",
                tone: "info",
                icon: "upload",
              })
            }
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--canvas-sunk)",
              color: "var(--ink-1)",
              border: "none",
              padding: "8px 16px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              flexShrink: 0,
            }}
            aria-label="Upload file"
            title="Upload"
          >
            <Icon name="upload" size={14} sw={2} />
            <span className="app-cta-label">Upload</span>
          </button>

          <button
            onClick={() => setShareOpen(true)}
            style={iconBtn("dark")}
            aria-label="Share card"
            title="Share"
          >
            <Icon name="share" size={15} sw={2} />
          </button>

          <IconButton
            name="bell"
            badge={3}
            aria-label="Notifications"
            onClick={() => setNotifOpen(o => !o)}
          />
        </div>
      </header>
      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
      <SharePopup open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}

export function DashHero({ name = "Vithuran" }: { name?: string }) {
  const { toast } = useToast();
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="dash-hero-grid"
      style={{
        background: "var(--surface)", border: "none",
        borderRadius: 24, padding: 32,
        display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 32, alignItems: "center",
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 13,
          color: "var(--ink-2)", letterSpacing: "0.06em", textTransform: "uppercase",
        }}>
          Tuesday · 26 May 2026 · Chennai
        </div>
        <h1 style={{
          margin: "6px 0 0", fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: 40, letterSpacing: "-0.025em", lineHeight: 1.05,
          overflowWrap: "break-word",
        }}>
          Good morning, <span style={{ color: "var(--ink-2)" }}>{name}.</span><br />
          Your record is{" "}
          <span style={{
            background: "var(--healthy-bg)", color: "var(--healthy-ink)",
            padding: "0 10px", borderRadius: 14, display: "inline-block",
          }}>
            up to date
          </span>
          .
        </h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 16,
            marginTop: 20,
          }}
        >
          <KPI label="Profile"     value="78%"      hint="3 fields to add" />
          <KPI label="Synced"      value="Just now" hint="Apollo Hospital" />
          <KPI label="Next refill" value="9 Jun"    hint="Metformin · 500 mg" />
          <KPI label="Last visit"  value="12 Oct"   hint="Dr. K. Iyer, GP" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <CompletionRing
          percent={78} size={132} stroke={10}
          color="var(--healthy)" track="#ECE9E1"
        >
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28,
              letterSpacing: "-0.02em", lineHeight: 1, color: "var(--ink-1)",
            }}>
              78%
            </div>
            <div style={{
              fontSize: 10, color: "var(--ink-2)", letterSpacing: "0.08em",
              textTransform: "uppercase", marginTop: 4,
            }}>
              Complete
            </div>
          </div>
        </CompletionRing>
        <button
          onClick={() => toast({
            title: "Setup checklist opens",
            description: "3 fields to add: insurance, lab consents, ICE contact 2.",
            tone: "info",
            icon: "sparkles",
          })}
          style={{
            background: "transparent", border: "none", color: "var(--ink-1)",
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
            textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer",
          }}
        >
          Finish setup →
        </button>
      </div>
    </motion.section>
  );
}

function KPI({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div>
      <div style={{
        fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase",
        letterSpacing: "0.08em", fontWeight: 600,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22,
        letterSpacing: "-0.01em", marginTop: 2,
      }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>{hint}</div>
    </div>
  );
}
