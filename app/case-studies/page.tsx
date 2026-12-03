import type { Metadata } from "next";
import { getCaseStudies } from "@/lib/api";
import { baseMetadata, BASE_URL, buildAlternates } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { CaseStudyCard } from "@/components/ContentCards";

export const metadata: Metadata = baseMetadata({
  title: "Case Studies",
  description:
    "Detailed case studies of custom software projects: dental clinic management, POS systems, school management, and multi-vendor e-commerce. Business problem, solution, architecture, and results.",
  alternates: buildAlternates("/case-studies"),
  openGraph: {
    title: "Case Studies | Kamran Developer",
    description:
      "In-depth case studies of custom business software. How real problems were solved with purpose-built software.",
    url: `${BASE_URL}/case-studies`,
  },
});

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();
  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: "Case Studies", url: `${BASE_URL}/case-studies` },
  ]);

  return (
    <main className="min-h-screen bg-bg pt-24 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">Case Studies</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-text leading-tight mb-5">
            How I solve{" "}
            <span className="text-accent">real business problems</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            Each case study walks through the business problem, the requirements, the solution
            architecture, key technical decisions, and the outcome. Real projects, real results.
          </p>
        </div>

        {/* Case Studies List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} detailed headingLevel="h2" />
          ))}
          {caseStudies.length === 0 && (
            <p className="text-muted text-sm">No case studies published yet.</p>
          )}
        </div>

      </div>
    </main>
  );
}
