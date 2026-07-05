"use client";

import { Icon, type IconName } from "@/components/primitives/Icon";

interface NavItem {
  id: string;
  icon: IconName;
  label: string;
  count?: number;
}

const ITEMS: NavItem[] = [
  { id: "dashboard", icon: "activity", label: "Dashboard" },
  { id: "patients",  icon: "user",     label: "Patients", count: 1284 },
  { id: "history",   icon: "layers",   label: "Medical history" },
  { id: "records",   icon: "flask",    label: "Records",  count: 48 },
  { id: "claims",    icon: "shield",   label: "Claims" },
  { id: "settings",  icon: "settings", label: "Settings" },
];

export interface AdminSidebarProps {
  active?: string;
  onChange?: (id: string) => void;
  open?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({
  active = "patients",
  onChange = () => {},
  open = false,
  onClose = () => {},
}: AdminSidebarProps) {
  const select = (id: string) => {
    onChange(id);
    onClose();
  };
  return (
    <aside className="app-sidebar" data-open={open} style={{
      background: "var(--canvas-sunk)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      padding: "20px 14px",
      gap: 24,
      flexShrink: 0,
      overflowY: "auto",
    }}>
      <button style={{
        display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
        background: "var(--surface)", border: "1px solid var(--border-strong)",
        borderRadius: 14, cursor: "pointer", textAlign: "left",
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: "var(--surface-dark)", color: "var(--canvas-warm)",
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13,
        }}>
          A
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13,
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>
            Apollo Hospital
          </div>
          <div style={{ fontSize: 11, color: "var(--ink-2)" }}>Chennai · Hospital</div>
        </div>
        <Icon name="chevDown" size={14} style={{ color: "var(--ink-3)" }} />
      </button>

      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{
          fontSize: 11, fontWeight: 500, letterSpacing: "0.08em",
          textTransform: "uppercase", color: "var(--ink-3)",
          padding: "4px 10px 8px",
        }}>
          Manage
        </div>
        {ITEMS.map(item => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => select(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "9px 10px",
                border: "none", borderRadius: 12, cursor: "pointer",
                background: isActive ? "var(--surface-dark)" : "transparent",
                color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
                fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 13.5,
                textAlign: "left", transition: "all 0.15s ease",
              }}
            >
              <Icon name={item.icon} size={16} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.count != null && (
                <span style={{
                  fontSize: 11, fontFamily: "var(--font-mono)",
                  color: isActive ? "var(--ink-inverse-2)" : "var(--ink-2)",
                }}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: "auto" }}>
        <div style={{
          background: "var(--pro)", color: "var(--canvas-warm)",
          borderRadius: 16, padding: 14,
          display: "flex", flexDirection: "column", gap: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="crown" size={14} style={{ color: "var(--pro-accent)" }} />
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
              color: "var(--pro-accent)", letterSpacing: "0.04em", textTransform: "uppercase",
            }}>
              Pro
            </span>
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, lineHeight: 1.25,
          }}>
            Verified org · 6 staff seats remaining
          </div>
          <button style={{
            background: "var(--canvas-warm)", color: "var(--ink-1)", border: "none",
            padding: "8px 12px", borderRadius: 999,
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 12,
            cursor: "pointer", alignSelf: "flex-start",
          }}>
            Invite staff →
          </button>
        </div>
      </div>
    </aside>
  );
}
