Horizontal tab switcher in three styles. Controlled or uncontrolled.

```jsx
<Tabs variant="underline" defaultValue="foryou" items={[
  {id:"foryou", label:"For You"},
  {id:"following", label:"Following"},
  {id:"local", label:"Local", count:12},
]} onChange={setFeed} />
```

Props: `items` ([{id,label,icon?,count?}]), `value`/`defaultValue`, `onChange`, `variant` (underline/segmented/pill). Underline = primary feed nav; segmented = filters; pill = topic chips.
