import type { FormFilter, PrepForm } from "./types";

export const FORM_FILTERS: { id: FormFilter; label: string }[] = [
  { id: "all", label: "All forms" },
  { id: "tea", label: "Teas" },
  { id: "food", label: "Food" },
  { id: "shake", label: "Shakes" },
  { id: "tincture", label: "Tinctures" },
  { id: "topical", label: "Steam & skin" },
  { id: "care", label: "Care" },
];

const FILTERS = new Set(FORM_FILTERS.map((f) => f.id));

export function isFormFilter(value: unknown): value is FormFilter {
  return typeof value === "string" && FILTERS.has(value as FormFilter);
}

export function formLabel(form: PrepForm): string {
  switch (form) {
    case "tea":
      return "Tea";
    case "cooler":
      return "Cool drink";
    case "food":
      return "Food";
    case "shake":
      return "Shake";
    case "tincture":
      return "Tincture";
    case "steam":
      return "Steam";
    case "gargle":
      return "Gargle";
    case "bath":
      return "Bath";
    case "compress":
      return "Compress";
    case "care":
      return "Care";
  }
}

export function matchesFilter(form: PrepForm, filter: FormFilter): boolean {
  if (filter === "all") return true;
  if (filter === "tea") return form === "tea" || form === "cooler";
  if (filter === "topical") {
    return form === "steam" || form === "gargle" || form === "bath" || form === "compress";
  }
  return form === filter;
}
