import dynamic from "next/dynamic";
import type { Project } from "@/lib/api";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { iconFor } from "@/components/ui/card-icons";
import { NotchCard, NotchCardArrow, NotchCardHeader, NotchCardMedia, NotchCardTags } from "@/components/ui/NotchCard";

// Lazy-loaded: the modal + iframe code only downloads for cards that have a demo video.
const DemoPopup = dynamic(() => import("./DemoPopup"));

/** Notch icon chosen by keywords in industry + category + title (see components/ui/card-icons.tsx). */
export function projectIcon(project: Pick<Project, "industry" | "category" | "title">) {
  return iconFor(project.industry, project.category, project.title);
}

/** Project card built on the site-wide NotchCard baseline. */
export default function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const demoEmbedUrl = getYouTubeEmbedUrl(project.demo?.videoUrl);
  const eyebrow = [project.industry, project.category].filter(Boolean).join(" · ");

  return (
    <NotchCard icon={projectIcon(project)}>
      <NotchCardHeader title={project.title} href={`/projects/${project.slug}`} eyebrow={eyebrow} as={headingLevel} />

      <NotchCardMedia
        src={project.image}
        alt={`${project.title} screenshot`}
        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 420px"
      />

      <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-2 flex-1">{project.description}</p>

      <NotchCardTags tags={project.tech} />

      <div className="flex items-center justify-between gap-3">
        <NotchCardArrow label="View project" />
        {demoEmbedUrl && (
          <span className="relative z-20">
            <DemoPopup embedUrl={demoEmbedUrl} title={project.title} />
          </span>
        )}
      </div>
    </NotchCard>
  );
}
