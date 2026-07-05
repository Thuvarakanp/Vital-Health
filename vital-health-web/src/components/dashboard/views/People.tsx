"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/Icon";
import { PatientAvatar } from "@/components/primitives/PatientAvatar";
import { ViewShell } from "../PageHeader";
import { cardSurface, primaryBtn } from "../styles";
import { useToast } from "../feedback";
import { AddProfileModal } from "../AddItemModals";
import { useMedicalHistory } from "@/lib/medical-history-store";
import { useRegisterPageHeader } from "@/lib/page-header-store";
import { shareUrlShort } from "@/lib/share-url";

export function PeopleView() {
  const { toast } = useToast();
  const [openAdd, setOpenAdd] = useState(false);
  const record = useMedicalHistory();

  // Free tier = 1 profile (you). Family list lives behind the Pro paywall.
  // Hardcoded as `false` for MVP — the Pro flag would live on the user object.
  const isPro = false;

  useRegisterPageHeader({
    eyebrow: "Network",
    title: "Family profiles",
    description: "Your card and any family members you manage.",
    actions: (
      <button
        onClick={() => {
          if (isPro) setOpenAdd(true);
          else toast({
            title: "Upgrade to Pro to add family",
            description: "Free plan covers 1 profile (yours). Pro adds unlimited family profiles.",
            tone: "info",
            icon: "crown",
          });
        }}
        style={primaryBtn}
      >
        <Icon name="plus" size={13} sw={2.2} /> Add profile
      </button>
    ),
  });

  return (
    <ViewShell>
      <AddProfileModal open={openAdd} onClose={() => setOpenAdd(false)} />

      {/* ── Own profile hero — like the screenshot ── */}
      <OwnProfileHero
        name={record.identity.name}
        photo={record.identity.photo}
        url={shareUrlShort(record.identity.slug)}
        onCopy={() => {
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard
              .writeText(`https://${shareUrlShort(record.identity.slug)}`)
              .catch(() => {});
          }
          toast({
            title: "Link copied",
            description: shareUrlShort(record.identity.slug),
            tone: "success",
            icon: "share",
          });
        }}
      />

      {/* ── Pro upgrade banner — Sri Lanka pricing ── */}
      {!isPro && <ProUpgradeBanner onUpgrade={() => toast({
        title: "Vital Pro · Rs. 2,499 / year",
        description: "Unlimited family profiles · NFC card for each · hospital sync · priority support.",
        tone: "info",
        icon: "crown",
      })} />}
    </ViewShell>
  );
}

/* =============================================================
   OwnProfileHero — the user's own card, prominent at the top.
   Matches the screenshot: avatar + name + LIVE pill + URL + Copy.
   ============================================================= */
function OwnProfileHero({
  name, photo, url, onCopy,
}: {
  name: string;
  photo?: string;
  url: string;
  onCopy: () => void;
}) {
  return (
    <section style={{ ...cardSurface, padding: 20 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <PatientAvatar name={name} size={88} variant="warm" photo={photo} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "-0.015em",
                color: "var(--ink-1)",
              }}
            >
              {name}
            </h2>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "var(--healthy-bg)",
                color: "var(--healthy-ink)",
                padding: "4px 11px",
                borderRadius: 999,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 10.5,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: "var(--healthy)",
                  boxShadow: "0 0 0 3px rgba(46,139,94,0.18)",
                }}
              />
              Live
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 4px 4px 12px",
              borderRadius: 999,
              background: "var(--canvas-sunk)",
              maxWidth: "100%",
            }}
          >
            <Icon name="globe" size={12} sw={2} style={{ color: "var(--ink-2)", flexShrink: 0 }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12.5,
                color: "var(--ink-1)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                minWidth: 0,
              }}
            >
              {url}
            </span>
            <button
              onClick={onCopy}
              aria-label="Copy public link"
              style={{
                background: "var(--ink-1)",
                color: "var(--ink-inverse)",
                border: "none",
                padding: "5px 12px",
                borderRadius: 999,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 11.5,
                cursor: "pointer",
                flexShrink: 0,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Icon name="share" size={10} sw={2} /> Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================================================
   ProUpgradeBanner — promo for adding more than 1 profile.
   Sri Lanka pricing: Rs. 2,499/year (about USD 8) for Vital Pro Family.
   ============================================================= */
function ProUpgradeBanner({ onUpgrade }: { onUpgrade: () => void }) {
  return (
    <section
      style={{
        position: "relative",
        background:
          "radial-gradient(circle at 20% 20%, #E8FF6A 0%, transparent 55%), linear-gradient(135deg, var(--brand-lime) 0%, var(--brand-lime-deep) 100%)",
        color: "var(--brand-ink)",
        borderRadius: 24,
        padding: 24,
        overflow: "hidden",
        boxShadow: "0 12px 32px rgba(184, 224, 40, 0.24)",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: 24,
        alignItems: "center",
      }}
    >
      {/* Decorative sheen */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -80,
          right: -60,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", minWidth: 0 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "var(--brand-ink)",
            color: "var(--brand-lime)",
            padding: "5px 11px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 10.5,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <Icon name="crown" size={11} sw={2} /> Vital pro
        </div>
        <h3
          style={{
            margin: "12px 0 0",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: "var(--brand-ink)",
          }}
        >
          Add family to your record
        </h3>
        <p
          style={{
            margin: "8px 0 14px",
            fontSize: 14,
            color: "var(--brand-ink)",
            opacity: 0.78,
            lineHeight: 1.5,
            maxWidth: 420,
          }}
        >
          Free covers 1 profile (yours). Pro adds unlimited family profiles,
          an NFC card for each member, and live hospital sync.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 26,
                letterSpacing: "-0.02em",
                color: "var(--brand-ink)",
              }}
            >
              Rs. 2,499
            </span>
            <span
              style={{
                marginLeft: 4,
                fontSize: 12.5,
                color: "var(--brand-ink)",
                opacity: 0.7,
              }}
            >
              / year
            </span>
          </div>
          <button
            onClick={onUpgrade}
            style={{
              background: "var(--brand-ink)",
              color: "var(--brand-lime)",
              border: "none",
              padding: "11px 20px",
              borderRadius: 999,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              boxShadow: "0 6px 16px rgba(22, 22, 26, 0.25)",
            }}
          >
            <Icon name="crown" size={12} sw={2.2} /> Upgrade to Pro
          </button>
        </div>
      </div>
    </section>
  );
}
