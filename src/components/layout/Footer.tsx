import { Link } from "react-router-dom";
import { links } from "@/data/site";

export type FooterVariant = "email" | "get-in-touch" | "home";

/** The right-hand item differs per page in the design; on phones only the copyright shows. */
export const Footer = ({ variant }: { variant: FooterVariant }) => (
  <footer className="border-t border-border">
    <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 px-5 py-5 text-[13px] text-muted-foreground sm:px-8 sm:py-7 sm:text-[14px]">
      <span>© 2026 Bhumit Rohilla</span>
      {variant === "email" && (
        <a href={`mailto:${links.email}`} className="hidden hover:text-primary sm:inline">
          {links.email}
        </a>
      )}
      {variant === "get-in-touch" && (
        <Link to="/contact" className="hidden font-medium text-foreground hover:text-primary sm:inline">
          Get in touch
        </Link>
      )}
      {variant === "home" && (
        <Link to="/" className="hidden font-medium text-foreground hover:text-primary sm:inline">
          Back to home
        </Link>
      )}
    </div>
  </footer>
);
