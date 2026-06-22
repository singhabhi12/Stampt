Primary interactive control for Stampt — press animates with a 3px translateY "stamp" drop, releasing snaps back.

```jsx
<Button variant="primary" size="md" onClick={handleCreate}>
  Create Stamp
</Button>

<Button variant="secondary">View Collection</Button>
<Button variant="ghost">Cancel</Button>

/* Ink-family variants for category actions */
<Button variant="forest">Botanical</Button>
<Button variant="terra">Architecture</Button>
```

Notable variants/props:
- `primary` — near-black fill, raised 3px shadow, snap-down on press
- `secondary` — outlined, no shadow, slight fill on hover
- `ghost` — no border, for tertiary/navigation actions; mixed case (not uppercase)
- `forest | terra | indigo | sepia` — ink-family colored fills for category actions
- `fullWidth` — fills container, good for mobile bottom-sheet CTAs
- `size="lg"` — for onboarding hero CTAs; `size="sm"` for dense UIs
