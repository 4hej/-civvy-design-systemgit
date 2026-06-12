User/organization avatar with gradient-initials fallback, optional activity ring and verify badge.

```jsx
<Avatar src={user.photo} name="River Solis" size="lg" ring="brand" verified />
<Avatar name="Oakland Food Bank" size="md" verified="org" />
```

Props: `src`, `name` (for initials), `size` (xs–xl), `ring` ("none"/"brand"/"quiet"), `verified` (true / "org"). Ring = fresh civic activity; amber check = organization.
