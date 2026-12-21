"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { cartSummary, useCart } from "@/lib/cart";
import { container } from "./ui";

const NAV = [
  { href: "/catalog", label: "Coffee" },
  { href: "/about", label: "Roasting" },
  { href: "/delivery", label: "Delivery" },
];

function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 font-serif text-2xl" aria-label="Vetka, home">
      <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
        <path d="M4 24 C10 20 14 14 22 4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="11" cy="15" r="3.2" fill="var(--color-cherry)" />
        <circle cx="16.5" cy="10" r="3.2" fill="var(--color-cherry)" />
        <circle cx="8" cy="21" r="2.6" fill="var(--color-cherry)" />
      </svg>
      <span className="tracking-tight">Vetka</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const { count } = cartSummary(useCart());
  return (
    <header className="border-b border-line-soft bg-paper">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3 md:py-4`}>
        <Logo />
        <nav aria-label="Main" className="order-3 flex w-full gap-6 md:order-2 md:w-auto md:flex-1 md:justify-center">
          {NAV.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center border-b-2 text-base ${
                  active ? "border-cherry" : "border-transparent hover:border-line"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/cart"
          className="order-2 inline-flex min-h-11 items-center gap-2 md:order-3"
          aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
        >
          <ShoppingBag size={22} strokeWidth={1.5} aria-hidden="true" />
          <span className="tnum min-w-4 text-base" aria-hidden="true">
            {count > 0 ? count : ""}
          </span>
        </Link>
      </div>
    </header>
  );
}
