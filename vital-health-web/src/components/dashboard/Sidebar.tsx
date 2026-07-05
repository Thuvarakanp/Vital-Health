"use client";

import { useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { VitalMark } from "@/components/brand/VitalMark";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { useToast } from "./feedback";

interface NavItem {
  id: string;
  icon: IconName;
  label: string;
  count?: number;
}

interface NavSection {
  group: string;
  items: NavItem[];
}

const SECTIONS: NavSection[] = [
  { group: "Health", items: [
    { id: "overview",     icon: "layers",   label: "Overview" },
    { id: "share",        icon: "share",    label: "Share & privacy" },
    { id: "history",      icon: "activity", label: "Health profile" },
    { id: "medications",  icon: "pill",     label: "Medication" },
    { id: "labs",         icon: "flask",    label: "Lab report" },
    { id: "appointments", icon: "calendar", label: "Appointments", count: 3 },
  ]},
  { group: "Account", items: [
    { id: "hospitals", icon: "hospital", label: "Hospitals", count: 1 },
    { id: "insurance", icon: "shield",   label: "Insurance", count: 1 },
    { id: "people",    icon: "user",     label: "Family profiles", count: 3 },
    { id: "settings",  icon: "settings", label: "Settings" },
  ]},
];

export interface DashSidebarProps {
  active?: string;
  onChange?: (id: string) => void;
  open?: boolean;
  onClose?: () => void;
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
}

export function DashSidebar({
  active = "overview",
  onChange = () => {},
  open = false,
  onClose = () => {},
  collapsed = false,
  onToggleCollapsed = () => {},
}: DashSidebarProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [accountOpen, setAccountOpen] = useState(false);

  const select = (id: string) => {
    onChange(id);
    onClose();
  };

  const signOut = () => {
    toast({
      title: "Signed out",
      description: "See you next time.",
      tone: "info",
      icon: "lock",
    });
    setAccountOpen(false);
    router.push("/login");
  };

  const submitSearch = () => {
    if (!query.trim()) return;
    toast({
      title: `Searching for "${query.trim()}"`,
      description: "Full-text search would hit your encrypted record.",
      tone: "info",
      icon: "search",
    });
    setQuery("");
  };

  return (
    <aside
      className="app-sidebar"
      data-open={open}
      data-collapsed={collapsed}
      style={{
        display: "flex",
        flexDirection: "column",
        padding: 16,
        gap: 16,
        flexShrink: 0,
        // No `position: relative` here — that would override the CSS
        // `position: sticky` rule. Sticky also creates a positioning
        // context, so the absolute chev anchors to it just the same.
        transition: "padding var(--dur) var(--ease-out)",
      }}
    >
      {/* Floating edge toggle — straddles the sidebar's right border, like the reference.
          top: 20 centers the 24 px chev with the 32 px logo (16 padding + 16 = 32 = button mid). */}
      <button
        onClick={onToggleCollapsed}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        style={{
          position: "absolute",
          top: 20,
          right: -12,
          width: 24,
          height: 24,
          borderRadius: 999,
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "var(--ink-2)",
          zIndex: 5,
          transition: "background var(--dur) var(--ease-out), color var(--dur) var(--ease-out)",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = "var(--ink-1)";
          e.currentTarget.style.color = "var(--ink-inverse)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "var(--surface)";
          e.currentTarget.style.color = "var(--ink-2)";
        }}
      >
        <Icon
          name="chev"
          size={11}
          sw={2.2}
          style={{ transform: collapsed ? "none" : "rotate(180deg)" }}
        />
      </button>

      {/* Brand — fixed 32 px row matches the logo height, so logo top sits at the
          same Y as the topbar's title text (both at viewport y = 32 = shell padding
          16 + card padding 16). Card top edges + content tops are pixel-aligned. */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          height: 32,
        }}
      >
        {collapsed ? <VitalMark size={32} /> : <BrandLockup size={32} />}
      </div>

      {/* Search — full input when expanded, single icon when collapsed */}
      {collapsed ? (
        <button
          onClick={onToggleCollapsed}
          aria-label="Search"
          title="Search"
          style={{
            width: "100%",
            height: 40,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--canvas-sunk)",
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: "var(--ink-2)",
            transition: "background var(--dur) var(--ease-out)",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--canvas-warm)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--canvas-sunk)")}
        >
          <Icon name="search" size={14} sw={2} />
        </button>
      ) : (
        <form
          onSubmit={e => { e.preventDefault(); submitSearch(); }}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            background: "var(--canvas-sunk)",
            border: "none",
            borderRadius: 999,
            padding: "8px 16px 8px 32px",
          }}
        >
          <Icon
            name="search"
            size={13}
            sw={2}
            style={{ position: "absolute", left: 12, color: "var(--ink-2)" }}
          />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search"
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              flex: 1,
              fontFamily: "var(--font-display)",
              fontSize: 13,
              color: "var(--ink-1)",
              minWidth: 0,
            }}
          />
        </form>
      )}

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        {SECTIONS.map(s => (
          <div key={s.group}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "var(--ink-3)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: collapsed ? "0 0 8px" : "0 10px 8px",
                textAlign: collapsed ? "center" : "left",
              }}
            >
              {collapsed ? s.group.slice(0, 1) : s.group}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {s.items.map(item => (
                <NavButton
                  key={item.id}
                  item={item}
                  collapsed={collapsed}
                  isActive={active === item.id}
                  onClick={() => select(item.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Account button at the bottom + popover with Sign out */}
      <div style={{ position: "relative", marginTop: 8 }}>
        {accountOpen && (
          <div
            style={{
              position: "absolute",
              bottom: "100%",
              left: 0,
              right: 0,
              marginBottom: 8,
              background: "var(--surface)",
              borderRadius: 12,
              boxShadow: "0 6px 18px rgba(14,14,12,0.12)",
              padding: 6,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              zIndex: 10,
            }}
          >
            <button
              onClick={signOut}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                background: "transparent",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: 13,
                color: "var(--ink-1)",
                textAlign: "left",
                width: "100%",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--canvas-sunk)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <Icon name="lock" size={14} sw={2} style={{ color: "var(--ink-2)" }} />
              Sign out
            </button>
          </div>
        )}
      <button
        onClick={() => setAccountOpen(o => !o)}
        aria-label="Account menu"
        aria-expanded={accountOpen}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: collapsed ? 0 : 8,
          padding: collapsed ? 0 : "8px 8px",
          height: collapsed ? 40 : "auto",
          width: "100%",
          background: "var(--canvas-sunk)",
          border: "none",
          borderRadius: 16,
          cursor: "pointer",
          textAlign: "left",
          transition: "background var(--dur) var(--ease-out)",
        }}
        onMouseEnter={e => (e.currentTarget.style.background = "var(--canvas-warm)")}
        onMouseLeave={e => (e.currentTarget.style.background = "var(--canvas-sunk)")}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            background: "var(--ink-1)",
            color: "var(--ink-inverse)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: "0.02em",
            flexShrink: 0,
          }}
        >
          GV
        </div>
        {!collapsed && (
          <>
            <span
              style={{
                flex: 1,
                minWidth: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 13,
                color: "var(--ink-1)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Vithuran G.
            </span>
            <Icon name="chevDown" size={13} style={{ color: "var(--ink-3)", flexShrink: 0 }} />
          </>
        )}
      </button>
      </div>
    </aside>
  );
}

