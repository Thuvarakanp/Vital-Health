"use client";

import { Icon } from "@/components/primitives/Icon";
import { ViewShell } from "../PageHeader";
import { cardSurface, ghostBtn, meta, primaryBtn, sectionLabel } from "../styles";
import { useToast } from "../feedback";
import { useRegisterPageHeader } from "@/lib/page-header-store";

interface Policy {
  id: string;
  insurer: string;
  policyNumber: string;
  type: "Individual" | "Family floater" | "Group";
  sumInsured: string;
  cashlessNetwork: number;
  validFrom: string;
  validTo: string;
  premium: string;
  primary: boolean;
}

const POLICIES: Policy[] = [
  {
    id: "star-001",
    insurer: "Star Health",
    policyNumber: "STAR-7H4-VT-2024",
    type: "Family floater",
    sumInsured: "Rs.10,00,000",
    cashlessNetwork: 12000,
    validFrom: "Jan 2025",
    validTo: "Jan 2027",
    premium: "Rs.28,400 / year",
    primary: true,
  },
];

const CLAIMS = [
  { id: "CLM-2024-091", date: "12 Oct 2026", hospital: "Apollo Hospital", amount: "Rs.14,820", status: "Settled" as const },
  { id: "CLM-2024-082", date: "8 Sep 2026",  hospital: "Apollo Diagnostics", amount: "Rs.2,340", status: "Settled" as const },
  { id: "CLM-2024-074", date: "21 Jul 2026", hospital: "Apollo Hospital", amount: "Rs.8,140", status: "Processing" as const },
];

export function InsuranceView() {
  const { toast } = useToast();
  const p = POLICIES[0];
  useRegisterPageHeader({
    eyebrow: "Network",
    title: "Insurance",
    description: "Your active policies and claims.",
    actions: (
      <button
        onClick={() => toast({
          title: "Add policy",
          description: "Take a photo of your insurance card — Vital extracts the details.",
          tone: "info",
          icon: "shield",
        })}
        style={primaryBtn}
      >
        <Icon name="plus" size={13} sw={2.2} /> Add policy
      </button>
    ),
  });
  return (
    <ViewShell>

      <section
        style={{
          background: "linear-gradient(135deg, var(--surface-dark) 0%, #262522 100%)",
          color: "var(--canvas-warm)",
          borderRadius: 24,
          padding: 24,
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--brand-lime)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <Icon name="shield" size={12} sw={2} /> {p.type}
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: "-0.025em",
              lineHeight: 1,
            }}
          >
            {p.insurer}
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 4, flexWrap: "wrap" }}>
            <div>
              <div style={{ ...sectionLabel, color: "var(--ink-inverse-2)" }}>
                Sum insured
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 22,
                  marginTop: 4,
                }}
              >
                {p.sumInsured}
              </div>
            </div>
            <div>
              <div style={{ ...sectionLabel, color: "var(--ink-inverse-2)" }}>
                Cashless network
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 22,
                  marginTop: 4,
                }}
              >
                {p.cashlessNetwork.toLocaleString()}+
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-inverse-2)", marginTop: 2 }}>
                hospitals
              </div>
            </div>
            <div>
              <div style={{ ...sectionLabel, color: "var(--ink-inverse-2)" }}>
                Valid until
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 22,
                  marginTop: 4,
                }}
              >
                {p.validTo}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-inverse-2)", marginTop: 2 }}>
                Renewal in 4 months
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "var(--ink-inverse-2)",
              letterSpacing: "0.06em",
              marginTop: 6,
            }}
          >
            Policy · {p.policyNumber}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: "var(--pro)",
              color: "var(--pro-accent)",
              padding: "3px 9px",
              borderRadius: 999,
              alignSelf: "flex-end",
            }}
          >
            Primary
          </span>
          <button
            onClick={() => toast({
              title: "New claim started",
              description: `${p.insurer} · attach hospital invoice + discharge summary to continue.`,
              tone: "info",
              icon: "shield",
            })}
            style={{
              background: "var(--brand-lime)",
              color: "var(--brand-ink)",
              border: "none",
              padding: "10px 16px",
              borderRadius: 12,
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Icon name="phone" size={13} sw={2} />
            File a claim
          </button>
        </div>

        <div
          style={{
            position: "absolute",
            right: -80,
            bottom: -80,
            width: 240,
            height: 240,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(212,255,63,0.14), transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 12,
        }}
      >
        {[
          { label: "Premium",          value: p.premium,    sub: "Auto-debit · HDFC" },
          { label: "Co-pay",           value: "10%",        sub: "Above Rs.5L cumulative" },
          { label: "Room rent limit",  value: "Rs.6,000/day", sub: "Single AC" },
        ].map(s => (
          <div key={s.label} style={cardSurface}>
            <div style={sectionLabel}>{s.label}</div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "-0.01em",
                marginTop: 6,
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4 }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      <section style={cardSurface}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17 }}>
            Claims history
          </h3>
          <span style={{ ...meta, marginLeft: "auto" }}>{CLAIMS.length} recorded</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1.5fr 0.8fr 0.8fr",
            gap: 12,
            padding: "8px 0",
            borderBottom: "1px solid #ECE9E1",
            fontSize: 11,
            color: "var(--ink-2)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          <div>Claim ID</div>
          <div>Date</div>
          <div>Hospital</div>
          <div>Amount</div>
          <div>Status</div>
        </div>
        {CLAIMS.map((c, i) => (
          <div
            key={c.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1.5fr 0.8fr 0.8fr",
              gap: 12,
              padding: "12px 0",
              alignItems: "center",
              borderBottom: i < CLAIMS.length - 1 ? "1px solid #ECE9E1" : "none",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{c.id}</div>
            <div style={{ fontSize: 13 }}>{c.date}</div>
            <div style={{ fontSize: 13 }}>{c.hospital}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13 }}>
              {c.amount}
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: "3px 9px",
                borderRadius: 999,
                background:
                  c.status === "Settled"
                    ? "var(--healthy-bg)"
                    : "var(--warning-bg)",
                color:
                  c.status === "Settled"
                    ? "var(--healthy-ink)"
                    : "var(--warning-ink)",
                width: "fit-content",
              }}
            >
              {c.status}
            </span>
          </div>
        ))}
      </section>
    </ViewShell>
  );
}
