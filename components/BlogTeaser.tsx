import Link from "next/link";
import { getBlogPosts } from "@/lib/api";
import { BlogCard } from "@/components/ContentCards";
import Reveal from "@/components/ui/Reveal";

export default async function BlogTeaser() {
  const blogPosts = await getBlogPosts();
  const recent = blogPosts.slice(0, 3);

  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-4">
              Blog
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-text leading-tight">
              Practical insights on{" "}
              <span className="text-accent">
                software, SEO & business growth
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
              I write about custom software development, Next.js, .NET,
              SEO, real client projects, and lessons learned while building
              production applications.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-border hover:border-accent text-muted hover:text-accent rounded-xl transition-all duration-200 text-sm font-medium flex-shrink-0"
          >
            All articles
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recent.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
