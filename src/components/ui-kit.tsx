import { cn } from "@/lib/utils";

/** 1180px content column with the design's 32px side padding (20px on phones). */
export const Container = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("mx-auto w-full max-w-[1180px] px-5 sm:px-8", className)}>{children}</div>
);

/** Small uppercase label above headings. */
export const Eyebrow = ({ tone = "muted", className, children }: { tone?: "muted" | "amber"; className?: string; children: React.ReactNode }) => (
  <p
    className={cn(
      "text-[12px] font-semibold uppercase tracking-[0.08em] sm:text-[13px]",
      tone === "amber" ? "text-amber-text" : "text-muted-foreground",
      className,
    )}
  >
    {children}
  </p>
);

/** Rounded cream pill with amber text, e.g. a project's role. */
export const RolePill = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <span className={cn("inline-flex rounded-full bg-panel px-2.5 py-[5px] text-[13px] font-medium text-amber-text dark:bg-amber/10", className)}>
    {children}
  </span>
);

export const TagList = ({ items, size = "sm", label }: { items: string[]; size?: "sm" | "md"; label?: string }) => (
  <ul className="flex flex-wrap gap-2" aria-label={label}>
    {items.map((t) => (
      <li
        key={t}
        className={cn(
          "rounded-lg bg-tag text-text-3",
          size === "md" ? "px-3 py-2 text-[14px]" : "px-2.5 py-1.5 text-[13px]",
        )}
      >
        {t}
      </li>
    ))}
  </ul>
);

const btnBase =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] px-[22px] py-3 text-[16px] font-medium transition-colors";

export const btn = {
  primary: cn(btnBase, "bg-button text-button-foreground hover:opacity-90"),
  secondary: cn(btnBase, "border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary"),
  amber: cn(btnBase, "bg-amber font-semibold text-amber-foreground hover:opacity-90"),
  onInvert: cn(btnBase, "border border-invert-border text-invert-foreground hover:border-invert-foreground/60"),
};

export const ArrowRightIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
