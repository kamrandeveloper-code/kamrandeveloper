import type { Service, ServiceGroupKey } from "@/lib/api";

export interface ServiceGroup {
  key: ServiceGroupKey;
  label: string;
  /** Section heading on /services. */
  heading: string;
  /** One-line buyer problem the group answers. */
  intro: string;
  ctaText: string;
}

/**
 * The three lead offers from the growth audit: Rescue. Modernize. Build.
 * Order here is the order on /services and the homepage.
 */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    key: "rescue",
    label: "Rescue",
    heading: "Rescue an app that's stuck",
    intro: "Built with AI tools or left unfinished by another developer? I find what's broken and get it production-ready.",
    ctaText: "Request a rescue audit",
  },
  {
    key: "modernize",
    label: "Modernize",
    heading: "Modernize old software and data",
    intro: "Move outdated desktop or on-premise systems to the web, with planned migration and validated data.",
    ctaText: "Discuss modernization",
  },
  {
    key: "build",
    label: "Build",
    heading: "Build custom business software",
    intro: "Management systems, dashboards, integrations and e-commerce built around how your business actually works.",
    ctaText: "Discuss a new build",
  },
];

export function groupOf(service: Service): ServiceGroupKey {
  return service.group ?? "build";
}

/** Services grouped in SERVICE_GROUPS order; empty groups are omitted. */
export function groupServices(services: Service[]) {
  return SERVICE_GROUPS.map((group) => ({
    group,
    services: services.filter((s) => groupOf(s) === group.key),
  })).filter((g) => g.services.length > 0);
}

/**
 * Homepage split: always up to 3 primary offers, the first service (by
 * sortOrder) of each group, then topped up with the next featured / remaining
 * services so the row never looks empty while a group has no services yet.
 * Everything else goes into "Also available".
 */
export function splitPrimaryServices(services: Service[], count = 3) {
  const primary = groupServices(services).map((g) => g.services[0]);
  const rest = services.filter((s) => !primary.includes(s));
  const fillers = [...rest.filter((s) => s.featured), ...rest.filter((s) => !s.featured)];
  while (primary.length < count && fillers.length > 0) primary.push(fillers.shift()!);
  const primarySlugs = new Set(primary.map((s) => s.slug));
  return { primary, others: services.filter((s) => !primarySlugs.has(s.slug)) };
}

export function groupLabel(service: Service): string {
  return SERVICE_GROUPS.find((g) => g.key === groupOf(service))?.label ?? "Build";
}
