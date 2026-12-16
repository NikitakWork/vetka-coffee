import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Корзина" };

export default function CartPage() {
  return (
    <div className={`${container} py-10 md:py-14`}>
      <h1 className="mb-8 text-4xl">Корзина</h1>
      <CartView />
    </div>
  );
}
