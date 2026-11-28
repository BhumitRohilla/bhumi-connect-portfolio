import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { CtaFooter } from "@/components/layout/Footer";
import { Container, PageIntro } from "@/components/ui-kit";
import { Illustration } from "@/components/illustrations";
import { projects } from "@/data/projects";
import { trackPageSection } from "@/lib/posthog";

const Projects = () => {
  useEffect(() => {
    trackPageSection("projects");
  }, []);

  return (
    <Layout footer={<CtaFooter note="want the longer story on any of these?" link={{ label: "get in touch →", to: "/contact" }} />}>
      <PageIntro
        label="work — a selection"
        title={
          <>
            Things I've <span className="mark">shipped.</span>
          </>
        }
        intro="A few products I'm proud of, from platforms used by institutions to tools I built from an empty folder to production on my own."
      />

      <Container className="pb-16 md:pb-24">
        {projects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className="flex flex-col gap-7 border-t-[3px] border-ink pb-14 pt-6 md:gap-8 md:pb-20"
          >
            <div className="flex flex-wrap justify-between gap-4 font-mono text-[12px] md:text-[13px]">
              <span>
                <span className="mr-4 text-amber-text">{p.num}</span>
                {p.meta}
              </span>
              <span className="text-muted">{p.work.kind}</span>
            </div>
            {/* Two columns on desktop: story and points on the left, the animation (capped at 520px) on the right. */}
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-14">
              <div className="flex min-w-0 flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h2 id={`${p.id}-title`} className="text-[40px] font-semibold leading-[0.96] md:text-[52px] lg:text-[56px]">
                    {p.title}
                  </h2>
                  {p.note && <p className="origin-left -rotate-3 font-hand text-[26px] text-amber-text md:text-[30px]">{p.note}</p>}
                </div>
                <p className="text-[18px] leading-[1.55] text-body md:text-[20px]">{p.work.story}</p>
                <div className="lg:hidden">
                  <Illustration kind={p.illustration} />
                </div>
                <ul>
                  {p.work.points.map((pt, i) => (
                    <li
                      key={pt.k}
                      className={`flex flex-wrap gap-x-6 gap-y-1 border-t border-rule py-3.5 text-[16px] leading-[1.55]${i === p.work.points.length - 1 ? " border-b" : ""}`}
                    >
                      <span className="flex-[0_0_150px] pt-0.5 font-mono text-[13px] text-amber-text">{pt.k}</span>
                      <span className="min-w-0 flex-[1_1_240px] text-body">{pt.v}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-[13px] leading-[1.8] text-muted">{p.work.stack}</p>
              </div>
              <div className="hidden lg:sticky lg:top-24 lg:block">
                <Illustration kind={p.illustration} />
              </div>
            </div>
          </article>
        ))}
      </Container>
    </Layout>
  );
};

export default Projects;
