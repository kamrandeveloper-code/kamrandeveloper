import type { Metadata } from "next";
import { getBlogPosts, getCaseStudies } from "@/lib/api";
import { baseMetadata, BASE_URL, buildAlternates } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { BlogCard, CaseStudyCard } from "@/components/ContentCards";

export const metadata: Metadata = baseMetadata({
  title: "Blog",
  description:
    "Articles on custom software development, business automation, and technical guides. For business owners and developers.",
  alternates: buildAlternates("/blog"),
  openGraph: {
    title: "Blog | Kamran Developer",
    description:
      "Business software articles and technical guides. When to replace Excel, custom vs SaaS, ASP.NET Core architecture.",
    url: `${BASE_URL}/blog`,
  },
});

export default async function BlogPage() {
  const [blogPosts, caseStudies] = await Promise.all([getBlogPosts(), getCaseStudies()]);
  const businessPosts = blogPosts.filter((p) => p.category === "Business");
  const technicalPosts = blogPosts.filter((p) => p.category === "Technical");
  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: BASE_URL },
    { name: "Blog", url: `${BASE_URL}/blog` },
  ]);

  return (
    <main className="min-h-screen bg-bg pt-24 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">Blog</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-text leading-tight mb-5">
            Articles for{" "}
            <span className="text-accent">businesses and developers</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            Practical articles for business owners thinking about custom software, and technical guides
            for developers building management systems.
          </p>
        </div>

        {/* Business Articles */}
        {businessPosts.length > 0 && (
          <div className="mb-14">
            <h2 className="font-display font-semibold text-xs text-muted uppercase tracking-widest mb-6">
              For Business Owners
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        )}

        {/* Technical Articles */}
        {technicalPosts.length > 0 && (
          <div className="mb-14">
            <h2 className="font-display font-semibold text-xs text-muted uppercase tracking-widest mb-6">
              Technical Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technicalPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        )}

        {/* Case Studies */}
        {caseStudies.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-xs text-muted uppercase tracking-widest mb-6">
              Project Case Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((caseStudy) => (
                <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
