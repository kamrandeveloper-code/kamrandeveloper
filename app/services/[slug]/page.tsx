import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, getServices } from "@/lib/api";
import { serviceIcon } from "@/components/ServiceCard";
import { renderContent } from "@/lib/content";
import { groupLabel, groupOf } from "@/lib/service-groups";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { baseMetadata, BASE_URL } from "@/lib/seo";
import RelatedCarousel from "@/components/RelatedCarousel";
import FaqAccordion from "@/components/FaqAccordion";
import ContactCTAButton from "@/components/ContactCTAButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};
  return baseMetadata({
    title: `${service.title} | Services`,
    description: service.description,
    alternates: { canonical: `${BASE_URL}/services/${slug}` },
    openGraph: {
      title: `${service.title} | Kamran Developer`,
      description: service.tagline,
      url: `${BASE_URL}/services/${slug}`,
    },
  });
}

const isExternal = (url: string) => /^https?:\/\//.test(url);

const primaryCtaClass =
  "inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-accent/20";

const arrowIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();
  service.faqs = service.faqs ?? [];

  const allServices = await getServices();
  const related = allServices.filter((s) => s.slug !== slug).slice(0, 3);
  const ctaText = service.engagement.ctaText || "Get a free quote";
  const ctaUrl = service.engagement.ctaUrl;
  const secondaryCtaText = service.engagement.secondaryCtaText || "See past projects";
  const secondaryCtaUrl = service.engagement.secondaryCtaUrl || "/projects";
  const icon = serviceIcon(service);

  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: "Services", url: `${BASE_URL}/services` },
    { name: service.title, url: `${BASE_URL}/services/${service.slug}` },
  ]);

  const primaryCta = ctaUrl ? (
    <Link
      href={ctaUrl}
      {...(isExternal(ctaUrl) && { target: "_blank", rel: "noopener noreferrer" })}
      className={primaryCtaClass}
    >
      {ctaText}
      {arrowIcon}
    </Link>
  ) : (
    <ContactCTAButton className={primaryCtaClass}>
      {ctaText}
      {arrowIcon}
    </ContactCTAButton>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ title: service.title, description: service.description })) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {service.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }} />
      )}

      <main className="min-h-screen bg-bg pt-28 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted mb-10">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-accent transition-colors">Services</Link>
            <span>/</span>
            <span className="text-text font-medium">{service.title}</span>
          </nav>

          {/* Hero: what is this, in one glance */}
          <header className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start mb-20">
            <div className="lg:col-span-3">
              <Link
                href={`/services#${groupOf(service)}`}
                className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/25 hover:bg-accent hover:text-white transition-colors mb-6"
              >
                <span className="flex [&>svg]:w-4 [&>svg]:h-4">{icon}</span>
                {groupLabel(service)}
              </Link>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text leading-[1.1] mb-5">
                {service.title}
              </h1>
              <p className="text-text/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
                {service.tagline}
              </p>
              <div className="flex flex-wrap gap-3">
                {primaryCta}
                {secondaryCtaUrl !== "none" && (
                  <Link
                    href={secondaryCtaUrl}
                    {...(isExternal(secondaryCtaUrl) && { target: "_blank", rel: "noopener noreferrer" })}
                    className="inline-flex items-center justify-center px-6 py-3 border border-border hover:border-accent text-muted hover:text-accent text-sm font-medium rounded-xl transition-all duration-200"
                  >
                    {secondaryCtaText}
                  </Link>
                )}
              </div>
            </div>

            {/* At a glance */}
            <aside className="lg:col-span-2 bg-surface border border-border rounded-xl p-6" aria-label="At a glance">
              <p className="text-xs font-bold tracking-widest uppercase text-accent mb-5">At a glance</p>
              <dl className="space-y-4">
                {service.engagement.type && (
                  <div>
                    <dt className="text-xs text-muted uppercase tracking-wider mb-1">How we work</dt>
                    <dd className="font-semibold text-text text-sm">{service.engagement.type}</dd>
                  </div>
                )}
                {service.engagement.timeline && (
                  <div>
                    <dt className="text-xs text-muted uppercase tracking-wider mb-1">Typical timeline</dt>
                    <dd className="font-semibold text-text text-sm">{service.engagement.timeline}</dd>
                  </div>
                )}
                {service.idealFor[0] && (
                  <div>
                    <dt className="text-xs text-muted uppercase tracking-wider mb-1">Best for</dt>
                    <dd className="font-semibold text-text text-sm">{service.idealFor[0]}</dd>
                  </div>
                )}
              </dl>
              {service.engagement.note && (
                <p className="mt-5 pt-4 border-t border-border text-xs text-muted/80 leading-relaxed">
                  {service.engagement.note}
                </p>
              )}
            </aside>
          </header>

          {/* Overview: short plain answer, full detail one click away */}
          <section className="mb-20 max-w-3xl" aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-4">Overview</h2>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              {service.quickSummary || service.description}
            </p>
            {service.longDescription && (
              <details className="group mt-5">
                <summary className="cursor-pointer list-none inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                  <span className="group-open:hidden">Read the full details</span>
                  <span className="hidden group-open:inline">Hide details</span>
                </summary>
                <div
                  className="article-content text-muted leading-relaxed text-base mt-5"
                  dangerouslySetInnerHTML={{ __html: renderContent(service.longDescription) }}
                />
              </details>
            )}
          </section>

          {/* What you get */}
          {service.benefits.length > 0 && (
            <section className="mb-20" aria-labelledby="benefits-heading">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div>
                  <h2 id="benefits-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-8">What you get</h2>
                  <ul className="space-y-5">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-4">
                        <span className="mt-0.5 w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </span>
                        <span className="text-text/85 text-base leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  aria-hidden="true"
                  className="hidden lg:flex relative aspect-[4/3] rounded-xl overflow-hidden items-center justify-center bg-gradient-to-br from-accent to-[#4338CA] text-white"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_20%,rgba(255,255,255,0.18),transparent)]" />
                  <div className="relative flex flex-col items-center gap-4 text-center px-8">
                    <span className="w-20 h-20 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center [&>svg]:w-10 [&>svg]:h-10">
                      {icon}
                    </span>
                    <span className="font-display font-bold text-2xl leading-tight">{service.title}</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Who it is for */}
          {service.idealFor.length > 0 && (
            <section className="mb-20" aria-labelledby="for-heading">
              <h2 id="for-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-8">Who this is for</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 max-w-4xl">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted text-base leading-relaxed">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Process + Technologies */}
          <section className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 mb-20">
            {service.process.length > 0 && (
              <div className="lg:col-span-3" aria-labelledby="process-heading">
                <h2 id="process-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-8">How it works</h2>
                <ol className="relative border-l border-border space-y-7 pl-8">
                  {service.process.map((item, i) => (
                    <li key={item.step} className="relative">
                      <span className="absolute -left-[2.8rem] w-7 h-7 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <h3 className="font-semibold text-text text-base mb-1">{item.step}</h3>
                      <p className="text-muted text-sm leading-relaxed">{item.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {service.technologies.length > 0 && (
              <div className="lg:col-span-2" aria-labelledby="tech-heading">
                <h2 id="tech-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-8">Technologies</h2>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tag) => (
                    <span key={tag} className="text-sm font-medium px-3 py-1.5 rounded-full bg-surface border border-border text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {service.engagement.customHtml && (
            <div className="space-y-5 mb-20" dangerouslySetInnerHTML={{ __html: service.engagement.customHtml }} />
          )}

          {/* FAQ */}
          {service.faqs.length > 0 && (
            <section className="mb-20 max-w-3xl" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="font-display font-bold text-2xl sm:text-3xl text-text mb-6">Frequently asked questions</h2>
              <FaqAccordion items={service.faqs} />
            </section>
          )}

          {/* Closing CTA */}
          <section className="rounded-xl bg-accent/5 border border-accent/15 text-center px-6 py-14 sm:py-16 mb-20">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text mb-3 leading-tight">
              Let&apos;s talk about your project.
            </h2>
            <p className="text-muted max-w-md mx-auto mb-7">
              Tell me what you are dealing with and I will reply with what makes sense to do next.
            </p>
            {primaryCta}
          </section>

          {/* Related services */}
          <RelatedCarousel
            heading="Other services"
            viewAllHref="/services"
            items={related.map((s) => ({
              href: `/services/${s.slug}`,
              title: s.title,
              excerpt: s.description,
              tag: groupLabel(s),
            }))}
          />

        </div>
      </main>
    </>
  );
}
