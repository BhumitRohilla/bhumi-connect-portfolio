// Renders every route to static HTML after `vite build` + the SSR build.
// Output layout (works with Cloudflare Pages / Netlify pretty URLs):
//   /            -> dist/index.html
//   /projects    -> dist/projects.html   (likewise for the other routes)
//   unknown URL  -> dist/404.html        (served with a 404 status)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, renderHead, SITE_URL, ROUTES } = await import(
  pathToFileURL(ssrEntry).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
// data-route records which route this HTML was rendered for. The client only hydrates when it
// matches the URL being viewed (see src/main.tsx), so a host that serves the wrong file can't
// cause a hydration mismatch.
const page = (route, renderPath = route) => {
  const html = render(renderPath);
  if (!html) throw new Error(`Prerender of ${route} produced empty HTML`);
  return template
    .replace("<!--head-->", renderHead(renderPath))
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${route}">${html}</div>`);
};

for (const route of ROUTES) {
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), page(route));
  console.log(`prerendered ${route} -> dist/${file}`);
}

fs.writeFileSync(path.join(dist, "404.html"), page("*", "/404"));
console.log("prerendered 404 -> dist/404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>\n    <loc>${SITE_URL}${r === "/" ? "/" : r}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log("wrote dist/sitemap.xml");

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
