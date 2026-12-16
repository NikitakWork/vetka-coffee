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
  rub,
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
    description: `${p.name}: ${p.notes.join(", ")}. ${p.process}, ${p.altitude} м, урожай ${p.harvest.toLowerCase()}. От ${rub(p.price250)} за 250 г.`,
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
        <nav aria-label="Хлебные крошки" className="text-sm text-ash">
          <Link href="/catalog" className="underline underline-offset-4">
            Кофе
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
              {PROFILE_LABEL[p.profile]}, чашка {brightnessLabel(p.brightness)}. Обжарка: {p.roast.toLowerCase()}.
            </p>
          </div>

          <div className="mt-8">
            <PurchasePanel product={p} />
          </div>
          <p className="mt-6 border-t border-line-soft pt-4 text-sm text-ash">
            Обжарим в ближайший вторник или пятницу и отправим на следующий день. Подробнее в{" "}
            <Link href="/delivery" className="underline underline-offset-4">
              условиях доставки
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={`${container} grid gap-10 py-10 lg:grid-cols-[5fr_7fr] lg:gap-16`} aria-labelledby="about-coffee">
        <div>
          <h2 id="about-coffee" className="mb-5 text-3xl">
            О кофе
          </h2>
          <Facts
            rows={[
              ["Страна", p.country],
              ["Регион", p.region],
              ["Производитель", p.producer],
              ["Высота", `${p.altitude} м`],
              ["Сорт", p.variety],
              ["Обработка", p.process],
              ["Обжарка", p.roast],
              ["Тип", TYPE_LABEL[p.type]],
              ["Урожай", p.harvest],
            ]}
          />
        </div>
        <div className="self-start border-t border-espresso/80">
          <Accordion title="Как произведён" open>
            <p className="prose-serif">{p.story}</p>
          </Accordion>
          <Accordion title="Сколько мы заплатили за зелёный кофе">
            <p>
              <span className="tnum font-medium">{rub(p.greenPerKg)}</span> за килограмм зелёного зерна, цена экспортёру. В жареном виде кофе стоит дороже: при обжарке зерно теряет около 16% веса, а ещё в цене обжарка, упаковка, доставка и работа команды. Цена за килограмм жареного у нас сейчас {rub(p.price250 * 4)}.
            </p>
          </Accordion>
          <Accordion title="Как хранить">
            <p>
              В закрытом пакете, вдали от плиты и света. Открытый пакет лучше выпить за 3–4 недели. В холодильник и морозилку не убирайте: зерно впитывает запахи и влагу.
            </p>
          </Accordion>
        </div>
      </section>

      <section className={`${container} py-10`} aria-labelledby="recipe">
        <h2 id="recipe" className="mb-6 text-3xl">
          Рецепт: {espresso ? "эспрессо" : "воронка V60"}
        </h2>
        <div className={`grid gap-10 lg:gap-12 ${espresso ? "lg:grid-cols-2" : "lg:grid-cols-[260px_1fr_1fr]"}`}>
          {!espresso && (
            <Photo photo={PHOTOS.v60} aspect="aspect-[3/4]" sizes="260px" className="hidden lg:block" />
          )}
          <Facts
            rows={
              espresso
                ? [
                    ["Кофе", `${p.recipe.dose} г`],
                    ["Выход", `${p.recipe.water} г напитка`],
                    ["Температура", `${p.recipe.temp} °C`],
                    ["Помол", p.recipe.grind],
                    ["Время", `${p.recipe.time}`],
                  ]
                : [
                    ["Кофе", `${p.recipe.dose} г`],
                    ["Вода", `${p.recipe.water} г`],
                    ["Температура", `${p.recipe.temp} °C`],
                    ["Помол", p.recipe.grind],
                    ["Общее время", p.recipe.time],
                  ]
            }
          />
          <div>
            {espresso ? (
              <p className="prose-serif">
                Начните с этой настройки и подстраивайте помол: если выход идёт быстрее {p.recipe.time.replace("0:", "")} секунд, мелите тоньше, если медленнее, грубее. Чашка с кислинкой, как у недозрелой ягоды, значит, экстракция недостаточна.
              </p>
            ) : (
              <ol className="border-t border-line-soft">
                {steps.map((s) => (
                  <li key={s.time} className="grid grid-cols-[4rem_1fr_auto] gap-4 border-b border-line-soft py-3">
                    <span className="tnum text-ash">{s.time}</span>
                    <span>{s.action}</span>
                    <span className="tnum">до {s.to} г</span>
                  </li>
                ))}
                <li className="grid grid-cols-[4rem_1fr_auto] gap-4 border-b border-line-soft py-3">
                  <span className="tnum text-ash">{p.recipe.time}</span>
                  <span>Слив закончен</span>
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
            Похожие по вкусу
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
