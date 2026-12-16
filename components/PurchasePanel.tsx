"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { addLine } from "@/lib/cart";
import {
  grindsFor,
  priceFor,
  rub,
  WEIGHTS,
  type Grind,
  type Product,
  type WeightId,
} from "@/lib/catalog";
import { btnPrimary } from "./ui";

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-base font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.id} className="relative">
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-11 cursor-pointer items-center rounded-[2px] border border-line bg-card px-4 text-base peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-card peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-espresso hover:border-espresso">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PurchasePanel({ product }: { product: Product }) {
  const grinds = grindsFor(product.type);
  const [weight, setWeight] = useState<WeightId>("250");
  const [grind, setGrind] = useState<Grind>("Зерно");
  const [added, setAdded] = useState(false);
  const price = priceFor(product, weight);
  const perKg = Math.round(price / (weight === "250" ? 0.25 : 1));

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        addLine({ slug: product.slug, weight, grind });
        setAdded(true);
      }}
    >
      <Choice
        legend="Вес"
        name="weight"
        options={WEIGHTS.map((w) => ({ id: w.id, label: w.label }))}
        value={weight}
        onChange={(v) => {
          setWeight(v);
          setAdded(false);
        }}
      />
      <Choice
        legend="Помол"
        name="grind"
        options={grinds.map((g) => ({ id: g, label: g }))}
        value={grind}
        onChange={(v) => {
          setGrind(v);
          setAdded(false);
        }}
      />
      <div>
        <button type="submit" className={`${btnPrimary} w-full text-lg sm:w-auto sm:min-w-72`}>
          В корзину, <span className="tnum">{rub(price)}</span>
        </button>
        <p className="tnum mt-2 text-sm text-ash">
          {rub(perKg)} за килограмм{weight === "1000" ? ", на 15% дешевле, чем четыре пакета по 250 г" : ""}
        </p>
        <p role="status" className="mt-3 min-h-6 text-base">
          {added && (
            <span className="inline-flex items-center gap-2">
              <Check size={18} aria-hidden="true" className="text-moss" />
              Добавлено: {weight === "250" ? "250 г" : "1 кг"}, {grind.toLowerCase()}.{" "}
              <Link href="/cart" className="underline underline-offset-4">
                Открыть корзину
              </Link>
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
