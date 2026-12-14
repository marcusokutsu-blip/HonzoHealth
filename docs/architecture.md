# Architecture

HonzoHealth is a static catalog. Lookup refuses or redirects before it scores. Care is its own form: salt water, heat, cool running water, P6 pressure, voice rest.

```
search text ── lookup.ts ── urgent | held | redirect | hit | miss
                              │
                              ├── concerns.ts + remedies.ts + remedies-more.ts
                              └── redirect ── grocery aim

grocery text + aim ── grocery.ts ── cart, shake, tea, food, tincture
```

Fever with a stiff neck is urgent. Fever alone, urinary burning, yeast, pink eye, ear oil, apnea, cancer, COVID, detox, and weight-loss shots are holds. Arthritis, diabetes, gout, and blood pressure redirect to grocery. A diabetic or numb foot is a hold, and that rule sits above the diabetes redirect.

Search returns up to three discomforts. The home page groups them. Pattern text on a card is a sorting habit, not a diagnosis.

## Files

| Path | Role |
|---|---|
| `src/lib/honzo/types.ts` | Tradition, form, herb, remedy, concern, lookup, and grocery aim types |
| `src/lib/honzo/traditions.ts` | Eight tradition records. Unknown ids throw |
| `src/lib/honzo/concerns.ts` | Discomforts, aliases, and the “not for” line |
| `src/lib/honzo/herbs.ts` | Pantry monographs |
| `src/lib/honzo/remedies.ts` | Preparations. `catalogIntegrity()` checks herb and concern ids |
| `src/lib/honzo/forms.ts` | Labels and the filter chips (tea, food, shake, tincture, topical) |
| `src/lib/honzo/lookup.ts` | Safety rules, then scoring |
| `src/lib/honzo/grocery.ts` | List parser and the eight aims |
| `src/routes/index.tsx` | Discomfort search |
| `src/routes/groceries.tsx` | Grocery list |
| `src/routes/herbs.tsx` | Pantry index, filterable by tradition |
| `src/routes/herbs.$id.tsx` | One plant or food |
| `src/routes/remedies.$id.tsx` | One preparation |
| `src/routes/about.tsx` | The boundaries page inside the app |
| `src/components/honzo/shell.tsx` | Wordmark, nav, disclaimer |
| `src/components/honzo/mark.tsx` | Drop mark |
| `public/favicon.svg` | Same drop, readable small |
| `public/og.jpg` | Share card |
| `src/lib/og/site.json` | Card metadata. Custom card, no game type |

## Screens

**Discomfort** reads `q` and `form` from the address when they are set. Empty search shows the three form cards and the discomfort chips.

**Grocery** keeps the list in component state. Only the aim is allowed into the address, and the default aim (`round`) is omitted. That is deliberate: a grocery list is health-adjacent and should not become a shared URL.

**Herb and remedy pages** are static routes over the catalog. A missing id says so and links back.

## What is not in this repository

The live app runs on TanStack Start with a host shell: auth gates, preview bridge, environment plugin, and deploy config. Those files are not HonzoHealth. Routes here import `@/` paths that exist only in that host. This folder is the product library and its screens, documented so the catalog can be read without booting the host.

## Design

Dark navy field (`#070b14`), gold titles (`#d4b06a`), cyan labels (`#49c8ff`). Display type is Cormorant Garamond. Body type is Outfit. The drop mark is a geometric water drop with a gate, not a cross and not a medical symbol.

## Checks worth keeping

- Search “diabetes”, “arthritis”, and “gout” and confirm each opens a grocery aim rather than a tea.
- Search “sore throat” and confirm ginger-honey-lemon, the sage gargle, and no tincture.
- Paste `chicken, rice, soda, yogurt` with the gout aim. Cherries should be suggested, soda should be flagged, and the tincture section should refuse a bottle.
- Search “chest pain” and “pregnancy” and confirm the catalog stops.
