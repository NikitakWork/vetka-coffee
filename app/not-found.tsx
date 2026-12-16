import Link from "next/link";
import { btnPrimary, container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className={`${container} py-20`}>
      <h1 className="text-4xl">Такой страницы нет</h1>
      <p className="prose-serif mt-4 text-ash">Возможно, партия уже закончилась или ссылка устарела. Текущие партии в каталоге.</p>
      <Link href="/catalog" className={`${btnPrimary} mt-8`}>
        В каталог
      </Link>
    </div>
  );
}
