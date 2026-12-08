import type { AimId } from "./types";

export type BasketForm = "cart" | "shake" | "tea" | "food" | "tincture";

export type BasketPiece = {
  form: BasketForm;
  title: string;
  body: string;
  steps: string[];
  boundary?: string;
};

export type BasketWatch = {
  item: string;
  note: string;
};

export type Basket = {
  aim: AimId;
  recognized: string[];
  unknown: string[];
  watches: BasketWatch[];
  pieces: BasketPiece[];
};

const TAGS: { tag: string; re: RegExp; label: string }[] = [
  { tag: "leafy", re: /\b(spinach|kale|lettuce|arugula|chard|greens|salad)\b/, label: "leafy greens" },
  { tag: "berry", re: /\b(blueberr|strawberr|raspberr|blackberr|berries|berry)\b/, label: "berries" },
  { tag: "cherry", re: /\b(cherry|cherries)\b/, label: "cherries" },
  { tag: "citrus", re: /\b(lemon|lime|orange|grapefruit|citrus)\b/, label: "citrus" },
  { tag: "oat", re: /\b(oat|oatmeal|porridge)\b/, label: "oats" },
  { tag: "legume", re: /\b(lentil|bean|chickpea|dal|hummus)\b/, label: "beans or lentils" },
  { tag: "yogurt", re: /\b(yogurt|yoghurt|kefir|dahi)\b/, label: "yogurt" },
  { tag: "ginger", re: /\bgingers?\b/, label: "ginger" },
  { tag: "garlic", re: /\bgarlic\b/, label: "garlic" },
  { tag: "mint", re: /\b(mint|spearmint|peppermint|hierbabuena)\b/, label: "mint" },
  { tag: "fennel", re: /\bfennel\b/, label: "fennel" },
  { tag: "cumin", re: /\b(cumin|jeera|comino)\b/, label: "cumin" },
  { tag: "turmeric", re: /\b(turmeric|haldi)\b/, label: "turmeric" },
  { tag: "chamomile", re: /\b(chamomile|manzanilla)\b/, label: "chamomile" },
  { tag: "hibiscus", re: /\b(hibiscus|jamaica|bissap)\b/, label: "hibiscus" },
  { tag: "fish", re: /\b(salmon|sardine|mackerel|fish)\b/, label: "fish" },
  { tag: "olive", re: /\bolive oil\b/, label: "olive oil" },
  { tag: "honey", re: /\bhoney\b/, label: "honey" },
  { tag: "thyme", re: /\bthyme\b/, label: "thyme" },
  { tag: "sage", re: /\bsage\b/, label: "sage" },
  { tag: "onion", re: /\b(onion|scallion|shallot)\b/, label: "onion" },
  { tag: "grain", re: /\b(rice|bread|pasta|tortilla|noodle)\b/, label: "a grain" },
  { tag: "wholegrain", re: /\b(brown rice|quinoa|farro|whole wheat|barley)\b/, label: "a whole grain" },
];

const WATCHES: Record<AimId, { re: RegExp; note: string }[]> = {
  round: [],
  joints: [],
  glucose: [
    {
      re: /\b(soda|cola|soft drink|juice|sweet tea|candy|pastry|donut)\b/,
      note: "Sweet drinks and sweets are the usual first swap beside blood-sugar care. The shake below stays unsweetened for that reason.",
    },
  ],
  gout: [
    {
      re: /\b(beer|lager|ale)\b/,
      note: "Beer is the drink gout guidance most often singles out. This tool will not pretend a cherry erases it.",
    },
    {
      re: /\b(soda|cola|soft drink|sweet tea|juice cocktail)\b/,
      note: "Sugary drinks are more consistently tied to flares than ordinary vegetables are.",
    },
    {
      re: /\b(liver|kidney|anchovy|sardine)\b/,
      note: "Organ meats and some small fish are purine-dense. Flagged, not banned — that conversation belongs with your clinician.",
    },
  ],
  pressure: [
    {
      re: /\b(broth|stock|soy sauce|deli|bacon|ham|chips|instant noodle)\b/,
      note: "Salty packaged foods move blood pressure more than a missing vegetable. Rinsing canned beans and cooking plain helps.",
    },
  ],
  stomach: [],
  evening: [
    {
      re: /\b(coffee|espresso|energy drink|matcha|cola)\b/,
      note: "Caffeine late in the cart will beat chamomile. The evening shake has none.",
    },
  ],
  throat: [],
};

function presentTags(text: string): Set<string> {
  const tags = new Set<string>();
  for (const row of TAGS) {
    if (row.re.test(text)) tags.add(row.tag);
  }
  return tags;
}

