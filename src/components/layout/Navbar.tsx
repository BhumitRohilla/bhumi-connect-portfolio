import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { links } from "@/data/site";
import { trackResumeDownload } from "@/lib/posthog";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "work", path: "/projects" },
  { name: "experience", path: "/experience" },
  { name: "skills", path: "/skills" },
  { name: "contact", path: "/contact" },
];

/** Hide the header while scrolling down, bring it back as soon as the user scrolls up. */
const useHideOnScroll = (locked: boolean) => {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (locked || y < 80) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locked]);
  return hidden && !locked;
};

export type Tone = "light" | "dark";

export const Navbar = ({ tone = "light" }: { tone?: Tone }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const hidden = useHideOnScroll(isOpen);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dark = tone === "dark";

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  const activeLine = "underline decoration-highlight decoration-[3px] underline-offset-[6px]";
  const cvLink = (source: string, className?: string) => (
    <a
      href={links.cv}
      target="_blank"
      rel="noopener"
      onClick={() => trackResumeDownload(source)}
      className={cn("underline underline-offset-4", className)}
    >
      cv.pdf ↓
    </a>
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 font-mono text-[13px] tracking-[0.02em] transition-transform duration-300 ease-out",
        dark ? "on-dark bg-ink text-paper" : "bg-paper text-ink",
        hidden && "-translate-y-full",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-page items-center justify-between gap-6 px-5 py-3.5 md:px-10 md:py-7">
        <Link to="/" className="font-medium no-underline">
          bhumit rohilla
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => {
            const active = pathname === l.path;
            return (
              <li key={l.path}>
                <Link to={l.path} aria-current={active ? "page" : undefined} className={active ? activeLine : "no-underline"}>
                  {l.name}
                </Link>
              </li>
            );
          })}
          <li>{cvLink("navbar_desktop")}</li>
        </ul>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border md:hidden",
            dark ? "border-dark-rule" : "border-rule",
          )}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path
              d="M4 9h16"
              className="origin-center transition-transform duration-300 [transform-box:fill-box]"
              style={{ transform: isOpen ? "translateY(3px) rotate(45deg)" : undefined }}
            />
            <path
              d="M4 15h16"
              className="origin-center transition-transform duration-300 [transform-box:fill-box]"
              style={{ transform: isOpen ? "translateY(-3px) rotate(-45deg)" : undefined }}
            />
          </svg>
        </button>
      </nav>

      {/* Animated dropdown: grid-rows 0fr -> 1fr slides the height open, plus a fade. */}
      <div
        id="mobile-menu"
        {...({ inert: isOpen ? undefined : "" } as Record<string, string | undefined>)}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <ul
            className={cn(
              "mx-5 flex flex-col border-t pb-4 transition-transform duration-300 ease-out",
              dark ? "border-dark-rule" : "border-ink",
              isOpen ? "translate-y-0" : "-translate-y-2",
            )}
          >
            {navLinks.map((l) => {
              const active = pathname === l.path;
              return (
                <li key={l.path} className={cn("border-b", dark ? "border-dark-rule" : "border-rule")}>
                  <Link
                    to={l.path}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-[52px] items-center text-[15px] no-underline"
                  >
                    <span className={active ? activeLine : undefined}>{l.name}</span>
                  </Link>
                </li>
              );
            })}
            <li>{cvLink("navbar_mobile", "flex min-h-[52px] items-center text-[15px]")}</li>
          </ul>
        </div>
      </div>
    </header>
  );
};
