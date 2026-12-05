"use client";

import { useRef, useState } from "react";
import type { GalleryItem } from "@/lib/api";
import { getYouTubeId } from "@/lib/youtube";

/**
 * Gallery rows for a project: screenshots (uploaded), uploaded video files, or
 * YouTube links. Files upload immediately through /api/uploads (so many large
 * screenshots never hit the server-action body limit); the form only submits
 * the resulting URLs as parallel arrays (galleryType/Url/Alt/Caption).
 */
export default function GalleryEditor({ defaultValue = [] }: { defaultValue?: GalleryItem[] }) {
  const [items, setItems] = useState<GalleryItem[]>(defaultValue);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [ytUrl, setYtUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function patch(i: number, p: Partial<GalleryItem>) {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, ...p } : it)));
  }
  function remove(i: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }
  function move(i: number, dir: -1 | 1) {
    setItems((prev) => {
      const j = i + dir;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  async function uploadFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    for (const file of Array.from(files)) {
      setBusy((b) => b + 1);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/uploads", { method: "POST", body: fd });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.url) throw new Error(data?.message ?? `Upload failed for ${file.name}`);
        const isVideo = file.type.startsWith("video/");
        const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        setItems((prev) => [...prev, { type: isVideo ? "video" : "image", url: data.url, alt: baseName, caption: "" }]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed.");
      } finally {
        setBusy((b) => b - 1);
      }
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function addYoutube() {
    const url = ytUrl.trim();
    if (!url) return;
    if (!getYouTubeId(url)) {
      setError("That does not look like a YouTube link.");
      return;
    }
    setError(null);
    setItems((prev) => [...prev, { type: "video", url, alt: "", caption: "" }]);
    setYtUrl("");
  }

  const input =
    "w-full px-3 py-2 bg-surface border border-border rounded-lg text-text text-sm focus:outline-none focus:border-accent";

  return (
    <div>
      <label className="block text-sm font-medium text-text mb-1.5">
        Gallery{" "}
        <span className="text-muted font-normal">
          (optional: screenshots, demo videos. Write a short alt text for each: search engines use it to index the image)
        </span>
      </label>

      {items.length > 0 && (
        <ul className="space-y-3 mb-4">
          {items.map((it, i) => {
            const ytId = it.type === "video" ? getYouTubeId(it.url) : null;
            const thumb = it.type === "image" ? it.url : ytId ? `https://i.ytimg.com/vi/${ytId}/mqdefault.jpg` : null;
            return (
              <li key={`${it.url}-${i}`} className="flex gap-3 bg-bg border border-border rounded-lg p-3">
                <div className="w-28 shrink-0">
                  <div className="aspect-video rounded-md overflow-hidden bg-surface-2 border border-border flex items-center justify-center text-[10px] text-muted">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt="" className="w-full h-full object-cover" />
                    ) : (
                      "video file"
                    )}
                  </div>
                  <span className="block mt-1 text-[10px] font-bold uppercase tracking-wider text-accent">{it.type === "video" ? "Video" : "Image"}</span>
                </div>
                <div className="flex-1 space-y-2 min-w-0">
                  <input type="hidden" name="galleryType" value={it.type} />
                  <input type="hidden" name="galleryUrl" value={it.url} />
                  <input
                    name="galleryAlt"
                    value={it.alt}
                    onChange={(e) => patch(i, { alt: e.target.value })}
                    placeholder={it.type === "video" ? "Video title (e.g. Dashboard walkthrough)" : "Alt text (describe the screenshot)"}
                    className={input}
                  />
                  <input
                    name="galleryCaption"
                    value={it.caption}
                    onChange={(e) => patch(i, { caption: e.target.value })}
                    placeholder="Caption (optional, shown under the image)"
                    className={input}
                  />
                  <p className="text-[11px] text-muted truncate">{it.url}</p>
                </div>
                <div className="flex flex-col gap-1 shrink-0 text-xs">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="px-2 py-1 border border-border rounded text-muted hover:text-accent disabled:opacity-30" aria-label="Move up">↑</button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="px-2 py-1 border border-border rounded text-muted hover:text-accent disabled:opacity-30" aria-label="Move down">↓</button>
                  <button type="button" onClick={() => remove(i)} className="px-2 py-1 text-red-500 hover:underline">Remove</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label className="px-3 py-2 text-sm font-medium text-accent border border-accent/30 rounded-lg hover:bg-accent/10 transition-colors cursor-pointer">
          + Upload images / videos
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime,video/ogg"
            className="hidden"
            onChange={(e) => uploadFiles(e.target.files)}
          />
        </label>
        <div className="flex gap-2 flex-1 min-w-[260px]">
          <input
            value={ytUrl}
            onChange={(e) => setYtUrl(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addYoutube(); } }}
            placeholder="Paste a YouTube link"
            className={input}
          />
          <button type="button" onClick={addYoutube} className="px-3 py-2 text-sm font-medium text-accent border border-accent/30 rounded-lg hover:bg-accent/10 shrink-0">
            + Add video
          </button>
        </div>
      </div>
      {busy > 0 && <p className="text-xs text-muted mt-2">Uploading {busy} file{busy > 1 ? "s" : ""}…</p>}
      {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
      <p className="text-xs text-muted mt-2">Images up to 5 MB, videos up to 50 MB. Order here is the order on the page; the first item is shown larger.</p>
    </div>
  );
}
