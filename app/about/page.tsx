import type { Metadata } from "next";
import Link from "next/link";
import { Facts } from "@/components/Parts";
import { Photo } from "@/components/Photo";
import { PHOTOS } from "@/lib/photos";
import { btnPrimary, container } from "@/components/ui";
import { products, rub } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Обжарка",
  description: "Как работает обжарочная Vetka: машина, режим обжарки, каппинг, закупка зелёного зерна и из чего складывается цена.",
};

export default function About() {
  const green = products.map((p) => p.greenPerKg);
  const minG = Math.min(...green);
  const maxG = Math.max(...green);
  return (
    <>
      <section className={`${container} py-12 md:py-20`}>
        <h1 className="max-w-[20ch] text-5xl">Маленькая обжарочная на Петроградской стороне</h1>
        <p className="prose-serif mt-6 text-ash">
          Vetka начиналась с одной машины на 12 кг и стола для каппинга. Сегодня в ассортименте {products.length} позиций, и каждую мы сами обжариваем, пробуем и только потом пускаем в продажу.
        </p>
        <p className="mt-3 text-sm text-ash">Бренд и обжарочная вымышлены, сайт сделан для портфолио.</p>
      </section>

      <section className={`${container} grid gap-10 py-10 lg:grid-cols-2 lg:gap-16`} aria-labelledby="roast-h">
        <Photo photo={PHOTOS.roaster} note="Иллюстрация, снято не в Vetka." />
        <div>
          <h2 id="roast-h" className="text-3xl">
            Как мы обжариваем
          </h2>
          <p className="prose-serif mt-5">
            Светлые лоты для фильтра мы ведём на низкой начальной температуре и долго, около 10 минут: кислотность остаётся яркой, а сладость успевает развиться. Эспрессо обжариваем до середины первого крэка с небольшой паузой после него, так вкус получается плотным и без горечи.
          </p>
          <div className="mt-6">
            <Facts
              rows={[
                ["Машина", "барабанная, загрузка 12 кг"],
                ["Партия", "6–9 кг"],
                ["Фильтр", "9–10 минут, потеря веса 12–14%"],
                ["Эспрессо", "11–12 минут, потеря веса 15–16%"],
                ["Отдых", "3 дня для фильтра, 5 для эспрессо"],
                ["Контроль", "каппинг каждой партии, цвет измеряем колориметром"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className={`${container} grid gap-10 py-10 lg:grid-cols-2 lg:gap-16`} aria-labelledby="source-h">
        <div className="lg:order-2">
          <Photo photo={PHOTOS.drying} aspect="aspect-[4/3]" position="object-[50%_62%]" note="Иллюстрация, станция не из нашего каталога." />
        </div>
        <div>
          <h2 id="source-h" className="text-3xl">
            Откуда зерно
          </h2>
          <p className="prose-serif mt-5">
            Мы работаем с восемью странами и покупаем у экспортёров и кооперативов, а не на бирже. Большинство лотов берём из года в год у одних и тех же станций: так мы знаем, как зерно ведёт себя в обжарке. Лот проходит три пробы: образец до покупки, предотгрузочный и после прихода.
          </p>
          <p className="prose-serif mt-4">
            На странице каждой партии указаны производитель, высота, сорт и дата урожая. Если мы чего-то не знаем, мы так и пишем, а не выдумываем.
          </p>
        </div>
      </section>

      <section id="price" className={`${container} py-10`} aria-labelledby="price-h">
        <div className="bg-card p-6 md:p-10">
          <h2 id="price-h" className="text-3xl">
            Из чего складывается цена
          </h2>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <p className="prose-serif">
              Зелёный кофе мы покупаем по цене от {rub(minG)} до {rub(maxG)} за килограмм, в зависимости от лота. Обжарка снимает с веса около 16 процентов, поэтому на 250 г готового кофе уходит около 300 г зелёного. К этому добавляются обжарка, упаковка с клапаном, доставка по России и зарплата людей.
            </p>
            <Facts
              rows={[
                ["Зелёное зерно", "45–60% цены"],
                ["Обжарка и упаковка", "10–15%"],
                ["Доставка и услуги", "10–15%"],
                ["Команда и аренда", "15–25%"],
              ]}
            />
          </div>
          <p className="mt-4 text-sm text-ash">Доли ориентировочные, это учебный пример для витрины.</p>
        </div>
      </section>

      <section className={`${container} py-12`}>
        <Link href="/catalog" className={btnPrimary}>
          Выбрать кофе
        </Link>
      </section>
    </>
  );
}
