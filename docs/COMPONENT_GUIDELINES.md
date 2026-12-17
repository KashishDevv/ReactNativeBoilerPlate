# Component Guidelines

Kit lives in `src/components/common/`. Icons via `src/components/icons` only.

## Required primitives

- Button (press → progress; `confirmSuccess` adds the success pulse), IconButton
- Text / Heading
- TextField, Switch (squash), Tabs (pill glide)
- Surface / Card (only when needed)
- ListRow, InfoSection / InfoRow (label–value groups), Avatar, Badge, Divider
- SearchField (expand)
- ConfirmSheet, HoldToConfirm
- Toast, ConnectionStatus, UpdateBanner
- EmptyState, ErrorState, Skeleton, SkeletonHandoff
- IconMorph, PullToRefresh, CachedImage, AppChrome (ScreenHeader alias)
- Layout: SafeAreaScreen, AuthShell

## Rules

- Variants are unions (`primary | secondary | ghost | danger`)
- Evaluate existing components before creating new ones
- Loading / empty / error / success use shared primitives
- Accessibility labels on interactive controls
- Hit slop on icon-only buttons
