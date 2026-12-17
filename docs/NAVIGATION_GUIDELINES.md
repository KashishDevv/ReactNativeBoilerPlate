# Navigation Guidelines

## Structure

- **Auth stack** vs **App tabs** gated by `auth.isAuthenticated`
- Bottom tabs ≤ 5 — today **People / Me / More** (`HomeTab`, `MeTab`, `SettingsTab`)
- Detail flows: native stack pushes (e.g. People → UserDetail); hide floating tab bar on detail
- Secondary / destructive: sheets or HoldToConfirm — not tiny header menus

## Chrome

- Prefer **`AppChrome`** (`headerShown: false`) for all main screens — compact title, optional back / trailing actions; `large` for tab roots
- Every stack uses `useStackScreenOptions()`, which also sets the iOS status bar style
- Do not mix native stack headers with `AppChrome` on the same flow
- Tab bar uses design tokens; active state uses Main green selection wash
- Auth uses `AuthShell` — scrollable brand + form, pinned footer CTA

## Deep linking

Map universal links to the same route names in `src/constants/routes.ts` when product needs them.

## Transitions

Prefer platform-default stack transitions. Custom only when they communicate hierarchy.