function has(tags: Set<string>, tag: string): boolean {
  return tags.has(tag);
}

function useOrAdd(tags: Set<string>, tag: string, have: string, add: string): string {
  return has(tags, tag) ? have : add;
}

export const AIMS: { id: AimId; label: string; detail: string }[] = [
  { id: "round", label: "Round the cart", detail: "Fill obvious produce gaps" },
  { id: "joints", label: "Stiff joints", detail: "Food beside arthritis care" },
  { id: "glucose", label: "Blood sugar", detail: "Fiber beside diabetes care" },
  { id: "gout", label: "Gout", detail: "Cherries and dairy, not a cure" },
  { id: "pressure", label: "Blood pressure", detail: "Plants, not a pressure herb" },
  { id: "stomach", label: "Heavy meals", detail: "Tea, lassi, spice water" },
  { id: "evening", label: "Evening", detail: "Caffeine-free wind-down" },
  { id: "throat", label: "Scratchy throat", detail: "Sip, broth, soft food" },
];

export function isAim(value: unknown): value is AimId {
  return AIMS.some((aim) => aim.id === value);
}

function piecesFor(aim: AimId, tags: Set<string>): BasketPiece[] {
  if (aim === "round") {
    const cart: string[] = [];
    if (!has(tags, "leafy")) cart.push("a bunch of spinach or other leafy greens");
    if (!has(tags, "berry") && !has(tags, "citrus")) cart.push("berries or a couple of lemons");
    if (!has(tags, "legume")) cart.push("lentils or a can of beans");
    if (!has(tags, "onion") && !has(tags, "garlic")) cart.push("garlic or scallions");
    if (!has(tags, "wholegrain") && has(tags, "grain")) cart.push("one whole grain next to the white one — oats or brown rice");
    if (cart.length === 0) cart.push("you already covered leaves, fruit, and pulses — add a fresh herb you will actually cook");
    return [
      {
        form: "cart",
        title: "Add to the basket",
        body: cart.join("; ") + ".",
        steps: ["Buy the missing group, not a new supplement aisle.", "Plan one plate that uses two of them tonight."],
      },
      {
        form: "shake",
        title: "A shake from the cart",
        body: useOrAdd(tags, "berry", "Use the berries you listed.", "Add a cup of berries.") +
          " " +
          useOrAdd(tags, "yogurt", "Use the plain yogurt you listed.", "Grab plain yogurt.") +
          " Blend with water until it is drinkable. A handful of greens if you bought them.",
        steps: ["Keep it under 300 ml.", "No juice, no protein powder, no honey heap."],
      },
      {
        form: "tea",
        title: "A default tea",
        body: useOrAdd(
          tags,
          "ginger",
          "Slice the ginger you already have into a mug.",
          "Add fresh ginger. Four slices in hot water for eight minutes.",
        ),
        steps: ["Unsweetened.", "It is a drink with a meal, not a cleanse."],
      },
      {
        form: "food",
        title: "One plate",
        body: "Lentils or beans, a pile of greens, olive oil, and garlic. If you bought fish or eggs, put a portion beside the plants rather than instead of them.",
        steps: ["Cook the pulse.", "Wilt the greens in the same pot.", "Salt modestly."],
      },
      {
        form: "tincture",
        title: "No tincture for balance",
        body: "A rounded cart does not need an alcohol extract. Tinctures in HonzoHealth are optional adult forms of a few household herbs, and they are never the way you 'complete' nutrition.",
        steps: ["Skip the dropper.", "If you still want that form, look up ginger or chamomile under Discomfort and read the warnings."],
        boundary: "Tinctures are not food and not a multivitamin.",
      },
    ];
  }

  if (aim === "joints") {
    return [
      {
        form: "cart",
        title: "Foods to add beside joint care",
        body:
          useOrAdd(tags, "fish", "You already listed fish — cook a portion with vegetables.", "Add canned or fresh salmon.") +
          " " +
          useOrAdd(tags, "berry", "Keep the berries.", "Add a box of berries.") +
          " " +
          useOrAdd(tags, "olive", "You have olive oil.", "Add a bottle of olive oil.") +
          " " +
          useOrAdd(tags, "leafy", "Greens are already there.", "Add leafy greens.") +
          " Turmeric and ginger only as spices.",
        steps: ["This does not treat osteoarthritis or rheumatoid arthritis.", "Do not stop a prescribed drug because a shake tasted healthy."],
        boundary: "Omega-3s in a piece of fish are not a fish-oil protocol, and they are not a disease-modifying treatment.",
      },
      {
        form: "shake",
        title: "Berry yogurt shake",
        body: "Plain yogurt, a handful of berries, a half teaspoon of turmeric, water to loosen. Ginger only if you like it.",
        steps: ["Spice-scale turmeric.", "It will stain.", "Drink with food."],
      },
      {
        form: "tea",
        title: "Ginger tea, culinary",
        body: "Four slices of fresh ginger in a mug. Stop if it burns your stomach. This is warmth, not an anti-inflammatory prescription.",
        steps: ["One or two cups.", "No concentrated ginger pills beside the tea."],
      },
      {
        form: "food",
        title: "A plate, not a protocol",
        body: "Salmon or another cooked protein you tolerate, a double handful of vegetables, olive oil. Turmeric can go on the vegetables.",
        steps: ["If gout is also your issue, do not follow this fish suggestion — use the gout aim instead."],
      },
      {
        form: "tincture",
        title: "No joint tincture",
        body: "HonzoHealth will not suggest a turmeric, frankincense, or devil's-claw tincture for arthritis. Concentrates are where interactions and false hope live.",
        steps: ["Stay with the plate and the cup.", "Ask a clinician before any anti-inflammatory supplement."],
        boundary: "No drop dose for joint disease.",
      },
    ];
  }

  if (aim === "glucose") {
    return [
      {
        form: "cart",
        title: "Fiber to put on the list",
        body:
          useOrAdd(tags, "legume", "Beans or lentils are already listed.", "Add lentils or beans.") +
          " " +
          useOrAdd(tags, "oat", "Oats are already listed.", "Add plain rolled oats.") +
          " " +
          useOrAdd(tags, "leafy", "Greens are covered.", "Add spinach or another non-starchy green.") +
          " " +
          useOrAdd(tags, "berry", "Berries are covered.", "Add berries, not juice."),
        steps: [
          "Build meals around these. They do not replace medication, insulin, or a meter.",
          "Do not buy cinnamon capsules. Cinnamon is not a glucose drug in this app.",
        ],
        boundary: "Nothing here is a blood-sugar treatment.",
      },
      {
        form: "shake",
        title: "Unsweetened oat berry shake",
        body: "A third cup of oats, half a cup of berries, plain yogurt or unsweetened milk, water. No banana heap, no honey, no juice.",
        steps: ["Smaller is better.", "Count it as a snack in whatever plan you already follow."],
      },
      {
        form: "tea",
        title: "Tea instead of a sweet drink",
        body: "Plain mint or ginger tea after a meal, unsweetened. The win is skipping the soda, not a plant that 'lowers A1C.'",
        steps: ["No honey.", "No cinnamon 'therapy' teaspoons."],
      },
      {
        form: "food",
        title: "Lentil and vegetable bowl",
        body: "Lentils, a pile of vegetables, olive oil, a normal portion of whatever protein you already bought.",
        steps: ["New beans can cause gas. Increase fiber slowly and drink water."],
      },
      {
        form: "tincture",
        title: "No glucose tincture",
        body: "Bitter melon, berberine, and 'blood sugar drops' are not in HonzoHealth. They interact with real diabetes drugs and they are not kitchen practice.",
        steps: ["Do not add an extract because the shake felt too ordinary."],
        boundary: "If your readings change, call the clinician who manages them — do not self-adjust medicine from a grocery note.",
      },
    ];
  }

  if (aim === "gout") {
    return [
      {
        form: "cart",
        title: "What people actually add",
        body:
          useOrAdd(tags, "cherry", "Tart cherries are already on the list. Keep them unsweetened.", "Add tart cherries or a small bottle of unsweetened tart cherry juice.") +
          " " +
          useOrAdd(tags, "yogurt", "Yogurt is already listed. Choose plain and low-sugar.", "Add plain low-fat yogurt or skim milk if you drink dairy.") +
          " Vegetables freely. You do not need to fear a normal serving of spinach.",
        steps: [
          "Cherries are studied as a food, not established as a drug. They do not replace allopurinol or anything else you were prescribed.",
          "Beer and sugary drinks matter more than hunting the perfect fruit.",
        ],
        boundary: "Not a uric-acid treatment.",
      },
      {
        form: "shake",
        title: "Tart cherry yogurt shake",
        body: "A handful of tart cherries or a small splash of unsweetened juice, plain yogurt, a spoon of oats, water. Skip the sweet cherry soda.",
        steps: ["Modest juice. It is still sugar.", "Once a day as food is plenty."],
      },
      {
        form: "tea",
        title: "Water, then an optional ginger cup",
        body: "The drink that matters is water. Ginger tea is fine if your stomach likes it. It does not lower uric acid on command.",
        steps: ["Use the ginger tea steps under Discomfort if you want the method.", "Skip alcohol tonight if you are flaring. That is standard guidance, not a moral point."],
      },
      {
        form: "food",
        title: "A lower-purine style plate",
        body: "Vegetables, a modest portion of lentils or eggs or dairy, fruit. This page will not suggest anchovies, liver, or a steak dinner.",
        steps: ["If you are mid-flare, follow the plan you already have with your clinician."],
      },
      {
        form: "tincture",
        title: "No gout tincture",
        body: "Nettle, celery seed, and 'uric acid drops' are not offered. Diuretic herbs plus gout medicine is a bad improvisation.",
        steps: ["Stay with cherries, dairy if you use it, vegetables, and water."],
        boundary: "No extract for gout.",
      },
    ];
  }

  if (aim === "pressure") {
    return [
      {
        form: "cart",
        title: "Produce, not a pressure herb",
        body:
          useOrAdd(tags, "leafy", "Greens are listed.", "Add unsalted leafy greens.") +
          " " +
          useOrAdd(tags, "legume", "Pulses are listed.", "Add unsalted beans or lentils.") +
          " " +
          useOrAdd(tags, "yogurt", "Yogurt is listed.", "Plain yogurt is a reasonable add if you eat dairy.") +
          " Fruit you will eat. Hibiscus tea is a pleasant sour drink that can affect pressure — mention it to your clinician before making it daily. It is not a dose.",
        steps: ["Do not stop blood pressure medicine because the cart looks virtuous.", "Licorice root is absent on purpose."],
        boundary: "Not a hypertension treatment.",
      },
      {
        form: "shake",
        title: "Greens and berry shake",
        body: "A small handful of spinach, berries, plain yogurt, water. No salt, no sports powder.",
        steps: ["If you take warfarin, keep vitamin K foods consistent and talk to the prescriber before a sudden spinach habit."],
      },
      {
        form: "tea",
        title: "Unsweetened tea",
        body: "Any plain tea you already drink, without sugar. Hibiscus only if your clinician is fine with it beside your readings.",
        steps: ["Skip licorice tea entirely."],
      },
      {
        form: "food",
        title: "Plate with less salt than the package wanted",
        body: "Cook beans or grains from dry when you can. Pile vegetables. Use garlic, citrus, and herbs instead of a salty sauce.",
        steps: ["Taste before salting."],
      },
      {
        form: "tincture",
        title: "No pressure tincture",
        body: "Hawthorn and olive-leaf extracts are clinician conversations, not grocery add-ons. They can interact with pressure drugs.",
        steps: ["Do not buy a dropper for a number you saw on a cuff."],
        boundary: "No tincture for blood pressure.",
      },
    ];
  }

  if (aim === "stomach") {
    return [
      {
        form: "cart",
        title: "After-meal pantry",
        body:
          useOrAdd(tags, "ginger", "Ginger is already listed.", "Add fresh ginger.") +
          " " +
          useOrAdd(tags, "mint", "Mint is listed.", "Add spearmint.") +
          " " +
          useOrAdd(tags, "cumin", "Cumin is listed.", "Add cumin seed.") +
          " " +
          useOrAdd(tags, "yogurt", "Yogurt is listed.", "Add plain yogurt if you want the savory shake."),
        steps: ["These are for a heavy, gassy meal — not for severe pain."],
      },
      {
        form: "shake",
        title: "Savory mint lassi",
        body: "Plain yogurt, water, spearmint, a pinch of cumin, a pinch of salt. Thin, salty, not sweet.",
        steps: ["See the mint lassi card under Discomfort for amounts.", "Skip if dairy or mint worsens reflux."],
      },
      {
        form: "tea",
        title: "CCF or ginger tea",
        body: "Cumin, coriander, and fennel if you have the seeds. Otherwise plain ginger tea. Peppermint only if you do not get heartburn.",
        steps: ["One cup after eating."],
      },
      {
        form: "food",
        title: "Smaller, plainer plate",
        body: "If the list is mostly fried food, the useful 'add' is rice or bread plus yogurt and a cooked vegetable, then stop. More spice will not undo a very large meal.",
        steps: ["Eat slowly. Obvious, and still the mechanism."],
      },
      {
        form: "tincture",
        title: "Ginger tincture, only if you already understand it",
        body: "An alcohol extract of ginger exists. HonzoHealth still will not give you drops. The tea is the default. Read the ginger tincture card before you buy a bottle.",
        steps: ["No alcohol form in pregnancy, for children, with liver disease, or if you do not drink.", "Follow a label if you already own one."],
        boundary: "No invented drop dose.",
      },
    ];
  }

  if (aim === "evening") {
    return [
      {
        form: "cart",
        title: "Evening adds",
        body:
          useOrAdd(tags, "chamomile", "Chamomile is on the list.", "Add chamomile or lemon balm.") +
          " " +
          useOrAdd(tags, "oat", "Oats are on the list.", "Add rolled oats for a small shake.") +
          " Skip new coffee, energy drinks, and dark chocolate for this aim.",
        steps: ["A cup is a ritual. It does not treat insomnia disorder."],
      },
      {
        form: "shake",
        title: "Small oat shake",
        body: "Oats blended with milk or unsweetened plant milk. Berries if you have them. No cacao, no coffee, no 'focus' powder.",
        steps: ["Drink earlier in the evening if reflux wakes you."],
      },
      {
        form: "tea",
        title: "Chamomile or lemon balm",
        body: "One covered cup. If you have neither herb yet, buy the tea rather than a sedative tincture.",
        steps: ["Not mixed with wine."],
      },
      {
        form: "food",
        title: "A light bite if you are hungry",
        body: "Hunger keeps people awake. A small bowl of oats or yogurt is more honest than a sleep gummy.",
        steps: ["Caffeine cutoff is your real lever."],
      },
      {
        form: "tincture",
        title: "Tincture only as a labeled last form",
        body: "Chamomile and lemon balm tinctures are in the herb pages without doses. Do not add valerian, kava, or melatonin because the evening felt unfinished.",
        steps: ["No alcohol plus sedatives.", "Crisis, panic, or depression does not belong on this aim."],
        boundary: "HonzoHealth does not dose calming extracts.",
      },
    ];
  }

  return [
    {
      form: "cart",
      title: "Throat-week groceries",
      body:
        useOrAdd(tags, "ginger", "Ginger is listed.", "Add fresh ginger.") +
        " " +
        useOrAdd(tags, "citrus", "Lemon is listed.", "Add lemons.") +
        " " +
        useOrAdd(tags, "honey", "Honey is listed. Remember: not for infants.", "Add honey if no one under one will be eating it.") +
        " " +
        useOrAdd(tags, "thyme", "Thyme is listed.", "Add fresh thyme if you want the honey or the steam.") +
        " A carton of simple broth is reasonable.",
      steps: ["Fever, drooling, or trouble swallowing cancels the grocery project. Call a clinician."],
    },
    {
      form: "shake",
      title: "Skip the icy shake",
      body: "A cold shake is a poor idea on a raw throat. If you want something blended, make a room-temperature oat and yogurt cup and drink it slowly. No ice.",
      steps: ["When the throat is only dry, not acutely painful, the evening oat shake is enough."],
    },
    {
      form: "tea",
      title: "Ginger, lemon, and honey",
      body: "The standard sip. Honey in after the boil. No honey for infants.",
      steps: ["Open the ginger-honey-lemon card for the method.", "Sage, if you bought it, is a gargle you spit — not a drink."],
    },
    {
      form: "food",
      title: "Soft broth",
      body: "Ginger and scallion, or garlic ginger broth. Warm, salty enough to taste, not a chili challenge.",
      steps: ["Eat what you can. Throat lozenges are not required for this to count."],
    },
    {
      form: "tincture",
      title: "No throat tincture",
      body: "Alcohol on a raw throat is miserable and unnecessary. Propolis tinctures and oregano oil are not in this catalog.",
      steps: ["Use the tea, the gargle, or the broth."],
      boundary: "No throat drops from a tincture bottle.",
    },
  ];
}

export function readBasket(list: string, aim: AimId): Basket {
  const lines = list
    .split(/[\n,;]+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const blob = ` ${lines.join(" ").toLowerCase()} `;
  const tags = presentTags(blob);
  const recognized = TAGS.filter((row) => tags.has(row.tag)).map((row) => row.label);
  const watches: BasketWatch[] = [];
  for (const watch of WATCHES[aim]) {
    const hit = lines.find((line) => watch.re.test(` ${line.toLowerCase()} `));
    if (hit) watches.push({ item: hit, note: watch.note });
  }
  const watched = new Set(watches.map((watch) => watch.item));
  const unknown = lines.filter((line) => {
    const padded = ` ${line.toLowerCase()} `;
    return !TAGS.some((row) => row.re.test(padded)) && !watched.has(line);
  });
  return {
    aim,
    recognized,
    unknown,
    watches,
    pieces: piecesFor(aim, tags),
  };
}
