import type { Concern } from "./types";

export const CONCERNS: Concern[] = [
  {
    id: "sore-throat",
    name: "Scratchy throat",
    aliases: [
      "sore throat",
      "scratchy throat",
      "throat hurts",
      "hoarse",
      "hoarseness",
      "lost my voice",
      "laryngitis",
      "tickle in throat",
      "raw throat",
    ],
    blurb:
      "Ordinary scratchiness from dry air, talking, or the start of a cold — soothed with sips and gargles, not with a diagnosis.",
    notFor:
      "Trouble swallowing, drooling, one-sided swelling, a rash, or fever with a very sore throat needs a clinician. Suspected strep is not a tea problem.",
  },
  {
    id: "stuffy-nose",
    name: "Stuffy nose",
    aliases: [
      "stuffy nose",
      "congestion",
      "runny nose",
      "sniffles",
      "early cold",
      "head cold",
      "sinus pressure",
      "blocked nose",
      "seasonal sniffles",
    ],
    blurb:
      "A familiar stuffy or runny nose. Steam and warm broth can make the evening more tolerable. This is not allergy treatment and not a way to 'boost immunity.'",
    notFor:
      "Wheeze, chest tightness, facial swelling, a fever you cannot explain, or sinus pain with vision changes needs care. Asthma is not in this catalog.",
  },
  {
    id: "queasy",
    name: "Queasy stomach",
    aliases: [
      "nausea",
      "nauseous",
      "queasy",
      "queasiness",
      "motion sick",
      "carsick",
      "car sick",
      "upset stomach",
      "sour stomach",
      "morning queasy",
    ],
    blurb:
      "A turning stomach after a ride, a heavy meal, or a mild bug. Ginger and mint are kitchen answers, in small cups.",
    notFor:
      "Vomiting that will not stop, blood, a head injury, severe pain, or possible pregnancy are reasons to stop self-care and call a clinician.",
  },
  {
    id: "bloating",
    name: "Bloating and gas",
    aliases: [
      "bloating",
      "bloated",
      "gas",
      "gassy",
      "indigestion",
      "after a heavy meal",
      "heavy meal",
      "flatulence",
      "wind",
      "stomach full",
    ],
    blurb:
      "The tight, gassy feeling after a large or rushed meal. Spice waters are the traditional response — carminative, not a cleanse.",
    notFor:
      "Pain that is new, severe, or moving to the shoulder or chest, vomiting, or a hard swollen belly needs urgent care. Recurring pain needs a clinician, not another spice.",
  },
  {
    id: "restless-evening",
    name: "Restless evening",
    aliases: [
      "can't sleep",
      "cannot sleep",
      "insomnia",
      "restless",
      "wide awake",
      "trouble sleeping",
      "can't wind down",
      "sleepless",
    ],
    blurb:
      "A wired evening, not a sleep disorder. Warm, low-caffeine garden teas are a ritual for closing the day.",
    notFor:
      "Insomnia that lasts for weeks, breathing pauses in sleep, or low mood that will not lift belongs with a clinician. Do not mix these teas with alcohol or sedatives to force sleep.",
  },
  {
    id: "tension-head",
    name: "Tension head",
    aliases: [
      "tension headache",
      "stress headache",
      "tight head",
      "band around head",
      "headache from screens",
      "tight neck",
    ],
    blurb:
      "A dull, tight headache after screens, jaw clenching, or a long day. Cool cloths and a quiet cup — plus water and a pause.",
    notFor:
      "A sudden, worst-ever, or different headache, headache with fever, stiff neck, confusion, weakness, or after a blow to the head is an emergency, not a compress.",
  },
  {
    id: "tickly-cough",
    name: "Tickly cough",
    aliases: [
      "dry cough",
      "tickly cough",
      "cough at night",
      "lingering cough",
      "throat cough",
      "coughing",
    ],
    blurb:
      "A dry, tickling cough where the aim is to coat the throat and moisten the air. Not a treatment for infection.",
    notFor:
      "Coughing blood, coughing until you cannot breathe, a cough with chest pain, or a cough that has lasted for weeks needs a clinician. Honey is unsafe under one year old.",
  },
  {
    id: "sore-muscles",
    name: "Sore muscles",
    aliases: [
      "sore muscles",
      "after workout",
      "muscle stiffness",
      "stiff muscles",
      "delayed soreness",
      "aching legs",
      "worked out",
    ],
    blurb:
      "Ordinary soreness after effort. Warmth, a short bath, and food-scale spices. This does not fix an injury.",
    notFor:
      "A joint that will not bear weight, swelling after a twist, numbness, or pain at rest that is getting worse needs an exam. Chest pain with exertion is an emergency.",
  },
  {
    id: "keyed-up",
    name: "Keyed up",
    aliases: [
      "nervous",
      "on edge",
      "stressed",
      "butterflies",
      "can't unwind",
      "wired",
      "anxious feeling",
      "stress",
    ],
    blurb:
      "Ordinary nerves before a day that got too loud. A cup is a pause, not a treatment for an anxiety disorder.",
    notFor:
      "Panic, thoughts of suicide, or anxiety that is running your life needs a person, not a leaf. In the US, call or text 988 if you are in crisis.",
  },
  {
    id: "sluggish",
    name: "Occasional sluggishness",
    aliases: [
      "constipation",
      "constipated",
      "haven't gone",
      "have not gone",
      "backed up",
      "sluggish bowels",
      "hard stool",
    ],
    blurb:
      "An occasional slow day, answered first with water, a walk, and fruit. Not a laxative plan.",
    notFor:
      "No stool for several days with vomiting or pain, blood in the stool, black stool, or a sudden change in bowel habit needs a clinician. Stimulant laxative herbs are not in this catalog.",
  },
  {
    id: "dry-skin",
    name: "Dry, itchy skin",
    aliases: [
      "dry skin",
      "itchy skin",
      "chapped",
      "winter skin",
      "rough hands",
      "mild itch",
    ],
    blurb:
      "Intact, dry, or mildly itchy skin from weather and washing. Baths and light plant gels. Not for rashes you cannot name.",
    notFor:
      "Spreading redness, pus, fever, a rash with trouble breathing, or skin that is broken and dirty needs care. Do not put kitchen plants on infected skin.",
  },
  {
    id: "period-cramps",
    name: "Period cramps",
    aliases: [
      "menstrual cramps",
      "period cramps",
      "period pain",
      "cramps on my period",
      "dysmenorrhea",
      "monthly cramps",
    ],
    blurb:
      "Familiar cramps with a period you already know. Ginger and fennel are the household cups people actually drink.",
    notFor:
      "Pain that is new or severe, fainting, soaking through a pad every hour, fever, or any chance of pregnancy needs a clinician. Do not use these if you might be pregnant.",
  },
  {
    id: "low-appetite",
    name: "Flat appetite",
    aliases: [
      "low appetite",
      "no appetite",
      "don't feel like eating",
      "do not feel like eating",
      "off my food",
      "lost appetite after a cold",
    ],
    blurb:
      "Food sounds uninteresting after a mild illness or a rushed week. Bitters and ginger before a small meal — not a weight tool.",
    notFor:
      "Weight loss you did not intend, appetite loss that lasts, or trouble swallowing needs a clinician. This is not for eating disorders.",
  },
  {
    id: "heartburn",
    name: "Heartburn",
    aliases: [
      "heartburn",
      "acid reflux",
      "sour burps",
      "gerd",
      "burning chest after eating",
      "acid stomach",
    ],
    blurb:
      "A burning rise after a late or large meal. Demulcent and gentle cups only. Peppermint and big ginger doses are left out on purpose — they worsen reflux for many people.",
    notFor:
      "Chest pain, pain into the arm or jaw, breathlessness, black stool, or trouble swallowing is not heartburn until a clinician says so. Recurring reflux deserves a real plan.",
  },
  {
    id: "small-scrape",
    name: "Small clean scrape",
    aliases: [
      "minor cut",
      "small scrape",
      "skinned knee",
      "kitchen nick",
      "paper cut",
      "small cut",
    ],
    blurb:
      "A shallow nick you have already washed. Plants come after soap and water, and only on skin that is not gaping.",
    notFor:
      "Anything that will not stop bleeding, a deep or dirty wound, a puncture, a bite, or redness that spreads needs a clinician. HonzoHealth does not replace wound care.",
  },
  {
    id: "overheated",
    name: "Feeling overheated",
    aliases: [
      "overheated",
      "too hot",
      "heat weary",
      "want something cooling",
      "flushed",
      "cooling drink",
    ],
    blurb:
      "Flushed and hot after weather or a spicy meal, when what you need is shade, water, and a tart cool drink.",
    notFor:
      "Confusion, a pounding headache, no sweat in extreme heat, fainting, or a very high temperature can be heat illness. That is emergency care, plus fluids if you are awake and able.",
  },
];

export function concernById(id: string): Concern | undefined {
  return CONCERNS.find((c) => c.id === id);
}
