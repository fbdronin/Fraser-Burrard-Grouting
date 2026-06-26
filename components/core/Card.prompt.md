**Card** — structural surface for grouped content: service summaries, project case cards, stat panels. White surface, tight 6px corners, cool shadow.

```jsx
<Card eyebrow="// Service" title="Sewer & Storm Mains" accentBar="top" interactive>
  <p>Polyurethane injection for active infiltration in mains 762mm ID and up.</p>
</Card>
```

Props: `eyebrow`, `title`, `accentBar` (none/top/left — yellow), `elevation` (none→lg), `padding` (sm/md/lg), `interactive` (hover lift), `footer`. Reserve the yellow `accentBar` for the lead card in a set, not every card.
