/**
 * Brand + semantic color tokens. Never hardcode hex in screens.
 *
 * Every text role meets WCAG AA (4.5:1) on `background`, `surface` and
 * `surfaceMuted`; `contrast.test.ts` enforces it. Raw coral only reaches ~3.7:1
 * under white text, so fills that carry text use `accentStrong`.
 */

export const brandColors = {
  /** Forest green — chrome, text, primary surfaces */
  main: '#1d4a35',
  /** Warm cream — app field / muted surfaces */
  second: '#eee5d4',
  /** Coral — CTAs, focus, energetic accents */
  loud: '#f2452e',
} as const;

export const lightColors = {
  brand: brandColors,
  background: brandColors.second,
  surface: '#ffffff',
  surfaceMuted: '#e4dcc8',
  text: brandColors.main,
  textSecondary: '#3f5f4c',
  textInverse: '#ffffff',
  onAccent: '#ffffff',
  onDanger: '#ffffff',
  border: '#d6cdb8',
  borderStrong: '#8f8468',
  primary: brandColors.main,
  primaryMuted: '#3d6b52',
  accent: brandColors.loud,
  /** Coral deepened for fills that carry text (CTA labels). */
  accentStrong: '#d6361f',
  danger: '#b52a15',
  /** Soft green wash for active pills / selection */
  selection: 'rgba(29, 74, 53, 0.14)',
  /** Soft coral wash for focus / accent chips */
  accentSoft: 'rgba(242, 69, 46, 0.12)',
  success: brandColors.main,
  successMuted: 'rgba(29, 74, 53, 0.12)',
  warning: '#944208',
  warningMuted: 'rgba(196, 92, 18, 0.14)',
  error: '#b52a15',
  info: brandColors.main,
  muted: '#506457',
  overlay: 'rgba(29, 74, 53, 0.45)',
  scrim: 'rgba(15, 31, 24, 0.55)',
  skeleton: '#e0d7c4',
  skeletonHighlight: '#f5efe3',
  tabInactive: '#506457',
  tabActive: brandColors.main,
  /** Filled identity panels. */
  hero: brandColors.main,
  onHero: brandColors.second,
  onHeroMuted: '#b9cbbf',
} as const;

export type ColorTokens = {
  brand: typeof brandColors;
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textSecondary: string;
  textInverse: string;
  onAccent: string;
  onDanger: string;
  border: string;
  borderStrong: string;
  primary: string;
  primaryMuted: string;
  accent: string;
  accentStrong: string;
  danger: string;
  selection: string;
  accentSoft: string;
  success: string;
  successMuted: string;
  warning: string;
  warningMuted: string;
  error: string;
  info: string;
  muted: string;
  overlay: string;
  scrim: string;
  skeleton: string;
  skeletonHighlight: string;
  tabInactive: string;
  tabActive: string;
  hero: string;
  onHero: string;
  onHeroMuted: string;
};

export const darkColors: ColorTokens = {
  brand: brandColors,
  background: '#0f1f18',
  surface: '#1a3228',
  surfaceMuted: '#243f34',
  text: brandColors.second,
  textSecondary: '#a8c0b2',
  textInverse: brandColors.main,
  onAccent: '#ffffff',
  onDanger: '#ffffff',
  border: '#2f4d3e',
  borderStrong: '#6f9582',
  primary: brandColors.second,
  primaryMuted: '#a8c0b2',
  accent: brandColors.loud,
  accentStrong: '#d6361f',
  danger: '#b52a15',
  selection: 'rgba(238, 229, 212, 0.16)',
  accentSoft: 'rgba(242, 69, 46, 0.18)',
  success: '#4caf7a',
  successMuted: 'rgba(76, 175, 122, 0.16)',
  warning: '#e0a84a',
  warningMuted: 'rgba(224, 168, 74, 0.16)',
  error: '#ff8371',
  info: '#7eb89a',
  muted: '#9bb0a3',
  overlay: 'rgba(0, 0, 0, 0.55)',
  scrim: 'rgba(0, 0, 0, 0.65)',
  skeleton: '#243f34',
  skeletonHighlight: '#2f4d3e',
  tabInactive: '#9bb0a3',
  tabActive: brandColors.second,
  hero: '#1f4435',
  onHero: brandColors.second,
  onHeroMuted: '#b9cbbf',
};
