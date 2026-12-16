"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { addLine } from "@/lib/cart";
import { rub, type Product } from "@/lib/catalog";
import { btnPrimary } from "./ui";

/** Быстрое добавление: 250 г в зерне. Другой вес и помол выбираются на странице товара. */
export function QuickAdd({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`${btnPrimary} ${compact ? "min-h-11 px-3 text-sm" : "w-full"}`}
        onClick={() => {
          addLine({ slug: product.slug, weight: "250", grind: "Зерно" });
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        }}
      >
        {done ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
        {done ? (
          "Добавлено"
        ) : compact ? (
          "В корзину"
        ) : (
          <span>
            В корзину<span className="hidden xl:inline">, {rub(product.price250)}</span>
          </span>
        )}
        <span className="sr-only">: {product.name}, 250 г, в зёрнах</span>
      </button>
      <span className="sr-only" role="status">
        {done ? `${product.name} добавлен в корзину` : ""}
      </span>
    </>
  );
}
