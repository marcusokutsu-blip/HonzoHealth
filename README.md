# HonzoHealth

Makami household field guide. Teas, food, shakes, steams, and a few tinctures for ordinary discomfort. **Not a clinic, not a pharmacy, and not a substitute for emergency care or a prescription.**

HonzoHealth does not diagnose, treat, or dose disease. Arthritis, diabetes, gout, and blood pressure are sent to the grocery page as food beside clinical care. Tinctures are named without a drop count. Pregnancy, nursing, and infants are out of scope.

| | |
|---|---|
| Catalog | 39 pantry entries, 41 preparations, 16 discomforts, 8 traditions |
| Forms | Tea, food, shake, cooler, steam, gargle, bath, compress, tincture |
| Storage | None. Lists and searches are not saved to an account |
| License | MIT |

## Start here

- [What it will not do](docs/boundaries.md)
- [Catalog: discomforts, herbs, preparations](docs/catalog.md)
- [Grocery lists](docs/grocery.md)
- [How the code is laid out](docs/architecture.md)

## What you can ask it

**Discomfort.** A scratchy throat, a heavy meal, a restless evening, or the name of a plant. The answer is a kitchen preparation with the tradition it comes from, the compounds that explain the taste, and the limits.

**Grocery.** Paste what is already in the cart. Pick an aim. HonzoHealth suggests what to add, then a shake, a tea, a plate, and a tincture line. For joints, blood sugar, gout, and blood pressure that last line is a refusal.

## Traditions in the library

East Asian kitchen, Ayurvedic kitchen, Unani household, European folk kitchen, Latin American household, African and diasporic kitchen, Southeast Asian kitchen, and a shared pantry for foods that are not owned by one tradition.

Family-held, ceremonial, and practitioner formulas stay with the people who keep them. This library only carries preparations that are already widely published as food and home kitchen practice.

## Repository layout

```
docs/                  boundaries, catalog, grocery, architecture
src/lib/honzo/         the catalog and the lookup rules
src/routes/            discomfort, grocery, herb, and preparation screens
src/components/honzo/  wordmark and page shell
public/                favicon and share card
```

These files are the HonzoHealth product. They are written for a TanStack Start host (`@/` imports, router plugin). This repository does not include that host, `node_modules`, or deploy secrets. Drop `src/lib/honzo` into the app if you are patching the catalog. Read the docs if you only need the library.

## Credit

Makami. HonzoHealth is a field guide, not HonzoLab.AI the pharmacology engine. Do not treat the two as the same system.

## License

MIT. See [LICENSE](LICENSE). The medical disclaimer is not waived by the license. You may reuse the code. You may not present this catalog as medical advice.

Author: Marcus Scott Okutsu · Independent researcher · Fresno, California
