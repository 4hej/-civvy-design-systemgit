Binary toggle for settings. On = terracotta track, thumb springs across.

```jsx
<Switch label="Private account" checked={priv} onChange={e=>setPriv(e.target.checked)} />
```

Props: `checked` / `defaultChecked`, `onChange`, `label`, `disabled`. Use for instantly-applied settings, not form submissions.
