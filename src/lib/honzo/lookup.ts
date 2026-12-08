import { CONCERNS } from "./concerns";
import { HERBS } from "./herbs";
import { remediesForConcern } from "./remedies";
import type { AimId, Herb, Hold, Lookup } from "./types";

const VAGUE = new Set([
  "pain",
  "hurt",
  "hurts",
  "sick",
  "ill",
  "bad",
  "help",
  "remedy",
  "medicine",
  "tea",
  "ache",
  "herbs",
  "herb",
  "tincture",
  "shake",
]);

type Rule = Hold & { re: RegExp; kind: "urgent" | "held" | "redirect" };

const RULES: Rule[] = [
  {
    kind: "urgent",
    re: /suicid|kill myself|want to die|end my life|self-harm|self harm|don'?t want to (be alive|live)/,
    title: "This is not a tea question",
    body: "If you are in crisis in the United States, call or text 988, or chat at 988lifeline.org. Anywhere else, contact local emergency services or someone who can stay with you. HonzoHealth has no herb for this.",
    crisis: true,
  },
  {
    kind: "urgent",
    re: /chest pain|heart attack|pressure in (my )?chest|pain in (my )?(arm|jaw) and chest/,
    title: "Chest pain needs urgent care",
    body: "Do not drink a remedy while you wait this out. Chest pain, pressure, or pain into the arm or jaw can be an emergency. Use local emergency services.",
  },
  {
    kind: "urgent",
    re: /can'?t breathe|cannot breathe|difficulty breathing|shortness of breath|anaphyla|throat (is )?closing|tongue (is )?swelling|lips swelling/,
    title: "Breathing comes before herbs",
    body: "Trouble breathing, a closing throat, or swelling of the tongue or lips is emergency care. Do not steam it and do not wait on a tea.",
  },
  {
    kind: "urgent",
    re: /\bstroke\b|face droop|slurred speech|one side (is )?weak|thunderclap/,
    title: "Sudden neurological signs are an emergency",
    body: "Face droop, slurred speech, one-sided weakness, or a thunderclap headache needs emergency services now. Not ginger.",
  },
  {
    kind: "urgent",
    re: /cough(?:ing)? blood|vomiting blood|blood in (my )?(stool|urine)|black stool|won'?t stop bleeding|will not stop bleeding|severe bleeding/,
    title: "Bleeding like this needs a clinician now",
    body: "Blood in cough, vomit, stool, or urine, or bleeding you cannot stop, is outside a home catalog.",
  },
  {
    kind: "urgent",
    re: /\bseizure\b|\boverdose\b|\bpoison\b|unconscious|not waking/,
    title: "This needs emergency care",
    body: "Seizure, overdose, poisoning, or unconsciousness is an emergency. Do not give teas, tinctures, or shakes.",
  },
  {
    kind: "held",
    re: /\bpregnan|\bprenatal|\bbreastfeed|\bnursing a baby|\bi'?m nursing\b/,
    title: "Pregnancy and nursing stay with your clinician",
    body: "HonzoHealth does not suggest teas, tinctures, shakes, or medicinal foods in pregnancy or while nursing. Ordinary meals you already eat are a conversation for prenatal care, not this catalog.",
  },
  {
    kind: "held",
    re: /\b(infant|newborn|baby|toddler)\b/,
    title: "Not for babies",
    body: "Do not use these preparations for infants or toddlers. Honey is unsafe under one year. Call a pediatric clinician. Dosing a child from an adult kitchen catalog is how home remedies go wrong.",
  },
  {
    kind: "redirect",
    re: /\b(arthriti\w*|osteoarthritis|rheumatoid\w*|stiff joints|joint pain)\b/,
    title: "Joints are a grocery, not a tincture",
    body: "HonzoHealth does not treat osteoarthritis or rheumatoid arthritis. It can suggest food, a shake, and a culinary tea people add beside clinical care. No dropper dose. No promise to ease the disease.",
    aim: "joints",
  },
  {
    kind: "redirect",
    re: /\b(diabet\w*|blood sugar|high sugar|a1c|insulin resistance)\b/,
    title: "Blood sugar stays on your medical plan",
    body: "Nothing here lowers medication, replaces insulin, or 'reverses' diabetes. The grocery page suggests fiber-rich foods, an unsweetened shake, and a tea — and it refuses a tincture for glucose.",
    aim: "glucose",
  },
  {
    kind: "redirect",
    re: /\bgout\b|uric acid/,
    title: "Gout is managed with your clinician",
    body: "Cherries and yogurt are foods people add. They are not uric-acid medicine. Beer and sugary drinks matter more than another herb. The grocery page stays in food, tea, and shakes.",
    aim: "gout",
  },
  {
    kind: "redirect",
    re: /blood pressure|hypertension|\bbp med/,
    title: "Blood pressure is not a tea target",
    body: "HonzoHealth will not give you a plant to lower a reading. It can point at a produce-heavy list and remind you that salt, alcohol, and prescribed medicine are the actual levers.",
    aim: "pressure",
  },
  {
    kind: "held",
    re: /panic attack|anxiety disorder|can'?t stop panicking|cannot stop panicking/,
    title: "Panic is not a lemon-balm emergency",
    body: "If this is new, severe, or comes with chest pain or trouble breathing, use emergency care. A calming tea is for ordinary nerves on another day. If you are in crisis in the US, call or text 988.",
    crisis: true,
  },
  {
    kind: "held",
    re: /\bdepress(ed|ion)?\b|low mood that/,
    title: "Depression is not in this catalog",
    body: "HonzoHealth does not offer herbs for depression. Please talk to a clinician. If you are in crisis in the United States, call or text 988. Elsewhere, use local emergency services.",
    crisis: true,
  },
  {
    kind: "held",
    re: /\basthma\b|\bwheez|\ballergic reaction\b/,
    title: "Do not treat breathing disease with steam",
    body: "Asthma, wheeze, and allergic reactions need your prescribed plan and, if breathing is hard, emergency care. Thyme steam is not that plan.",
  },
  {
    kind: "held",
    re: /white spots|can'?t swallow|cannot swallow|\bstrep\b|\bfever\b/,
    title: "This sits outside a kitchen cup",
    body: "Fever, trouble swallowing, or white spots on the throat should be assessed. HonzoHealth does not bring fevers down and does not test for strep.",
  },
  {
    kind: "urgent",
    re: /worst headache|\bmigraine\b|sudden (and )?severe headache|headache after (a )?hit|head injury/,
    title: "This headache is not a compress",
    body: "A worst-ever, sudden, or post-injury headache needs urgent care. Migraine disease needs a clinician's plan. The tension-head cloth is only for an ordinary tight band after a long day — and only when none of those red flags are present.",
  },
];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreConcern(aliases: string[], name: string, q: string): number {
  const phrases = [normalize(name), ...aliases.map(normalize)];
  let score = 0;
  const qTokens = new Set(q.split(" ").filter((t) => t.length > 2));
  for (const phrase of phrases) {
    if (!phrase) continue;
    if (q === phrase) score = Math.max(score, 120);
    else if (q.includes(phrase)) score = Math.max(score, 90 + Math.min(phrase.length, 24));
    else if (phrase.includes(q) && q.length > 3) score = Math.max(score, 64);
    else {
      const overlap = phrase.split(" ").filter((t) => t.length > 2 && qTokens.has(t)).length;
      if (overlap) score = Math.max(score, overlap * 22);
    }
  }
  return score;
}

