"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/primitives/Icon";
import { VitalMark } from "@/components/brand/VitalMark";
import {
  ASSETS,
  BRAND_VOICE,
  CALENDAR,
  CAPTIONS,
  HASHTAG_SETS,
  PILLARS,
  POSTER_TEMPLATES,
  type Pillar,
} from "@/lib/marketing";
import {
  EditorShell,
  ghostBtn,
  groupLabel,
  primaryBtn,
} from "./editor-shell";
import { POSTER_RENDERERS } from "./PosterTemplates";

function pillarById(id: string): Pillar | undefined {
  return PILLARS.find(p => p.id === id);
}

// =====================================================================
// 1. Brand voice card
// =====================================================================

function VoiceSection() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <div style={groupLabel}>Brand voice — Instagram</div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: 22,
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          borderRadius: 20,
          padding: 22,
        }}
      >
        {/* Profile picture preview */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 999,
              background: "var(--brand-ink)",
              display: "grid",
              placeItems: "center",
              padding: 18,
              boxSizing: "border-box",
            }}
          >
            <VitalMark size={60} radius={14} sparkle={false} />
          </div>
          <div
            style={{
              fontSize: 10,
              color: "var(--ink-3)",
              fontFamily: "var(--font-mono)",
            }}
          >
            320×320 · png · 24KB
          </div>
        </div>

        {/* Bio + handle */}
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 6,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "-0.005em",
              }}
            >
              {BRAND_VOICE.displayName}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--ink-2)",
                background: "var(--canvas-warm)",
                padding: "2px 7px",
                borderRadius: 4,
              }}
            >
              {BRAND_VOICE.handle}
            </span>
          </div>
          <div
            style={{
              background: "var(--canvas-sunk)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "12px 14px",
              fontSize: 13,
              lineHeight: 1.55,
              color: "var(--ink-1)",
              whiteSpace: "pre-line",
            }}
          >
            {BRAND_VOICE.bio.join("\n")}
          </div>
          <div
            style={{
              marginTop: 10,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 12,
              color: "var(--ink-2)",
            }}
          >
            <Icon name="globe" size={12} sw={2} />
            <span style={{ fontFamily: "var(--font-mono)" }}>{BRAND_VOICE.link}</span>
            <button
              style={{
                marginLeft: "auto",
                ...ghostBtn,
                padding: "4px 10px",
                fontSize: 11,
              }}
            >
              Copy bio
            </button>
          </div>

          <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={groupLabel}>One-liner</div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 16,
                  marginTop: 6,
                  lineHeight: 1.3,
                }}
              >
                {BRAND_VOICE.oneLiner}
              </div>
            </div>
            <div>
              <div style={groupLabel}>Founder pitch</div>
              <div
                style={{
                  fontSize: 12.5,
                  color: "var(--ink-2)",
                  marginTop: 6,
                  lineHeight: 1.5,
                }}
              >
                {BRAND_VOICE.founderPitch}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// 2. Content pillars
// =====================================================================

