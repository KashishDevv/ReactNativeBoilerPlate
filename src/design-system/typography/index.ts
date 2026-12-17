/**
 * Each weight is its own static file whose name equals its PostScript name, so
 * one `fontFamily` resolves on iOS (PostScript) and Android (file name).
 * Never pair these with `fontWeight` — Android would synthesize extra bold.
 */
export const fontFamilies = {
  /** Fraunces — titles and people's names. */
  display: 'Fraunces-SemiBold',
  regular: 'NunitoSans-Regular',
  semibold: 'NunitoSans-SemiBold',
  bold: 'NunitoSans-Bold',
} as const;

export const typography = {
  display: {
    fontFamily: fontFamilies.display,
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: -0.6,
  },
  h1: {
    fontFamily: fontFamilies.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  h2: {
    fontFamily: fontFamilies.display,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  h3: {
    fontFamily: fontFamilies.bold,
    fontSize: 17,
    lineHeight: 22,
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyStrong: {
    fontFamily: fontFamilies.semibold,
    fontSize: 16,
    lineHeight: 22,
  },
  caption: {
    fontFamily: fontFamilies.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  label: {
    fontFamily: fontFamilies.bold,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  button: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
} as const;

export type TypographyVariant = keyof typeof typography;
