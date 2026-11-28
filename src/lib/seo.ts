// Single source for every page's <head> tags. Used by:
//  - scripts/prerender.mjs (via entry-server) to write them into the built HTML,
//  - vite.config.ts to inject them into the dev server's HTML (localhost:8080),
//  - src/lib/seo-client.ts (Layout) to keep them in sync on client-side route changes.
// Relative imports only: vite.config.ts loads this file without the "@" alias.
import { pageMeta, notFoundMeta, SITE_URL, NAME, JOB_TITLE, links } from "../data/site";

export interface HeadTag {
  tag: "meta" | "link";
  /** The attribute that identifies the tag, e.g. name="description" or property="og:title" */
  key: { attr: "name" | "property" | "rel"; value: string };
  attrs: Record<string, string>;
}

export interface Head {
  title: string;
  tags: HeadTag[];
  jsonLd?: Record<string, unknown>;
}

const normalize = (path: string) => (path.split(/[?#]/)[0].replace(/\/+$/, "") || "/");

export const personJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  jobTitle: JOB_TITLE,
  url: SITE_URL,
  sameAs: [links.github, links.linkedin],
});

export const headFor = (rawPath: string): Head => {
  const path = normalize(rawPath);
  const known = path in pageMeta;
  const meta = known ? pageMeta[path] : notFoundMeta;
  const url = SITE_URL + (path === "/" ? "/" : path);
  const image = `${SITE_URL}/og-image.png`;
  const m = (attr: "name" | "property", value: string, content: string): HeadTag => ({
    tag: "meta",
    key: { attr, value },
    attrs: { [attr]: value, content },
  });

  const tags: HeadTag[] = [m("name", "description", meta.description)];
  if (known) {
    tags.push(
      { tag: "link", key: { attr: "rel", value: "canonical" }, attrs: { rel: "canonical", href: url } },
      m("property", "og:type", path === "/" ? "profile" : "website"),
      m("property", "og:site_name", NAME),
      m("property", "og:title", meta.title),
      m("property", "og:description", meta.description),
      m("property", "og:url", url),
      m("property", "og:image", image),
      m("property", "og:image:type", "image/png"),
      m("property", "og:image:width", "1200"),
      m("property", "og:image:height", "630"),
      m("property", "og:image:alt", `${NAME}, ${JOB_TITLE}`),
      m("name", "twitter:card", "summary_large_image"),
      m("name", "twitter:title", meta.title),
      m("name", "twitter:description", meta.description),
      m("name", "twitter:image", image),
      m("name", "twitter:image:alt", `${NAME}, ${JOB_TITLE}`),
    );
  } else {
    tags.push(m("name", "robots", "noindex"));
  }

  return { title: meta.title, tags, jsonLd: path === "/" ? personJsonLd() : undefined };
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** HTML for the static <head>. Every managed tag carries data-seo so the client can update it. */
export const renderHead = (path: string): string => {
  const head = headFor(path);
  const lines = [`<title>${esc(head.title)}</title>`];
  for (const t of head.tags) {
    const attrs = Object.entries(t.attrs)
      .map(([k, v]) => `${k}="${esc(v)}"`)
      .join(" ");
    lines.push(`<${t.tag} ${attrs} data-seo />`);
  }
  if (head.jsonLd) {
    lines.push(
      `<script type="application/ld+json" data-seo>${JSON.stringify(head.jsonLd).replace(/</g, "\\u003c")}</script>`,
    );
  }
  return lines.join("\n    ");
};
