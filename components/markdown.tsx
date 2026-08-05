"use client";

import { memo, useMemo } from "react";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { resolveRelativeImagesInHtml, resolveRelativeLinksInHtml } from "@/lib/readme";

const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "input"]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title"],
    input: ["type", "checked", "disabled"],
  },
  allowedSchemes: ["http", "https", "data", "mailto"],
  transformTags: {
    a: (tagName: string, attribs: sanitizeHtml.Attributes) => {
      if (
        attribs.href?.startsWith("http://") ||
        attribs.href?.startsWith("https://")
      ) {
        return {
          tagName,
          attribs: {
            ...attribs,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        };
      }
      return { tagName, attribs };
    },
  },
};

interface MarkdownProps {
  children: string;
  owner?: string;
  repo?: string;
  branch?: string;
}

function MarkdownComponent({ children, owner, repo, branch }: MarkdownProps) {
  const html = useMemo(() => {
    const raw = marked.parse(children, { gfm: true, breaks: true });
    let result = sanitizeHtml(typeof raw === "string" ? raw : "", sanitizeOptions);

    if (owner && repo && branch) {
      result = resolveRelativeImagesInHtml(result, owner, repo, branch);
      result = resolveRelativeLinksInHtml(result, owner, repo, branch);
    }

    return result;
  }, [children, owner, repo, branch]);

  return <div className="md" dangerouslySetInnerHTML={{ __html: html }} />;
}

export const Markdown = memo(MarkdownComponent);
