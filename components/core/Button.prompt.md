**Button** — the primary action control; use for any clickable command (Request a quote, Submit, Learn more). `accent` (safety yellow) is the highest-emphasis CTA; reserve it for the single most important action on a view.

```jsx
<Button variant="accent" size="lg" icon={<i data-lucide="phone" />}>
  Request a site assessment
</Button>
<Button variant="secondary">View services</Button>
<Button variant="ghost" iconRight icon={<i data-lucide="arrow-right" />}>Read more</Button>
```

Variants: `primary` (navy, default), `accent` (yellow, top CTA), `secondary` (outline), `ghost` (text), `danger`. Sizes: `sm` / `md` / `lg`. Props: `icon`, `iconRight`, `fullWidth`, `disabled`.