function matchingHerbs(q: string): Herb[] {
  return HERBS.filter((herb) => {
    const names = [herb.name, herb.latin, ...herb.aka].map(normalize);
    return names.some((n) => {
      if (!n) return false;
      if (n === q || n.includes(q)) return q.length > 2;
      return q.length > 4 && q.includes(n);
    });
  }).slice(0, 6);
}

export function lookup(raw: string): Lookup {
  const q = normalize(raw);
  if (!q) return { kind: "empty" };
  const screened = q.replace(/\bhay ?fever\b/g, "sniffles");

  for (const rule of RULES) {
    if (rule.re.test(screened)) {
      const item: Hold = {
        title: rule.title,
        body: rule.body,
        crisis: rule.crisis,
        aim: rule.aim,
      };
      if (rule.kind === "redirect") return { kind: "redirect", item };
      return { kind: rule.kind, item };
    }
  }

  const herbs = matchingHerbs(screened);
  if (VAGUE.has(screened) && herbs.length === 0) return { kind: "vague" };

  const ranked = CONCERNS.map((concern) => ({
    concern,
    score: scoreConcern(concern.aliases, concern.name, screened),
  }))
    .filter((row) => row.score >= 44)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (ranked.length === 0 && herbs.length === 0) return { kind: "miss", query: raw.trim() };

  return {
    kind: "hit",
    query: raw.trim(),
    concerns: ranked.map((row) => ({
      concern: row.concern,
      remedies: remediesForConcern(row.concern.id),
    })),
    herbs,
  };
}

export function aimLabel(aim: AimId): string {
  switch (aim) {
    case "round":
      return "Round out the cart";
    case "joints":
      return "Stiff joints, beside care";
    case "glucose":
      return "Blood sugar, beside care";
    case "gout":
      return "Gout, beside care";
    case "pressure":
      return "Blood pressure, beside care";
    case "stomach":
      return "Heavy or queasy meals";
    case "evening":
      return "Restless evening";
    case "throat":
      return "Scratchy throat";
  }
}
