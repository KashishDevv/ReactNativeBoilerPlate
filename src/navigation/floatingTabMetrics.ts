/** Shared metrics for the floating bottom tab pill. */

export const FLOATING_TAB_BAR = {
  /** Horizontal icon+label capsule (Aceve / Appetite ≈ 52–58). */
  height: 56,
  /** Gap between home indicator / screen edge and the pill. */
  gap: 10,
  /** Horizontal inset from screen edges. */
  side: 20,
  /** Compact width so 2–3 tabs stay a control, not a strip. */
  maxWidth: 340,
  /** Extra scroll padding below the bar so the last row clears it. */
  contentGap: 20,
  iconSize: 20,
  /** Min width per destination (Material / Fitts). */
  itemMinWidth: 88,
} as const;
