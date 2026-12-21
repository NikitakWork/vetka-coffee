import raw from "@/data/products.json";

export type ProductType = "filter" | "espresso" | "omni";
export type Profile = "fruit" | "floral" | "chocolate" | "sweet";

export interface Product {
  slug: string;
  name: string;
  country: string;
  region: string;
  producer: string;
  altitude: number;
  variety: string;
  process: string;
  type: ProductType;
  profile: Profile;
  roast: string;
  notes: string[];
  summary: string;
  brightness: number;
  harvest: string;
  price250: number;
  greenPerKg: number;
  bag: string;
  tag: string | null;
  story: string;
  recipe: { dose: number; water: number; temp: number; grind: string; time: string };
}

export const products = raw as Product[];

export const WEIGHTS = [
  { id: "250", label: "250 g", grams: 250 },
  { id: "1000", label: "1 kg", grams: 1000 },
] as const;
export type WeightId = (typeof WEIGHTS)[number]["id"];

export const ALL_GRINDS = [
  "Whole bean",
  "Pour-over",
  "AeroPress",
  "French press",
  "Espresso",
  "Moka pot",
] as const;
export type Grind = (typeof ALL_GRINDS)[number];

export const PROFILE_LABEL: Record<Profile, string> = {
  fruit: "Berries and fruit",
  floral: "Flowers and tea",
  chocolate: "Chocolate and nuts",
  sweet: "Caramel and honey",
};

export const PROFILE_COLOR: Record<Profile, string> = {
  fruit: "var(--color-cherry)",
  floral: "var(--color-moss)",
  chocolate: "var(--color-cocoa)",
  sweet: "var(--color-ochre)",
};

export const TYPE_LABEL: Record<ProductType, string> = {
  filter: "Filter",
  espresso: "Espresso",
  omni: "All-round",
};

export function grindsFor(type: ProductType): Grind[] {
  if (type === "filter") return ["Whole bean", "Pour-over", "AeroPress", "French press"];
  if (type === "espresso") return ["Whole bean", "Espresso", "Moka pot"];
  return [...ALL_GRINDS];
}

export function priceFor(p: Product, weight: WeightId): number {
  if (weight === "250") return p.price250;
  // 1 kg costs 15 percent less than four 250 g bags
  return Math.round(p.price250 * 4 * 0.85);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export function brightnessLabel(v: number): string {
  if (v >= 80) return "very bright";
  if (v >= 60) return "bright";
  if (v >= 40) return "balanced";
  if (v >= 25) return "soft";
  return "deep";
}

export interface RecipeStep {
  time: string;
  action: string;
  to: number;
}

/** The pour timeline is derived from dose and water so the recipe numbers never drift apart. */
export function pourSteps(p: Product): RecipeStep[] {
  const { dose, water } = p.recipe;
  if (p.type === "espresso") return [];
  const bloom = dose * 3;
  const mid = Math.round((water * 0.6) / 5) * 5;
  return [
    { time: "0:00", action: "Bloom: gently wet the whole bed", to: bloom },
    { time: "0:40", action: "Circular pour from the center", to: mid },
    { time: "1:25", action: "Top up to the full volume", to: water },
  ];
}

export const FACETS = {
  countries: Array.from(
    new Set(products.flatMap((p) => p.country.split(",").map((c) => c.trim()))),
  ).sort((a, b) => a.localeCompare(b, "en")),
  processes: ["Washed", "Natural", "Honey", "Anaerobic"],
  profiles: Object.keys(PROFILE_LABEL) as Profile[],
};

export function matchesProcess(p: Product, proc: string): boolean {
  return p.process.includes(proc);
}
