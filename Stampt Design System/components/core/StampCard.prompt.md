Core display card for a single generated stamp. Shows the stamp art, label, series, denomination, and perforated edges via CSS mask.

```jsx
<StampCard
  inkColor="var(--color-forest-1)"
  label="Ginkgo"
  series="Botanical Archive 01"
  denomination="28"
  country="STAMPT"
  date="2026"
  onClick={() => openStamp(id)}
>
  <img src={stamp.imageUrl} alt={stamp.label} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
</StampCard>
```

Notable variants/props:
- `inkColor` — drives ALL color on the stamp (label, meta, border tints). Pass any `--color-*` token.
- `children` — the stamp artwork. If omitted, a placeholder renders (useful in loading states).
- `onClick` — adds hover lift + drop-shadow animation
- `width` — default 220px; use 160px in grids, 280px for hero/featured
- Perforation holes are pure CSS mask — they show the actual page background through them, so the card works on any surface color
