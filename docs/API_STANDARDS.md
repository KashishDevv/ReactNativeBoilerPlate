# API Standards

## Rules

- Single RTK Query `baseApi` (`src/services/api/baseApi.ts`)
- Shared `baseQueryWithReauth` — token from Keychain, normalized errors, single-flight refresh
- Base URL from `appConfig.apiBaseUrl`
- Feature endpoints under `src/features/<domain>/`
- Validate every response with a Zod `responseSchema` (`src/types/`). Schemas list only the fields the UI shows and strip the rest; pass `select` so sensitive fields are never requested
- No ad-hoc axios/fetch in screens

## Errors

Normalize to `{ status, message }` for 401 / 403 / 404 / 422 / 429 / 5xx / NETWORK / TIMEOUT / PARSE. In screens, read errors with `toApiError(error)` and show its `message`. Log technical detail through `src/services/logger.ts` only.

## Auth

- Access + refresh tokens in Keychain
- On logout: clear Keychain + `baseApi.util.resetApiState()`
- Sign-in, refresh and profile use `/auth/login`, `/auth/refresh`, `/auth/me` (`src/features/auth/authApi.ts`)
- Public endpoints set `extraOptions: { skipAuth: true }`
- A 401 triggers one shared refresh, then a retry. A *rejected* refresh ends the session (`sessionListener.ts`); a refresh that can't reach the server keeps it
- Tokens never enter Redux

## Connectivity

- `src/services/connectivity.ts` owns the one NetInfo subscription: it drives `ui.isOffline` and refetches active queries on reconnect
- Screens still show ErrorState/retry — online ≠ API healthy
