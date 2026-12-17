# UI Design Guidelines

## Feel

Warm, grounded, **premium SaaS** product UI: cream field (`#eee5d4`), forest green chrome/text (`#1d4a35`), coral CTAs (`#f2452e`). Thumb-friendly, readable, bold where hierarchy needs it. Clean, intuitive, professional — consistent with top-tier modern product design.

## Premium product bar

Ship every screen to this bar (not optional polish):

1. **One composition** — clear title, one support line, one primary action region
2. **Grouped surfaces** — directory lists use inset grouped rows; avoid a stack of floating cards
3. **Token chrome only** — colors, spacing, radii, elevation, typography from `useTheme()`
4. **Motion with purpose** — entrances, press scale, focus rings, sliding selection; never decoration noise
5. **Reduce Motion** — every animation must quiet or disable via `useReduceMotion`
6. **State completeness** — skeleton · empty · error · success with brand-aware visuals
7. **Safe area + floating chrome** — pad scroll content for the floating tab bar
8. **Coral = action** — CTAs, focus, errors; green = chrome/text/selection; cream = field

## Laws (every screen)

1. Hierarchy — one title, one supporting line
2. Fitts — large reachable targets; primary CTA in thumb zone
3. Hick — cut tabs, menus, filter chips
4. Doherty — feedback under ~400ms
5. Jakob — familiar mobile patterns (tabs, stacks, sheets)
6. Gestalt — group with spacing/alignment, not boxes
7. Consistency — same tokens/components/motion
8. Progressive disclosure — details in sheets/stacks
9. State completeness — skeleton / empty / error / success
10. Motion with purpose — springs; Reduce Motion
11. Accessibility — labels, roles, hit slop, contrast
12. Safe area & keyboard — never hide controls
13. One-handed use — destructive actions harder (HoldToConfirm)
14. Platform respect — iOS/Android conventions

## Information architecture

- **People** — A–Z directory by last name, sticky letters, expandable search in `AppChrome`; no count pills or always-on search bars
- **Me** — identity card and the signed-in person's details
- **More** — appearance, about (version, connection, environment), `__DEV__` disclosure, HoldToConfirm logout
- **Auth** — editorial wordmark hero, fields on cream (no floating form card), coral CTA in thumb zone

## Surfaces

- Cream field background; prefer **grouped** hairline inset clusters over floating card stacks
- Reserve elevation (`sm` / `md` / `lg` / `floating`) for interactive islands and the tab pill
- Avoid nested card stacks and glassmorphism
- Use coral for actions and focus — not as a full-screen wash
- `AmbientBackground` (map contour lines, the brand motif): `full` on auth, `soft` inside the Me card; omit elsewhere

## Motion catalog (required patterns)

| Pattern | Where |
| --- | --- |
| `AnimatedEntrance` | Sign-in, empty and error states |
| Press scale + wash | `ListRow`, `Button`, tab items |
| Focus ring / shake | `TextField` |
| Sliding selection | `Tabs`, `FloatingTabBar` |
| Search expand | `SearchField` in `AppChrome` |
| Ambient drift | `AmbientBackground` (off when Reduce Motion) |
| Image fade-in | `CachedImage` |
| Skeleton handoff | Async lists / detail |

## Anti-patterns

- Desktop sidebar IA on phones
- Tiny top-corner primary actions
- Hover-only affordances (use press / focus instead)
- Emoji as decoration
- Random hex / one-off button styles
- Permission prompts on first launch without context
- Animating every scroll or keystroke
- Per-row floating cards for long directories
