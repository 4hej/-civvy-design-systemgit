Icon-only button for feed actions and toolbars; always pass a `label` for accessibility.

```jsx
<IconButton label="Like" active={liked} onClick={toggle}><HeartIcon /></IconButton>
<IconButton label="Share" solid round><ShareIcon /></IconButton>
```

Props: `size` (sm/md/lg), `solid`, `round`, `active` (brand-tinted toggle state), `label` (required).
Use `active` for like/save toggles. Press state shrinks to 0.9.
