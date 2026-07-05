// Vital icon set — Lucide-style paths ported to react-native-svg.
// Mirrors vital-health-web/src/lib/icons.tsx; same IconName union, same
// stroke contract (24×24 viewBox, 1.75px stroke, round caps).

import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect } from 'react-native-svg';

export const ICONS = {
  help: (
    <G>
      <Circle cx={12} cy={12} r={10} />
      <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <Line x1={12} y1={17} x2={12.01} y2={17} />
    </G>
  ),
  bell: (
    <G>
      <Path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <Path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </G>
  ),
  scan: (
    <G>
      <Path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <Path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <Path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <Path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <Line x1={7} y1={12} x2={17} y2={12} />
    </G>
  ),
  edit: (
    <G>
      <Path d="M12 20h9" />
      <Path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </G>
  ),
  share: (
    <G>
      <Circle cx={18} cy={5} r={3} />
      <Circle cx={6} cy={12} r={3} />
      <Circle cx={18} cy={19} r={3} />
      <Line x1={8.59} y1={13.51} x2={15.42} y2={17.49} />
      <Line x1={15.41} y1={6.51} x2={8.59} y2={10.49} />
    </G>
  ),
  sparkles: (
    <G>
      <Path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    </G>
  ),
  layers: (
    <G>
      <Path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <Path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <Path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </G>
  ),
  user: (
    <G>
      <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <Circle cx={12} cy={7} r={4} />
    </G>
  ),
  plus: (
    <G>
      <Line x1={12} y1={5} x2={12} y2={19} />
      <Line x1={5} y1={12} x2={19} y2={12} />
    </G>
  ),
  alert: (
    <G>
      <Path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <Line x1={12} y1={9} x2={12} y2={13} />
      <Line x1={12} y1={17} x2={12.01} y2={17} />
    </G>
  ),
  activity: (
    <G>
      <Path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </G>
  ),
  phone: (
    <G>
      <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </G>
  ),
  globe: (
    <G>
      <Circle cx={12} cy={12} r={10} />
      <Path d="M2 12h20" />
      <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </G>
  ),
  lock: (
    <G>
      <Rect x={3} y={11} width={18} height={11} rx={2} />
      <Path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </G>
  ),
  hospital: (
    <G>
      <Path d="M12 6v4M8 8h8M9 17v-5h6v5M5 21V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v13" />
      <Path d="M3 21h18" />
    </G>
  ),
  flask: (
    <G>
      <Path d="M9 2v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L15 8V2" />
      <Path d="M8 2h8" />
      <Path d="M7 15h10" />
    </G>
  ),
  shield: (
    <G>
      <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <Path d="m9 12 2 2 4-4" />
    </G>
  ),
  search: (
    <G>
      <Circle cx={11} cy={11} r={8} />
      <Path d="m21 21-4.3-4.3" />
    </G>
  ),
  arrow: (
    <G>
      <Path d="M7 17 17 7" />
      <Path d="M7 7h10v10" />
    </G>
  ),
  chev: (
    <G>
      <Path d="m9 18 6-6-6-6" />
    </G>
  ),
  chevDown: (
    <G>
      <Path d="m6 9 6 6 6-6" />
    </G>
  ),
  crown: (
    <G>
      <Path d="m2 7 5 5 5-8 5 8 5-5-2 12H4z" />
    </G>
  ),
  nfc: (
    <G>
      <Path d="M2 12s3-5.5 10-5.5S22 12 22 12" />
      <Path d="M5 12s2.5-3 7-3 7 3 7 3" />
      <Path d="M8 12s1.5-1 4-1 4 1 4 1" />
    </G>
  ),
  qr: (
    <G>
      <Rect x={3} y={3} width={7} height={7} rx={1} />
      <Rect x={14} y={3} width={7} height={7} rx={1} />
      <Rect x={3} y={14} width={7} height={7} rx={1} />
      <Path d="M14 14h2v2h-2zM18 14h3M14 18v3M18 18h3v3" />
    </G>
  ),
  pill: (
    <G>
      <Rect x={2} y={9} width={20} height={6} rx={3} />
      <Line x1={12} y1={9} x2={12} y2={15} />
    </G>
  ),
  syringe: (
    <G>
      <Path d="m18 2 4 4-2 2-1-1-5 5 1 1-2 2-1-1L4 22H2v-2l10-10-1-1 2-2 1 1 5-5-1-1Z" />
    </G>
  ),
  close: (
    <G>
      <Line x1={18} y1={6} x2={6} y2={18} />
      <Line x1={6} y1={6} x2={18} y2={18} />
    </G>
  ),
  settings: (
    <G>
      <Circle cx={12} cy={12} r={3} />
      <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </G>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;
