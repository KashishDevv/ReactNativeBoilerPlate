# Build a Production-Grade, Scalable React Native Application

Act as a **Senior Mobile Architect, UI/UX Engineer, and React Native Specialist**. Build this project using modern industry standards, scalable architecture, reusable components, maintainable code, and premium mobile UI/UX principles.

The goal is to establish a consistent foundation where every screen, component, API, navigation flow, and interaction follows the same standards.

Do not build a collection of disconnected screens. Build a cohesive, scalable mobile application with a well-defined architecture and a centralized design system.

This guidance is the **mobile counterpart** to the web AppShell rulebook. Keep the same product discipline (tokens, RTK Query, state completeness, motion standards, AGENTS.md enforcement). Adapt patterns that are different on phones and tablets — never force desktop patterns onto mobile.

---

## 0. Mobile-First Defaults (read first)

These override web instincts when they conflict:

| Web habit | Mobile rule |
| --- | --- |
| Sidebar + sticky header | Bottom tabs + stack headers (or native stack) |
| Hover / mouse magnetic CTAs | Press scale, opacity, and **haptics** |
| CSS Modules / CSS variables | Theme tokens via JS theme object (and/or NativeWind); **no page CSS files** |
| Tables + page-number pagination | Lists / cards + **pull-to-refresh** + infinite / cursor paging |
| Modals centered | Bottom sheets for most actions; centered alert only for critical confirms |
| PWA / service worker | App Store / Play builds + **OTA updates** (e.g. EAS Update) |
| `lucide-react` web SVG | `lucide-react-native` (or same icon set via RN SVG) |
| Keyboard always “there” | Keyboard avoiding, dismiss-on-scroll, return-key actions |
| Dense multi-column toolbars | Single-column, progressive disclosure, fewer simultaneous choices |

**Brand colors** (product palette — use boldly; no fixed 60/30/10):

| Role | Hex | Use |
| --- | --- | --- |
| Main | `#1d4a35` | Text, chrome, selection |
| Second | `#eee5d4` | App background / cream field |
| Loud | `#f2452e` | CTAs, focus, energetic accents |

---

## 1. Stack & Tooling

Recommended default stack (justify any deviation in the PR):

- **Expo** (managed or CNG) with TypeScript strict
- **React Native** New Architecture enabled when stable for the chosen Expo SDK
- **Expo Router** (file-based) *or* React Navigation 6/7 with a single navigation config — pick one; do not mix ad-hoc navigators
- **Redux Toolkit + RTK Query** for server/cache state (same as web)
- **react-native-reanimated** + **react-native-gesture-handler** for motion/gestures
- **expo-haptics** for tactile feedback
- **NetInfo** (`@react-native-community/netinfo`) for connectivity
- **SecureStore** / Keychain for tokens — never AsyncStorage for secrets
- **FlashList** (preferred) or FlatList with proper virtualization for long lists
- **Zod** (or equivalent) for runtime validation of API payloads when useful
- Lint/format: ESLint + Prettier; typecheck in CI

Avoid:

- Unjustified native modules when Expo APIs exist
- Multiple navigation libraries
- TanStack Query alongside RTK Query
- Inline magic numbers for colors/spacing/radii
- Web-only libraries (`react-dom`, CSS-in-JS that assumes browser)

---

## 2. Architecture & Project Structure

Follow a scalable, feature-based architecture with clear separation between UI, domain, API, and config.

Suggested structure:

```
src/
  app/                    # providers, store, root navigation wiring
  screens/                # route-level screens (or app/ if Expo Router)
    Dashboard/
      DashboardScreen.tsx
      Dashboard.styles.ts
      index.ts
    Users/
      UsersScreen.tsx
      Users.styles.ts
      index.ts
  features/               # domain slices + RTK Query APIs
  components/
    common/               # shared UI kit
    icons/                # Lucide RN wrappers + iconDefaults
  layouts/                # tab shell, auth shell, safe-area wrappers
  design-system/
    tokens/
    themes/
    typography/
  services/
    api/                  # baseApi, error normalization
  hooks/
  constants/              # strings, navigation, enums
  config/                 # appConfig, env
  types/
  utils/
  assets/                 # images, fonts, lottie (if used)
docs/                     # engineering rulebook (mandatory)
AGENTS.md
```