/* =============================================================
   NavButton — adds a styled tooltip on hover when collapsed
   (dark bubble + arrow, positioned right of the icon).
   ============================================================= */
function NavButton({
  item,
  collapsed,
  isActive,
  onClick,
}: {
  item: NavItem;
  collapsed: boolean;
  isActive: boolean;
  onClick: () => void;
}) {
  const [hover, setHover] = useState(false);

  const baseBg = isActive ? "var(--surface-dark)" : "transparent";
  const hoverBg = isActive ? "var(--surface-dark)" : "var(--canvas-sunk)";

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        onClick={onClick}
        aria-label={collapsed ? item.label : undefined}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: collapsed ? 0 : 10,
          padding: collapsed ? 0 : "8px 10px",
          height: collapsed ? 40 : "auto",
          width: "100%",
          border: "none",
          borderRadius: 12,
          cursor: "pointer",
          background: hover ? hoverBg : baseBg,
          color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
          fontFamily: "var(--font-display)",
          fontWeight: 500,
          fontSize: 13.5,
          textAlign: "left",
          transition: "background var(--dur) var(--ease-out)",
        }}
      >
        <Icon name={item.icon} size={16} />
        {!collapsed && (
          <>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.count != null && (
              <span style={{
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                color: isActive ? "var(--ink-inverse-2)" : "var(--ink-3)",
              }}>
                {item.count}
              </span>
            )}
          </>
        )}
      </button>

      {/* Tooltip — only shown when collapsed + hovering */}
      {collapsed && hover && <Tooltip label={item.label} />}
    </div>
  );
}

function Tooltip({ label }: { label: string }) {
  const tipStyle: CSSProperties = {
    position: "absolute",
    left: "calc(100% + 16px)",
    top: "50%",
    transform: "translateY(-50%)",
    background: "var(--ink-1)",
    color: "var(--ink-inverse)",
    padding: "6px 12px",
    borderRadius: 8,
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 12,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    zIndex: 20,
  };
  const arrowStyle: CSSProperties = {
    position: "absolute",
    left: -4,
    top: "50%",
    transform: "translateY(-50%) rotate(45deg)",
    width: 8,
    height: 8,
    background: "var(--ink-1)",
  };
  return (
    <div style={tipStyle}>
      <span aria-hidden="true" style={arrowStyle} />
      {label}
    </div>
  );
}
