import { Icon } from "@/components/primitives/Icon";
import { IconButton } from "@/components/primitives/IconButton";

export interface AdminTopBarProps {
  title?: string;
  onMenuClick?: () => void;
}

export function AdminTopBar({ title = "Patients", onMenuClick }: AdminTopBarProps) {
  return (
    <div
      className="app-topbar"
      style={{
        background: "var(--surface)",
        padding: 16,
        alignItems: "center",
      }}
    >
      {onMenuClick && (
        <button
          className="app-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Icon name="menu" size={18} />
        </button>
      )}

      <h1 style={{
        margin: 0, fontFamily: "var(--font-display)", fontWeight: 700,
        fontSize: "var(--t-title)", lineHeight: "var(--t-title-lh)", letterSpacing: "-0.01em",
      }}>
        {title}
      </h1>

      <div className="app-search" style={{
        flex: 1, maxWidth: 480, marginLeft: 24, position: "relative",
        background: "var(--canvas-warm)", borderRadius: 999,
        padding: "8px 14px 8px 38px",
        alignItems: "center",
      }}>
        <Icon name="search" size={14}
          style={{ position: "absolute", left: 14, color: "var(--ink-2)" }} />
        <input
          placeholder="Search patient name, ID, phone…"
          style={{
            border: "none", outline: "none", background: "transparent", flex: 1,
            fontFamily: "var(--font-display)", fontSize: "var(--t-label)", color: "var(--ink-1)",
          }}
        />
        <span style={{
          fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)",
          background: "var(--surface)", border: "1px solid var(--border-strong)",
          padding: "2px 6px", borderRadius: 6,
        }}>
          ⌘K
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center", marginLeft: "auto" }}>
        <button style={{
          background: "var(--surface-dark)", color: "var(--canvas-warm)", border: "none",
          padding: "9px 16px", borderRadius: 999,
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--t-label)",
          display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
        }}>
          <Icon name="plus" size={14} />
          <span className="app-cta-label">Add patient</span>
        </button>
        <IconButton name="bell" badge={3} />
        <div style={{
          width: 36, height: 36, borderRadius: 999,
          background: "var(--butter)", color: "var(--butter-ink)",
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13,
        }}>
          DR
        </div>
      </div>
    </div>
  );
}
