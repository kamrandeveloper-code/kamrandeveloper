import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";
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

  const entry = (path: string, updatedAt?: string) => ({
    url: `${BASE_URL}${path}`,
    lastModified: updatedAt ? new Date(updatedAt) : undefined,
  });

  return [
    ...staticRoutes,
    ...services.map((s) => entry(`/services/${s.slug}`, s.updatedAt)),
    ...projects.map((p) => entry(`/projects/${p.slug}`, p.updatedAt)),
    ...caseStudies.map((c) => entry(`/case-studies/${c.slug}`, c.updatedAt)),
    ...blogPosts.map((p) => entry(`/blog/${p.slug}`, p.updatedAt)),
    ...industries.map((i) => entry(`/industry/${i.slug}`, i.updatedAt)),
  ];
}
