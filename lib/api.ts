const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:5081";
const REVALIDATE_SECONDS = 60;

/**
 * Public base URL for uploaded files. Older uploads were saved as
 * http://localhost:5081/uploads/... (the API built URLs from the internal host
 * the Next.js server used, audit KD-005). In production those are rewritten
 * to this public host so images load for visitors.
 */
const UPLOADS_PUBLIC_BASE_URL =
  process.env.UPLOADS_PUBLIC_BASE_URL ??
  (process.env.NODE_ENV === "production" ? "https://api.kamrandeveloper.com" : null);
const LOCALHOST_UPLOADS = /https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/uploads\//g;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  featuredImage: string | null;
  tags: string[];
  quickSummary?: string | null;
  faqs: FaqItem[];
  sortOrder: number;
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface ProcessStep {
  step: string;
  detail: string;
}

export interface EngagementInfo {
  type: string;
  timeline: string;
  note: string;
  ctaText?: string | null;
  ctaUrl?: string | null;
  secondaryCtaText?: string | null;
  secondaryCtaUrl?: string | null;
  customHtml?: string | null;
}

export type ServiceGroupKey = "rescue" | "modernize" | "build";

export interface Service {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  benefits: string[];
  process: ProcessStep[];
  idealFor: string[];
  engagement: EngagementInfo;
  technologies: string[];
  quickSummary?: string | null;
  faqs: FaqItem[];
  featured: boolean;
  /** Offer group (older API responses may omit it → treat as "build"). */
  group?: ServiceGroupKey;
  status?: "draft" | "published";
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Industry {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  heroImage: string;
  quickSummary?: string | null;
  faqs: FaqItem[];
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface DemoInfo {
  url: string;
  /** Only returned by admin (authenticated) endpoints, public API strips it. */
  email?: string;
  /** Only returned by admin (authenticated) endpoints, public API strips it. */
  password?: string;
  /** YouTube walkthrough, shown publicly instead of credentials. */
  videoUrl?: string | null;
}

export interface CaseStudy {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  industry: string;
  problem: string;
  solution: string;
  result: string;
  features: string[];
  architecture?: string | null;
  tech: string[];
  category: string;
  imageUrl?: string | null;
  featured: boolean;
  content: string;
  demo?: DemoInfo | null;
  quickSummary?: string | null;
  faqs: FaqItem[];
  status?: "draft" | "published";
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

/** Screenshot or video in a project gallery. */
export interface GalleryItem {
  type: "image" | "video";
  /** Image URL, uploaded video URL, or a YouTube link. */
  url: string;
  /** Alt text for images / title for videos (used for search indexing). */
  alt: string;
  caption: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  industry: string;
  story: string;
  features: string[];
  architecture?: string | null;
  tech: string[];
  category: string;
  image: string;
  bannerImage: string;
  featured: boolean;
  blogPost: string;
  demo?: DemoInfo | null;
  quickSummary?: string | null;
  faqs: FaqItem[];
  gallery?: GalleryItem[];
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  status?: "draft" | "published";
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  initials: string;
  email?: string | null;
  quickSummary?: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface SiteFaq {
  id: number;
  question: string;
  answer: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

async function apiFetch<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`API request to ${path} failed with status ${res.status}`);
  }

  let body = await res.text();
  if (UPLOADS_PUBLIC_BASE_URL) {
    body = body.replace(LOCALHOST_UPLOADS, `${UPLOADS_PUBLIC_BASE_URL.replace(/\/$/, "")}/uploads/`);
  }
  return JSON.parse(body) as T;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return (await apiFetch<BlogPost[]>("/api/blogposts")) ?? [];
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  return apiFetch<BlogPost>(`/api/blogposts/slug/${encodeURIComponent(slug)}`);
}

export async function getServices(): Promise<Service[]> {
  return (await apiFetch<Service[]>("/api/services")) ?? [];
}

export async function getService(slug: string): Promise<Service | null> {
  return apiFetch<Service>(`/api/services/slug/${encodeURIComponent(slug)}`);
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return (await apiFetch<CaseStudy[]>("/api/casestudies")) ?? [];
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  return apiFetch<CaseStudy>(`/api/casestudies/slug/${encodeURIComponent(slug)}`);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return (await apiFetch<Testimonial[]>("/api/testimonials")) ?? [];
}

export async function getProjects(): Promise<Project[]> {
  return (await apiFetch<Project[]>("/api/projects")) ?? [];
}

export async function getProject(slug: string): Promise<Project | null> {
  return apiFetch<Project>(`/api/projects/slug/${encodeURIComponent(slug)}`);
}

export async function getFaqs(): Promise<SiteFaq[]> {
  return (await apiFetch<SiteFaq[]>("/api/sitefaqs")) ?? [];
}

export async function getIndustries(): Promise<Industry[]> {
  return (await apiFetch<Industry[]>("/api/industries")) ?? [];
}

export async function getIndustry(slug: string): Promise<Industry | null> {
  return apiFetch<Industry>(`/api/industries/slug/${encodeURIComponent(slug)}`);
}
