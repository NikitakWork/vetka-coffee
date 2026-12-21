import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className={`${container} py-10 md:py-14`}>
      <h1 className="mb-8 text-4xl">Cart</h1>
      <CartView />
    </div>
  );
}
