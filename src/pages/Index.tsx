import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Container } from "@/components/ui-kit";
import { projects } from "@/data/projects";
import { links } from "@/data/site";
import { trackResumeDownload, trackSocialClick } from "@/lib/posthog";

const Index = () => (
  <Layout>
    {/* Hero */}
    <Container className="flex flex-col gap-[22px] pb-12 pt-9 md:gap-10 md:pb-24 md:pt-[72px]">
      <p className="reveal font-mono text-[12px] text-muted md:text-[13px]">
        Full-stack product engineer — Panchkula<span className="hidden md:inline">, Haryana</span>
      </p>
      <h1 className="reveal reveal-1 text-[64px] font-extrabold leading-[0.92] sm:text-[92px] lg:text-[124px]">
        I build <span className="mark">whole</span> <br className="hidden md:inline" />
        products.
      </h1>
      <div className="reveal reveal-2 flex flex-wrap items-end justify-between gap-x-16 gap-y-[22px] md:gap-y-8">
        <p className="max-w-[640px] flex-[1_1_520px] text-[17px] leading-[1.55] text-body md:text-[22px] md:leading-[1.5]">
          Frontend, backend, infrastructure and AI. I build all of it. Here are a few of the products I've shipped, some on
          my own and some with a team.
        </p>
        <div className="flex flex-wrap items-center gap-5 md:gap-4">
          <Link
            to="/projects"
            className="rounded-full bg-ink px-[22px] py-[15px] font-medium text-paper no-underline hover:text-paper hover:opacity-85 md:px-6 md:py-4 md:text-[16px]"
          >
            See the work
          </Link>
          <a
            href={`mailto:${links.email}`}
            onClick={() => trackSocialClick("email", "hero")}
            className="underline underline-offset-[5px] md:text-[16px]"
          >
            Say hello
          </a>
        </div>
      </div>
    </Container>

    {/* Selected work: compact rows; the full story and animations live on /projects. */}
    <Container as="section" id="work" aria-labelledby="work-label" className="pb-10 md:pb-16">
      <div className="flex items-baseline justify-between border-t-[3px] border-ink pt-3 font-mono text-[12px] md:pt-4 md:text-[13px]">
        <h2 id="work-label" className="font-mono text-[12px] font-normal tracking-normal md:text-[13px]">
          selected work
        </h2>
        <Link to="/projects" className="text-muted underline underline-offset-4">
          all the details →
        </Link>
      </div>
      <ul>
        {projects.map((p) => (
          <li key={p.id} className="border-b border-rule">
            <Link
              to={`/projects#${p.id}`}
              className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 py-6 no-underline md:grid-cols-[64px_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:gap-x-8 md:py-8"
            >
              <span className="font-mono text-[12px] text-amber-text md:text-[13px]">{p.num}</span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="font-display text-[26px] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[36px]">
                  {p.title}
                </span>
                <span className="font-mono text-[12px] text-muted md:text-[13px]">{p.meta}</span>
              </span>
              <span className="col-span-3 col-start-2 row-start-2 mt-2 text-[16px] leading-[1.55] text-body md:col-span-1 md:col-start-auto md:row-start-auto md:mt-0 md:text-[17px]">
                {p.home.mobileSummary}
              </span>
              <span
                aria-hidden="true"
                className="col-start-3 row-start-1 font-mono text-[18px] transition-transform group-hover:translate-x-1 md:col-start-auto md:row-start-auto"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>

    {/* Contact */}
    <section aria-label="Contact" className="on-dark bg-ink text-paper">
      <Container className="flex flex-col gap-6 pb-7 pt-12 md:gap-10 md:pb-12 md:pt-24">
        <p className="origin-left -rotate-2 font-hand text-[28px] text-highlight md:text-[34px]">have something in mind?</p>
        <a
          href={`mailto:${links.email}`}
          onClick={() => trackSocialClick("email", "home_contact")}
          className="self-start font-display text-[clamp(20px,6.2vw,30px)] font-extrabold leading-[1.1] tracking-[-0.03em] underline decoration-highlight decoration-[3px] underline-offset-8 [overflow-wrap:anywhere] sm:text-[48px] md:decoration-current md:decoration-4 md:underline-offset-[12px] lg:text-[76px] lg:leading-none lg:tracking-[-0.035em]"
        >
          {links.email}
        </a>
        <div className="flex flex-col gap-6 border-t border-dark-rule pt-5 font-mono text-[13px] md:flex-row md:flex-wrap md:justify-between md:pt-8">
          <div className="flex flex-wrap gap-[22px] md:gap-7">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => trackSocialClick("linkedin", "home_contact")} className="py-3 md:py-0">
              linkedin
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" onClick={() => trackSocialClick("github", "home_contact")} className="py-3 md:py-0">
              github
            </a>
            <a href={links.cv} target="_blank" rel="noopener" onClick={() => trackResumeDownload("home_contact")} className="py-3 md:py-0">
              cv.pdf
            </a>
          </div>
          <span className="text-[11px] text-dark-muted md:text-[13px]">
            © 2026 bhumit rohilla<span className="hidden md:inline"> · panchkula, india</span>
          </span>
        </div>
      </Container>
    </section>
  </Layout>
);

export default Index;
