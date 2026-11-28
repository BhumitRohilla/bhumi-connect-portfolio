import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer, type FooterVariant } from "./Footer";
import { applyHead } from "@/lib/seo-client";

interface LayoutProps {
  children: React.ReactNode;
  footer?: FooterVariant;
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

export const Layout = ({ children, footer = "get-in-touch" }: LayoutProps) => {
  useRouteMeta();
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:shadow"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer variant={footer} />
    </div>
  );
};
