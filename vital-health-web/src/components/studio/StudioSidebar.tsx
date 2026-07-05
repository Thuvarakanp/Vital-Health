"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { COMPONENTS_LIB, CATEGORY_META } from "@/lib/components-lib";

interface NavItem {
  id: string;
  icon: IconName;
  label: string;
  count?: number;
}

const BRAND_ITEMS: NavItem[] = [
  { id: "brand", icon: "sparkles", label: "Identity" },
  { id: "logo",  icon: "qr",       label: "Logo & marks" },
];

const TOKEN_ITEMS: NavItem[] = [
  { id: "colors",  icon: "activity", label: "Colors",           count: 19 },
  { id: "type",    icon: "edit",     label: "Typography",       count: 9 },
  { id: "icons",   icon: "sparkles", label: "Icons",            count: 24 },
  { id: "spacing", icon: "layers",   label: "Spacing & radii" },
  { id: "shadows", icon: "scan",     label: "Shadows",          count: 6 },
  { id: "motion",  icon: "sparkles", label: "Motion" },
];

const SCHEMA_ITEMS: NavItem[] = [
  { id: "profile-schema", icon: "user",     label: "Profile fields", count: 14 },
  { id: "admin-schema",   icon: "settings", label: "Admin views",    count: 5 },
  { id: "permissions",    icon: "lock",     label: "Permissions" },
];

const MARKETING_ITEMS: NavItem[] = [
  { id: "marketing", icon: "share", label: "Campaign", count: 30 },
];

const RELEASE_ITEMS: NavItem[] = [
  { id: "history", icon: "activity", label: "Version history" },
  { id: "deploys", icon: "share",    label: "Environments" },
];

const sidebarHeaderStyle: CSSProperties = {
  fontSize: 10, fontWeight: 600, color: "var(--ink-3)",
  letterSpacing: "0.1em", textTransform: "uppercase",
  padding: "0 10px 6px",
};

function navItemStyle(isActive: boolean): CSSProperties {
  return {
    display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
    border: "none", borderRadius: 10, cursor: "pointer",
    background: isActive ? "var(--surface-dark)" : "transparent",
    color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
    fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 13,
    textAlign: "left", transition: "background 0.15s ease",
  };
}

interface SidebarSectionProps {
  title: string;
  items: NavItem[];
  active: string;
  onChange: (id: string) => void;
}

