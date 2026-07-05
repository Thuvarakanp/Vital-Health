import type { CSSProperties } from "react";
import { ICONS, type IconName } from "@/lib/icons";

export type { IconName };

export interface IconProps {
  name: IconName;
  size?: number;
  /** Stroke width — defaults to 1.75 to match the Bricolage Grotesque stroke contrast. */
  sw?: number;
  style?: CSSProperties;
  className?: string;
}

export function Icon({ name, size = 20, sw = 1.75, style, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
