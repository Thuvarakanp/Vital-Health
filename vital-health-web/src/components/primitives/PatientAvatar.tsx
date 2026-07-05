/**
 * PatientAvatar — rounded-square avatar used across the patient identity
 * surfaces (Health profile, Share & privacy, /c/[slug], People).
 *
 * When `photo` is provided, the avatar renders that image cropped to the
 * rounded square; otherwise it falls back to a monogram on a gradient.
 * Border-radius is derived from `size * 0.22` so the corner roundness
 * stays visually consistent across sizes.
 */

import { useState } from "react";

export function getInitials(name: string): string {
  return (
    name
      .split(/\s+/)
      .map(p => p[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "—"
  );
}

export function PatientAvatar({
  name,
  size = 96,
  variant = "warm",
  photo,
}: {
  name: string;
  size?: number;
  /** `warm` = peach→butter→mint; `cool` = mint→sky. Used as photo fallback. */
  variant?: "warm" | "cool";
  /** Optional photo URL. Renders an <img> that crops to the rounded square. */
  photo?: string;
}) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const radius = Math.round(size * 0.22);
  const gradient =
    variant === "cool"
      ? "linear-gradient(135deg, var(--mint) 0%, var(--sky) 100%)"
      : "linear-gradient(135deg, var(--peach) 0%, var(--butter) 55%, var(--mint) 100%)";

  const showPhoto = photo && !photoFailed;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: gradient,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        boxShadow: "0 12px 32px rgba(14, 14, 12, 0.08)",
        overflow: "hidden",
        position: "relative",
      }}
      aria-hidden="true"
    >
      {showPhoto ? (
        <img
          src={photo}
          alt=""
          onError={() => setPhotoFailed(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: Math.round(size * 0.38),
            color: "var(--ink-1)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          {getInitials(name)}
        </span>
      )}
    </div>
  );
}
