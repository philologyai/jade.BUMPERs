export type Ending = {
  tld: string;
  price: number;
};

export type Plan = {
  id: string;
  name: string;
  price: number;
  kicker: string;
  summary: string;
  points: string[];
};

export const ENDINGS: Ending[] = [
  { tld: "com", price: 14.95 },
  { tld: "net", price: 15.95 },
  { tld: "org", price: 14.95 },
  { tld: "co", price: 22.95 },
  { tld: "io", price: 36.95 },
  { tld: "app", price: 17.95 },
];

export const PLANS: Plan[] = [
  {
    id: "budget",
    name: "Budget",
    price: 14.95,
    kicker: "Named on the old listing",
    summary:
      "Shared Linux for a personal, hobby, or small-business site that does not need a database.",
    points: ["One site", "Shared Linux", "No database", "24×7 desk"],
  },
  {
    id: "studio",
    name: "Studio",
    price: 49,
    kicker: "Inside the published range",
    summary: "A database, five sites, and a nightly copy. Same desk, more room.",
    points: ["Five sites", "Database", "Nightly copies", "24×7 desk"],
  },
  {
    id: "house",
    name: "House",
    price: 99.95,
    kicker: "Top of the published range",
    summary: "Twenty-five sites, a staging copy, and first place in the queue.",
    points: ["Twenty-five sites", "Staging", "Priority desk", "24×7 support"],
  },
];

const RESERVED = new Set([
  "google",
  "amazon",
  "facebook",
  "apple",
  "microsoft",
  "youtube",
  "instagram",
  "twitter",
  "netflix",
  "wikipedia",
  "github",
  "needa",
]);

const TRIES = ["lumen", "harbor", "paperbird"];

export const TRY_NAMES = TRIES;

export function money(amount: number) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function normalizeName(raw: string): { label: string; error: string | null } {
  let value = raw.trim().toLowerCase();
  value = value.replace(/^https?:\/\//, "");
  value = value.replace(/^www\./, "");
  value = value.split("/")[0] ?? "";
  value = value.split("?")[0] ?? "";
  if (value.includes(".")) value = value.split(".")[0] ?? "";
  value = value.replace(/[^a-z0-9-]/g, "");
  value = value.replace(/^-+|-+$/g, "");
  if (value.length > 40) value = value.slice(0, 40);
  if (value.length < 2) {
    return { label: value, error: "Use at least two letters or numbers." };
  }
  return { label: value, error: null };
}

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function isOpen(label: string, tld: string) {
  if (RESERVED.has(label)) return false;
  if (label === "needadot" && tld === "com") return false;
  const slot = tld === "com" ? 3 : tld === "io" ? 4 : 5;
  return hash(`${label}.${tld}`) % slot !== 0;
}

export type SearchRow = {
  fqdn: string;
  tld: string;
  open: boolean;
  price: number;
};

export function searchName(label: string): SearchRow[] {
  return ENDINGS.map((ending) => ({
    fqdn: `${label}.${ending.tld}`,
    tld: ending.tld,
    open: isOpen(label, ending.tld),
    price: ending.price,
  }));
}
