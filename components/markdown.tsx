import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "input"]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ["href", "title"],
    img: ["src", "alt", "title"],
    input: ["type", "checked", "disabled"],
  },
};

function renderMarkdown(markdown: string): string {
  const html = marked.parse(markdown, { gfm: true, breaks: true });
  return sanitizeHtml(typeof html === "string" ? html : "", sanitizeOptions);
}

export function Markdown({ children }: { children: string }) {
  return (
    <div
      className="md"
      dangerouslySetInnerHTML={{ __html: renderMarkdown(children) }}
    />
  );
}