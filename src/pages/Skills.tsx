import { Layout } from "@/components/layout/Layout";
import { Container, Eyebrow, TagList } from "@/components/ui-kit";
import { skillGroups } from "@/data/skills";

const Skills = () => (
  <Layout>
    <Container className="flex flex-col gap-4 pb-8 pt-12 sm:pb-12 sm:pt-[88px]">
      <Eyebrow tone="amber" className="reveal">
        Skills
      </Eyebrow>
      <h1 className="reveal reveal-1 text-[36px] leading-[1.08] sm:text-[48px] lg:text-[56px] lg:leading-[1.05]">
        The interface, the APIs, the infrastructure and the AI.
      </h1>
    </Container>

    <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5 pb-16 sm:pb-24">
      {skillGroups.map((g) => (
        <section
          key={g.name}
          aria-labelledby={`skills-${g.name}`}
          className="reveal flex flex-col gap-5 rounded-[18px] border border-border bg-card p-6 sm:rounded-[20px] sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px] bg-amber" />
            <h2 id={`skills-${g.name}`} className="text-[24px]">
              {g.name}
            </h2>
          </div>
          <TagList items={g.items} size="md" label={`${g.name} skills`} />
        </section>
      ))}
    </Container>
  </Layout>
);

export default Skills;
