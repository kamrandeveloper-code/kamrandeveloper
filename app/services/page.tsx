import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getServices } from "@/lib/api";
import { ServiceCard } from "@/components/ServiceCard";
import EngagementSteps from "@/components/EngagementSteps";
import WorkingAbroadCard from "@/components/WorkingAbroadCard";
import { groupServices } from "@/lib/service-groups";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { baseMetadata, BASE_URL, buildAlternates } from "@/lib/seo";
import ContactCTAButton from "@/components/ContactCTAButton";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = baseMetadata({
  title: "Software Development Services",
  description:
    "Software rescue, legacy modernization and custom business software: management systems, dashboards, API integrations and e-commerce.",
  alternates: buildAlternates("/services"),
  openGraph: {
    title: "Software Development Services | Kamran Developer",
    description: "Custom software development: management systems, business software, API integrations, and e-commerce solutions.",
    url: `${BASE_URL}/services`,
  },
});

export default async function ServicesPage() {
  const services = await getServices();
  const grouped = groupServices(services);
  const schemas = services.map((s) => serviceSchema({ title: s.title, description: s.description }));
  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: "Services", url: `${BASE_URL}/services` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <main className="min-h-screen bg-bg">

        {/* ── Hero: text left, image right ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: text */}
            <div>
              <p className="animate-rise text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">Rescue. Modernize. Build.</p>
              <h1 style={{ animationDelay: "100ms" }} className="animate-rise font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text leading-tight mb-5">
                Software development{" "}
                <span className="text-accent">services</span>
              </h1>
              <p style={{ animationDelay: "200ms" }} className="animate-rise text-muted text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                Whether your app is stuck, your old system is holding you back or you need something new built,
                every engagement starts with a clear, fixed-price scope.
              </p>
              <div style={{ animationDelay: "300ms" }} className="animate-rise flex flex-wrap gap-3">
                <ContactCTAButton
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-[var(--color-accent-hover)] text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-accent/20"
                >
                  Discuss your project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </ContactCTAButton>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-accent text-muted hover:text-accent rounded-xl transition-all duration-200 text-sm font-medium"
                >
                  See past work
                </Link>
              </div>
            </div>

            {/* Right: image */}
            <div style={{ animationDelay: "200ms" }} className="animate-rise relative h-[380px] lg:h-[460px] rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
              <Image
                src="/services.png"
                alt="Software development services"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

          {/* ── Jump links: Rescue / Modernize / Build ── */}
          <nav aria-label="Service groups" className="flex flex-wrap gap-2 mb-14">
            {grouped.map(({ group, services: items }) => (
              <a
                key={group.key}
                href={`#${group.key}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface hover:border-accent hover:text-accent text-sm font-medium text-text transition-colors"
              >
                {group.label}
                <span className="text-xs text-muted">{items.length}</span>
              </a>
            ))}
          </nav>

          {/* ── Grouped services (audit KD-042) ── */}
          <div className="space-y-20 mb-20">
            {grouped.map(({ group, services: items }) => (
              <Reveal key={group.key}><section id={group.key} className="scroll-mt-28" aria-labelledby={`${group.key}-heading`}>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-2">{group.label}</p>
                    <h2 id={`${group.key}-heading`} className="font-display font-bold text-2xl sm:text-3xl text-text mb-2">
                      {group.heading}
                    </h2>
                    <p className="text-muted text-sm sm:text-base leading-relaxed">{group.intro}</p>
                  </div>
                  <ContactCTAButton className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 border border-accent/40 hover:bg-accent hover:text-white text-accent text-sm font-semibold rounded-xl transition-all duration-200">
                    {group.ctaText}
                  </ContactCTAButton>
                </div>
                <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((service) => (
                    <ServiceCard key={service.slug} service={service} />
                  ))}
                </Reveal>
              </section></Reveal>
            ))}
          </div>

          <Reveal><EngagementSteps className="mb-20" /></Reveal>

          <Reveal><div className="mb-20">
            <WorkingAbroadCard />
          </div></Reveal>

          {/* ── CTA ── */}
          <div className="bg-accent rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,255,255,0.08),transparent)]" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">
                Ready to discuss your project?
              </h2>
              <p className="text-white/75 mb-8 max-w-md mx-auto text-base">
                Describe your business problem and I&apos;ll tell you what makes sense to build.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ContactCTAButton
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-white/90 text-accent font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-black/10"
                >
                  Get in touch
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </ContactCTAButton>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 hover:border-white/60 text-white rounded-xl transition-all duration-200 text-sm font-medium"
                >
                  See past projects
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
