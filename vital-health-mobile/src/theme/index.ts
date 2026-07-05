// Vital — RN theme tokens.
// React Native has no CSS variables; this is the runtime equivalent of
// the web app's globals.css :root block. Source of truth lives one level
// up at <repo-root>/colors_and_type.css — keep both in sync when editing.

export const colors = {
  // Canvas + surfaces (white base)
  canvas:        '#FFFFFF',
  canvasSunk:    '#F6F4EF',
  canvasWarm:    '#F4F2EC',
  surface:       '#FFFFFF',
  surfaceDark:   '#161512',
  surfaceDark2:  '#262522',

  // Ink (text)
  ink1:          '#0E0E0C',
  ink2:          '#6B6A63',
  ink3:          '#A8A69D',
  inkInverse:    '#FFFFFF',
  inkInverse2:   '#B5B3AB',

  // Borders & dividers
  border:        '#ECEAE4',
  borderStrong:  '#DDD9CE',
  divider:       '#F2EFE8',

  // Pastel content surfaces
  mint:          '#DCEDD7',
  mintInk:       '#1F4A2C',
  peach:         '#FDD9C4',
  peachInk:      '#6E2B0E',
  butter:        '#F8E5A1',
  butterInk:     '#5A4308',
  sky:           '#CDE7F1',
  skyInk:        '#14425A',
  lilac:         '#DCD3F0',
  lilacInk:      '#341A6E',

  // Semantic
  emergency:     '#E14A3F',
  emergencyBg:   '#FBE5E1',
  emergencyInk:  '#5A1410',
  healthy:       '#2E8B5E',
  healthyBg:     '#DCEDD7',
  healthyInk:    '#1F4A2C',
  info:          '#2F6FCE',
  infoBg:        '#DCE7F8',
  infoInk:       '#14305A',
  warning:       '#D69A1B',
  warningBg:     '#F8E5A1',
  warningInk:    '#5A4308',

  // Brand
  brandInk:      '#16161A',
  brandPaper:    '#FBF8F1',
  brandLime:     '#D4FF3F',
  brandLimeDeep: '#B8E028',

  // Plan
  pro:           '#2E2A22',
  proAccent:     '#D9B45F',
} as const;

export type Color = keyof typeof colors;

// Spacing — 8px base grid with one 4px half-step for icon-text gaps.
export const space = {
  half: 4,
  s1:   8,
  s2:  16,
  s3:  24,
  s4:  32,
  s5:  40,
  s6:  48,
  s8:  64,
  s10: 80,
  s12: 96,
  s16: 128,
} as const;

// Corner radii — snapped to 8px grid (lg is a deliberate 20).
export const radius = {
  sm:    8,
  md:   16,
  lg:   20,
  xl:   24,
  xl2:  32,
  xl3:  40,
  pill: 999,
} as const;

// Type — sizes + line-heights. font-family names match what we
// register in app/_layout.tsx via expo-font.
export const fonts = {
  display: 'BricolageGrotesque',
  mono:    'JetBrainsMono',
} as const;

export const weights = {
  regular: '400',
  medium:  '500',
  semi:    '600',
  bold:    '700',
  black:   '800',
} as const;

export const text = {
  displayXl: { size: 56, lineHeight: 56, weight: weights.bold,  letterSpacing: -1.1 },
  displayLg: { size: 44, lineHeight: 48, weight: weights.bold,  letterSpacing: -0.9 },
  displayMd: { size: 32, lineHeight: 36, weight: weights.bold,  letterSpacing: -0.3 },
  title:     { size: 22, lineHeight: 28, weight: weights.semi,  letterSpacing: -0.1 },
  subtitle:  { size: 18, lineHeight: 24, weight: weights.semi,  letterSpacing:  0 },
  body:      { size: 16, lineHeight: 24, weight: weights.regular, letterSpacing: 0 },
  small:     { size: 14, lineHeight: 20, weight: weights.regular, letterSpacing: 0 },
  label:     { size: 13, lineHeight: 16, weight: weights.medium,  letterSpacing: 0.8 },
  meta:      { size: 12, lineHeight: 16, weight: weights.regular, letterSpacing: 0 },
} as const;

// Easing + duration constants — apply with react-native-reanimated.
export const motion = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  fast:  120,
  base:  220,
  slow:  400,
} as const;

// Shadow presets — RN's shadow primitives differ between platforms.
// Wrap with Platform.select() at call sites.
export const shadow = {
  nav:           { offset: { width: 0, height: 8 },  opacity: 0.12, radius: 24, color: '#0E0E0C' },
  fabEmergency:  { offset: { width: 0, height: 12 }, opacity: 0.32, radius: 28, color: '#E14A3F' },
  cardHover:     { offset: { width: 0, height: 6 },  opacity: 0.06, radius: 18, color: '#0E0E0C' },
} as const;

export const theme = { colors, space, radius, fonts, weights, text, motion, shadow };
export type Theme = typeof theme;
