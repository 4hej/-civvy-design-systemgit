Single-line text field with label, icons, help/error text. Wraps a native input.

```jsx
<Input label="Email" type="email" placeholder="you@civvy.org" iconLeft={<MailIcon/>} required />
<Input label="Handle" invalid errorText="That handle is taken" defaultValue="@river" />
```

Props: `label`, `size` (sm/md/lg), `iconLeft`, `iconRight`, `invalid`, `required`, `helpText`, `errorText`. Focus shows a slate ring; invalid shows a red ring.
