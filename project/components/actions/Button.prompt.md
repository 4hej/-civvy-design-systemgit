Solid terracotta action button; reach for `gradient` on commitment moments (Pledge / Join / Sign) and `pill` for social affordances like Follow.

```jsx
<Button variant="gradient" size="lg" pill>Pledge support</Button>
<Button variant="secondary" iconLeft={<LucideIcon name="share" />}>Share</Button>
<Button variant="ghost" size="sm">Skip</Button>
```

Variants: `primary` (default), `secondary`, `ghost`, `danger`, `gradient`.
Sizes: `sm` (32px), `md` (40px), `lg` (48px). Props: `pill`, `fullWidth`, `iconLeft`, `iconRight`, `disabled`, `as="a"`.
Use exactly one primary/gradient button per view. Press state shrinks to 0.97; gradient adds a brand glow on hover.
