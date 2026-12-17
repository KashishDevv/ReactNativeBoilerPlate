# State Management

## Layers

| Layer | Tool | Examples |
| --- | --- | --- |
| Server/cache | RTK Query | users list/detail |
| Shared app | Redux slices | auth session flags, theme, offline, toast |
| Ephemeral UI | `useState` | sheet open, field focus |
| Secrets | Keychain | access/refresh tokens |

## Rules

- Do not duplicate server entities in slices “just in case”
- Persist only the fields in `PERSISTED_KEYS` (`src/app/store.ts`): session flag, email, theme. Transient state (offline, toast, request status) must not survive a restart
- Typed hooks: `useAppDispatch` / `useAppSelector`
- Optimistic updates only with rollback
