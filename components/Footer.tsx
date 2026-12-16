import Link from "next/link";
import { container } from "./ui";

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-espresso text-card">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-4`}>
        <div className="md:col-span-1">
          <p className="font-serif text-2xl">Vetka</p>
          <p className="mt-3 max-w-[28ch] text-sm text-[#d7d2c8]">
            Обжарочная в Санкт-Петербурге. Партии по 6–9 кг, обжарка по вторникам и пятницам.
          </p>
        </div>
        <div>
          <p className="font-serif text-lg">Магазин</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/catalog">Весь кофе</Link></li>
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/cart">Корзина</Link></li>
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/delivery">Доставка и оплата</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-serif text-lg">Обжарочная</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/about">Как мы обжариваем</Link></li>
            <li><Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="/about#price">Откуда цена</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-serif text-lg">Выдача заказов</p>
          <p className="mt-3 text-sm text-[#d7d2c8]">
            Пн–пт, 10:00–18:00. Адрес вымышленный: это учебный проект, заказы не принимаются.
          </p>
        </div>
      </div>
      <div className="border-t border-[#4a3b33]">
        <p className={`${container} py-4 text-xs text-[#d7d2c8]`}>
          Демо-магазин для портфолио. Бренд, цены и товары вымышлены, оплата не подключена.
        </p>
      </div>
    </footer>
  );
}
