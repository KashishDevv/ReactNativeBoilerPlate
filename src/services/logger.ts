/**
 * Single funnel for technical errors. Wire a crash reporter in `report`.
 * Only the scope, error name and message leave this function — never payloads,
 * headers, or tokens.
 */
function report(scope: string, error: unknown): void {
  if (__DEV__) {
    const detail =
      error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown error';
    console.warn(`[${scope}] ${detail}`);
  }
}

export const logger = { error: report };
