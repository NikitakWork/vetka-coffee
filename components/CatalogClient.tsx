"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import {
  FACETS,
  grindsFor,
  matchesProcess,
  PROFILE_LABEL,
  products,
  type Profile,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { btnSecondary } from "./ui";

type Sort = "default" | "price" | "bright" | "deep";

const FILTER_GRINDS = ["Воронка", "Аэропресс", "Френч-пресс", "Эспрессо", "Мока"];

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Group({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: { id: string; label: string; count: number }[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <fieldset className="border-t border-line-soft pt-4">
      <legend className="float-left mb-3 w-full font-serif text-lg">{legend}</legend>
      <div className="clear-both space-y-0.5">
        {options.map((o) => {
          const disabled = o.count === 0 && !selected.includes(o.id);
          return (
            <label
              key={o.id}
              className={`flex min-h-11 cursor-pointer items-center gap-3 ${disabled ? "text-ash opacity-60" : ""}`}
            >
              <input
                type="checkbox"
                checked={selected.includes(o.id)}
                onChange={() => onToggle(o.id)}
                disabled={disabled}
                className="h-5 w-5 shrink-0 accent-cherry"
              />
              <span className="flex-1">{o.label}</span>
              <span className="tnum text-sm text-ash">{o.count}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function CatalogClient() {
  const [countries, setCountries] = useState<string[]>([]);
  const [processes, setProcesses] = useState<string[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [grinds, setGrinds] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("default");
  const [open, setOpen] = useState(false);

  const test = (
    p: (typeof products)[number],
    skip?: "country" | "process" | "profile" | "grind",
  ) =>
    (skip === "country" || !countries.length || countries.some((c) => p.country.includes(c))) &&
    (skip === "process" || !processes.length || processes.some((x) => matchesProcess(p, x))) &&
    (skip === "profile" || !profiles.length || profiles.includes(p.profile)) &&
    (skip === "grind" || !grinds.length || grinds.every((g) => (grindsFor(p.type) as string[]).includes(g)));

  const list = useMemo(() => {
    const out = products.filter((p) => test(p));
    if (sort === "price") out.sort((a, b) => a.price250 - b.price250);
    if (sort === "bright") out.sort((a, b) => b.brightness - a.brightness);
    if (sort === "deep") out.sort((a, b) => a.brightness - b.brightness);
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countries, processes, profiles, grinds, sort]);

  const active = countries.length + processes.length + profiles.length + grinds.length;
  const reset = () => {
    setCountries([]);
    setProcesses([]);
    setProfiles([]);
    setGrinds([]);
  };

  const panel = (
    <div className="space-y-5">
      <Group
        legend="Страна"
        selected={countries}
        onToggle={(id) => setCountries((l) => toggle(l, id))}
        options={FACETS.countries.map((c) => ({
          id: c,
          label: c,
          count: products.filter((p) => test(p, "country") && p.country.includes(c)).length,
        }))}
      />
      <Group
        legend="Обработка"
        selected={processes}
        onToggle={(id) => setProcesses((l) => toggle(l, id))}
        options={FACETS.processes.map((c) => ({
          id: c,
          label: c,
          count: products.filter((p) => test(p, "process") && matchesProcess(p, c)).length,
        }))}
      />
      <Group
        legend="Вкус"
        selected={profiles}
        onToggle={(id) => setProfiles((l) => toggle(l, id as Profile))}
        options={FACETS.profiles.map((c) => ({
          id: c,
          label: PROFILE_LABEL[c],
          count: products.filter((p) => test(p, "profile") && p.profile === c).length,
        }))}
      />
      <Group
        legend="Помол"
        selected={grinds}
        onToggle={(id) => setGrinds((l) => toggle(l, id))}
        options={FILTER_GRINDS.map((g) => ({
          id: g,
          label: g,
          count: products.filter((p) => test(p, "grind") && (grindsFor(p.type) as string[]).includes(g)).length,
        }))}
      />
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-12">
      <aside aria-label="Фильтры" className="lg:sticky lg:top-6 lg:self-start">
        <button
          type="button"
          className={`${btnSecondary} w-full lg:hidden`}
          aria-expanded={open}
          aria-controls="filters"
          onClick={() => setOpen((v) => !v)}
        >
          <SlidersHorizontal size={18} aria-hidden="true" />
          Фильтры{active ? `, выбрано ${active}` : ""}
        </button>
        <div id="filters" className={`${open ? "mt-4 block" : "hidden"} lg:mt-0 lg:block`}>
          {panel}
          {active > 0 && (
            <button type="button" onClick={reset} className="mt-4 inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
              <X size={16} aria-hidden="true" /> Сбросить фильтры
            </button>
          )}
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p role="status" className="text-base">
            {list.length === products.length
              ? `Показаны все ${products.length}`
              : `Найдено ${list.length} из ${products.length}`}
          </p>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-ash">Сортировка</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="min-h-11 rounded-[2px] border border-line bg-card px-3 text-base"
            >
              <option value="default">По умолчанию</option>
              <option value="price">Сначала дешевле</option>
              <option value="bright">Сначала яркие</option>
              <option value="deep">Сначала глубокие</option>
            </select>
          </label>
        </div>

        {list.length === 0 ? (
          <div className="border border-line-soft bg-card p-8">
            <p className="font-serif text-xl">Под такие фильтры ничего не подходит</p>
            <p className="mt-2 max-w-[48ch] text-ash">
              Попробуйте убрать один из признаков. Например, помол «Эспрессо» есть только у эспрессо и универсальных сортов.
            </p>
            <button type="button" onClick={reset} className={`${btnSecondary} mt-5`}>
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 md:gap-y-12 xl:grid-cols-3">
            {list.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} level={2} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
