"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import {
  cartSummary,
  clearCart,
  FREE_SHIPPING_FROM,
  lineTotal,
  removeLine,
  setQty,
  useCart,
} from "@/lib/cart";
import { getProduct, priceFor, usd } from "@/lib/catalog";
import { Bag } from "./Bag";
import { btnPrimary, btnSecondary } from "./ui";

export function CartView() {
  const lines = useCart();
  const { count, subtotal, shipping, total } = cartSummary(lines);
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="border border-line-soft bg-card p-8">
        <h2 className="text-2xl">This is a demo store, the order was not sent</h2>
        <p className="mt-3 max-w-[56ch] text-ash">
          Payment and order handling are not connected here: the site was built for a portfolio and the brand is fictional. Your cart stays in your browser.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={btnSecondary} onClick={() => setOrdered(false)}>
            Back to cart
          </button>
          <Link href="/catalog" className={btnPrimary}>
            To the catalog
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="border border-line-soft bg-card p-8">
        <p className="font-serif text-2xl">Your cart is empty</p>
        <p className="mt-2 max-w-[48ch] text-ash">
          Start with a filter or espresso coffee: every lot lists its altitude, process and harvest date.
        </p>
        <Link href="/catalog" className={`${btnPrimary} mt-6`}>
          Choose coffee
        </Link>
      </div>
    );
  }

  const left = Math.max(0, FREE_SHIPPING_FROM - subtotal);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
      <section aria-labelledby="cart-lines">
        <h2 id="cart-lines" className="sr-only">
          Items in cart
        </h2>
        <ul className="divide-y divide-line-soft border-y border-line-soft">
          {lines.map((l) => {
            const p = getProduct(l.slug)!;
            return (
              <li key={`${l.slug}-${l.weight}-${l.grind}`} className="grid grid-cols-[88px_1fr] gap-4 py-5 sm:grid-cols-[104px_1fr_auto]">
                <Link href={`/catalog/${p.slug}`} className="bg-card p-2" aria-label={p.name}>
                  <Bag product={p} decorative className="h-auto w-full" />
                </Link>
                <div>
                  <h3 className="text-lg">
                    <Link href={`/catalog/${p.slug}`} className="underline-offset-4 hover:underline">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ash">
                    {l.weight === "250" ? "250 g" : "1 kg"}, grind: {l.grind.toLowerCase()}
                  </p>
                  <p className="tnum mt-1 text-sm text-ash">{usd(priceFor(p, l.weight))} per bag</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center border border-line bg-card" role="group" aria-label={`Quantity: ${p.name}`}>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center hover:bg-paper"
                        onClick={() => setQty(l, l.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} aria-hidden="true" />
                      </button>
                      <span className="tnum w-8 text-center" aria-live="polite">
                        {l.qty}
                      </span>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center hover:bg-paper"
                        onClick={() => setQty(l, l.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(l)}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ash underline underline-offset-4 hover:text-espresso"
                    >
                      <Trash2 size={16} aria-hidden="true" /> Remove
                      <span className="sr-only">: {p.name}</span>
                    </button>
                  </div>
                </div>
                <p className="tnum col-start-2 text-lg sm:col-start-auto sm:text-right">{usd(lineTotal(l))}</p>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={clearCart} className="mt-4 inline-flex min-h-11 items-center text-sm text-ash underline underline-offset-4 hover:text-espresso">
          Clear cart
        </button>
      </section>

      <aside aria-labelledby="summary" className="self-start bg-card p-6">
        <h2 id="summary" className="text-xl">
          Order summary
        </h2>
        <dl className="tnum mt-4 space-y-2 text-base">
          <div className="flex justify-between">
            <dt>Bags: {count}</dt>
            <dd>{usd(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{shipping === 0 ? "free" : usd(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-line-soft pt-3 text-lg font-medium">
            <dt>Total due</dt>
            <dd>{usd(total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-ash">
          {left > 0
            ? `${usd(left)} more for free shipping.`
            : `Shipping is free on orders from ${usd(FREE_SHIPPING_FROM)}.`}
        </p>
        <button type="button" className={`${btnPrimary} mt-5 w-full`} onClick={() => setOrdered(true)}>
          Place order
        </button>
        <p className="mt-3 text-sm text-ash">
          Delivery times and costs are explained on the{" "}
          <Link href="/delivery" className="underline underline-offset-4">
            delivery page
          </Link>
          .
        </p>
      </aside>
    </div>
  );
}
