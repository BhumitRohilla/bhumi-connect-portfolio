import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { renderHead } from "./src/lib/seo";

/** Make `vite preview` behave like the production host: each route gets its own prerendered
 *  file (/projects -> projects.html) and unknown URLs get 404.html with a 404 status. */
const staticPreview = (): Plugin => ({
  name: "static-preview",
  configurePreviewServer(server) {
    const dist = path.resolve(__dirname, "dist");
    server.middlewares.use((req, res, next) => {
      const url = (req.url ?? "/").split("?")[0];
      if (url === "/" || path.extname(url)) return next();
      const file = path.join(dist, `${url.replace(/\/+$/, "")}.html`);
      if (fs.existsSync(file)) {
        req.url = `${url.replace(/\/+$/, "")}.html`;
        return next();
      }
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(fs.readFileSync(path.join(dist, "404.html")));
    });
  },
});

/** Dev server (localhost:8080): put the route's title, meta, Open Graph, Twitter, canonical and
 *  JSON-LD tags into the served HTML, as the production build does. Build output is left to
 *  scripts/prerender.mjs, which fills the same <!--head--> placeholder. */
const devHead = (): Plugin => ({
  name: "dev-head",
  apply: "serve",
  transformIndexHtml(html, ctx) {
    return html.replace("<!--head-->", renderHead(ctx.originalUrl ?? ctx.path));
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  preview: {
    port: 4173,
  },
  plugins: [react(), mode === "development" && componentTagger(), devHead(), staticPreview()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
