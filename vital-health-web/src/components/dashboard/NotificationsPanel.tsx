"use client";

import { useEffect } from "react";
import { Icon, type IconName } from "@/components/primitives/Icon";

interface Notification {
  id: string;
  icon: IconName;
  iconBg: string;
  iconInk: string;
  who: string;
  what: string;
  when: string;
  unread: boolean;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    icon: "flask",
    iconBg: "var(--sky)",
    iconInk: "var(--sky-ink)",
    who: "Apollo Diagnostics",
    what: "uploaded HbA1c · 5.8 %",
    when: "Just now",
    unread: true,
  },
  {
    id: "n2",
    icon: "pill",
    iconBg: "var(--emergency-bg)",
    iconInk: "var(--emergency-ink)",
    who: "Refill alert",
    what: "Metformin runs out in 4 days",
    when: "9:42 AM",
    unread: true,
  },
  {
    id: "n3",
    icon: "hospital",
    iconBg: "var(--mint)",
    iconInk: "var(--mint-ink)",
    who: "Fortis Malar Hospital",
    what: "wants to connect to your record",
    when: "Yesterday",
    unread: true,
  },
  {
    id: "n4",
    icon: "share",
    iconBg: "var(--canvas-warm)",
    iconInk: "var(--ink-1)",
    who: "Your card",
    what: "was scanned by Apollo ER · 12 Oct",
    when: "2 days ago",
    unread: false,
  },
  {
    id: "n5",
    icon: "shield",
    iconBg: "var(--lilac)",
    iconInk: "var(--lilac-ink)",
    who: "Star Health",
    what: "settled CLM-2024-091 (Rs. 14,820)",
    when: "5 days ago",
    unread: false,
  },
];

export function NotificationsPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "transparent",
          zIndex: 800,
        }}
      />
      <aside
        role="dialog"
        aria-label="Notifications"
        style={{
          position: "fixed",
          top: 78,
          right: 32,
          width: 360,
          maxHeight: "calc(100vh - 110px)",
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          borderRadius: 20,
          boxShadow: "0 24px 48px rgba(14,14,12,0.18)",
          zIndex: 850,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          animation: "vitalNotifIn 220ms cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <header
          style={{
            padding: "16px 18px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              Notifications
            </h3>
            <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2 }}>
              3 unread · 5 total
            </div>
          </div>
          <button
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "none",
              color: "var(--ink-2)",
              fontSize: 12,
              cursor: "pointer",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
            }}
            onClick={onClose}
          >
            Mark all read
          </button>
        </header>
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            overflowY: "auto",
            flex: 1,
          }}
        >
          {NOTIFICATIONS.map((n, i) => (
            <li
              key={n.id}
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr auto",
                gap: 12,
                padding: "12px 18px",
                alignItems: "center",
                borderBottom: i < NOTIFICATIONS.length - 1 ? "1px solid var(--divider)" : "none",
                background: n.unread ? "var(--canvas-sunk)" : "var(--surface)",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: n.iconBg,
                  color: n.iconInk,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Icon name={n.icon} size={14} sw={2} style={{ color: n.iconInk }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13 }}>
                  <span style={{ fontWeight: 600 }}>{n.who}</span>{" "}
                  <span style={{ color: "var(--ink-2)" }}>{n.what}</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
                  {n.when}
                </div>
              </div>
              {n.unread && (
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: "var(--emergency)",
                  }}
                />
              )}
            </li>
          ))}
        </ul>
        <footer
          style={{
            padding: "12px 18px",
            borderTop: "1px solid var(--border)",
            background: "var(--canvas-sunk)",
            textAlign: "center",
          }}
        >
          <button
            style={{
              background: "transparent",
              border: "none",
              color: "var(--ink-1)",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "var(--font-display)",
              cursor: "pointer",
            }}
            onClick={onClose}
          >
            View all activity →
          </button>
        </footer>
      </aside>
      <style>{`
        @keyframes vitalNotifIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