Rules:

- Separate features, components, layouts, hooks, services, utilities, constants, assets, types, and configurations.
- Keep business logic out of screen JSX when it grows — extract hooks/feature modules.
- Prefer extending existing common components over creating one-offs.
- Use TypeScript strict; typed models in `src/types/`.
- Avoid deeply nested folders and god-screens.
- Lazy-load heavy screens / stacks where the navigator supports it.
- Implement error boundaries at app and stack boundaries.

---

## 3. Centralized Design System (tokens, not CSS)

Everything visual must come from a centralized design system.

Single source of truth for:

- Colors (brand + semantic: success, warning, error, info, muted)
- Typography (families, sizes, weights, line heights, letter spacing)
- Spacing scale (4pt grid recommended)
- Control sizes (touch targets)
- Radii, borders, elevation / shadows (platform-aware)
- Overlay / scrim opacities
- Z-index / stacking (modals, toasts, sheets)
- Motion durations, easings, springs
- Safe-area and content max-width for tablets

### Theme delivery

- Light / dark / system via a theme provider (Appearance API + persisted preference).
- Tokens live in JS (e.g. `theme.colors.primary`) and/or NativeWind theme config.
- **Never hardcode hex/spacing in screens.**
- Platform differences (iOS shadow vs Android elevation) belong in the design system, not copy-pasted per screen.

### Touch & density (mobile-specific)

- Primary interactive targets: **minimum 44×44 pt (iOS) / 48×48 dp (Android)**.
- Prefer thumb-zone placement for primary CTAs (bottom of screen, not top-right desktop habits).
- Comfortable list row height; avoid dense “desktop table” packing.
- Use hairline borders (`StyleSheet.hairlineWidth`) where appropriate.
- Respect Dynamic Island / notch / home indicator via **Safe Area** insets everywhere chrome lives.

### Tablet

- Support tablet layouts (split view / wider content column) when product needs it.
- Do not stretch phone layouts blindly to iPad — increase content measure, not just scale fonts.

---

## 4. Centralized Content & Configuration

Create centralized files for:

- Application strings and labels (`src/constants/strings.ts`) — i18n-ready
- Navigation items and route names
- API endpoints / tag types
- Validation messages
- Status / role labels and enums
- Date, currency, and number formatting (device locale aware)
- `appConfig` (env, API base URL, feature flags, pagination defaults, OTA channel)

Avoid scattering UI copy or env URLs through screens.

Environments: `development` | `staging` | `production` via Expo `app.config` + `.env` / `expo-constants`. Read only through `appConfig`.

---

## 5. State Management

Same philosophy as web:

- **Redux Toolkit** for shared app state (auth session flags, theme preference, UI chrome)
- **RTK Query** for fetching, caching, mutations, invalidation
- Local component state for ephemeral UI (sheet open, input focus)
- Context only for genuine tree-wide UI concerns (theme), not for server cache

Rules:

- No duplicate server state in Redux slices “just in case”
- Predictable transitions; typed endpoints; normalized errors
- Optimistic updates where they improve perceived speed (with rollback)

---

## 6. API Architecture & Connectivity

Centralized API infrastructure:

- Single RTK Query `baseApi` with shared `baseQuery`
- Central base URL from `appConfig`
- Auth token injection from secure storage
- Refresh-token flow with single-flight refresh (no stampede)
- Typed requests/responses
- Consistent error normalization (401, 403, 404, 422, 429, 5xx, network)
- Timeouts; cancel in-flight requests on unmount / screen blur when appropriate
- Feature API slices under `src/features/<domain>/`

