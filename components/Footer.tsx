import Link from "next/link";
import { container } from "./ui";

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-espresso text-card">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-4`}>
        <div className="md:col-span-1">
          <p className="font-serif text-2xl">Vetka</p>
          <p className="mt-3 max-w-[28ch] text-sm text-[#d7d2c8]">
            A roastery in Brookhaven. Batches of 6–9 kg, roasted on Tuesdays and Fridays.
          </p>
        </div>
        <div>
          <p className="font-serif text-lg">Shop</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/catalog">All coffee</Link></li>
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/cart">Cart</Link></li>
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/delivery">Delivery and payment</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-serif text-lg">Roastery</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/about">How we roast</Link></li>
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/about#price">Where the price comes from</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-serif text-lg">Order pickup</p>
          <p className="mt-3 text-sm text-[#d7d2c8]">
            Mon–Fri, 10 a.m.–6 p.m. The address is fictional: this is a practice project and no orders are accepted.
          </p>
        </div>
      </div>
      <div className="border-t border-[#4a3b33]">
        <p className={`${container} py-4 text-xs text-[#d7d2c8]`}>
          Demo store for a portfolio. The brand, prices and products are fictional; payment is not connected.
        </p>
      </div>
    </footer>
  );
}
