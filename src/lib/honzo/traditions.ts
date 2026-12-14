import type { Tradition, TraditionId } from "./types";

export const TRADITIONS: Tradition[] = [
  {
    id: "east-asian",
    name: "East Asian kitchen",
    place: "Chinese food therapy, Japanese pantry, Korean home cooking",
    blurb:
      "Food-scale ginger, scallion, chrysanthemum, and warm broths. Pattern words in HonzoHealth — wind-cold, dryness, damp — sort the kitchen. They are not a TCM or Kampo prescription.",
  },
  {
    id: "ayurveda",
    name: "Ayurvedic kitchen",
    place: "South Asian spice cupboard",
    blurb:
      "Everyday spice waters and teas — cumin, coriander, fennel, tulsi, turmeric, ajwain. Not bhasmas, not clinic formulas, not supplement stacks.",
  },
  {
    id: "unani",
    name: "Unani household",
    place: "Perso-Arabic and South Asian home tables",
    blurb:
      "Cooling and digestive foods already in wide circulation: rose water, cardamom, fennel, mint. Not compounded Unani medicines.",
  },
  {
    id: "european",
    name: "European folk kitchen",
    place: "Mediterranean, British, and Central European households",
    blurb:
      "Garden teas and steams — thyme, sage, chamomile, lemon balm, linden, marshmallow, mullein — at cup scale.",
  },
  {
    id: "latin",
    name: "Latin American household",
    place: "Mexico, the Caribbean, Central and South America",
    blurb:
      "Manzanilla, hierbabuena, jamaica, jengibre, and té de canela as family drinks, not as curanderismo rites.",
  },
  {
    id: "african",
    name: "African & diasporic kitchen",
    place: "West African, North African, and Caribbean tables",
    blurb:
      "Hibiscus (bissap, zobo, jamaica) and ginger as shared drinks. Ceremonial and lineage-specific medicine is not included.",
  },
  {
    id: "southeast-asian",
    name: "Southeast Asian kitchen",
    place: "Thai, Vietnamese, Malay, Indonesian, Filipino homes",
    blurb:
      "Lemongrass and ginger as ordinary drinks. This is the pantry, not a pharmacopoeia.",
  },
  {
    id: "global",
    name: "Shared pantry",
    place: "Kitchens that traded these foods for centuries",
    blurb:
      "Honey, lemon, ginger, and garlic show up in so many houses that no single tradition owns them.",
  },
];

const ids = new Set(TRADITIONS.map((t) => t.id));

export function isTradition(value: unknown): value is TraditionId {
  return typeof value === "string" && ids.has(value as TraditionId);
}

export function traditionById(id: TraditionId): Tradition {
  const found = TRADITIONS.find((t) => t.id === id);
  if (!found) throw new Error(`Unknown tradition ${id}`);
  return found;
}