Connectivity:

- Monitor NetInfo + actual API health (online ≠ API up)
- Subtle global connection indicator in app chrome
- Graceful offline empty/error states with retry
- Avoid uncontrolled retry loops; backoff where needed

Security:

- Tokens in SecureStore / Keychain
- No secrets in JS bundles or logs
- Certificate pinning only if product/security requires it (document why)

---

## 7. Navigation & App Shell

Mobile shell ≠ web shell.

### Patterns

- **Auth stack** vs **App stack** gated by session
- Primary destinations: **bottom tabs** (3–5 max — Hick’s Law)
- Detail flows: **native stack** pushes
- Secondary tasks: **modal stack** or **bottom sheet**
- Deep links / universal links mapped to the same route names

### Chrome

- Consistent header via `AppChrome` (`headerShown: false`) — avoid mixing with native stack headers
- Tab bar uses design tokens; active state uses Main green selection wash
- Avoid hamburger-first IA on phones unless product truly needs it

### Transitions

- Prefer platform-default stack transitions
- Custom transitions only when they communicate hierarchy (e.g. shared-element or sheet present)
- Origin-aware sheets: present from the control that opened them when possible

---

## 8. Consistent UI Components

Reusable kit under `src/components/common/`:

**Core**
- Button / IconButton (press + loading → progress → success pulse)
- Text / Heading (tokenized typography)
- TextField, Select/Picker sheet, Switch (squash), Checkbox
- Card / Surface (only when interaction or grouping needs a container)
- ListRow, Avatar, Badge, Divider
- Tabs / SegmentedControl (tap-pill glide)
- SearchField (expand / focus morph)
- BottomSheet, Modal, ConfirmSheet
- Toast / Banner
- EmptyState, ErrorState, Skeleton, SkeletonHandoff
- HoldToConfirm (destructive)
- IconMorph (theme / state icons)
- ConnectionStatus, UpdateBanner
- Pagination controls *or* ListFooter loader for infinite scroll

**Mobile-native additions (required to plan for)**
- SafeAreaScreen wrapper
- KeyboardAware form layout
- Image (cached) wrapper
- ActionSheet / context menu
- PullToRefresh wrapper
- FAB only when Fitts + product need it (not by default)

Rules:

- Variants are unions (`primary | secondary | ghost | danger`)
- Loading / empty / error / success at screen or feature level using shared primitives
- Evaluate existing components before creating new ones
- Icons: Lucide React Native only via `@/components/icons`

---

## 9. Lists, Search & Pagination (mobile)

Desktop “table + page 1/2/3” is usually wrong on phones.

Defaults:

- Prefer **vertical lists / cards**
- **Pull-to-refresh** on primary list screens
- Default page size **25**; allowed **25 / 50 / 100** (max 100) when using paged APIs
- Infinite scroll / “load more” is acceptable when it uses the same page-size rules and shared list hooks
- Shared `useListPagination` (or `useInfiniteList`) — do not invent per-screen paging
- Search: expandable field; debounce; reset page on query change
- Filters: chips / sheet — keep visible choices few (Hick)
- Virtualize long lists (FlashList); stable `keyExtractor`; avoid anonymous heavy row components without need

Do not ship unvirtualized `ScrollView` maps of large datasets.

---

## 10. Loading, Skeletons & Feedback

- Prefer contextual skeletons that match final layout — not centered spinners for screen content
- Skeleton → content **handoff** (crossfade / wipe), no hard swap
- Prevent layout jump (reserve space)
- Toasts for transient messages; inline errors for forms
- Button becomes progress, then **pulses success in-place**
- Haptic success / warning / error where it reinforces feedback (do not spam)

State completeness on every async screen: **loading · empty · error · success**.

---

## 11. Modern Mobile UI/UX Direction

