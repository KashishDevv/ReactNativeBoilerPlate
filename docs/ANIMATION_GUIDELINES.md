# Animation Guidelines

Use Reanimated + Gesture Handler. Tokens in `theme.motion`.

## Required patterns

- Button → progress → optional in-place success pulse
- Skeleton → content handoff (crossfade)
- Switch thumb squash
- HoldToConfirm progress fill (keeps its full duration under Reduce Motion: the hold is a safety step)
- Tabs / FloatingTabBar leading-edge pill glide
- IconMorph crossfade
- SearchField expand
- Press scale/opacity (not desktop magnetic CTAs)
- `AnimatedEntrance` for first-run moments (sign-in, empty and error states), not on every visit to a tab
- TextField focus ring + error shake
- ListRow press wash + chevron nudge
- AmbientBackground slow drift (disabled when Reduce Motion)
- CachedImage fade-in on load

## Haptics

- Light: tab change / toggle (sparingly)
- Medium/success: primary commit
- Warning/error: destructive confirms
- Never on every keystroke/scroll
- Fail soft when unavailable

## Accessibility

- Respect Reduce Motion (`useReduceMotion`)
- Prefer transform/opacity on UI thread
- Cancel / settle animations on blur when costly

## Frequency

The more often an action is used, the *less* it should animate.
