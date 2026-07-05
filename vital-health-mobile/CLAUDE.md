@AGENTS.md

# vital-health-mobile

React Native (Expo SDK 56) port of the Vital mobile prototype that lives one level up at `../ui_kits/mobile_app/`. Stays brand-faithful to the warm-paper + lime-on-dark aesthetic of the prototype — **not** a dark-mode app.

## Stack

- **Expo SDK 56** + **Expo Router** (file-based routing at `app/`)
- **React Native 0.85** + **React 19**
- **TypeScript** (strict, no `any` checked in)
- **react-native-svg** for icons + brand mark
- **expo-linear-gradient** for the NFC card gradient
- Fonts via **@expo-google-fonts/bricolage-grotesque** + **@expo-google-fonts/jetbrains-mono**, registered in `app/_layout.tsx`
- **Animated** (React Native's built-in) for the live-dot pulse, heartbeat dot, mount-stagger reveals, and hold-to-call progress ring. Reanimated 4 is installed but unused so far.

## Run

```
npm start          # Expo dev server → scan QR with Expo Go app
npm run android    # opens on connected Android device or emulator
npm run ios        # macOS only — opens in iOS simulator
npm run web        # web preview (limited fidelity — some RN APIs differ on web)
```

## Structure

The user explicitly requested this layout — `app/` at the project root, not under `src/`:

```
app/                          ← Expo Router file-based routes
├── _layout.tsx               ← Root Stack + font loader + SafeAreaProvider
├── index.tsx                 ← / — HomeScreen + BottomDock overlay
└── emergency.tsx             ← /emergency — EmergencyProfileScreen

src/
├── components/               ← All UI pieces
│   ├── Icon.tsx              ← Wraps lib/icons.tsx with react-native-svg
│   ├── IconButton.tsx
│   ├── VitalMark.tsx         ← The brand mark (lime V on dark, configurable)
│   ├── BrandLockup.tsx       ← Mark + "Vital" + HEALTHOS · SURFACE sub-label
│   ├── BloodBadge.tsx
│   ├── SeverityChip.tsx
│   ├── BottomDock.tsx        ← Dark pill nav + floating Add FAB
│   ├── HomeScreen.tsx
│   └── EmergencyProfileScreen.tsx
├── lib/
│   └── icons.tsx             ← 27 Lucide-style icons ported to react-native-svg
└── theme/
    └── index.ts              ← `colors`, `space`, `radius`, `fonts`, `text`, `motion`, `shadow`
```

The path alias `@/*` → `./src/*` is set in `tsconfig.json`. Use `@/components/...`, `@/theme`, `@/lib/...` for imports.

## Key differences from the web port

These are the translations from `vital-health-web/` you need to keep in mind when editing:

| Web (Next.js)                  | Mobile (RN)                                              |
| ------------------------------ | -------------------------------------------------------- |
| `var(--ink-1)` in CSS          | `colors.ink1` JS object from `@/theme`                   |
| `<div>` / `<span>` / `<button>`| `<View>` / `<Text>` / `<Pressable>`                      |
| `onClick`                      | `onPress`                                                |
| CSS `display: grid`            | Flexbox only — no Grid, fake with `flexDirection: 'row'` + `flexBasis` |
| `position: sticky` / `fixed`   | `position: 'absolute'` inside the parent                 |
| CSS keyframes (`@keyframes`)   | `Animated.loop()` + `Animated.timing()`                  |
| Inline SVG (`<svg><path/></svg>`)| `<Svg><Path/></Svg>` from `react-native-svg`           |
| `linear-gradient(...)`         | `<LinearGradient>` from `expo-linear-gradient`           |
| `backdrop-filter: blur(...)`   | `<BlurView>` from `expo-blur` (not used yet)             |
| `box-shadow`                   | `shadowColor`/`shadowOffset`/`shadowOpacity`/`shadowRadius` (iOS) + `elevation` (Android) |
| `pointer-events: none`         | `pointerEvents="none"` prop on `<View>`                  |
| All text inherits CSS          | **Every** text node MUST be wrapped in `<Text>` or RN throws |
| `currentColor` on SVG          | Pass `color` prop explicitly — no SVG inheritance outside the SVG tree |

## Patterns

- **Animations live in `Animated`, not CSS.** Five animated pieces ported so far: `PulseDot` (live indicator ring), `HeartbeatDot` (severe-allergy chip), `BigBloodBadge` glow loop, `EmergencyProfileScreen` mount-stagger, `HoldToCall` progress ring. All use the built-in `Animated` API + `Easing.bezier(0.22, 1, 0.36, 1)` to match the web `--ease-out` curve.
- **Fonts are loaded once in `app/_layout.tsx`.** Don't add another `useFonts` call elsewhere — register new families there and reference by name from `src/theme/index.ts`.
- **SafeAreaView wraps each screen, not the layout**, so each route can choose `edges={['top']}` or include bottom. The BottomDock floats inside the home screen, not a tab bar — it sits at `position: 'absolute', bottom: 24`.
- **`<Pressable>` over `<TouchableOpacity>`.** It's the modern primitive — supports the `pressed` style callback we use throughout.
- **`onPressIn` + `onPressOut`** drive the hold-to-call gesture. No `react-native-gesture-handler` needed for that interaction.

## When editing

- **Token edits**: update `src/theme/index.ts`. Also mirror to the prototype's `../colors_and_type.css` and the web app's `vital-health-web/src/app/globals.css` so all three stay in sync.
- **New icon**: add to `src/lib/icons.tsx` — the `IconName` union widens automatically via `satisfies Record<string, ReactNode>`.
- **New screen**: create `app/<name>.tsx`, wrap in `<SafeAreaView edges={['top']}>`, and navigate via `useRouter().push('/<name>')`. Routes are typed via `experiments.typedRoutes: true` in `app.json` — TS errors will catch typos.
- **Native modules** (camera for QR scan, NFC, biometrics, push) aren't installed yet. Add via `npx expo install <package>` so versions are pinned to the SDK.

## What's not ported

- **iOS device chrome.** The prototype's `ios-frame.jsx` was a desktop-browser fake — the real device IS the chrome.
- **Hover states.** RN has no hover. Press-state via `Pressable`'s `pressed` style instead.
- **`hosBreathe` radial gradient wash** behind the severe-allergy card — would need an absolute-positioned `LinearGradient` overlay; deferred as cosmetic.
- **Web-only features** (URL inspection, browser history) aren't relevant.

## Brand rules (mirror of root CLAUDE.md)

- Wordmark is **Vital**, single word. Surface sub-labels: `HEALTHOS · MOBILE` (this app), `HEALTHOS · EMERGENCY` (the public profile). Use `<BrandLockup surface="…" />`.
- Identifier field is **"Vital ID"**, stamps use **`VTL`** prefix (e.g. `VTL · VTHRN · A+ · v3.5`).
- Sentence case for headings/buttons/labels. No emoji except `👋` on onboarding (not yet built). No exclamation marks. No marketing hype words.
- Icons are Lucide stand-ins at 24×24, 1.75px stroke, round caps.
- 8px spacing grid with one 4px half-step (`space.half`) for icon-text gaps only.
- No drop shadows except the floating bottom dock and the emergency-call FAB pulse.
