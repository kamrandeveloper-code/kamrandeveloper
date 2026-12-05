"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { ResolvedGalleryItem } from "@/lib/gallery";

const GalleryLightbox = dynamic(() => import("./GalleryLightbox"));

function PlayBadge() {
  return (
    <span className="absolute inset-0 flex items-center justify-center">
      <span className="w-14 h-14 rounded-full bg-white/90 text-accent flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
        <svg className="w-6 h-6 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </span>
  );
}

/**
 * Project gallery: thumbnails are real <img> elements with alt text in the
 * server-rendered HTML (so search engines can index them); clicking opens a
 * lightbox with keyboard navigation.
 */
export default function ProjectGallery({ items, title }: { items: ResolvedGalleryItem[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  if (items.length === 0) return null;

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5" aria-label={`${title} gallery`}>
        {items.map((item, i) => (
          <li key={`${item.url}-${i}`} className={i === 0 && items.length > 2 ? "sm:col-span-2 lg:col-span-2" : ""}>
            <figure className="group">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open ${item.kind === "image" ? "image" : "video"}: ${item.alt}`}
                className="relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-surface-2 ring-1 ring-border shadow-sm hover:shadow-xl hover:shadow-accent/15 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.thumb ? (
                  item.kind === "youtube" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.thumb}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    <Image
                      src={item.thumb}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )
                ) : (
                  <span className="absolute inset-0 bg-gradient-to-br from-accent/20 to-teal/20" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                {item.kind !== "image" && <PlayBadge />}
                {item.kind === "image" && (
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-accent flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
                    </svg>
                  </span>
                )}
              </button>
              {item.caption && <figcaption className="mt-2.5 text-sm text-muted leading-snug">{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      {active !== null && (
        <GalleryLightbox items={items} index={active} onIndex={setActive} onClose={() => setActive(null)} />
      )}
    </>
  );
}
