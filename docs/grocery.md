# Grocery

Source: [`src/lib/honzo/grocery.ts`](../src/lib/honzo/grocery.ts). Screen: [`src/routes/groceries.tsx`](../src/routes/groceries.tsx).

The list is parsed on the device. It is not stored. Split on newlines, commas, and semicolons. Matching is a small dictionary of produce and pantry words (spinach, berries, oats, lentils, ginger, yogurt, and so on), not a grocery taxonomy of every brand.

## Aims

| Id | Label | What it is for |
|---|---|---|
| `round` | Round the cart | Fill missing leaves, fruit, pulses, alliums |
| `joints` | Stiff joints | Food beside arthritis care. No joint tincture |
| `glucose` | Blood sugar | Fiber beside diabetes care. No glucose tincture |
| `gout` | Gout | Tart cherry, yogurt, vegetables, water. No gout tincture |
| `pressure` | Blood pressure | Unsalted plants. No pressure tincture. No licorice |
| `stomach` | Heavy meals | Ginger, mint, cumin, a savory lassi. Ginger tincture is named, not dosed |
| `evening` | Evening | Chamomile or lemon balm, a small oat shake, no caffeine |
| `throat` | Scratchy throat | Ginger, lemon, honey, broth. No icy shake. No throat tincture |

Each aim returns five pieces: cart, shake, tea, food, tincture. The tincture piece is usually an explanation of why there is no bottle.

## Flags, not bans

- **Gout.** Beer, sugary drinks, organ meats, anchovies, and sardines are called out. Ordinary vegetables are not treated as the problem.
- **Blood sugar.** Soda, juice, and sweets are the usual first swap. The shake stays unsweetened. Cinnamon capsules are refused.
- **Blood pressure.** Salty packaged foods are named. Warfarin users are told to keep vitamin K foods consistent and ask the prescriber before a sudden spinach habit.
- **Evening.** Coffee and energy drinks are noted because they will beat chamomile.

Items that trigger a flag are not also listed as “unrecognized.”

## Linking from search

`lookup.ts` redirects disease language to `/groceries` with an aim:

- arthritis, osteoarthritis, rheumatoid, stiff joints, joint pain → `joints`
- diabetes, blood sugar, A1C, insulin resistance → `glucose`
- gout, uric acid → `gout`
- blood pressure, hypertension → `pressure`

Hay fever is rewritten to “sniffles” before the fever rule runs, so a seasonal sniffle can still reach the stuffy-nose teas.
