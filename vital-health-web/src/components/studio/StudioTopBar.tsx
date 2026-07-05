import { BrandLockup } from "@/components/brand/BrandLockup";
import { Icon } from "@/components/primitives/Icon";

export interface StudioTopBarProps {
  admin?: string;
  onMenuClick?: () => void;
}

export function StudioTopBar({ admin = "Ramya P.", onMenuClick }: StudioTopBarProps) {
  return (
    <header className="app-topbar" style={{
      background: "var(--surface)",
      zIndex: 20, height: 56, boxSizing: "border-box",
    }}>
      {onMenuClick && (
        <button
          className="app-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Icon name="menu" size={18} />
        </button>
      )}
      <BrandLockup surface="Studio" size={26} />

      <div className="app-search" style={{
        alignItems: "center", gap: 6,
        marginLeft: 20, padding: "5px 12px", borderRadius: 999,
        background: "var(--canvas-warm)", border: "1px solid var(--border-strong)",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-2)" }}>
          v3.4
        </span>
        <span style={{ color: "var(--ink-3)" }}>→</span>
        <span style={{
          fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-1)", fontWeight: 600,
        }}>
          v3.5-draft
        </span>
      </div>

      <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
        <button style={{
          background: "var(--surface)", color: "var(--ink-1)",
          border: "1px solid var(--border-strong)",
          padding: "7px 12px", borderRadius: 999,
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
          display: "inline-flex", alignItems: "center", gap: 5, cursor: "pointer",
        }}>
          <Icon name="share" size={12} sw={2} />
          <span className="app-cta-label">Preview</span>
        </button>
        <button className="app-search" style={{
          background: "var(--surface)", color: "var(--ink-1)",
          border: "1px solid var(--border-strong)",
          padding: "7px 12px", borderRadius: 999,
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
          alignItems: "center", gap: 5, cursor: "pointer",
        }}>
          Discard
        </button>
        <button style={{
          background: "var(--surface-dark)", color: "var(--canvas-warm)", border: "none",
          padding: "8px 16px", borderRadius: 999,
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
          display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
          whiteSpace: "nowrap",
        }}>
          <span className="app-cta-label">Publish v3.5</span>
          <span aria-hidden="true">→</span>
        </button>
        <div style={{
          width: 32, height: 32, borderRadius: 999,
          background: "var(--emergency-bg)", color: "var(--emergency-ink)",
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12,
        }}>
          {admin.split(" ").map(s => s[0]).slice(0, 2).join("")}
        </div>
      </div>
    </header>
  );
}
