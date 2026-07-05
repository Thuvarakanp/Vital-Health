"use client";

import { useState } from "react";
import { Modal, useToast } from "@/components/dashboard/feedback";
import { Icon, type IconName } from "@/components/primitives/Icon";
import { useMedicalHistory } from "@/lib/medical-history-store";
import { shareUrl, shareUrlShort } from "@/lib/share-url";

/* =============================================================
   SharePopup — central popup for sharing the emergency card.
   QR + link + quick-share buttons (Copy / WhatsApp / Email / SMS / NFC).
   Reads the patient slug from the live store so the link is correct.
   ============================================================= */

// Deterministic mini-QR (same seed as the dashboard BigQR — same image).
const QR_N = 21;
const QR_CELLS: number[] = (() => {
  let s = 0x42c0ffee;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
  const arr: number[] = [];
  for (let y = 0; y < QR_N; y++) {
    for (let x = 0; x < QR_N; x++) {
      const inFinder =
        (x < 7 && y < 7) ||
        (x >= QR_N - 7 && y < 7) ||
        (x < 7 && y >= QR_N - 7);
      if (inFinder) {
        const lx = x >= QR_N - 7 ? x - (QR_N - 7) : x;
        const ly = y >= QR_N - 7 ? y - (QR_N - 7) : y;
        const border = lx === 0 || lx === 6 || ly === 0 || ly === 6;
        const inner = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
        arr.push(border || inner ? 1 : 0);
      } else {
        arr.push(rnd() > 0.5 ? 1 : 0);
      }
    }
  }
  return arr;
})();

function PopupQR() {
  return (
    <div
      style={{
        width: 184,
        height: 184,
        background: "var(--surface)",
        padding: 12,
        borderRadius: 16,
        display: "grid",
        gridTemplateColumns: `repeat(${QR_N}, 1fr)`,
        gridTemplateRows: `repeat(${QR_N}, 1fr)`,
        margin: "0 auto",
      }}
      aria-hidden="true"
    >
      {QR_CELLS.map((v, i) => (
        <div key={i} style={{ background: v ? "var(--ink-1)" : "transparent" }} />
      ))}
    </div>
  );
}

interface QuickAction {
  id: string;
  label: string;
  icon: IconName;
  bg: string;
  ink: string;
  onClick: (url: string) => void;
}

export function SharePopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const record = useMedicalHistory();
  const slug = record.identity.slug;
  const url = shareUrl(slug);
  const display = shareUrlShort(slug);
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
    toast({
      title: "Link copied",
      description: display,
      tone: "success",
      icon: "share",
    });
  };

  const openExternal = (link: string) => {
    if (typeof window !== "undefined") window.open(link, "_blank", "noopener,noreferrer");
  };

  const QUICK: QuickAction[] = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: "phone",
      bg: "var(--mint)",
      ink: "var(--mint-ink)",
      onClick: (u) => openExternal(`https://wa.me/?text=${encodeURIComponent(`My Vital health card: ${u}`)}`),
    },
    {
      id: "email",
      label: "Email",
      icon: "share",
      bg: "var(--sky)",
      ink: "var(--sky-ink)",
      onClick: (u) =>
        openExternal(
          `mailto:?subject=${encodeURIComponent("My Vital health card")}&body=${encodeURIComponent(
            `In case of emergency, scan or open: ${u}`,
          )}`,
        ),
    },
    {
      id: "sms",
      label: "SMS",
      icon: "phone",
      bg: "var(--peach)",
      ink: "var(--peach-ink)",
      onClick: (u) => openExternal(`sms:?body=${encodeURIComponent(`My Vital health card: ${u}`)}`),
    },
    {
      id: "nfc",
      label: "Tap to share",
      icon: "nfc",
      bg: "var(--butter)",
      ink: "var(--butter-ink)",
      onClick: () =>
        toast({
          title: "NFC share ready",
          description: "Bring the other phone close to your card.",
          tone: "info",
          icon: "nfc",
        }),
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Share your health card"
      description="Only public sections are visible to whoever you share with. Lab reports, insurance, and any item you marked private stay behind your passcode."
      secondaryAction={{ label: "Done", onClick: onClose }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* QR */}
        <PopupQR />

        {/* Link with copy */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "var(--canvas-sunk)",
            borderRadius: 999,
            padding: "6px 6px 6px 16px",
          }}
        >
          <span
            style={{
              flex: 1,
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              color: "var(--ink-1)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {display}
          </span>
          <button
            onClick={copyLink}
            style={{
              background: copied ? "var(--healthy)" : "var(--ink-1)",
              color: "var(--ink-inverse)",
              border: "none",
              padding: "8px 16px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              transition: "background var(--dur) var(--ease-out)",
            }}
          >
            <Icon name={copied ? "shield" : "share"} size={13} sw={2} />
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Quick share */}
        <div>
          <p
            style={{
              margin: "0 0 8px",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-3)",
            }}
          >
            Quick share
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8,
            }}
          >
            {QUICK.map(q => (
              <button
                key={q.id}
                onClick={() => q.onClick(url)}
                style={{
                  background: q.bg,
                  color: q.ink,
                  border: "none",
                  borderRadius: 16,
                  padding: "14px 8px",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 12,
                  transition: "transform var(--dur) var(--ease-out)",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <Icon name={q.icon} size={20} sw={1.75} />
                {q.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
