import { marked } from "marked";

/**
 * Renders stored article content (Markdown, HTML from the rich-text editor,
 * or a mix of both) to HTML.
 *
 * `marked` passes raw HTML blocks through untouched, so Markdown typed inside
 * rich-text paragraphs (e.g. `<p>## Heading</p>`) used to reach visitors as
 * literal "##" (audit KD-004). This promotes such paragraphs to real headings
 * and converts leftover **bold** markers.
 */
export function renderContent(content: string | null | undefined): string {
  if (!content) return "";
  let html = marked.parse(content, { async: false }) as string;

  html = html.replace(
    /<p>\s*(#{1,6})\s+([\s\S]*?)\s*<\/p>/g,
    (_m, hashes: string, text: string) => {
      // Never emit an <h1> inside an article, the page already has one.
      const level = Math.min(Math.max(hashes.length, 2), 6);
      return `<h${level}>${text}</h${level}>`;
    },
  );

  // Stored content must never add a second <h1> (audit KD-006: 3 H1s on the legacy page).
  html = html.replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/g, "<h2$1>$2</h2>");

  html = html.replace(/\*\*([^*<>\n]+?)\*\*/g, "<strong>$1</strong>");

  return html;
}
