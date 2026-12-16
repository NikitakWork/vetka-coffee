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
import { getProduct, priceFor, rub } from "@/lib/catalog";
import { Bag } from "./Bag";
import { btnPrimary, btnSecondary } from "./ui";

export function CartView() {
  const lines = useCart();
  const { count, subtotal, shipping, total } = cartSummary(lines);
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="border border-line-soft bg-card p-8">
        <h2 className="text-2xl">Это демо-магазин, заказ не отправлен</h2>
        <p className="mt-3 max-w-[56ch] text-ash">
          Оплата и приём заказов здесь не подключены: сайт сделан для портфолио, а бренд вымышлен. Корзина осталась в вашем браузере.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={btnSecondary} onClick={() => setOrdered(false)}>
            Вернуться к корзине
          </button>
          <Link href="/catalog" className={btnPrimary}>
            В каталог
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="border border-line-soft bg-card p-8">
        <p className="font-serif text-2xl">В корзине пусто</p>
        <p className="mt-2 max-w-[48ch] text-ash">
          Начните с кофе для фильтра или эспрессо: у каждой партии указана высота, обработка и дата урожая.
        </p>
        <Link href="/catalog" className={`${btnPrimary} mt-6`}>
          Выбрать кофе
        </Link>
      </div>
    );
  }

  const left = Math.max(0, FREE_SHIPPING_FROM - subtotal);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
      <section aria-labelledby="cart-lines">
        <h2 id="cart-lines" className="sr-only">
          Товары в корзине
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
                    {l.weight === "250" ? "250 г" : "1 кг"}, помол: {l.grind.toLowerCase()}
                  </p>
                  <p className="tnum mt-1 text-sm text-ash">{rub(priceFor(p, l.weight))} за пакет</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center border border-line bg-card" role="group" aria-label={`Количество: ${p.name}`}>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center hover:bg-paper"
                        onClick={() => setQty(l, l.qty - 1)}
                        aria-label="Уменьшить количество"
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
                        aria-label="Увеличить количество"
                      >
                        <Plus size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(l)}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ash underline underline-offset-4 hover:text-espresso"
                    >
                      <Trash2 size={16} aria-hidden="true" /> Убрать
                      <span className="sr-only">: {p.name}</span>
                    </button>
                  </div>
                </div>
                <p className="tnum col-start-2 text-lg sm:col-start-auto sm:text-right">{rub(lineTotal(l))}</p>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={clearCart} className="mt-4 inline-flex min-h-11 items-center text-sm text-ash underline underline-offset-4 hover:text-espresso">
          Очистить корзину
        </button>
      </section>

      <aside aria-labelledby="summary" className="self-start bg-card p-6">
        <h2 id="summary" className="text-xl">
          Итого
        </h2>
        <dl className="tnum mt-4 space-y-2 text-base">
          <div className="flex justify-between">
            <dt>Пакетов: {count}</dt>
            <dd>{rub(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Доставка</dt>
            <dd>{shipping === 0 ? "бесплатно" : rub(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-line-soft pt-3 text-lg font-medium">
            <dt>К оплате</dt>
            <dd>{rub(total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-ash">
          {left > 0
            ? `До бесплатной доставки не хватает ${rub(left)}.`
            : "Доставка по России бесплатна от 3 500 ₽."}
        </p>
        <button type="button" className={`${btnPrimary} mt-5 w-full`} onClick={() => setOrdered(true)}>
          Оформить заказ
        </button>
        <p className="mt-3 text-sm text-ash">
          Сроки и стоимость подробно на странице{" "}
          <Link href="/delivery" className="underline underline-offset-4">
            доставки
          </Link>
          .
        </p>
      </aside>
    </div>
  );
}
