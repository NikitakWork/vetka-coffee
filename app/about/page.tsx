import type { Metadata } from "next";
import Link from "next/link";
import { Facts } from "@/components/Parts";
import { Photo } from "@/components/Photo";
import { PHOTOS } from "@/lib/photos";
import { btnPrimary, container } from "@/components/ui";
import { products, usd } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Roasting",
  description: "How the Vetka roastery works: the machine, the roast profile, cupping, green coffee sourcing and what makes up the price.",
};

export default function About() {
  const green = products.map((p) => p.greenPerKg);
  const minG = Math.min(...green);
  const maxG = Math.max(...green);
  return (
    <>
      <section className={`${container} py-12 md:py-20`}>
        <h1 className="max-w-[20ch] text-5xl">A small roastery in Brookhaven</h1>
        <p className="prose-serif mt-6 text-ash">
          Vetka started with one 12 kg machine and a cupping table. Today the range has {products.length} items, and we roast and taste every one ourselves before it goes on sale.
        </p>
        <p className="mt-3 text-sm text-ash">The brand and the roastery are fictional; the site was built for a portfolio.</p>
      </section>

      <section className={`${container} grid gap-10 py-10 lg:grid-cols-2 lg:gap-16`} aria-labelledby="roast-h">
        <Photo photo={PHOTOS.roaster} note="Illustration, not shot at Vetka." />
        <div>
          <h2 id="roast-h" className="text-3xl">
            How we roast
          </h2>
          <p className="prose-serif mt-5">
            We roast light filter lots from a low starting temperature and for a long time, about 10 minutes: the acidity stays bright and the sweetness has time to develop. Espresso is roasted to the middle of first crack with a short pause after it, which gives a dense flavor without bitterness.
          </p>
          <div className="mt-6">
            <Facts
              rows={[
                ["Machine", "drum, 12 kg capacity"],
                ["Batch", "6–9 kg"],
                ["Filter", "9–10 minutes, 12–14% weight loss"],
                ["Espresso", "11–12 minutes, 15–16% weight loss"],
                ["Resting", "3 days for filter, 5 for espresso"],
                ["Quality control", "every batch is cupped, color is measured with a colorimeter"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className={`${container} grid gap-10 py-10 lg:grid-cols-2 lg:gap-16`} aria-labelledby="source-h">
        <div className="lg:order-2">
          <Photo photo={PHOTOS.drying} aspect="aspect-[4/3]" position="object-[50%_62%]" note="Illustration, the station is not from our catalog." />
        </div>
        <div>
          <h2 id="source-h" className="text-3xl">
            Where the beans come from
          </h2>
          <p className="prose-serif mt-5">
            We work with eight countries and buy from exporters and cooperatives, not on the exchange. We take most lots from the same stations year after year, so we know how the beans behave in the roaster. Each lot goes through three samples: one before purchase, a pre-shipment sample and one on arrival.
          </p>
          <p className="prose-serif mt-4">
            Each lot’s page lists the producer, altitude, variety and harvest date. If we do not know something, we say so instead of making it up.
          </p>
        </div>
      </section>

      <section id="price" className={`${container} py-10`} aria-labelledby="price-h">
        <div className="bg-card p-6 md:p-10">
          <h2 id="price-h" className="text-3xl">
            What makes up the price
          </h2>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <p className="prose-serif">
              We buy green coffee at {usd(minG)} to {usd(maxG)} per kilogram, depending on the lot. Roasting removes about 16 percent of the weight, so 250 g of finished coffee takes about 300 g of green. On top of that come roasting, valve packaging, shipping across the US and people’s wages.
            </p>
            <Facts
              rows={[
                ["Green coffee", "45–60% of the price"],
                ["Roasting and packaging", "10–15%"],
                ["Shipping and services", "10–15%"],
                ["Team and rent", "15–25%"],
              ]}
            />
          </div>
          <p className="mt-4 text-sm text-ash">The shares are approximate; this is a practice example for the storefront.</p>
        </div>
      </section>

      <section className={`${container} py-12`}>
        <Link href="/catalog" className={btnPrimary}>
          Choose coffee
        </Link>
      </section>
    </>
  );
}