Feel: warm, grounded, modern product UI — cream field, forest green chrome/text, coral CTAs. Clean, thumb-friendly, highly readable.

Mandatory standards:

1. **Hierarchy** — one screen title, one supporting line; no competing headlines
2. **Fitts’s Law** — large, reachable targets; primary CTA in easy thumb zone
3. **Hick’s Law** — cut tab items, menu actions, and filter chips
4. **Doherty Threshold** — feedback under ~400ms (press state, progress, optimistic UI)
5. **Jakob’s Law** — familiar mobile patterns (tabs, stacks, sheets, swipe-back)
6. **Gestalt** — group with spacing/alignment, not decorative boxes
7. **Consistency** — same tokens, components, motion language everywhere
8. **Progressive disclosure** — details in sheets/stacks, not crowded first view
9. **State completeness** — skeleton / empty / error / success
10. **Motion with purpose** — Reanimated springs; respect Reduce Motion
11. **Accessibility** — labels, roles, hit slop, Dynamic Type where feasible, contrast
12. **Safe area & keyboard** — never hide controls under home indicator or keyboard
13. **One-handed use** — critical actions reachable; destructive actions harder to trigger
14. **Platform respect** — iOS and Android conventions for back, share, alerts, permissions copy

### Surfaces

- Quieter chrome, louder content
- Prefer 1px/hairline borders over heavy shadows
- Avoid nested card stacks and glassmorphism overload
- Use coral for actions/focus — not as a full-screen wash

### Anti-patterns

- Desktop sidebar shipped as the phone IA
- Tiny top-corner primary actions
- Hover-only affordances
- Unbounded horizontal tables without a mobile alternative
- Emoji as UI decoration
- Random hex colors / one-off button styles
- Permission prompts on first launch without context

---

## 12. Advanced Interaction & Motion (mobile edition)

Treat animation as interaction design. Use **Reanimated + Gesture Handler**. Keep motion tokens centralized.

### Feedback & continuity
- **Pulse to confirm success** — in the same button/control; don’t only toast “Saved”
- **Expand the same element** — progress lives inside the control
- **Icon blur morph** — crossfade + blur between icons (theme, play/pause, etc.)
- **Skeleton handoff** — shimmer/wipe reveals content
- **Wipe / reveal** for meaningful entrances; plain fades for quiet UI

### Natural motion
- Springs and rubber-band resistance (sheet dismiss, overscroll)
- Hard stops feel broken — settle with damping
- **Toggle squash** — switch thumb stretches, then lands round
- **Velocity-aware gestures** — drag tilt / dismiss velocity
- **Liquid settle** on favorite/like when product needs delight

### Progressive interaction
- **Button → progress → done** then return
- **Search expand** — icon unrolls into field
- **Hold to confirm** — safer deletes / sign-out; release early drains back
- **Tap-pill glide** — segmented control leading edge first
- **Origin-aware sheet/menu** — grows from the pressed control
- **Press feedback** — scale/opacity on pressIn/pressOut (replaces desktop magnetic cursor lean)
- Optional **magnetic** only for pointer/trackpad experiences (rare on phones) — do not require it for mobile CTAs

### Focus & attention
- Dim the rest when a sheet/modal matters (scrim)
- Stage focus; if everything animates, nothing matters
- **Frequency rule** — the more often an action is used, the *less* it should animate

### Haptics (mobile-specific, mandatory to consider)
- Light impact on tab change / toggle (sparingly)
- Medium on successful primary commit
- Warning / error haptics for destructive confirms
- Never haptic on every keystroke or scroll tick
- Respect system settings; no-op safely when unavailable

### Gesture language
- Swipe-back where stack supports it
- Swipe-to-dismiss sheets with velocity
- Swipe actions on list rows only when discoverable and not conflicting with scroll
- Long-press for secondary actions / previews when appropriate

