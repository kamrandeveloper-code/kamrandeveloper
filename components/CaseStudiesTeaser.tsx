import Link from "next/link";
import { getCaseStudies } from "@/lib/api";
import { CaseStudyCard } from "@/components/ContentCards";
import Reveal from "@/components/ui/Reveal";

export default async function CaseStudiesTeaser() {
  const caseStudies = await getCaseStudies();
  const featured = caseStudies.filter((c) => c.featured).slice(0, 3);

  return (
    <section className="py-24 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">
              Case Studies
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-text leading-tight">
              How I solve{" "}
              <span className="text-accent">real business problems</span>
            </h2>
          </div>
     
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-border hover:border-accent text-muted hover:text-accent rounded-xl transition-all duration-200 text-sm font-medium flex-shrink-0"
          >
            All case studies
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project) => (
            <CaseStudyCard key={project.slug} caseStudy={project} detailed />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
