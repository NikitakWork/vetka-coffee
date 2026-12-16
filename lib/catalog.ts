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
  { id: "250", label: "250 г", grams: 250 },
  { id: "1000", label: "1 кг", grams: 1000 },
] as const;
export type WeightId = (typeof WEIGHTS)[number]["id"];

export const ALL_GRINDS = [
  "Зерно",
  "Воронка",
  "Аэропресс",
  "Френч-пресс",
  "Эспрессо",
  "Мока",
] as const;
export type Grind = (typeof ALL_GRINDS)[number];

export const PROFILE_LABEL: Record<Profile, string> = {
  fruit: "Ягоды и фрукты",
  floral: "Цветы и чай",
  chocolate: "Шоколад и орех",
  sweet: "Карамель и мёд",
};

export const PROFILE_COLOR: Record<Profile, string> = {
  fruit: "var(--color-cherry)",
  floral: "var(--color-moss)",
  chocolate: "var(--color-cocoa)",
  sweet: "var(--color-ochre)",
};

export const TYPE_LABEL: Record<ProductType, string> = {
  filter: "Фильтр",
  espresso: "Эспрессо",
  omni: "Универсальный",
};

export function grindsFor(type: ProductType): Grind[] {
  if (type === "filter") return ["Зерно", "Воронка", "Аэропресс", "Френч-пресс"];
  if (type === "espresso") return ["Зерно", "Эспрессо", "Мока"];
  return [...ALL_GRINDS];
}

export function priceFor(p: Product, weight: WeightId): number {
  if (weight === "250") return p.price250;
  // 1 кг стоит на 15 процентов дешевле, чем четыре пакета по 250 г
  return Math.round((p.price250 * 4 * 0.85) / 10) * 10;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const rub = (n: number) =>
  new Intl.NumberFormat("ru-RU").format(n).replace(/ /g, " ") + " ₽";

export function brightnessLabel(v: number): string {
  if (v >= 80) return "очень яркая";
  if (v >= 60) return "яркая";
  if (v >= 40) return "сбалансированная";
  if (v >= 25) return "мягкая";
  return "глубокая";
}

export interface RecipeStep {
  time: string;
  action: string;
  to: number;
}

/** Таймлайн заливов для воронки считаем из дозы и воды, чтобы цифры в рецепте не расходились. */
export function pourSteps(p: Product): RecipeStep[] {
  const { dose, water } = p.recipe;
  if (p.type === "espresso") return [];
  const bloom = dose * 3;
  const mid = Math.round((water * 0.6) / 5) * 5;
  return [
    { time: "0:00", action: "Заварка, мягко смочить весь слой", to: bloom },
    { time: "0:40", action: "Круговой налив по центру", to: mid },
    { time: "1:25", action: "Долить до полного объёма", to: water },
  ];
}

export const FACETS = {
  countries: Array.from(
    new Set(products.flatMap((p) => p.country.split(",").map((c) => c.trim()))),
  ).sort((a, b) => a.localeCompare(b, "ru")),
  processes: ["Мытая", "Натуральная", "Хани", "Анаэробная"],
  profiles: Object.keys(PROFILE_LABEL) as Profile[],
};

export function matchesProcess(p: Product, proc: string): boolean {
  return p.process.includes(proc);
}
