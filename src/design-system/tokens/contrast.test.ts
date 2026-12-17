import { darkColors, lightColors, type ColorTokens } from './colors';

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const themes: [string, ColorTokens][] = [
  ['light', lightColors],
  ['dark', darkColors],
];

describe.each(themes)('%s theme contrast (WCAG AA)', (_name, c) => {
  const pairs: [string, string, string][] = [
    ...(['text', 'textSecondary', 'muted', 'error', 'warning'] as const).flatMap(
      fg =>
        (['background', 'surface', 'surfaceMuted'] as const).map(
          bg => [`${fg} on ${bg}`, c[fg], c[bg]] as [string, string, string],
        ),
    ),
    ['onAccent on accentStrong', c.onAccent, c.accentStrong],
    ['onDanger on danger', c.onDanger, c.danger],
    ['textInverse on primary', c.textInverse, c.primary],
    ['onHero on hero', c.onHero, c.hero],
    ['onHeroMuted on hero', c.onHeroMuted, c.hero],
    ['tabInactive on surface', c.tabInactive, c.surface],
  ];

  it.each(pairs)('%s', (_label, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
