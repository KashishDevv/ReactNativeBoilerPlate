# React Native Boilerplate

Production-grade **bare React Native CLI** foundation: design tokens, RTK Query, auth-gated tabs, motion primitives, and a mandatory engineering rulebook.

> This project intentionally stays on **bare React Native CLI** (not Expo). See `AGENTS.md` and `docs/`.

## Features

- TypeScript strict + path alias `@/*`
- Design system (brand tokens, light/dark/system)
- Redux Toolkit + RTK Query (`baseApi`, Keychain auth)
- React Navigation 7 — auth stack + bottom tabs + detail stack
- Common UI kit with motion (Button pulse, Skeleton handoff, Switch squash, HoldToConfirm, Tabs pill, IconMorph, Search expand)
- FlashList users directory (pull-to-refresh, pagination, search)
- Connection status + UpdateBanner stub
- NetInfo, haptics, Zod validation
- Docs rulebook + `AGENTS.md`

## Prerequisites

- Node.js `^22.13.0 || ^24.3.0 || >=26.0.0`
- Xcode / CocoaPods (iOS), Android Studio / JDK (Android)

## Setup

```sh
yarn install
bundle install
cd ios && bundle exec pod install && cd ..
```

After installing native deps (`react-native-keychain`, `react-native-haptic-feedback`, FlashList), re-run pod install.

## Run

```sh
yarn start
yarn ios      # or yarn android
yarn lint
yarn typecheck
yarn test
```

## Project structure

```
src/
  app/                 # providers, store
  screens/             # Login, Users, UserDetail, Settings
  features/            # auth, ui, users API
  components/common/   # UI kit
  components/icons/    # Lucide wrappers
  layouts/
  design-system/
  services/api/
  hooks/
  constants/
  config/appConfig.ts
  types/
  assets/
docs/                  # engineering rulebook
AGENTS.md
```

## Demo flow

1. **Login** — real DummyJSON sign-in; in development, tap “Fill in the demo account” (`emilys` / `emilyspass`). Tokens are stored in Keychain
2. **People** — DummyJSON users list with search, refresh, infinite scroll
3. **Profile** — user detail stack
4. **Settings** — theme mode, version meta, hold-to-sign-out

## Rulebook

Start with [`AGENTS.md`](./AGENTS.md). Full standards live in [`docs/`](./docs/).

## License

Private and proprietary.
