import Link from "next/link";
import Image from "next/image";

/**
 * BASELINE CARD for the whole site (derived from the homepage service card):
 * notched top-left corner holding a gradient icon badge, title beside the
 * badge, an accent rule that grows on hover, body, a tag row and an arrow.
 * Every card type is built from these parts so the site feels consistent.
 * Shape: `.service-card-shape` in app/globals.css (clip-path, so shadows are
 * done with `filter: drop-shadow` on a wrapper, which follows the notch).
 */
export function NotchCard({
  icon,
  children,
  className = "",
  maxWidth = "max-w-[440px]",
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Cards never stretch wider than this (centered in wider cells). Pass "" to disable. */
  maxWidth?: string;
}) {
  return (
    <div className={`group relative flex flex-col h-full w-full min-w-0 ${maxWidth} mx-auto rounded-xl p-5 sm:p-6 transition-transform duration-300 ease-out hover:-translate-y-1 ${className}`}>
      {/* Elevation (follows the notched shape) */}
      <div className="absolute inset-0 transition-[filter] duration-300 [filter:drop-shadow(0_1px_1px_rgb(15_23_42/0.04))_drop-shadow(0_6px_16px_rgb(15_23_42/0.06))] group-hover:[filter:drop-shadow(0_2px_4px_rgb(15_23_42/0.05))_drop-shadow(0_18px_36px_rgb(79_70_229/0.16))]">
        {/* Border: hairline → accent gradient on hover */}
        <div className="service-card-shape absolute inset-0 bg-border" />
        <div className="service-card-shape absolute inset-0 bg-gradient-to-br from-accent/70 via-accent/25 to-teal/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {/* Surface */}
        <div className="service-card-shape absolute inset-px bg-gradient-to-b from-surface via-surface to-surface-2/60" />
        {/* Soft accent glow, top-right */}
        <div className="service-card-shape absolute inset-px bg-[radial-gradient(120%_70%_at_100%_0%,rgb(99_102_241/0.10),transparent_55%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Icon badge sitting in the notch. Icon size/weight is normalised here so every
          icon source (service icons, card-icons) renders crisp and equally bold. */}
      <div className="absolute top-1 left-1 z-20 w-14 h-14 rounded-xl bg-gradient-to-br from-[#6D72F6] to-[#4338CA] text-white flex items-center justify-center shadow-lg shadow-accent/30 ring-1 ring-inset ring-white/15 transition-transform duration-300 group-hover:scale-105 [&_svg]:w-[26px] [&_svg]:h-[26px] [&_svg]:stroke-[1.85] [&_svg]:drop-shadow-[0_1px_1px_rgb(30_27_75/0.35)]">
        {icon}
      </div>

      <div className="relative z-10 flex flex-col flex-1 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Title row beside the notch + growing accent rule. When `href` is given the
 * title link is "stretched" over the whole card, so the entire card is
 * clickable while other buttons inside (z-20) stay usable.
 */
export function NotchCardHeader({
  title,
  href,
  eyebrow,
  as: Heading = "h3",
}: {
  title: string;
  href?: string;
  eyebrow?: string;
  as?: "h2" | "h3";
}) {
  return (
    <>
      <div className="pl-14 min-h-10 min-w-0 flex flex-col justify-center mb-5">
        {eyebrow && (
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-accent/80 mb-1 truncate">{eyebrow}</span>
        )}
        <Heading className="font-display font-bold text-text text-lg leading-snug tracking-tight line-clamp-2 group-hover:text-accent transition-colors duration-200">
          {href ? (
            <Link href={href} className="after:absolute after:-inset-5 sm:after:-inset-6 after:z-10 after:content-[''] after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent">
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
      </div>
      <div className="h-0.5 w-8 rounded-full bg-gradient-to-r from-accent/50 to-accent/10 mb-4 transition-all duration-300 group-hover:w-16 group-hover:from-accent group-hover:to-teal/60" />
    </>
  );
}

/** Framed 16:9 media (screenshot / featured image) with a soft bottom fade. */
export function NotchCardMedia({ src, alt, sizes, position = "top" }: { src: string; alt: string; sizes: string; position?: "top" | "center" }) {
  return (
    <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-surface-2 ring-1 ring-border shadow-sm mb-4">
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${position === "top" ? "object-top" : "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/25 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40" />
    </div>
  );
}

/** Tag row (max 3 + "+n"). */
export function NotchCardTags({ tags, max = 3 }: { tags: string[]; max?: number }) {
  if (tags.length === 0) return null;
  const pill = "text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-bg border border-border text-muted";
  return (
    <div className="flex flex-wrap gap-1.5 mb-4 pt-4 border-t border-border/80">
      {tags.slice(0, max).map((tag) => (
        <span key={tag} className={pill}>{tag}</span>
      ))}
      {tags.length > max && <span className={pill}>+{tags.length - max}</span>}
    </div>
  );
}

/** Label + circular arrow. Visual only, the stretched title link does the navigation. */
export function NotchCardArrow({ label }: { label: string }) {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-2.5 text-sm font-semibold text-accent">
      {label}
      <span className="w-7 h-7 rounded-full border border-accent/30 flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-white group-hover:translate-x-0.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </span>
    </span>
  );
}
