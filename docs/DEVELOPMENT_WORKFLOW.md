# Development Workflow

## Before implementing

1. Inspect existing structure and dependencies
2. Read the relevant `docs/` rulebook page
3. Extend foundation — do not rewrite without cause
4. Prefer tokens, navigation, API, and common components first
5. Validate with Login + list + detail patterns already shipped

## Do not

- Bypass `baseApi`
- Introduce competing brand colors
- Mix navigation libraries
- Add TanStack Query alongside RTK Query
- Add dependencies without architectural justification
- Ship iOS-only or Android-only UI without documenting an exception
- Migrate to Expo

## Scripts

```sh
yarn start
yarn ios
yarn android
yarn lint
yarn typecheck
yarn test
```

After adding native modules: `cd ios && bundle exec pod install`.

## Path alias

Import from `@/...` (Babel `module-resolver` + `tsconfig` paths).