function PillarsSection() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={groupLabel}>Content pillars</div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
          · {PILLARS.length} themes the campaign rotates through
        </span>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
        }}
      >
        {PILLARS.map(p => (
          <article
            key={p.id}
            style={{
              background: p.swatch,
              color: p.ink,
              borderRadius: 18,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              minHeight: 200,
            }}
          >
            <header style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.5)",
                  display: "grid",
                  placeItems: "center",
                  color: p.ink,
                }}
              >
                <Icon name={p.icon} size={15} sw={1.75} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 15,
                  flex: 1,
                  letterSpacing: "-0.005em",
                }}
              >
                {p.name}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  fontWeight: 700,
                  background: "rgba(255,255,255,0.45)",
                  padding: "2px 7px",
                  borderRadius: 4,
                }}
              >
                {p.share}%
              </span>
            </header>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45, opacity: 0.92 }}>
              {p.description}
            </p>
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                flexWrap: "wrap",
                gap: 4,
              }}
            >
              {p.hashtags.slice(0, 3).map(t => (
                <span
                  key={t}
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    background: "rgba(255,255,255,0.5)",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div
              style={{
                fontSize: 11,
                fontStyle: "italic",
                opacity: 0.75,
                paddingTop: 6,
                borderTop: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              Voice: {p.voice}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// =====================================================================
// 3. 30-day calendar
// =====================================================================

function CalendarSection() {
  const [selected, setSelected] = useState<number>(1);
  const post = CALENDAR.find(p => p.day === selected);
  const pillar = post ? pillarById(post.pillarId) : undefined;
  const template = post
    ? POSTER_TEMPLATES.find(t => t.id === post.templateId)
    : undefined;

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={groupLabel}>30-day calendar</div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
          · click any day for caption + assets
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 6,
        }}
      >
        {/* Weekday labels */}
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(w => (
          <div
            key={w}
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: "var(--ink-3)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: "4px 8px",
            }}
          >
            {w}
          </div>
        ))}
        {CALENDAR.map(c => {
          const p = pillarById(c.pillarId);
          const isSelected = selected === c.day;
          return (
            <button
              key={c.day}
              onClick={() => setSelected(c.day)}
              style={{
                all: "unset",
                cursor: "pointer",
                background: p?.swatch ?? "var(--canvas-sunk)",
                color: p?.ink ?? "var(--ink-1)",
                borderRadius: 12,
                padding: "10px 10px 12px",
                minHeight: 86,
                border: isSelected
                  ? "2px solid var(--ink-1)"
                  : "2px solid transparent",
                display: "flex",
                flexDirection: "column",
                gap: 4,
                position: "relative",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 16,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {c.day}
                </span>
                {p && (
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: 999,
                      background: "currentColor",
                      opacity: 0.7,
                    }}
                  />
                )}
                <span
                  style={{
                    fontSize: 9,
                    fontFamily: "var(--font-mono)",
                    opacity: 0.7,
                    marginLeft: "auto",
                  }}
                >
                  {c.format}
                </span>
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  lineHeight: 1.3,
                  fontWeight: 500,
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {c.hook}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected day detail */}
      {post && pillar && template && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr",
            gap: 18,
            marginTop: 16,
            background: "var(--surface)",
            border: "1px solid var(--border-strong)",
            borderRadius: 18,
            padding: 18,
          }}
        >
          {/* Live poster preview */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {POSTER_RENDERERS[post.templateId]?.()}
            <div
              style={{
                fontSize: 10,
                color: "var(--ink-3)",
                fontFamily: "var(--font-mono)",
                textAlign: "center",
              }}
            >
              Template · {template.name}
            </div>
          </div>

          {/* Copy */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
            <header
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: pillar.swatch,
                  color: pillar.ink,
                  padding: "4px 11px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                <Icon name={pillar.icon} size={11} sw={2} />
                {pillar.name}
              </span>
              <span style={{ fontSize: 12, color: "var(--ink-2)" }}>
                Day {post.day} · {post.weekday} · {post.format}
              </span>
              <button
                style={{
                  marginLeft: "auto",
                  ...ghostBtn,
                  padding: "4px 10px",
                  fontSize: 11,
                }}
              >
                Copy caption
              </button>
            </header>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
              }}
            >
              {post.hook}
            </div>
            <div
              style={{
                fontSize: 14,
                color: "var(--ink-1)",
                lineHeight: 1.55,
                background: "var(--canvas-sunk)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "12px 14px",
              }}
            >
              {post.caption}
            </div>
            {post.cta && (
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--ink-1)",
                  fontFamily: "var(--font-display)",
                }}
              >
                CTA: {post.cta}
              </div>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {pillar.hashtags.map(t => (
                <span
                  key={t}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "var(--ink-2)",
                    background: "var(--canvas-warm)",
                    padding: "2px 7px",
                    borderRadius: 4,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// =====================================================================
// 4. Poster templates — 8 reusable layouts
// =====================================================================

function PosterTemplatesSection() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={groupLabel}>Poster templates</div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
          · 8 layouts the calendar rotates through
        </span>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        {POSTER_TEMPLATES.map(t => (
          <div
            key={t.id}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {POSTER_RENDERERS[t.id]?.()}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                {t.name}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2, lineHeight: 1.4 }}>
                {t.use}
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "var(--ink-3)",
                }}
              >
                <span
                  style={{
                    background: "var(--canvas-warm)",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  {t.aspect}
                </span>
                <span
                  style={{
                    background: "var(--canvas-warm)",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  {t.surface}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =====================================================================
// 5. Caption library — filterable
// =====================================================================

function CaptionsSection() {
  const [pillarFilter, setPillarFilter] = useState<string>("all");
  const filtered = useMemo(
    () => (pillarFilter === "all" ? CAPTIONS : CAPTIONS.filter(c => c.pillarId === pillarFilter)),
    [pillarFilter],
  );

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={groupLabel}>Caption library</div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
          · {CAPTIONS.length} reusable captions
        </span>
      </div>

      {/* Filter chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {[{ id: "all", name: "All" }, ...PILLARS.map(p => ({ id: p.id, name: p.name }))].map(f => {
          const active = pillarFilter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setPillarFilter(f.id)}
              style={{
                padding: "5px 11px",
                borderRadius: 999,
                cursor: "pointer",
                background: active ? "var(--surface-dark)" : "var(--surface)",
                color: active ? "var(--canvas-warm)" : "var(--ink-1)",
                border: active
                  ? "1px solid var(--surface-dark)"
                  : "1px solid var(--border-strong)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 12,
              }}
            >
              {f.name}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 10,
        }}
      >
        {filtered.map(c => {
          const p = pillarById(c.pillarId);
          return (
            <article
              key={c.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border-strong)",
                borderRadius: 14,
                padding: 14,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <header style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    padding: "2px 7px",
                    borderRadius: 4,
                    background: p?.swatch ?? "var(--canvas-sunk)",
                    color: p?.ink ?? "var(--ink-2)",
                  }}
                >
                  {p?.name ?? c.pillarId}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--ink-3)",
                  }}
                >
                  best as {c.best}
                </span>
                <button
                  style={{
                    marginLeft: "auto",
                    background: "transparent",
                    border: "none",
                    color: "var(--ink-2)",
                    cursor: "pointer",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  Copy →
                </button>
              </header>
              <div style={{ fontSize: 13, color: "var(--ink-1)", lineHeight: 1.5 }}>
                {c.text}
              </div>
              {c.cta && (
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--ink-2)",
                    fontWeight: 600,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  CTA: {c.cta}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

// =====================================================================
// 6. Hashtag sets
// =====================================================================

function HashtagsSection() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
      <div style={groupLabel}>Hashtag sets</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
        {HASHTAG_SETS.map(set => (
          <div
            key={set.id}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-strong)",
              borderRadius: 14,
              padding: 14,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                {set.name}
              </span>
              <button
                style={{
                  marginLeft: "auto",
                  background: "transparent",
                  border: "none",
                  color: "var(--ink-2)",
                  cursor: "pointer",
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                Copy →
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {set.tags.map(t => (
                <span
                  key={t}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "var(--ink-1)",
                    background: "var(--canvas-warm)",
                    padding: "3px 8px",
                    borderRadius: 4,
                    fontWeight: 500,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.45 }}>{set.use}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =====================================================================
// 7. Asset checklist
// =====================================================================

function AssetsSection() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={groupLabel}>Asset checklist</div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>
          · photography prompts + product surfaces
        </span>
      </div>
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          borderRadius: 18,
          overflow: "hidden",
        }}
      >
        {ASSETS.map((a, i) => {
          const tone =
            a.status === "Have it"
              ? { bg: "var(--healthy-bg)", ink: "var(--healthy-ink)" }
              : a.status === "In progress"
              ? { bg: "var(--warning-bg)", ink: "var(--warning-ink)" }
              : { bg: "var(--canvas-sunk)", ink: "var(--ink-2)" };
          return (
            <div
              key={a.id}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr 100px",
                gap: 16,
                padding: 16,
                borderBottom: i < ASSETS.length - 1 ? "1px solid var(--divider)" : "none",
                alignItems: "flex-start",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--ink-3)",
                  }}
                >
                  {a.kind}
                </span>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 13.5,
                    marginTop: 4,
                    letterSpacing: "-0.005em",
                  }}
                >
                  {a.title}
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 4 }}>
                  {a.use}
                </div>
              </div>
              <div
                style={{
                  background: "var(--canvas-sunk)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "10px 12px",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11.5,
                  color: "var(--ink-1)",
                  lineHeight: 1.5,
                }}
              >
                {a.prompt}
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <span
                  style={{
                    background: tone.bg,
                    color: tone.ink,
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  {a.status}
                </span>
                <button
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border-strong)",
                    color: "var(--ink-1)",
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 10.5,
                    fontWeight: 600,
                    fontFamily: "var(--font-display)",
                    cursor: "pointer",
                  }}
                >
                  Copy prompt
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =====================================================================
// Main editor
// =====================================================================

export function MarketingEditor() {
  return (
    <EditorShell
      title="Marketing campaign"
      subtitle={
        <>
          A <strong style={{ color: "var(--ink-1)" }}>30-day Instagram launch plan</strong>{" "}
          built on 6 content pillars and 8 reusable poster templates. Every caption obeys the
          brand voice: calm, clinical, no hype, no emoji.
        </>
      }
      actions={
        <div style={{ display: "flex", gap: 8 }}>
          <button style={ghostBtn}>Export schedule (.csv)</button>
          <button style={primaryBtn}>Hand off to social →</button>
        </div>
      }
    >
      <VoiceSection />
      <PillarsSection />
      <CalendarSection />
      <PosterTemplatesSection />
      <CaptionsSection />
      <HashtagsSection />
      <AssetsSection />
    </EditorShell>
  );
}
