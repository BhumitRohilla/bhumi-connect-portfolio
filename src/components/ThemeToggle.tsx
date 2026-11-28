import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The initial theme is applied before paint by an inline script in index.html
 * (system preference on first visit, then the saved choice). This button only flips it.
 * Both icons are rendered and swapped with CSS, so the first render never depends on the theme.
 */
const toggleTheme = () => {
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* storage unavailable: the choice lasts for this page view only */
  }
};

export const ThemeToggle = ({ className }: { className?: string }) => (
  <button
    type="button"
    onClick={toggleTheme}
    aria-label="Toggle dark mode"
    title="Toggle dark mode"
    className={cn(
      "inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border bg-card text-text-2 transition-colors hover:text-foreground",
      className,
    )}
  >
    <Moon className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
    <Sun className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
  </button>
);
