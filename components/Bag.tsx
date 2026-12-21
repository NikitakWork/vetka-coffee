import type { Product } from "@/lib/catalog";

function splitName(name: string): string[] {
  const clean = name.split(",")[0].trim();
  if (clean.length <= 11 || !clean.includes(" ")) return [clean];
  const words = clean.split(" ");
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** Our own packaging illustration: not a photo and not someone else's brand. */
export function Bag({
  product,
  className,
  decorative = false,
}: {
  product: Pick<Product, "name" | "bag" | "country" | "process" | "notes" | "altitude" | "harvest">;
  className?: string;
  decorative?: boolean;
}) {
  const lines = splitName(product.name);
  const country = product.country.split(",")[0];
  const nameY = 168 - (lines.length - 1) * 10;
  return (
    <svg
      viewBox="0 0 240 320"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `Coffee bag: ${product.name}, ${country}`}
    >
      <ellipse cx="120" cy="310" rx="92" ry="6" fill="#2b1e18" opacity="0.14" />
      <path
        d="M32 34 H208 L218 296 Q218 308 206 308 H34 Q22 308 22 296 Z"
        fill={product.bag}
      />
      <path d="M32 34 H208 L209 62 H31 Z" fill="#000" opacity="0.14" />
      <path d="M31 62 H209" stroke="#fff" strokeOpacity="0.28" />
      <path d="M32 40 H208 M32 46 H208 M32 52 H208" stroke="#fff" strokeOpacity="0.12" />
      <path d="M22 296 Q120 284 218 296" fill="none" stroke="#000" strokeOpacity="0.12" />
      <rect x="48" y="102" width="144" height="168" fill="#f7f6f2" />
      <text
        x="60"
        y="124"
        style={{ font: "500 10px var(--font-golos), sans-serif" }}
        fill="#6b6258"
      >
        Vetka
      </text>
      <line x1="60" y1="132" x2="180" y2="132" stroke="#c9c5bb" />
      {lines.map((l, i) => (
        <text
          key={l}
          x="60"
          y={nameY + i * 22}
          style={{
            font: `500 ${Math.min(20, (20 * 10.5) / l.length).toFixed(1)}px var(--font-literata), Georgia, serif`,
          }}
          fill="#2b1e18"
        >
          {l}
        </text>
      ))}
      <text
        x="60"
        y={nameY + lines.length * 22 + 2}
        style={{ font: "400 10px var(--font-golos), sans-serif" }}
        fill="#6b6258"
      >
        {country}, {product.process.toLowerCase()}
      </text>
      <line x1="60" y1="226" x2="180" y2="226" stroke="#c9c5bb" />
      <text x="60" y="241" style={{ font: "400 9px var(--font-golos), sans-serif" }} fill="#2b1e18">
        {product.notes[0]}
      </text>
      <text x="60" y="253" style={{ font: "400 9px var(--font-golos), sans-serif" }} fill="#2b1e18">
        {product.notes[1]}
      </text>
      <text x="60" y="265" style={{ font: "400 9px var(--font-golos), sans-serif" }} fill="#2b1e18">
        {product.notes[2]}
      </text>
      <text
        x="180"
        y="265"
        textAnchor="end"
        style={{ font: "400 9px var(--font-golos), sans-serif" }}
        fill="#6b6258"
      >
        {product.altitude} m
      </text>
    </svg>
  );
}
