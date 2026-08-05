/**
 * Resolves relative asset URLs in README content against the repository's
 * raw GitHub content URL. Absolute URLs and data URIs are returned unchanged.
 *
 * Examples:
 *   ./docs/image.png       -> https://raw.githubusercontent.com/owner/repo/main/docs/image.png
 *   ../assets/example.svg  -> https://raw.githubusercontent.com/owner/repo/main/assets/example.svg
 *   image.png              -> https://raw.githubusercontent.com/owner/repo/main/image.png
 *   https://example.com/x  -> https://example.com/x (unchanged)
 */
export function resolveRelativeAssetUrl(
  src: string,
  owner: string,
  repo: string,
  branch: string,
): string {
  if (!src) return src;

  // Leave absolute URLs, data URIs, and anchor-only links alone.
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("#")
  ) {
    return src;
  }

  // Protocol-relative URLs.
  if (src.startsWith("//")) {
    return `https:${src}`;
  }

  // Path-relative URLs: normalize away ./ and ../ segments.
  // README files are conventionally at the repository root, so we resolve
  // relative to that root. A leading ./ is simply stripped; ../ segments
  // are collapsed upward but clamped at the root (no negative traversal).
  const cleaned = src.replace(/^\.\//, "");
  const segments = cleaned.split("/");
  const resolved: string[] = [];
  for (const segment of segments) {
    if (segment === "..") {
      resolved.pop();
    } else if (segment !== "." && segment !== "") {
      resolved.push(segment);
    }
  }

  const basePath = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`;
  return basePath + resolved.join("/");
}

/**
 * Rewrites all relative image sources in an HTML string to absolute raw
 * GitHub URLs. Only <img> tags are processed; other elements are untouched.
 */
export function resolveRelativeImagesInHtml(
  html: string,
  owner: string,
  repo: string,
  branch: string,
): string {
  return html.replace(
    /<img([^>]*?)src=["']([^"']+)["']([^>]*)>/gi,
    (match, before: string, src: string, after: string) => {
      const resolved = resolveRelativeAssetUrl(src, owner, repo, branch);
      return `<img${before}src="${resolved}"${after}>`;
    },
  );
}

/**
 * Rewrites relative href links in README HTML to absolute GitHub blob URLs,
 * so that links to repository files open correctly on GitHub.
 */
export function resolveRelativeLinksInHtml(
  html: string,
  owner: string,
  repo: string,
  branch: string,
): string {
  return html.replace(
    /<a([^>]*?)href=["']([^"']+)["']([^>]*)>/gi,
    (match, before: string, href: string, after: string) => {
      // Skip absolute URLs, data URIs, anchors, and mailto links.
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("data:") ||
        href.startsWith("#") ||
        href.startsWith("mailto:")
      ) {
        return match;
      }

      const cleaned = href.replace(/^\.\//, "");
      const segments = cleaned.split("/");
      const resolved: string[] = [];
      for (const segment of segments) {
        if (segment === "..") {
          resolved.pop();
        } else if (segment !== "." && segment !== "") {
          resolved.push(segment);
        }
      }

      const basePath = `https://github.com/${owner}/${repo}/blob/${branch}/`;
      const resolvedHref = basePath + resolved.join("/");
      return `<a${before}href="${resolvedHref}"${after}>`;
    },
  );
}
