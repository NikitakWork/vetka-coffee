import Link from "next/link";
import { Bag } from "@/components/Bag";
import { QuickAdd } from "@/components/QuickAdd";
import { TasteScale } from "@/components/TasteScale";
import { btnPrimary, btnSecondary, container } from "@/components/ui";
import { Facts } from "@/components/Parts";
import { Photo } from "@/components/Photo";
import { PHOTOS } from "@/lib/photos";
import { getProduct, products, rub } from "@/lib/catalog";

const FEATURED = ["kenya-gichathaini", "ethiopia-daka-kochere", "colombia-narino-sidra", "guatemala-huehuetenango", "brazil-cerrado-mineiro", "blend-vetka-1"];

export default function Home() {
  const hero = ["kenya-gichathaini", "ethiopia-daka-kochere", "guatemala-huehuetenango"].map((s) => getProduct(s)!);
  const list = FEATURED.map((s) => getProduct(s)!);
  const green = products.map((p) => p.greenPerKg);
  const minG = Math.min(...green);
  const maxG = Math.max(...green);

  return (
    <>
      <section className={`${container} grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}>
        <div>
          <h1 className="text-4xl lg:text-[3.25rem] lg:leading-[1.08]">
            Обжариваем во вторник и пятницу, отправляем на следующий день
          </h1>
          <p className="prose-serif mt-6 text-ash">
            {products.length} партий из 8 стран. Светлая и средняя обжарка, на пакете написаны ферма, высота в метрах и дата урожая.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/catalog" className={btnPrimary}>
              Смотреть кофе
            </Link>
            <Link href="/about" className={btnSecondary}>
              Как мы обжариваем
            </Link>
          </div>
        </div>
        <div className="relative flex items-end bg-card px-4 pb-6 pt-12 lg:min-h-[440px]" aria-hidden="true">
          <div className="mx-auto flex w-full max-w-[560px] items-end justify-center">
            <Bag product={hero[1]} decorative className="-mr-6 h-auto w-[34%] translate-y-3" />
            <Bag product={hero[0]} decorative className="relative z-10 h-auto w-[42%]" />
            <Bag product={hero[2]} decorative className="-ml-6 h-auto w-[34%] translate-y-3" />
          </div>
        </div>
      </section>

      <section className={`${container} py-12`} aria-labelledby="now">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="now" className="text-3xl">
            Сейчас в обжарке
          </h2>
          <Link href="/catalog" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Весь каталог, {products.length} позиций
          </Link>
        </div>
        <ul className="border-t border-espresso">
          {list.map((p) => (
            <li
              key={p.slug}
              className="grid items-center gap-x-6 gap-y-3 border-b border-line-soft py-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)_150px_150px_150px]"
            >
              <div>
                <h3 className="text-xl">
                  <Link href={`/catalog/${p.slug}`} className="underline-offset-4 hover:underline">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-0.5 text-sm text-ash">
                  {p.country}, {p.altitude} м, {p.process.toLowerCase()}
                </p>
              </div>
              <p className="text-base">{p.notes.join(", ")}</p>
              <div className="hidden md:block">
                <TasteScale value={p.brightness} size="sm" />
              </div>
              <p className="tnum text-base md:text-left">
                {rub(p.price250)} <span className="text-sm text-ash">за 250 г</span>
              </p>
              <QuickAdd product={p} compact />
            </li>
          ))}
        </ul>
      </section>

      <section className={`${container} grid gap-10 py-12 lg:grid-cols-2 lg:gap-16`} aria-labelledby="roast">
        <div>
          <h2 id="roast" className="text-3xl">
            Партия 6–9 кг, дегустация каждой
          </h2>
          <p className="prose-serif mt-5">
            Мы обжариваем на барабанной машине с загрузкой 12 кг и держим партию на уровне 6–9 кг, чтобы зерно прогревалось равномерно. Каждую партию пробуем на каппинге, прежде чем она попадёт в пакет. Если чашка не совпала с эталоном, партия идёт в офис на фильтр, а не на сайт.
          </p>
          <Link href="/about" className="mt-6 inline-flex min-h-11 items-center underline underline-offset-4">
            Подробнее об обжарке
          </Link>
        </div>
        <Facts
          rows={[
            ["Загрузка машины", "6–9 кг из 12"],
            ["Обжарка", "вторник и пятница"],
            ["Отправка", "на следующий день"],
            ["Отдых зерна", "3 дня для фильтра, 5 для эспрессо"],
            ["Срок годности", "6 месяцев, лучший вкус до 8 недель"],
          ]}
        />
      </section>

      <section className={`${container} grid gap-8 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-0`} aria-labelledby="price">
        <Photo photo={PHOTOS.cherries} aspect="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[360px]" sizes="(min-width: 1024px) 45vw, 100vw" className="flex flex-col [&>div]:flex-1" />
        <div className="bg-card p-6 md:p-10 lg:self-stretch">
          <h2 id="price" className="text-3xl">
            За килограмм зелёного кофе мы платим от {rub(minG)} до {rub(maxG)}
          </h2>
          <p className="prose-serif mt-5">
            На странице каждой партии указана закупочная цена зелёного зерна. Чтобы получить 250 г жареного кофе, нужно около 300 г зелёного: при обжарке зерно теряет примерно 16 процентов веса. Остальное в цене: обжарка, упаковка, доставка и работа команды.
          </p>
          <Link href="/about#price" className="mt-5 inline-flex min-h-11 items-center underline underline-offset-4">
            Как складывается цена
          </Link>
        </div>
      </section>
    </>
  );
}
