# HonzoHealth

Makami household field guide. Food-therapy patterns — wind-cold, dryness, damp, heat on the skin — kept inside first aid and kitchen scale. **Not a clinic, not a TCM prescription, and not a substitute for emergency care.**

HonzoHealth does not diagnose, treat, or dose disease. Arthritis, diabetes, gout, and blood pressure go to the grocery page as food beside clinical care. Fever, urinary burning, cancer, COVID, detoxes, and vinegar shots for weight stop the catalog. Tinctures are named without a drop count. Pregnancy, nursing, and infants are out of scope. Nothing in the library goes in the ear canal or the eye.

| | |
|---|---|
| Catalog | 59 pantry entries, 110 preparations, 48 discomforts, 8 traditions |
| Forms | Tea, food, shake, cooler, steam, gargle, bath, compress, care, undosed tincture |
| Storage | None. Lists and searches are not saved to an account |
| License | MIT |

## Start here

- [What it will not do](docs/boundaries.md)
- [Catalog](docs/catalog.md)
- [Grocery lists](docs/grocery.md)
- [How the code is laid out](docs/architecture.md)

## What you can ask it

**Discomfort.** A scratchy throat, a twisted ankle, a cold sore, a heavy morning after alcohol. The answer is a preparation or a care step, the tradition or the first-aid source, and the limit.

**Grocery.** Paste what is already in the cart. Pick an aim. For joints, blood sugar, gout, and blood pressure the tincture line is a refusal.

## Patterns, reigned in

A pattern is a label for the cup, not a diagnosis.

| Word | What it is allowed to mean |
|---|---|
| Wind-cold | An early stuffy nose, no fever |
| Dryness | A raw throat, a dry cough, cracked skin |
| Damp or food stagnation | A heavy or gassy meal |
| Heat on the skin | Sunburn, a bite, a small kitchen burn after cool water |
| Evening quiet | A wired night, not a sleep disorder |

P6 wrist pressure for nausea stays, because trials exist. Ear candles, oil in the ear, eye drops from the kitchen, oral arnica, and swallowed tea tree do not.

## Repository layout

```
docs/                  boundaries, catalog, grocery, architecture
src/lib/honzo/         the catalog and the lookup rules
src/routes/            discomfort, grocery, herb, and preparation screens
src/components/honzo/  wordmark and page shell
public/                favicon and share card
```

These files are the product library. They are written for a TanStack Start host. This repository does not include that host, `node_modules`, or deploy secrets.

## Credit

Makami. HonzoHealth is the household guide. It is not a pharmacology engine and it does not write TCM formulas.

## License

MIT. See [LICENSE](LICENSE). The medical limit is not waived by the license.
