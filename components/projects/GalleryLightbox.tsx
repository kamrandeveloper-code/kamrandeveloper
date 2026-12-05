"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { ResolvedGalleryItem } from "@/lib/gallery";

type Props = {
  items: ResolvedGalleryItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

const btn =
  "absolute z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function GalleryLightbox({ items, index, onIndex, onClose }: Props) {
  const item = items[index];
  const count = items.length;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % count);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, count, onIndex, onClose]);

  if (typeof document === "undefined" || !item) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070A19]/90 backdrop-blur-sm p-4 sm:p-10 animate-rise"
      onClick={onClose}
    >
      <button type="button" onClick={onClose} aria-label="Close" className={`${btn} top-4 right-4`}>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      {count > 1 && (
        <>
          <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + count) % count); }} className={`${btn} left-3 sm:left-6 top-1/2 -translate-y-1/2`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % count); }} className={`${btn} right-3 sm:right-6 top-1/2 -translate-y-1/2`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}

      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative w-full flex items-center justify-center">
          {item.kind === "image" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={item.url} src={item.url} alt={item.alt} className="max-h-[78vh] w-auto max-w-full rounded-xl shadow-2xl animate-rise-scale" />
          )}
          {item.kind === "youtube" && item.embedUrl && (
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-2xl animate-rise-scale">
              <iframe
                key={item.embedUrl}
                src={item.embedUrl}
                title={item.alt}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {item.kind === "file-video" && (
            <video key={item.url} src={item.url} controls autoPlay playsInline className="max-h-[78vh] w-full rounded-xl bg-black shadow-2xl animate-rise-scale" />
          )}
        </div>
        <div className="mt-4 text-center text-white/85">
          {item.caption && <p className="text-sm sm:text-base">{item.caption}</p>}
          <p className="text-xs text-white/50 mt-1">{index + 1} / {count}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
