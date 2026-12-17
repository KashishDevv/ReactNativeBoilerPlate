# Environments

## Modes

`development` | `staging` | `production`

Currently derived from `__DEV__` in `src/config/appConfig.ts`. For multi-flavor builds:

- Android product flavors / iOS schemes
- Inject `API_BASE_URL` / `APP_ENV` via native build config or `react-native-config`
- **Always read through `appConfig`** — never import env in screens

## Secrets

- Do not embed API secrets in the JS bundle
- Tokens only in Keychain
- `.env` files (if added) must stay out of git

## Justification vs Expo

Bare CLI keeps existing native modules and CocoaPods/Gradle workflows. Env is therefore build-flavor driven rather than Expo Constants.
