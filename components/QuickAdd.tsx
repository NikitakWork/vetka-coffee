"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { addLine } from "@/lib/cart";
import { usd, type Product } from "@/lib/catalog";
import { btnPrimary } from "./ui";

/** Quick add: 250 g of whole bean. Other weights and grinds are chosen on the product page. */
export function QuickAdd({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`${btnPrimary} ${compact ? "min-h-11 px-3 text-sm" : "w-full"}`}
        onClick={() => {
          addLine({ slug: product.slug, weight: "250", grind: "Whole bean" });
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        }}
      >
        {done ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
        {done ? (
          "Added"
        ) : compact ? (
          "Add to cart"
        ) : (
          <span>
            Add to cart<span className="hidden xl:inline">, {usd(product.price250)}</span>
          </span>
        )}
        <span className="sr-only">: {product.name}, 250 g, whole bean</span>
      </button>
      <span className="sr-only" role="status">
        {done ? `${product.name} added to cart` : ""}
      </span>
    </>
  );
}
