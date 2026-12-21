import Image from "next/image";
import type { PhotoInfo } from "@/lib/photos";

/** A photo with a required credit line for the author and source. */
export function Photo({
  photo,
  aspect = "aspect-[4/3]",
  position = "object-center",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  note,
  priority = false,
  className = "",
}: {
  photo: PhotoInfo;
  aspect?: string;
  position?: string;
  sizes?: string;
  note?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-line-soft ${aspect}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={priority}
          className={`absolute inset-0 h-full w-full object-cover ${position}`}
        />
      </div>
      <figcaption className="mt-2 text-sm text-ash">
        {note ? `${note} ` : ""}Photo:{" "}
        <a href={photo.authorUrl} className="underline underline-offset-4" rel="noopener">
          {photo.author}
        </a>
        ,{" "}
        <a href={photo.pageUrl} className="underline underline-offset-4" rel="noopener">
          Unsplash
        </a>
      </figcaption>
    </figure>
  );
}
