# Design direction

Status: **not set**. Until the owner fills this in, every screen is a draft without direction
and uses the honest default dials below (antislop R-37).

Dial: ENERGY 1 / RHYTHM 1 / MOTION 1

## To decide

| Field | Decision | Reason (one line) |
|---|---|---|
| Personality | | |
| Core colors (2 to 3) | | |
| Accent (1) | | |
| Typeface | | |
| Corner radius scale | | |
| Identity motif | | |
| Light / dark | Follow the system setting, both must work | No product reason to force one theme |
| App icon | Placeholder: the Android default icon | No logo has been supplied |

## Constraints that already apply

- Fonts are bundled with the app (expo-font with local files). Fetching fonts at runtime needs the network.
- Touch targets are at least 48dp.
- Text contrast meets WCAG AA in both themes: 4.5:1 for body text, 3:1 for large text.
- Every screen has an empty, loading and error state.
