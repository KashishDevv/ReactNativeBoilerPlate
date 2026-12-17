# Versioning & Release (Bare RN CLI)

## Versions

- JS/`package.json` version + native:
  - iOS `CFBundleShortVersionString` / `CFBundleVersion`
  - Android `versionName` / `versionCode`
- Expose via `appConfig.build` (`react-native-device-info`)

## Channels

`development` | `staging` | `production` — see `ENVIRONMENTS.md`.

## OTA

This project does **not** use EAS Update. Recommended path:

1. Wire Microsoft CodePush (or equivalent) when product needs JS OTA
2. Toggle `appConfig.featureFlags.otaUpdates` and `appConfig.ota.updateAvailable`
3. `UpdateBanner` prompts restart at a safe point (never mid-form)
4. Native binary still required for native modules / permissions / store metadata

## CI suggestion

lint → typecheck → tests → assemble → submit / OTA publish

## Store checklist

- Permission purpose strings
- Privacy nutrition labels / data safety
- Screenshot / deep-link matrix
- Push certificates / FCM when used
