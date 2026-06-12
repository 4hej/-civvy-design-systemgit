Surface container for grouped content. Use `padding="none"` when it wraps full-bleed media (feed posts).

```jsx
<Card elevation="raised" padding="lg">…</Card>
<Card padding="none" interactive>{/* post with image */}</Card>
```

Props: `elevation` (outline/raised/flat), `padding` (none/sm/md/lg), `interactive`, `as`. Radius is 16px (--radius-lg); interactive cards lift 2px on hover.
