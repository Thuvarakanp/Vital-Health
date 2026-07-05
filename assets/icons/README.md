# Iconography

Vital uses **Lucide** (https://lucide.dev) as its working icon library — load via the CDN bundle:

```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<i data-lucide="alert-triangle"></i>
<script>lucide.createIcons();</script>
```

## Sizing & stroke

- Default size: **24×24**
- Stroke width: **1.75** (slightly heavier than Lucide default to match Bricolage Grotesque's stroke contrast)
- Round caps + round joins (Lucide default)

## Mapping — semantic icon assignments

| Concept | Lucide name |
| --- | --- |
| Help / FAQ | `circle-help` |
| Notification | `bell` |
| Scan QR / card | `scan-line` |
| Edit profile | `square-pen` |
| Convert / share | `share-2` |
| AI / suggestions | `sparkles` |
| Profiles / accounts | `users` |
| Add | `plus` |
| Layers (multi-profile) | `layers` |
| Drug allergy | `alert-triangle` |
| Condition / vitals | `activity` |
| Emergency call | `phone-call` |
| Public mode | `globe` |
| Private mode | `lock` |
| Hospital | `hospital` |
| Lab | `flask-conical` |
| Insurance | `shield-check` |
| NFC | `nfc` |
| Pro upgrade | `crown` |
| Settings | `settings-2` |

## Color

Icons inherit `currentColor` so they match their container's ink. Emergency-red icons appear only inside the red allergy card; other surfaces use `--ink-1` or `--ink-2`.

## Substitution flag

Lucide is a stand-in for an eventually-bespoke Vital icon set. When commissioned, the custom set must hold the same conventions: **24×24, 1.75px stroke, round caps, line-only (no fills)**. Done that way, the swap is a one-to-one rename in `ui_kits/`.