function SidebarSection({ title, items, active, onChange }: SidebarSectionProps) {
  return (
    <div>
      <div style={sidebarHeaderStyle}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {items.map(item => {
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => onChange(item.id)} style={navItemStyle(isActive)}>
              <Icon name={item.icon} size={15} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.count != null && (
                <span style={{
                  fontSize: 11, fontFamily: "var(--font-mono)",
                  color: isActive ? "var(--ink-inverse-2)" : "var(--ink-3)",
                }}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface StudioSidebarProps {
  active?: string;
  onChange?: (id: string) => void;
  open?: boolean;
  onClose?: () => void;
}

export function StudioSidebar({
  active = "brand",
  onChange = () => {},
  open = false,
  onClose = () => {},
}: StudioSidebarProps) {
  const isLibContext = active === "components" || active.startsWith("cat:");
  const [libOpen, setLibOpen] = useState(isLibContext);

  useEffect(() => {
    if (isLibContext) setLibOpen(true);
  }, [isLibContext]);

  const handleSelect = (id: string) => {
    onChange(id);
    onClose();
  };

  const categories = [...new Set(COMPONENTS_LIB.map(c => c.group))].map(g => ({
    name: g,
    count: COMPONENTS_LIB.filter(c => c.group === g).length,
    hasNew: COMPONENTS_LIB.some(c => c.group === g && c.status === "new"),
    icon: CATEGORY_META[g]?.icon ?? ("layers" as IconName),
  }));

  return (
    <aside className="app-sidebar" data-open={open} style={{
      background: "var(--canvas-sunk)",
      borderRight: "1px solid var(--border)",
      display: "flex", flexDirection: "column", padding: "16px 12px",
      gap: 16, flexShrink: 0,
      overflowY: "auto",
    }}>
      <nav style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <SidebarSection title="Brand"  items={BRAND_ITEMS}  active={active} onChange={handleSelect} />
        <SidebarSection title="Tokens" items={TOKEN_ITEMS} active={active} onChange={handleSelect} />

        <div>
          <div style={sidebarHeaderStyle}>Components</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <button
              onClick={() => { setLibOpen(o => !o); handleSelect("components"); }}
              style={navItemStyle(active === "components")}
            >
              <Icon name="layers" size={15} />
              <span style={{ flex: 1 }}>Library</span>
              <span style={{
                fontSize: 11, fontFamily: "var(--font-mono)",
                color: active === "components" ? "var(--ink-inverse-2)" : "var(--ink-3)",
                marginRight: 4,
              }}>
                {COMPONENTS_LIB.length}
              </span>
              <span style={{
                display: "inline-flex", transition: "transform 0.18s ease",
                transform: libOpen ? "rotate(0deg)" : "rotate(-90deg)",
                color: active === "components" ? "var(--ink-inverse-2)" : "var(--ink-3)",
              }}>
                <Icon name="chevDown" size={12} sw={2} />
              </span>
            </button>

            {libOpen && (
              <div style={{
                marginLeft: 10, marginTop: 4, marginBottom: 4,
                borderLeft: "1px solid var(--border)", paddingLeft: 8,
                display: "flex", flexDirection: "column", gap: 1,
              }}>
                {categories.map(cat => {
                  const isActive = active === `cat:${cat.name}`;
                  return (
                    <button
                      key={cat.name}
                      onClick={() => handleSelect(`cat:${cat.name}`)}
                      style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "7px 10px", border: "none", borderRadius: 8, cursor: "pointer",
                        background: isActive ? "var(--ink-1)" : "transparent",
                        color: isActive ? "var(--canvas-warm)" : "var(--ink-1)",
                        fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 13,
                        textAlign: "left", width: "100%",
                      }}
                    >
                      <Icon name={cat.icon} size={14} />
                      <span style={{ flex: 1 }}>{cat.name}</span>
                      <span style={{
                        fontSize: 10, fontFamily: "var(--font-mono)",
                        color: isActive ? "var(--ink-inverse-2)" : "var(--ink-3)",
                      }}>
                        {cat.count}
                      </span>
                      {cat.hasNew && (
                        <span style={{
                          width: 6, height: 6, borderRadius: 999,
                          background: "var(--healthy)",
                        }} />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <button onClick={() => handleSelect("content")} style={navItemStyle(active === "content")}>
              <Icon name="edit" size={15} />
              <span style={{ flex: 1 }}>Content rules</span>
            </button>
          </div>
        </div>

        <SidebarSection title="Dynamic schemas" items={SCHEMA_ITEMS}    active={active} onChange={handleSelect} />
        <SidebarSection title="Marketing"        items={MARKETING_ITEMS} active={active} onChange={handleSelect} />
        <SidebarSection title="Release"           items={RELEASE_ITEMS}   active={active} onChange={handleSelect} />
      </nav>

      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 14, padding: 12,
        display: "flex", flexDirection: "column", gap: 6,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{
            width: 7, height: 7, borderRadius: 999, background: "var(--warning)",
            boxShadow: "0 0 0 0 rgba(214,154,27,0.6)",
            animation: "hosLive 1.8s cubic-bezier(0.22,1,0.36,1) infinite",
          }} />
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 11,
            letterSpacing: "0.06em", color: "var(--warning-ink)", textTransform: "uppercase",
          }}>
            Unpublished
          </span>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-1)", fontWeight: 600 }}>4 changes</div>
        <div style={{ fontSize: 11, color: "var(--ink-2)" }}>3 tokens · 1 schema field</div>
      </div>
    </aside>
  );
}