### Accessibility & performance
- Respect **Reduce Motion** (`AccessibilityInfo`)
- Prefer transform/opacity on the UI thread (Reanimated)
- Avoid animating layout thrash on large lists
- Cancel animations on screen blur

---

## 13. UX Laws & Design Psychology

Apply on every screen:

- **Fitts’s Law** — big & close beats tiny & far
- **Hick’s Law** — every extra choice slows people down; cut the menu
- **Doherty Threshold** — under ~400ms or it feels broken
- **Jakob’s Law** — ship patterns people already know
- **Miller’s Law** — chunk information
- **Gestalt** — proximity and alignment over boxes
- **Consistency** — same action → same look & behavior

Clarity beats spectacle.

---

## 14. Performance & Optimization

- Virtualize lists; cap re-renders in rows
- Memoize rows/components only when measured as needed
- Optimize images (size, caching, proper resolution)
- Avoid huge JS bundles; split heavy screens
- Monitor startup time, TTI, and JS thread FPS
- Be careful with inline functions in hot list paths when they cause churn
- Profile before micro-optimizing
- Prefer native driver / UI-thread animations

---

## 15. Accessibility & Quality

- Meaningful `accessibilityLabel` / `accessibilityHint`
- Correct roles (`button`, `header`, `adjustable`, etc.)
- Meet contrast requirements for text/icons
- Hit slop for icon-only controls
- Screen reader order matches visual order
- Forms announce errors
- Support Dynamic Type / font scaling without broken layouts (cap extreme scale if needed, but don’t clip)
- Reduce Motion paths for all custom animations
- Unit + component tests for critical logic; detox/Maestro for critical flows when CI allows
- ESLint, Prettier, strict TypeScript in CI

---

## 16. Styling Isolation (mobile)

There is no CSS Module — isolation still matters.

Rules:

1. Each screen owns `ScreenName.styles.ts` (or colocated `StyleSheet.create`) — **page-specific styles do not live in global theme files**
2. Shared visual values come **only** from design tokens / theme
3. Common components own their internal styles
4. No “mystery meat” global style overrides
5. Prefer theme hooks: `const styles = useStyles()` reading tokens
6. If using NativeWind: still forbid arbitrary off-palette colors; map to tokens
7. Do not duplicate token values as raw numbers across files

Recommended screen folder:

```
screens/Users/
  UsersScreen.tsx
  Users.styles.ts
  components/          # screen-private UI only
  hooks/
  index.ts
```

---

## 17. Versioning, Release & Updates (replaces PWA section)

Mobile shipping ≠ static web hosting.

Requirements:

- Semantic version in `app.json` / `app.config` + native version codes
  - iOS `CFBundleShortVersionString` / `CFBundleVersion`
  - Android `versionName` / `versionCode`
- Build metadata: version, build number, timestamp, git SHA exposed via `appConfig`
- Release channels: development / staging / production
- **OTA updates** (EAS Update or equivalent) for JS-only fixes within policy
- Native binary still required for native module / permission / store changes
- In-app **UpdateBanner** when OTA or store update is available
- Do not force-reload mid-checkout / mid-form; wait for safe point
- Handle update failures gracefully
- Prepare CI/CD: lint → typecheck → tests → build → submit / OTA publish

Store realities to document in the rulebook:

- Permission purpose strings
- Privacy nutrition labels / data safety
- Screenshot / deep-link matrix
- Push notification certificates / FCM

---

## 18. Platform, Device & Permissions

Plan explicitly for:

- iOS & Android design differences (alerts, sharesheets, back button)
- Offline / flaky network
- App backgrounding / foreground refresh
- Biometric unlock (optional product feature) via LocalAuthentication
- Camera / photos / notifications — ask **in context**, with pre-prompt copy
- Deep linking cold-start vs warm-start
- Tablet / foldables if in scope
- Landscape only when product needs it; lock otherwise intentionally

---

## 19. Security & Privacy (mobile-specific)

