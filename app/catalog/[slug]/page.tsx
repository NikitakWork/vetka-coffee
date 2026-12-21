import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bag } from "@/components/Bag";
import { ProductCard } from "@/components/ProductCard";
import { PurchasePanel } from "@/components/PurchasePanel";
import { TasteScale } from "@/components/TasteScale";
import { Accordion, Facts } from "@/components/Parts";
import { Photo } from "@/components/Photo";
import { PHOTOS } from "@/lib/photos";
import { container } from "@/components/ui";
import {
  brightnessLabel,
  getProduct,
  pourSteps,
  PROFILE_COLOR,
  PROFILE_LABEL,
  products,
  usd,
  TYPE_LABEL,
} from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.country}`,
    description: `${p.name}: ${p.notes.join(", ")}. ${p.process}, ${p.altitude} m, harvest ${p.harvest}. From ${usd(p.price250)} per 250 g.`,
  };
}

export default async function ProductPage({ params }: PageProps<"/catalog/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const steps = pourSteps(p);
  const related = products.filter((x) => x.slug !== p.slug && x.profile === p.profile).slice(0, 3);
  const espresso = p.type === "espresso";

  return (
    <>
      <div className={`${container} pt-6`}>
        <nav aria-label="Breadcrumb" className="text-sm text-ash">
          <Link href="/catalog" className="underline underline-offset-4">
            Coffee
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{p.name}</span>
        </nav>
      </div>

      <section className={`${container} grid gap-8 py-8 md:py-12 lg:grid-cols-[7fr_5fr] lg:gap-16`}>
        <div className="flex items-center justify-center bg-card px-6 py-10 lg:sticky lg:top-6 lg:self-start">
          <Bag product={p} className="h-auto w-full max-w-[360px]" />
        </div>
        <div>
          {p.tag && <p className="mb-2 inline-block bg-espresso px-2 py-0.5 text-sm text-card">{p.tag}</p>}
          <h1 className="text-4xl">{p.name}</h1>
          <p className="mt-2 text-base text-ash">
            {p.country}, {p.region}
          </p>
          <p className="prose-serif mt-5">{p.summary}</p>

          <div className="mt-6 bg-card p-5">
            <ul className="space-y-1.5">
              {p.notes.map((n) => (
                <li key={n} className="flex items-center gap-3 text-lg">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: PROFILE_COLOR[p.profile] }} />
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <TasteScale value={p.brightness} />
            </div>
            <p className="mt-3 text-sm text-ash">
              {PROFILE_LABEL[p.profile]}, {brightnessLabel(p.brightness)} cup. Roast: {p.roast.toLowerCase()}.
            </p>
          </div>

          <div className="mt-8">
            <PurchasePanel product={p} />
          </div>
          <p className="mt-6 border-t border-line-soft pt-4 text-sm text-ash">
            We will roast on the next Tuesday or Friday and ship the day after. More in the{" "}
            <Link href="/delivery" className="underline underline-offset-4">
              delivery terms
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={`${container} grid gap-10 py-10 lg:grid-cols-[5fr_7fr] lg:gap-16`} aria-labelledby="about-coffee">
        <div>
          <h2 id="about-coffee" className="mb-5 text-3xl">
            About this coffee
          </h2>
          <Facts
            rows={[
              ["Country", p.country],
              ["Region", p.region],
              ["Producer", p.producer],
              ["Altitude", `${p.altitude} m`],
              ["Variety", p.variety],
              ["Process", p.process],
              ["Roast", p.roast],
              ["Type", TYPE_LABEL[p.type]],
              ["Harvest", p.harvest],
            ]}
          />
        </div>
        <div className="self-start border-t border-espresso/80">
          <Accordion title="How it was produced" open>
            <p className="prose-serif">{p.story}</p>
          </Accordion>
          <Accordion title="What we paid for the green coffee">
            <p>
              <span className="tnum font-medium">{usd(p.greenPerKg)}</span> per kilogram of green beans, the price paid to the exporter. Roasted coffee costs more: beans lose about 16% of their weight in the roaster, and the price also covers roasting, packaging, shipping and the team’s work. Our price per kilogram of roasted coffee is currently {usd(p.price250 * 4)}.
            </p>
          </Accordion>
          <Accordion title="How to store it">
            <p>
              Keep it in the sealed bag, away from the stove and light. Drink an opened bag within 3–4 weeks. Do not put it in the fridge or freezer: the beans absorb odors and moisture.
            </p>
          </Accordion>
        </div>
      </section>

      <section className={`${container} py-10`} aria-labelledby="recipe">
        <h2 id="recipe" className="mb-6 text-3xl">
          Recipe: {espresso ? "espresso" : "V60 pour-over"}
        </h2>
        <div className={`grid gap-10 lg:gap-12 ${espresso ? "lg:grid-cols-2" : "lg:grid-cols-[260px_1fr_1fr]"}`}>
          {!espresso && (
            <Photo photo={PHOTOS.v60} aspect="aspect-[3/4]" sizes="260px" className="hidden lg:block" />
          )}
          <Facts
            rows={
              espresso
                ? [
                    ["Coffee", `${p.recipe.dose} g`],
                    ["Yield", `${p.recipe.water} g of drink`],
                    ["Temperature", `${p.recipe.temp} °C`],
                    ["Grind", p.recipe.grind],
                    ["Time", `${p.recipe.time}`],
                  ]
                : [
                    ["Coffee", `${p.recipe.dose} g`],
                    ["Water", `${p.recipe.water} g`],
                    ["Temperature", `${p.recipe.temp} °C`],
                    ["Grind", p.recipe.grind],
                    ["Total time", p.recipe.time],
                  ]
            }
          />
          <div>
            {espresso ? (
              <p className="prose-serif">
                Start with this setting and adjust the grind: if the shot runs faster than {p.recipe.time.replace("0:", "")} seconds, grind finer; if slower, grind coarser. A cup with a sourness like an unripe berry means the extraction is too low.
              </p>
            ) : (
              <ol className="border-t border-line-soft">
                {steps.map((s) => (
                  <li key={s.time} className="grid grid-cols-[4rem_1fr_auto] gap-4 border-b border-line-soft py-3">
                    <span className="tnum text-ash">{s.time}</span>
                    <span>{s.action}</span>
                    <span className="tnum">to {s.to} g</span>
                  </li>
                ))}
                <li className="grid grid-cols-[4rem_1fr_auto] gap-4 border-b border-line-soft py-3">
                  <span className="tnum text-ash">{p.recipe.time}</span>
                  <span>Drawdown finished</span>
                  <span />
                </li>
              </ol>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className={`${container} py-12`} aria-labelledby="related">
          <h2 id="related" className="mb-8 text-3xl">
            Similar in flavor
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard product={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
