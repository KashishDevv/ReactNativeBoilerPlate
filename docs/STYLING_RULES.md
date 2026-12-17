# Styling Rules (React Native)

There is no CSS Module — isolation still matters.

1. Each screen owns `ScreenName.styles.ts` (or colocated `StyleSheet.create` via `createXStyles(theme)`).
2. Shared visual values come **only** from design tokens / `useTheme()`.
3. Common components own their internal styles.
4. No mystery-meat global style overrides.
5. Prefer `const styles = useMemo(() => createStyles(theme), [theme])`.
6. Do not duplicate token values as raw numbers across files.
7. Platform elevation/shadows live in `design-system/tokens/elevation.ts`.

## Recommended screen folder

```
screens/Users/
  UsersScreen.tsx
  Users.styles.ts
  components/   # screen-private only
  hooks/
  index.ts
```
