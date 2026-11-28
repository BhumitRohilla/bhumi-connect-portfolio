import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links } from "@/data/site";
import { trackResumeDownload } from "@/lib/posthog";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Work", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" },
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

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const hidden = useHideOnScroll(isOpen);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  useEffect(() => setIsOpen(false), [pathname]);

  // Escape and outside clicks close the menu.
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

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md transition-transform duration-300 ease-out",
        hidden && "-translate-y-full",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-5 py-3 sm:px-8 md:py-[18px]"
      >
        <Link to="/" className="font-display text-[17px] font-semibold tracking-normal text-foreground hover:text-primary">
          Bhumit Rohilla
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-7 text-[15px] md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b-2 pb-0.5 transition-colors hover:text-primary",
                  active ? "border-amber font-medium text-foreground" : "border-transparent text-text-2",
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href={links.cv}
              target="_blank"
              rel="noopener"
              onClick={() => trackResumeDownload("navbar_desktop")}
              className="inline-flex min-h-[44px] items-center rounded-[10px] bg-button px-4 font-medium text-button-foreground transition-opacity hover:opacity-90"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Phone / small tablet */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border bg-card text-foreground"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path
                d="M4 7h16"
                className="origin-center transition-transform duration-300 [transform-box:fill-box]"
                style={{ transform: isOpen ? "translateY(5px) rotate(45deg)" : undefined }}
              />
              <path d="M4 12h16" className="transition-opacity duration-200" style={{ opacity: isOpen ? 0 : 1 }} />
              <path
                d="M4 17h16"
                className="origin-center transition-transform duration-300 [transform-box:fill-box]"
                style={{ transform: isOpen ? "translateY(-5px) rotate(-45deg)" : undefined }}
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Animated dropdown: grid-rows 0fr -> 1fr slides the height, plus a fade. */}
      <div
        id="mobile-menu"
        ref={menuRef}
        // Closed menu stays in the DOM for the animation but is out of tab order and the a11y tree.
        // React 18 passes `inert` through as a plain attribute, so "" = on, undefined = off.
        {...({ inert: isOpen ? undefined : "" } as Record<string, string | undefined>)}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "mx-auto flex max-w-[1180px] flex-col border-t border-border px-5 py-3 transition-transform duration-300 ease-out sm:px-8",
              isOpen ? "translate-y-0" : "-translate-y-2",
            )}
          >
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[48px] items-center border-b border-divider text-[16px] hover:text-primary",
                    active ? "font-medium text-foreground" : "text-text-2",
                  )}
                >
                  <span className={cn("border-b-2 pb-0.5", active ? "border-amber" : "border-transparent")}>{link.name}</span>
                </Link>
              );
            })}
            <a
              href={links.cv}
              target="_blank"
              rel="noopener"
              onClick={() => trackResumeDownload("navbar_mobile")}
              className="mb-2 mt-4 inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-button font-medium text-button-foreground"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
