import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar, type Tone } from "./Navbar";
import { applyHead } from "@/lib/seo-client";

interface LayoutProps {
  children: React.ReactNode;
  /** Each page renders its own footer (they differ per page in the design). */
  footer?: React.ReactNode;
  tone?: Tone;
}

/** Keeps every <head> tag (title, description, canonical, Open Graph, Twitter, JSON-LD) in sync
 *  on client-side navigation. The built HTML and the dev server already contain them. */
const useRouteMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    applyHead(pathname);
  }, [pathname]);
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

export const Layout = ({ children, footer, tone = "light" }: LayoutProps) => {
  useRouteMeta();
  // Paint the page background (incl. the scrollbar gutter and overscroll) to match dark pages.
  useEffect(() => {
    document.documentElement.style.backgroundColor = tone === "dark" ? "#141414" : "";
    return () => {
      document.documentElement.style.backgroundColor = "";
    };
  }, [tone]);
  return (
    <div className={tone === "dark" ? "on-dark flex min-h-screen flex-col bg-ink text-paper" : "flex min-h-screen flex-col"}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink focus:shadow"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar tone={tone} />
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
    </div>
  );
};
