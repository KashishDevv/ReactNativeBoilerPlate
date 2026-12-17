# Project Architecture

## Stack

- **Bare React Native CLI** (not Expo) with TypeScript strict
- React Navigation 7 (native stack + bottom tabs)
- Redux Toolkit + RTK Query
- Reanimated + Gesture Handler
- FlashList, Zod, Keychain, NetInfo, haptic feedback

## Layout

```
src/
  app/              # AppProviders, store
  screens/          # route-level screens + colocated styles
  features/         # domain slices + RTK Query APIs
  components/
    common/         # shared UI kit
    icons/          # Lucide wrappers
  layouts/          # SafeAreaScreen, AuthShell
  design-system/    # tokens, themes, typography
  services/api/     # baseApi, baseQuery, errors
  hooks/
  constants/
  config/           # appConfig
  types/
  utils/
  assets/
  native-modules/   # optional Turbo Module bridge (not design-system core)
```

## Boundaries

- **Screens** compose features + common components; keep business logic in hooks/features.
- **Features** own domain state and API endpoints.
- **Services** own cross-cutting API/auth/storage.
- **Design system** owns visual tokens only — never screen-specific styles.
- Prefer extending `components/common` over one-offs.

## Entry

- `index.js` → `App.tsx` → `AppProviders` → `RootNavigator`
- Path alias: `@/*` → `src/*`

## Error boundaries

Add React error boundaries at app and stack edges when shipping production flows; keep screens free of silent catch-all that hides failures.
