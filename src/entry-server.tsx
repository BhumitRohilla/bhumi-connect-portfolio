/* eslint-disable react-refresh/only-export-components -- server entry, not hot-reloaded */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./AppRoutes";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );

export { SITE_URL, ROUTES } from "./data/site";
export { renderHead } from "./lib/seo";
