import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";
import { resolveGallery } from "@/lib/gallery";
import { getBlogPosts, getServices, getCaseStudies, getProjects, getIndustries } from "@/lib/api";

/**
 * Audit KD-030: Google ignores `priority` and `changefreq`, and a lastmod that
 * is always "now" teaches crawlers to distrust it. Only real content dates are
 * emitted; hub pages use the newest date of the items they list.
 */
function latest(dates: (string | undefined | null)[]): Date | undefined {
  const times = dates.filter(Boolean).map((d) => new Date(d as string).getTime()).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogPosts, services, caseStudies, projects, industries] = await Promise.all([
    getBlogPosts(),
    getServices(),
    getCaseStudies(),
    getProjects(),
    getIndustries(),
  ]);

  const blogUpdated = latest(blogPosts.map((p) => p.updatedAt));
  const servicesUpdated = latest(services.map((s) => s.updatedAt));
  const projectsUpdated = latest(projects.map((p) => p.updatedAt));
  const caseStudiesUpdated = latest(caseStudies.map((c) => c.updatedAt));
  const siteUpdated = latest(
    [blogUpdated, servicesUpdated, projectsUpdated, caseStudiesUpdated].map((d) => d?.toISOString()),
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: siteUpdated },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/experience` },
    { url: `${BASE_URL}/services`, lastModified: servicesUpdated },
    { url: `${BASE_URL}/projects`, lastModified: projectsUpdated },
    { url: `${BASE_URL}/case-studies`, lastModified: caseStudiesUpdated },
    { url: `${BASE_URL}/blog`, lastModified: blogUpdated },
    { url: `${BASE_URL}/contact` },
  ];

  // Projects that duplicate a case study are canonicalised to it, so keep them out of the sitemap.
  const caseStudySlugs = new Set(caseStudies.map((c) => c.slug));

  const entry = (path: string, updatedAt?: string) => ({
    url: `${BASE_URL}${path}`,
    lastModified: updatedAt ? new Date(updatedAt) : undefined,
  });

  return [
    ...staticRoutes,
    ...services.map((s) => entry(`/services/${s.slug}`, s.updatedAt)),
    ...projects.filter((p) => !caseStudySlugs.has(p.slug)).map((p) => {
      const gallery = resolveGallery(p.gallery, p.title);
      const images = gallery.filter((g) => g.kind === "image").map((g) => g.url).filter((u) => u.startsWith("http"));
      const videos = gallery
        .filter((g) => g.kind === "youtube" && g.thumb && g.embedUrl)
        .map((g) => ({
          title: g.alt,
          description: g.caption || `${p.title}: ${g.alt}`,
          thumbnail_loc: g.thumb as string,
          player_loc: (g.embedUrl as string).replace("&autoplay=1", ""),
        }));
      return {
        ...entry(`/projects/${p.slug}`, p.updatedAt),
        ...(images.length ? { images } : {}),
        ...(videos.length ? { videos } : {}),
      };
    }),
    ...caseStudies.map((c) => entry(`/case-studies/${c.slug}`, c.updatedAt)),
    ...blogPosts.map((p) => entry(`/blog/${p.slug}`, p.updatedAt)),
    ...industries.map((i) => entry(`/industry/${i.slug}`, i.updatedAt)),
  ];
}
