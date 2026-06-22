Horizontal section separator that mimics the perforated edge of a stamp sheet. Used between major sections, and as a decorative motif.

```jsx
<PerforatedDivider />

<PerforatedDivider label="My Collections" />

<PerforatedDivider
  color="var(--color-forest-1)"
  holeColor="var(--color-base)"
  height={20}
/>
```

Notable props:
- `holeColor` must match the surrounding background color — the holes are rendered as filled circles of that color overlaid on the strip
- `label` centers a small-caps label in the strip — useful as a section header motif
- Use with `color="var(--color-base-deep)"` on a `--color-base` page for the default cream-on-cream effect
