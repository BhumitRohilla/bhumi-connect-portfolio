import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initPostHog } from "./lib/posthog";
import { ROUTES } from "./data/site";

initPostHog();

const root = document.getElementById("root")!;

/** Hydrate only when the prerendered HTML was rendered for the route being viewed.
 *  "*" is the 404 page, which is valid for any URL that isn't a known route. */
const prerenderedFor = root.dataset.route;
const path = window.location.pathname.replace(/\/+$/, "") || "/";
const matches =
  prerenderedFor !== undefined &&
  (prerenderedFor === path || (prerenderedFor === "*" && !ROUTES.includes(path)));

if (matches) {
  hydrateRoot(root, <App />);
} else {
  // Dev server (empty root) or a host that served another page's HTML: render from scratch.
  root.textContent = "";
  createRoot(root).render(<App />);
}
