import type { Metadata } from "next";
import { CatalogClient } from "@/components/CatalogClient";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Кофе",
  description: "Каталог свежеобжаренного кофе: фильтр, эспрессо, универсальные сорта. Фильтры по стране, обработке, вкусу и помолу.",
};

export default function CatalogPage() {
  return (
    <div className={`${container} py-10 md:py-14`}>
      <h1 className="text-4xl">Кофе</h1>
      <p className="prose-serif mt-3 text-ash">
        Партии этого сезона. Обжарка по вторникам и пятницам, помол делаем под ваш способ заваривания в день обжарки.
      </p>
      <div className="mt-10">
        <CatalogClient />
      </div>
    </div>
  );
}
