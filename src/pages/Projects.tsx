import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Container, Eyebrow, RolePill, TagList } from "@/components/ui-kit";
import { projects, Project } from "@/data/projects";
import { trackPageSection } from "@/lib/posthog";

const ProjectCard = ({ project }: { project: Project }) => (
  <article
    id={project.id}
    aria-labelledby={`${project.id}-title`}
    className="reveal flex flex-wrap gap-6 rounded-[18px] border border-border bg-card p-6 sm:gap-12 sm:rounded-[22px] sm:p-12"
  >
    <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
      <span className="font-display text-[15px] font-semibold text-amber-text">{project.num}</span>
      <h2 id={`${project.id}-title`} className="text-[26px] leading-[1.12] sm:text-[32px]">
        {project.title}
      </h2>
      <p className="text-[15px] text-muted-foreground">{project.subtitle}</p>
      <RolePill className="self-start px-3 py-1.5">{project.role}</RolePill>
    </div>

    <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
      <p className="text-[16px] leading-[1.6] text-text-3 sm:text-[18px]">{project.summary}</p>
      <ul className="flex flex-col">
        {project.points.map((pt) => (
          <li
            key={pt.k}
            className="flex flex-wrap gap-x-3.5 gap-y-1 border-t border-divider py-3.5 text-[15px] leading-[1.6] text-text-2"
          >
            <span className="flex-[0_0_180px] font-semibold text-foreground">{pt.k}</span>
            <span className="min-w-0 flex-[1_1_240px]">{pt.v}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2.5">
        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Fundamentals
        </h3>
        <TagList items={project.tags} label={`${project.title} fundamentals`} />
      </div>
    </div>
  </article>
);

const Projects = () => {
  useEffect(() => {
    trackPageSection("projects");
  }, []);

  return (
    <Layout>
      <Container className="flex flex-col gap-4 pb-8 pt-12 sm:pb-14 sm:pt-[88px]">
        <Eyebrow tone="amber" className="reveal">
          Work
        </Eyebrow>
        <h1 className="reveal reveal-1 text-[36px] leading-[1.08] sm:text-[48px] lg:text-[56px] lg:leading-[1.05]">
          Products I've built and helped build.
        </h1>
        <nav aria-label="Projects on this page" className="reveal reveal-2 mt-3">
          <ul className="flex flex-wrap gap-2">
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-border bg-card px-3.5 py-2 text-[14px] text-text-3 transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container className="flex flex-col gap-6 pb-16 sm:pb-24">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Container>
    </Layout>
  );
};

export default Projects;
