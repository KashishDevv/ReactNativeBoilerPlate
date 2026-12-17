# Design Tokens

Source: `src/design-system/tokens/` + typography + themes.

## Brand

| Role | Hex | Use |
| --- | --- | --- |
| Main | `#1d4a35` | Text, chrome, selection, success |
| Second | `#eee5d4` | App background / cream field |
| Loud | `#f2452e` | Focus, icons, energetic accents |

White text on Loud is only 3.7:1, so fills that carry text use `accentStrong` (`#d6361f`, 4.8:1) and error text uses `error`. `contrast.test.ts` enforces WCAG AA for every text role in both themes.

No fixed 60/30/10 split — use Main and Loud boldly where hierarchy needs it; Second is the field everything sits on.

## Categories

- Colors (brand + semantic)
- Typography: Fraunces for titles and names, Nunito Sans for everything else. Weight comes from the font *file* (`fontFamilies`), so never set `fontWeight`
- Spacing (4pt grid)
- Radii
- Touch targets (44 iOS / 48 Android min)
- Elevation (`none` / `sm` / `md` / `lg` / `floating`)
- Motion (durations, springs, stagger, entrance offset, ambient)
- Z-index (banner, sheet, modal, toast)

## Theme modes

`light` | `dark` | `system` — persisted in Redux `ui.themeMode`. Consume via `useTheme()` / `useThemeMode()`.

Never hardcode hex or spacing in screens.
