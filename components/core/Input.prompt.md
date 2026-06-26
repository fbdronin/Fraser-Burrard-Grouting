**Input** — labelled text field for contact / quote-request forms.

```jsx
<Input label="Email address" type="email" required hint="We reply within one business day." />
<Input label="Site location" icon={<i data-lucide="map-pin" />} placeholder="City / address" />
<Input label="Phone" error="Enter a valid number" />
```

Props: `label`, `hint`, `error` (red state), `required`, `icon`, plus all native input attrs. Pairs with `Button` for forms.
