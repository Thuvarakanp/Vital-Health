import { IconBadge, TrendPill } from "./CardPrimitives";
import { type IconName } from "@/components/primitives/Icon";

interface Vital {
  id: string;
  icon: IconName;
  label: string;
  value: string;
  unit: string;
  status: "normal" | "watch";
  trend: number[];
  bg: string;
  ink: string;
  line: string;
  iconBg: string;
  iconInk: string;
  /** % delta vs the prior reading — drives the TrendPill */
  delta: number;
}

const VITALS: Vital[] = [
  { id: "bp",  icon: "activity", label: "Blood pressure",
    value: "118/76", unit: "mmHg",
    status: "normal", trend: [120, 124, 118, 122, 119, 116, 118],
    bg: "var(--mint)",   ink: "var(--mint-ink)",   line: "var(--healthy)",
    iconBg: "rgba(255,255,255,0.55)", iconInk: "var(--mint-ink)",
    delta: -1.7 },
  { id: "hr",  icon: "sparkles", label: "Resting heart rate",
    value: "64", unit: "bpm",
    status: "normal", trend: [68, 70, 66, 64, 65, 64, 64],
    bg: "var(--surface)", ink: "var(--ink-1)",     line: "var(--ink-1)",
    iconBg: "var(--canvas-sunk)",     iconInk: "var(--ink-1)",
    delta: -5.9 },
  { id: "glu", icon: "flask",    label: "Fasting glucose",
    value: "112", unit: "mg/dL",
    status: "watch",  trend: [98, 102, 106, 108, 112, 110, 112],
    bg: "var(--butter)", ink: "var(--butter-ink)", line: "var(--warning)",
    iconBg: "rgba(255,255,255,0.55)", iconInk: "var(--butter-ink)",
    delta: 5.7 },
  { id: "wt",  icon: "shield",   label: "Weight",
    value: "72.4", unit: "kg",
    status: "normal", trend: [73.8, 73.4, 73.1, 72.8, 72.6, 72.5, 72.4],
    bg: "var(--sky)",    ink: "var(--sky-ink)",    line: "var(--info)",
    iconBg: "rgba(255,255,255,0.55)", iconInk: "var(--sky-ink)",
    delta: -1.9 },
];

export function VitalsPanel() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 12,
      }}
    >
      {VITALS.map(v => <VitalTile key={v.id} {...v} />)}
    </section>
  );
}

type VitalTileProps = Omit<Vital, "id">;

function VitalTile({
  icon, label, value, unit, status, trend, bg, ink, line, iconBg, iconInk, delta,
}: VitalTileProps) {
  return (
    <div
      style={{
        background: bg,
        color: ink,
        borderRadius: 16,
        padding: 16,
        border: "none",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        minHeight: 168,
      }}
    >
      {/* Top row: icon badge + trend pill */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <IconBadge name={icon} bg={iconBg} ink={iconInk} size={32} />
        <TrendPill delta={delta} />
      </div>

      {/* Label */}
      <span style={{
        fontSize: 11, fontWeight: 600, textTransform: "uppercase",
        letterSpacing: "0.06em", opacity: 0.75,
      }}>
        {label}
      </span>

      {/* Value */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26,
          letterSpacing: "-0.02em", lineHeight: 1,
        }}>
          {value}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, opacity: 0.7 }}>
          {unit}
        </span>
        {status === "watch" && (
          <span
            style={{
              marginLeft: 6,
              width: 6, height: 6, borderRadius: 999, background: "var(--warning)",
              boxShadow: "0 0 0 0 rgba(214,154,27,0.6)",
              animation: "hosLive 1.8s cubic-bezier(0.22,1,0.36,1) infinite",
            }}
            aria-label="Watch — value above reference range"
          />
        )}
      </div>

      <Sparkline points={trend} color={line} />
    </div>
  );
}

function Sparkline({ points, color }: { points: number[]; color: string }) {
  const W = 200;
  const H = 32;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const stepX = W / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * stepX;
      const y = H - ((p - min) / range) * (H - 4) - 2;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const lastIdx = points.length - 1;
  const lastX = lastIdx * stepX;
  const lastY = H - ((points[lastIdx] - min) / range) * (H - 4) - 2;
  return (
    <svg
      width="100%"
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      style={{ display: "block", marginTop: "auto" }}
      aria-hidden="true"
    >
      <path d={path} fill="none" stroke={color} strokeWidth={1.75}
        strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastY} r={2.5} fill={color} />
    </svg>
  );
}
