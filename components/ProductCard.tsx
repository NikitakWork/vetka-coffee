import Link from "next/link";
import { PROFILE_COLOR, usd, TYPE_LABEL, type Product } from "@/lib/catalog";
import { Bag } from "./Bag";
import { QuickAdd } from "./QuickAdd";
import { TasteScale } from "./TasteScale";

export function ProductCard({ product: p, level = 3 }: { product: Product; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <article className="flex h-full flex-col">
      <Link
        href={`/catalog/${p.slug}`}
        className="group relative block bg-card px-3 pb-3 pt-7 md:px-6 md:pb-4 md:pt-8"
        aria-hidden="true"
        tabIndex={-1}
      >
        {p.tag && (
          <span className="absolute left-3 top-3 bg-espresso px-2 py-0.5 text-xs text-card">{p.tag}</span>
        )}
        <Bag product={p} decorative className="mx-auto h-auto w-[85%] max-w-[220px] transition-transform duration-300 group-hover:-translate-y-1" />
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <H className="text-lg md:text-xl">
          <Link href={`/catalog/${p.slug}`} className="hover:underline underline-offset-4">
            {p.name}
          </Link>
        </H>
        <p className="mt-1 text-sm text-ash">
          {p.country}, {p.process.toLowerCase()}, {TYPE_LABEL[p.type].toLowerCase()}
        </p>
        <ul className="mt-2 space-y-0.5 text-sm md:mt-3 md:space-y-1">
          {p.notes.map((n) => (
            <li key={n} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: PROFILE_COLOR[p.profile] }}
              />
              {n}
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <TasteScale value={p.brightness} size="sm" />
        </div>
        <p className="tnum mt-4 text-base">
          from {usd(p.price250)} <span className="text-sm text-ash">/ 250 g</span>
        </p>
        <div className="mt-auto pt-3">
          <QuickAdd product={p} />
        </div>
      </div>
    </article>
  );
}
