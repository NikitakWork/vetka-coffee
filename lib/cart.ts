"use client";

import { useSyncExternalStore } from "react";
import { getProduct, priceFor, type Grind, type WeightId } from "./catalog";

export interface CartLine {
  slug: string;
  weight: WeightId;
  grind: Grind;
  qty: number;
}

const KEY = "vetka-cart-v1";
export const FREE_SHIPPING_FROM = 3500;
export const SHIPPING_COST = 350;

const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const same = (a: CartLine, b: CartLine) =>
  a.slug === b.slug && a.weight === b.weight && a.grind === b.grind;

function emit() {
  listeners.forEach((l) => l());
}

function read(): CartLine[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(parsed)) return EMPTY;
    // отбрасываем строки, которых больше нет в каталоге
    return parsed.filter(
      (l: CartLine) => getProduct(l.slug) && l.qty > 0 && (l.weight === "250" || l.weight === "1000"),
    );
  } catch {
    return EMPTY;
  }
}

function save(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* приватный режим или переполнение: корзина живёт до перезагрузки */
  }
  emit();
}

function subscribe(cb: () => void) {
  if (!loaded) {
    loaded = true;
    lines = read();
  }
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      lines = read();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  // подписка произошла после первого рендера: сообщаем о загруженных данных
  queueMicrotask(cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => lines,
    () => EMPTY,
  );
}

export function addLine(line: Omit<CartLine, "qty">, qty = 1) {
  const next = lines.map((l) => ({ ...l }));
  const hit = next.find((l) => same(l, line as CartLine));
  if (hit) hit.qty = Math.min(20, hit.qty + qty);
  else next.push({ ...line, qty });
  save(next);
}

export function setQty(line: CartLine, qty: number) {
  if (qty <= 0) return removeLine(line);
  save(lines.map((l) => (same(l, line) ? { ...l, qty: Math.min(20, qty) } : l)));
}

export function removeLine(line: CartLine) {
  save(lines.filter((l) => !same(l, line)));
}

export function clearCart() {
  save(EMPTY);
}

export function lineTotal(l: CartLine): number {
  const p = getProduct(l.slug);
  return p ? priceFor(p, l.weight) * l.qty : 0;
}

export function cartSummary(ls: CartLine[]) {
  const count = ls.reduce((n, l) => n + l.qty, 0);
  const subtotal = ls.reduce((n, l) => n + lineTotal(l), 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
