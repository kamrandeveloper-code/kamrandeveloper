"use client";

import Link from "next/link";
import { useRef } from "react";
import { cardIcons, iconFor } from "@/components/ui/card-icons";
import { NotchCard, NotchCardArrow, NotchCardHeader } from "@/components/ui/NotchCard";

export interface CarouselItem {
  href: string;
  title: string;
  excerpt: string;
  tag?: string;
  /** Optional custom badge icon; otherwise chosen from the link type + keywords. */
  icon?: React.ReactNode;
}

function cardMeta(item: CarouselItem): { icon: React.ReactNode; label: string } {
  if (item.href.startsWith("/blog")) return { icon: item.icon ?? cardIcons.article, label: "Read article" };
  if (item.href.startsWith("/case-studies")) return { icon: item.icon ?? iconFor(item.tag, item.title), label: "Read case study" };
  if (item.href.startsWith("/projects")) return { icon: item.icon ?? iconFor(item.tag, item.title), label: "View project" };
  return { icon: item.icon ?? cardIcons.service, label: "Learn more" };
}

interface Props {
  heading: string;
  viewAllHref: string;
  viewAllLabel?: string;
  items: CarouselItem[];
}

export default function RelatedCarousel({ heading, viewAllHref, viewAllLabel = "View all", items }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  function scrollBy(delta: number) {
    scrollerRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-text">{heading}</h2>
        <div className="flex items-center gap-3">
          <Link href={viewAllHref} className="hidden sm:inline text-sm font-medium text-accent hover:underline">
            {viewAllLabel}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-340)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollBy(340)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-6 overflow-x-auto pt-2 pb-6 px-1 -mx-1 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const meta = cardMeta(item);
          return (
            <div key={item.href} className="snap-start shrink-0 w-[285px] sm:w-[340px]">
              <NotchCard icon={meta.icon}>
                <NotchCardHeader title={item.title} href={item.href} eyebrow={item.tag} />
                <p className="text-muted text-sm leading-relaxed line-clamp-3 mb-5 flex-1">{item.excerpt}</p>
                <NotchCardArrow label={meta.label} />
              </NotchCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
