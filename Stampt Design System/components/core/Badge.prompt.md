Small category label for stamp collections and status indicators. Rendered in uppercase with stamp-style wide tracking.

```jsx
<Badge label="Botanical" variant="forest" />
<Badge label="Architecture" variant="terra" />
<Badge label="Coastal" variant="indigo" />
<Badge label="Portraits" variant="sepia" />
<Badge label="24 stamps" variant="default" />
<Badge label="New" variant="ink" dot />
```

Notable variants/props:
- `variant` maps to the four ink families (forest, terra, indigo, sepia) plus `default` (muted) and `ink` (filled dark)
- `dot` adds a small circular indicator — use for "New" or status badges
- `size="sm"` for inline use within cards; `size="lg"` for filter tabs
