// Browser-only half of src/lib/seo.ts (kept separate so vite.config.ts can import seo.ts in Node).
import { headFor } from "./seo";

/** Client side: make <head> match `path`, creating, updating or removing managed tags. */
export const applyHead = (path: string) => {
  const head = headFor(path);
  document.title = head.title;

  const keep = new Set<Element>();
  for (const t of head.tags) {
    const selector = `${t.tag}[${t.key.attr}="${t.key.value}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement(t.tag);
      document.head.appendChild(el);
    }
    for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
    el.setAttribute("data-seo", "");
    keep.add(el);
  }

  let ld = document.head.querySelector('script[type="application/ld+json"][data-seo]');
  if (head.jsonLd) {
    if (!ld) {
      ld = document.createElement("script");
      ld.setAttribute("type", "application/ld+json");
      ld.setAttribute("data-seo", "");
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(head.jsonLd);
    keep.add(ld);
  }

  // Drop tags from the previous route that this one doesn't have (e.g. JSON-LD, noindex).
  document.head.querySelectorAll("[data-seo]").forEach((el) => {
    if (!keep.has(el)) el.remove();
  });
};
