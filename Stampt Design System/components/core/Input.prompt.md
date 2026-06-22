Text field for Stampt forms — collection naming, stamp captioning, search. Minimal, paper-form aesthetic.

```jsx
<Input
  label="Collection Name"
  placeholder="e.g. Kyoto, November"
  hint="Give your collection a location or theme."
/>

<Input
  label="Caption"
  value={caption}
  onChange={e => setCaption(e.target.value)}
  error="Caption must be under 80 characters."
/>
```

Notable props:
- `error` replaces `hint` and colors the border and label terracotta
- Border thickens to ink-black on focus
- `disabled` renders semi-transparent with `not-allowed` cursor
