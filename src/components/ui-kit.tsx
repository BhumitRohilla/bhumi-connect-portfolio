import { cn } from "@/lib/utils";

/** 1240px column with the design's 40px side padding (20px on phones). */
export const Container = ({ as: Tag = "div", className, children, ...rest }: React.HTMLAttributes<HTMLElement> & { as?: "div" | "section" | "footer" | "header" }) => (
  <Tag className={cn("mx-auto w-full max-w-page px-5 md:px-10", className)} {...rest}>
    {children}
  </Tag>
);

/** Page intro used on Work, Experience and Skills: mono label, big h1, intro paragraph. */
export const PageIntro = ({ label, title, intro }: { label: string; title: React.ReactNode; intro: string }) => (
  <Container className="flex flex-col gap-5 pb-12 pt-10 md:gap-7 md:pb-[72px] md:pt-16">
    <p className="reveal font-mono text-[12px] text-muted md:text-[13px]">{label}</p>
    <h1 className="reveal reveal-1 text-[52px] font-extrabold leading-[0.94] sm:text-[76px] lg:text-[104px]">{title}</h1>
    <p className="reveal reveal-2 max-w-[640px] text-[17px] leading-[1.55] text-body md:text-[20px]">{intro}</p>
  </Container>
);
