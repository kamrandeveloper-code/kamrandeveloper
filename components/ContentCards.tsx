import type { BlogPost, CaseStudy } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { NotchCard, NotchCardArrow, NotchCardHeader, NotchCardMedia, NotchCardTags } from "@/components/ui/NotchCard";
import { cardIcons, iconFor } from "@/components/ui/card-icons";

const articleIcon = cardIcons.article;

/** Case study card on the NotchCard baseline. `detailed` adds the Problem / Result boxes. */
export function CaseStudyCard({ caseStudy, detailed = false, headingLevel = "h3" }: { caseStudy: CaseStudy; detailed?: boolean; headingLevel?: "h2" | "h3" }) {
  return (
    <NotchCard icon={iconFor(caseStudy.industry, caseStudy.category, caseStudy.title)}>
      <NotchCardHeader
        title={caseStudy.title}
        href={`/case-studies/${caseStudy.slug}`}
        eyebrow={[caseStudy.industry, caseStudy.category].filter(Boolean).join(" · ")}
        as={headingLevel}
      />

      <p className={`text-muted text-sm leading-relaxed mb-4 ${detailed ? "" : "line-clamp-3 flex-1"}`}>{caseStudy.description}</p>

      {detailed && (
        <div className="grid grid-cols-1 gap-3 mb-5 flex-1 content-start">
          {caseStudy.problem && (
            <div className="bg-bg border border-border rounded-xl p-3">
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Problem</p>
              <p className="text-text text-sm leading-relaxed line-clamp-3">{caseStudy.problem}</p>
            </div>
          )}
          {caseStudy.result && (
            <div className="bg-accent/5 border border-accent/20 rounded-xl p-3">
              <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">Result</p>
              <p className="text-text text-sm leading-relaxed line-clamp-3">{caseStudy.result}</p>
            </div>
          )}
        </div>
      )}

      <NotchCardTags tags={caseStudy.tech} />
      <NotchCardArrow label="Read case study" />
    </NotchCard>
  );
}

/** Blog post card on the NotchCard baseline. Shows the featured image when present. */
export function BlogCard({ post, showImage = true, headingLevel = "h3" }: { post: BlogPost; showImage?: boolean; headingLevel?: "h2" | "h3" }) {
  const date = post.date ? formatDate(post.date) : null;
  return (
    <NotchCard icon={articleIcon}>
      <NotchCardHeader
        title={post.title}
        href={`/blog/${post.slug}`}
        eyebrow={[post.category, date].filter(Boolean).join(" · ")}
        as={headingLevel}
      />

      {showImage && post.featuredImage && (
        <NotchCardMedia src={post.featuredImage} alt="" position="center" sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 400px" />
      )}

      <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-3 flex-1">{post.excerpt}</p>

      <NotchCardTags tags={post.tags} />
      <NotchCardArrow label="Read article" />
    </NotchCard>
  );
}
