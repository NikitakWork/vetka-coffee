import type { Metadata } from "next";
import { CatalogClient } from "@/components/CatalogClient";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Coffee",
  description: "Catalog of freshly roasted coffee: filter, espresso and all-round lots. Filter by country, process, flavor and grind.",
};

export default function CatalogPage() {
  return (
    <div className={`${container} py-10 md:py-14`}>
      <h1 className="text-4xl">Coffee</h1>
      <p className="prose-serif mt-3 text-ash">
        This season’s lots. Roasted on Tuesdays and Fridays; we grind for your brewing method on the day of roasting.
      </p>
      <div className="mt-10">
        <CatalogClient />
      </div>
    </div>
  );
}