- Secrets only in secure storage / server
- Jailbreak/root detection only if product risk model needs it
- Obfuscation is not security; still protect tokens and APIs
- Log carefully — no PII/tokens in crash reports
- Certificate pinning optional; document threat model
- Clear session on logout (secure storage + RTK cache reset)

---

## 20. Development Rules

Before implementing:

1. Inspect existing structure and dependencies
2. Read the rulebook docs for the area you touch
3. Propose architecture only when greenfield; otherwise extend
4. Establish tokens, navigation, API, and common components first
5. Validate with a representative screen (e.g. Login + list screen)
6. Extend the same standards everywhere

Do not:

- Rewrite working foundation without cause
- Bypass `baseApi` with ad-hoc `fetch` in screens
- Introduce competing brand colors
- Ship iOS-only or Android-only UI without documented exception
- Add dependencies without architectural justification

---

## 21. Mandatory Project Rulebook & AGENTS.md

After the foundation exists, create a comprehensive rulebook. This is mandatory.

```
docs/
  PROJECT_ARCHITECTURE.md
  UI_DESIGN_GUIDELINES.md
  STYLING_RULES.md              # replaces CSS_STYLING_RULES.md for RN
  DESIGN_TOKENS.md
  COMPONENT_GUIDELINES.md
  API_STANDARDS.md
  STATE_MANAGEMENT.md
  ANIMATION_GUIDELINES.md
  ACCESSIBILITY_GUIDELINES.md
  NAVIGATION_GUIDELINES.md      # mobile addition
  LISTS_AND_PAGINATION.md       # mobile addition
  VERSIONING_AND_RELEASE.md     # store + OTA (replaces PWA doc)
  ENVIRONMENTS.md
  DEVELOPMENT_WORKFLOW.md
```

Also create root **AGENTS.md** that points agents at these docs and lists non-negotiables (tokens, RTK Query, screen isolation, Lucide RN, motion primitives, brand colors, env via `appConfig`).

The rulebook must be detailed enough that a new engineer or AI agent can add a screen without inventing design or architecture.

---

## 22. Interaction Checklist (ship gate)

Before merging UI:

1. Success pulses **inside** the control?
2. Icons morph with blur — not a hard swap?
3. Skeletons hand off without a flash?
4. Primary action big & reachable (Fitts)?
5. Extra choices cut (Hick)?
6. First feedback under ~400ms (Doherty)?
7. Hold-to-confirm used for destructive where needed?
8. Sheets/menus feel origin-aware / springy?
9. Reduce Motion respected?
10. Haptics intentional — not noisy?
11. Safe area + keyboard OK on small phones?
12. List virtualized; pull-to-refresh works?

---

## 23. Final Boilerplate Acceptance Criteria

Do not call the foundation done until:

- App runs on iOS and Android (simulator/device)
- TypeScript + lint pass
- Theme tokens + light/dark work
- Auth gate + tabs + stack navigation work
- RTK Query base API + sample list/detail screens work
- Secure token storage wired
- Skeletons, empty, error, success demonstrated
- Motion primitives exist (Button progress/pulse, SkeletonHandoff, Switch squash, HoldToConfirm, Tabs pill, IconMorph, Search expand)
- Connection status + update banner exist
- Version/build metadata exposed
- OTA or store update path documented/configured
- Rulebook docs + AGENTS.md exist
- Representative screens prove screen-level style isolation

Build the foundation first, validate with Login + one list screen + one detail sheet/stack, then extend.

---

## Final Objective

Ship a React Native application that feels like one product: same tokens, same components, same API discipline, same motion language — adapted for thumbs, haptics, sheets, and store releases.

Every screen should feel like part of the same app. Every interaction should feel intentional. Every network call should go through the same door.

**The architecture must make future development easier, not more complicated. The design system must make consistency automatic — not dependent on individuals remembering the rules.**
