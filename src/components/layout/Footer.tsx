import { Link } from "react-router-dom";
import { Container } from "@/components/ui-kit";

/** Dark closing band used on Work, Experience and Skills: a handwritten line plus one link. */
export const CtaFooter = ({ note, link }: { note: string; link: { label: string; to: string; download?: boolean } }) => (
  <footer className="on-dark bg-ink text-paper">
    <Container className="flex flex-wrap items-center justify-between gap-6 py-12 md:py-14">
      <p className="font-hand text-[26px] text-highlight md:text-[30px]">{note}</p>
      {link.download ? (
        <a href={link.to} target="_blank" rel="noopener" className="font-mono text-[14px] underline underline-offset-4">
          {link.label}
        </a>
      ) : (
        <Link to={link.to} className="font-mono text-[14px] underline underline-offset-4">
          {link.label}
        </Link>
      )}
    </Container>
  </footer>
);

/** Plain copyright line (Contact and 404). */
export const SmallFooter = ({ dark = false }: { dark?: boolean }) => (
  <footer className={dark ? "on-dark bg-ink" : undefined}>
    <Container className={`pb-8 pt-6 font-mono text-[12px] ${dark ? "text-dark-muted" : "text-muted"}`}>
      © 2026 bhumit rohilla
    </Container>
  </footer>
);
