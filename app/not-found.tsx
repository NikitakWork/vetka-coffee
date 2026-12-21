import Link from "next/link";
import { btnPrimary, container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className={`${container} py-20`}>
      <h1 className="text-4xl">This page does not exist</h1>
      <p className="prose-serif mt-4 text-ash">Maybe the lot has sold out or the link is out of date. Current lots are in the catalog.</p>
      <Link href="/catalog" className={`${btnPrimary} mt-8`}>
        To the catalog
      </Link>
    </div>
  );
}
