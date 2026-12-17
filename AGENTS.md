# AGENTS.md — React Native Boilerplate

Read this before changing the app. Detailed rules live in `docs/`.

## Non-negotiables

1. **Bare React Native CLI forever** — do not migrate to Expo / Expo Router / EAS Update.
2. **Design tokens only** — no hardcoded hex, spacing, or radii in screens. Use `useTheme()` / `src/design-system`.
3. **Brand colors** — Main `#1d4a35`, Second `#eee5d4`, Loud `#f2452e`.
4. **RTK Query for server state** — all HTTP through `baseApi` / feature APIs. No ad-hoc `fetch`/`axios` in screens.
5. **Secrets in Keychain** — never AsyncStorage for tokens (`src/services/secureStorage.ts`).
6. **Env via `appConfig`** — never scatter base URLs or feature flags in UI.
7. **Screen style isolation** — colocated `ScreenName.styles.ts`; page styles do not live in the design system.
8. **Icons** — Lucide React Native only via `@/components/icons`.
9. **Motion** — Reanimated + shared primitives (Button pulse, SkeletonHandoff, Switch squash, HoldToConfirm, Tabs pill, IconMorph, Search expand). Respect Reduce Motion.
10. **State completeness** — every async screen: loading · empty · error · success.
11. **Navigation** — React Navigation only; auth gate + bottom tabs + native stacks. Max 3–5 tabs.
12. **Lists** — FlashList + pull-to-refresh + `useListPagination` (page size 25 / 50 / 100, max 100).

## Where to look

| Topic | Doc |
| --- | --- |
| Architecture | `docs/PROJECT_ARCHITECTURE.md` |
| UI / UX | `docs/UI_DESIGN_GUIDELINES.md` |
| Styling | `docs/STYLING_RULES.md` |
| Tokens | `docs/DESIGN_TOKENS.md` |
| Components | `docs/COMPONENT_GUIDELINES.md` |
| API | `docs/API_STANDARDS.md` |
| State | `docs/STATE_MANAGEMENT.md` |
| Animation | `docs/ANIMATION_GUIDELINES.md` |
| A11y | `docs/ACCESSIBILITY_GUIDELINES.md` |
| Navigation | `docs/NAVIGATION_GUIDELINES.md` |
| Lists | `docs/LISTS_AND_PAGINATION.md` |
| Release / OTA | `docs/VERSIONING_AND_RELEASE.md` |
| Environments | `docs/ENVIRONMENTS.md` |
| Workflow | `docs/DEVELOPMENT_WORKFLOW.md` |

## Stack deviations (justified)

| Guidance default | This project |
| --- | --- |
| Expo | Bare RN CLI |
| Expo SecureStore / Haptics | `react-native-keychain` / `react-native-haptic-feedback` |
| Expo Router | React Navigation 7 |
| EAS Update | CodePush-or-store path + `UpdateBanner` stub |

## Before shipping UI

Use the interaction checklist in `guidance.react-native.md` §22, `docs/UI_DESIGN_GUIDELINES.md` (premium product bar), and `docs/ANIMATION_GUIDELINES.md`.

## Premium UI (non-negotiable feel)

- Cream field + forest chrome + coral actions only (brand tokens)
- Grouped lists / card clusters — not a stack of floating row-cards
- Micro-interactions via shared primitives (`AnimatedEntrance`, press scale, focus rings, tab wash)
- Always respect Reduce Motion; never ship hover-only feedback on mobile
