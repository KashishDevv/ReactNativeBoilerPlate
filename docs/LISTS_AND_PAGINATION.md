# Lists & Pagination

## Defaults

- Vertical lists / cards — not desktop tables
- Pull-to-refresh on primary list screens
- Page size **25** default; allowed **25 / 50 / 100** (max 100)
- Infinite scroll via shared `useListPagination` + RTK Query `skip`/`limit`
- Search: expandable field; `useListPagination` debounces it and resets the page with it
- A failed page keeps loaded rows and shows a retry in the footer
- Virtualize with FlashList; stable `keyExtractor`

## Do not

- Unvirtualized `ScrollView` maps of large datasets
- Invent per-screen paging helpers when `useListPagination` works
