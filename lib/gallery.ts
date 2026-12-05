import type { GalleryItem } from "@/lib/api";
import { getYouTubeId } from "@/lib/youtube";

export interface ResolvedGalleryItem {
  kind: "image" | "youtube" | "file-video";
  /** Original URL (image src, video file, or YouTube link). */
  url: string;
  /** Image shown in the grid (for videos: YouTube thumbnail, or null for uploaded files). */
  thumb: string | null;
  /** youtube-nocookie embed URL for YouTube items. */
  embedUrl: string | null;
  alt: string;
  caption: string;
}

/** Normalises raw gallery rows into render-ready items (drops anything unusable). */
export function resolveGallery(items: GalleryItem[] | null | undefined, projectTitle: string): ResolvedGalleryItem[] {
  const out: ResolvedGalleryItem[] = [];
  (items ?? []).forEach((g, i) => {
    if (!g?.url) return;
    const label = g.alt?.trim() || g.caption?.trim() || `${projectTitle} ${g.type === "video" ? "video" : "screenshot"} ${i + 1}`;
    if (g.type === "video") {
      const id = getYouTubeId(g.url);
      if (id) {
        out.push({
          kind: "youtube",
          url: g.url,
          thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`,
          alt: label,
          caption: g.caption ?? "",
        });
      } else {
        out.push({ kind: "file-video", url: g.url, thumb: null, embedUrl: null, alt: label, caption: g.caption ?? "" });
      }
    } else {
      out.push({ kind: "image", url: g.url, thumb: g.url, embedUrl: null, alt: label, caption: g.caption ?? "" });
    }
  });
  return out;
}
