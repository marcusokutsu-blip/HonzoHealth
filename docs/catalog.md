# Catalog

Source of truth: [`src/lib/honzo`](../src/lib/honzo). If this page and the TypeScript disagree, the TypeScript wins.

The library now holds **48 discomforts** and **110 preparations**. The table further down is the original core. The expansion — salt gargle, oral rehydration, cool running water, P6 wrist pressure, tick removal, diluted tea tree, and the refusals — lives in [`remedies-more.ts`](../src/lib/honzo/remedies-more.ts) and [`herbs-more.ts`](../src/lib/honzo/herbs-more.ts).

New discomforts include loose stool, hiccups, the morning after alcohol, canker sores, toothache until the dentist, stale breath, chapped lips, sunburn, a small kitchen burn, insect bites, cold sores, styes, tired eyes, ear discomfort from the outside only, nosebleed, bruises, mild twists, ordinary low back, stiff neck, muscle cramps, hemorrhoid comfort, athlete's foot, flaky scalp, spotty skin, cracked heels, poison ivy, tired feet, simple snoring, premenstrual bloating, post-nasal drip, thirst, and a thrown-off clock.

Each new preparation carries a pattern line. That line is a sorting habit. It is not a diagnosis.

## Discomforts

Sixteen ordinary discomforts. Each one carries a “not for” line so a kitchen cup is not stretched into a diagnosis.

| Id | Name |
|---|---|
| `sore-throat` | Scratchy throat |
| `tickly-cough` | Tickly cough |
| `stuffy-nose` | Stuffy nose |
| `queasy` | Queasy stomach |
| `bloating` | Bloating and gas |
| `heartburn` | Heartburn |
| `period-cramps` | Period cramps |
| `low-appetite` | Flat appetite |
| `restless-evening` | Restless evening |
| `keyed-up` | Keyed up |
| `tension-head` | Tension head |
| `sore-muscles` | Sore muscles |
| `overheated` | Feeling overheated |
| `sluggish` | Occasional sluggishness |
| `dry-skin` | Dry, itchy skin |
| `small-scrape` | Small clean scrape |

Lookup lives in [`lookup.ts`](../src/lib/honzo/lookup.ts). It normalizes the query, refuses emergencies first, redirects chronic disease, then scores alias phrases. A single vague word with no herb match returns “be more specific.”

## Preparations

Forty-one preparations in [`remedies.ts`](../src/lib/honzo/remedies.ts). Each record has a tradition, a form, kitchen steps, the plants with amounts, cautions, and a note on where the habit comes from.

| Preparation | Form | Tradition |
|---|---|---|
| Ginger, lemon, and honey sip | tea | Shared pantry |
| Sage gargle | gargle | European |
| Cold marshmallow infusion | tea | European |
| Chrysanthemum cooling cup | tea | East Asian |
| Ginger and scallion broth | food | East Asian |
| Thyme steam | steam | European |
| Tulsi and ginger tea | tea | Ayurveda |
| Garlic ginger broth | food | Shared pantry |
| Dried nettle cup | tea | European |
| Plain ginger tea | tea | Shared pantry |
| Spearmint tea | tea | Latin American |
| Ginger berry shake | shake | Shared pantry |
| Cumin, coriander, and fennel water | tea | Ayurveda |
| Peppermint after meals | tea | European |
| Cardamom and fennel cup | tea | Unani |
| Ajwain pinch | tea | Ayurveda |
| Mint cumin lassi | shake | Ayurveda |
| Chamomile cup | tea | European |
| Lemon balm cup | tea | European |
| Linden evening tea | tea | European |
| Evening oat shake | shake | Shared pantry |
| Cool peppermint cloth | compress | European |
| Rosemary bowl | steam | European |
| Thyme honey | food | European |
| Strained mullein tea | tea | European |
| Warm ginger compress | compress | East Asian |
| Kitchen turmeric milk | food | Ayurveda |
| Golden fruit shake | shake | Shared pantry |
| Rose water cooler | cooler | Unani |
| Lemongrass infusion | tea | Southeast Asian |
| Hibiscus cooler | cooler | African |
| Warm water and prunes | food | Shared pantry |
| Roasted dandelion cup | tea | European |
| Fennel seed cup | tea | Ayurveda |
| Oat bath | bath | European |
| Calendula rinse | compress | European |
| Inner aloe gel | compress | Shared pantry |
| Cinnamon on oats | food | Latin American |
| Ginger tincture — no dose | tincture | Shared pantry |
| Chamomile tincture — no dose | tincture | European |
| Lemon balm tincture — no dose | tincture | European |

Tincture steps tell an adult to follow a commercial label or an herbalist. They do not publish a ratio.

## Pantry

Thirty-nine entries in [`herbs.ts`](../src/lib/honzo/herbs.ts). Plants and a few staple foods. Each entry has a Latin name, aliases, traditions, the part used, a short summary, the compounds worth knowing, how HonzoHealth uses it, and cautions.

Ginger, lemon, honey, garden sage, marshmallow root, chrysanthemum, scallion, thyme, tulsi, nettle leaf, spearmint, peppermint, cumin, coriander seed, fennel seed, green cardamom, ajwain, chamomile, lemon balm, linden, rosemary, mullein, turmeric, Ceylon cinnamon, rose water, dandelion root, oat, calendula, aloe gel, hibiscus, lemongrass, garlic, blueberry, tart cherry, yogurt, lentil, spinach, salmon, olive oil.

Compounds are explained at food scale. Gingerols are not a supplement protocol. Allicin is what happens when a clove is crushed, not a promise to kill a virus. Beta-glucan is why oats digest more slowly than white bread, not a glucose drug.

## Adding an entry

1. Add the plant to `herbs.ts` if it is not already there. Keep cautions specific.
2. Add the preparation to `remedies.ts`. Point `concerns` at existing ids.
3. If it is a new discomfort, add it to `concerns.ts` with aliases and a `notFor` line. Do not add a disease.
4. If the query should be refused or redirected, add a rule in `lookup.ts` **above** the fuzzy scorer. Word boundaries matter: `diabet` must be `diabet\w*` or “diabetes” will miss.
5. Run through the screens: search, preparation page, herb page, and the grocery aim if the food belongs there.

Do not add a drop dose to make a tincture feel complete.
