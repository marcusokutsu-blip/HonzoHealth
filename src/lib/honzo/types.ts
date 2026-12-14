export type TraditionId =
  | "east-asian"
  | "ayurveda"
  | "unani"
  | "european"
  | "latin"
  | "african"
  | "southeast-asian"
  | "global";

export type Tradition = {
  id: TraditionId;
  name: string;
  place: string;
  blurb: string;
};

export type PrepForm =
  | "tea"
  | "cooler"
  | "food"
  | "shake"
  | "tincture"
  | "steam"
  | "gargle"
  | "bath"
  | "compress"
  | "care";

export type FormFilter = "all" | "tea" | "food" | "shake" | "tincture" | "topical" | "care";

export type Compound = {
  name: string;
  note: string;
};

export type Herb = {
  id: string;
  name: string;
  latin: string;
  kind: "plant" | "food";
  aka: string[];
  traditions: TraditionId[];
  part: string;
  summary: string;
  compounds: Compound[];
  howItShowsUp: string;
  cautions: string[];
};

export type RemedyHerb = {
  id: string;
  role: string;
  amount: string;
};

export type Remedy = {
  id: string;
  title: string;
  tradition: TraditionId;
  form: PrepForm;
  concerns: string[];
  minutes: string;
  pattern?: string;
  summary: string;
  helps: string;
  herbs: RemedyHerb[];
  steps: string[];
  badges: string[];
  cautions: string[];
  note: string;
};

export type ConcernGroup = "breath" | "belly" | "ache" | "skin" | "rest" | "mouth" | "everyday";

export type Concern = {
  id: string;
  name: string;
  group: ConcernGroup;
  aliases: string[];
  blurb: string;
  notFor: string;
};

export type Hold = {
  title: string;
  body: string;
  crisis?: boolean;
  aim?: AimId;
};

export type AimId =
  | "round"
  | "joints"
  | "glucose"
  | "gout"
  | "pressure"
  | "stomach"
  | "evening"
  | "throat";

export type Lookup =
  | { kind: "empty" }
  | { kind: "vague" }
  | { kind: "urgent" | "held"; item: Hold }
  | { kind: "redirect"; item: Hold }
  | { kind: "miss"; query: string }
  | {
      kind: "hit";
      query: string;
      concerns: { concern: Concern; remedies: Remedy[] }[];
      herbs: Herb[];
    };
