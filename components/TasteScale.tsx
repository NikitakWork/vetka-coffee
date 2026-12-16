import { brightnessLabel } from "@/lib/catalog";

/** Шкала вкуса: от глубокой, шоколадной чашки к яркой, фруктовой. */
export function TasteScale({ value, size = "md" }: { value: number; size?: "sm" | "md" }) {
  const label = brightnessLabel(value);
  const big = size === "md";
  return (
    <div>
      <div
        role="img"
        aria-label={`Профиль чашки: ${label}, ${value} из 100, где 0 это глубокая и шоколадная, 100 это яркая и фруктовая`}
        className="relative"
        style={{ height: big ? 20 : 12 }}
      >
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-soft" />
        <div
          className="scale-fill absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-espresso"
          style={{ width: `${value}%` }}
        />
        {[0, 25, 50, 75, 100].map((t) => (
          <div
            key={t}
            className="absolute top-1/2 h-1.5 w-px -translate-y-1/2 bg-line"
            style={{ left: `${t}%` }}
          />
        ))}
        <div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cherry ring-2 ring-card"
          style={{ left: `${value}%`, width: big ? 14 : 10, height: big ? 14 : 10 }}
        />
      </div>
      <div
        className={`mt-1.5 flex justify-between text-ash ${big ? "text-sm" : "text-xs"}`}
        aria-hidden="true"
      >
        <span>глубокая</span>
        <span>яркая</span>
      </div>
    </div>
  );
}
