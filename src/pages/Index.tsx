import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ArrowRightIcon, btn, Container, Eyebrow, RolePill, TagList } from "@/components/ui-kit";
import { projects } from "@/data/projects";
import { roles } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { links } from "@/data/site";
import { trackResumeDownload, trackSocialClick } from "@/lib/posthog";
import { cn } from "@/lib/utils";

const rightNow = [
  { label: "Role", value: "Software Development Engineer, CodeQuotient" },
  { label: "Built solo", value: "3 products: email suite, legislative AI archive, city monitoring" },
  { label: "Based in", value: "Panchkula, Haryana, India" },
];

const Index = () => (
  <Layout footer="email">
    {/* Hero + "Right now" */}
    <Container className="flex flex-wrap items-center gap-8 pb-12 pt-10 sm:gap-14 sm:pb-[88px] sm:pt-24">
      <div className="reveal flex min-w-0 flex-[999_1_560px] flex-col gap-5 sm:gap-7">
        <p className="inline-flex items-center gap-2 self-start rounded-full bg-panel py-1.5 pl-2 pr-3 text-[13px] font-medium text-amber-text sm:gap-2.5 sm:text-[14px]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber" />
          <span>
            Full-Stack Product Engineer · Panchkula<span className="hidden sm:inline">, India</span>
          </span>
        </p>
        <h1 className="text-[38px] leading-[1.08] text-foreground sm:text-[52px] sm:leading-[1.04] lg:text-[64px]">
          I design and build complete products, and ship them to production.
        </h1>
        <p className="max-w-[620px] text-[16px] leading-[1.6] text-text-2 sm:text-[19px]">
          Bhumit Rohilla, full-stack product engineer. From a business email suite to AI platforms for government and
          learning platforms used by institutions.
        </p>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
          <Link to="/projects" className={btn.primary}>
            View work
            <ArrowRightIcon className="hidden sm:block" />
          </Link>
          <a
            href={links.cv}
            target="_blank"
            rel="noopener"
            onClick={() => trackResumeDownload("hero_section")}
            className={btn.secondary}
          >
            Download CV
          </a>
        </div>
      </div>

      <aside
        aria-labelledby="right-now"
        className="reveal reveal-2 flex min-w-0 flex-[1_1_360px] flex-col gap-2 rounded-[18px] bg-panel p-4 sm:gap-[18px] sm:rounded-[20px] sm:p-7"
      >
        <h2
          id="right-now"
          className="px-1 pb-0.5 pt-1 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-amber-text sm:p-0 sm:text-[13px]"
        >
          Right now
        </h2>
        {rightNow.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-0.5 rounded-xl bg-raised px-4 py-3.5 shadow-[0_1px_2px_rgba(16,35,43,0.06)] sm:gap-1.5 sm:rounded-[14px] sm:p-5"
          >
            <p className="text-[12px] text-muted-foreground sm:text-[13px]">{item.label}</p>
            <p className="text-[15px] font-medium text-foreground sm:text-[17px]">{item.value}</p>
          </div>
        ))}
      </aside>
    </Container>

    {/* Selected work */}
    <section aria-labelledby="work-heading" className="border-y border-border bg-card">
      <Container className="flex flex-col gap-4 py-12 sm:gap-10 sm:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>Selected work</Eyebrow>
            <h2 id="work-heading" className="text-[30px] leading-[1.12] sm:text-[44px] sm:leading-[1.1]">
              Products, built end to end
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden border-b border-foreground pb-0.5 text-[15px] font-medium text-foreground hover:border-primary hover:text-primary sm:inline"
          >
            All project details
          </Link>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] gap-4 sm:gap-5">
          {projects.map((p) => (
            <li key={p.id}>
              <Link
                to={`/projects#${p.id}`}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-background p-[22px] text-foreground transition-colors hover:border-primary/40 sm:gap-[18px] sm:rounded-[18px] sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-[14px] font-semibold text-amber-text sm:text-[15px]">{p.num}</span>
                  <RolePill className="px-[9px] py-1 text-[12px] sm:px-2.5 sm:py-[5px] sm:text-[13px]">
                    <span className="sm:hidden">{p.home.mobileRole}</span>
                    <span className="hidden sm:inline">{p.home.role}</span>
                  </RolePill>
                </div>
                <h3 className="text-[21px] leading-[1.2] group-hover:text-primary sm:text-[28px] sm:leading-[1.15]">
                  {p.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-text-2 sm:text-[16px] sm:leading-[1.6]">
                  <span className="sm:hidden">{p.home.mobileSummary}</span>
                  <span className="hidden sm:inline">{p.home.summary}</span>
                </p>
                <div className="mt-auto hidden sm:block">
                  <TagList items={p.home.tags} label={`${p.title} focus areas`} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>

    {/* Experience */}
    <section aria-labelledby="experience-heading">
      <Container className="flex flex-wrap gap-3 py-12 sm:gap-12 sm:py-[88px]">
        <div className="flex flex-[1_1_280px] flex-col gap-3">
          <Eyebrow>
            <span id="experience-heading">Experience</span>
          </Eyebrow>
          <h2 className="hidden text-[36px] leading-[1.15] sm:block">CodeQuotient, since 2023</h2>
        </div>
        <ul className="flex min-w-0 flex-[999_1_560px] flex-col">
          {roles.map((role, i) => (
            <li
              key={role.id}
              className={cn(
                "flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-border py-4 sm:gap-y-2 sm:py-6",
                i === roles.length - 1 && "border-b",
              )}
            >
              <div className="flex flex-[1_1_420px] flex-col gap-2.5">
                <h3 className="text-[18px] sm:text-[21px]">{role.title}</h3>
                <p className="hidden text-[16px] leading-[1.6] text-text-2 sm:block">{role.homeSummary}</p>
              </div>
              <p className="text-[14px] text-muted-foreground sm:text-[15px]">
                <span className="sm:hidden">{role.company} · </span>
                {role.period}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>

    {/* Skills (not part of the phone layout) */}
    <section aria-labelledby="skills-heading" className="hidden bg-panel sm:block">
      <Container className="flex flex-col gap-8 py-20">
        <div className="flex flex-col gap-3">
          <Eyebrow tone="amber">Skills</Eyebrow>
          <h2 id="skills-heading" className="text-[36px] leading-[1.15]">
            What I build with
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5">
          {skillGroups.map((g) => (
            <div key={g.name} className="flex flex-col gap-4 rounded-2xl bg-raised p-7">
              <h3 className="text-[20px]">{g.name}</h3>
              <p className="text-[15px] leading-[1.75] text-text-2">{g.list}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>

    {/* Contact CTA */}
    <Container className="pb-10 sm:py-24">
      <section
        aria-labelledby="cta-heading"
        className="flex flex-col gap-3.5 rounded-[20px] bg-invert px-6 py-8 text-invert-foreground dark:border dark:border-border sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-8 sm:rounded-[24px] sm:p-14"
      >
        <div className="flex flex-col gap-3.5 sm:flex-[1_1_420px]">
          <h2 id="cta-heading" className="text-[28px] leading-[1.12] text-invert-foreground sm:text-[40px] sm:leading-[1.1]">
            Let's build something.
          </h2>
          <p className="text-[15px] leading-[1.6] text-invert-muted sm:text-[17px]">Have something in mind? Email me.</p>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
          <a href={`mailto:${links.email}`} onClick={() => trackSocialClick("email", "home_cta")} className={btn.amber}>
            Email me
          </a>
          <div className="flex gap-2.5 sm:contents">
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick("linkedin", "home_cta")}
              className={cn(btn.onInvert, "flex-1 sm:flex-none")}
            >
              LinkedIn
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSocialClick("github", "home_cta")}
              className={cn(btn.onInvert, "flex-1 sm:flex-none")}
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </Container>
  </Layout>
);

export default Index;
