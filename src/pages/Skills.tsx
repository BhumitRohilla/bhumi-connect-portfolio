import { Layout } from "@/components/layout/Layout";
import { CtaFooter } from "@/components/layout/Footer";
import { Container, PageIntro } from "@/components/ui-kit";
import { skillGroups } from "@/data/skills";

const Skills = () => (
  <Layout footer={<CtaFooter note="see them in use" link={{ label: "the work →", to: "/projects" }} />}>
    <PageIntro
      label="skills"
      title={
        <>
          What I <span className="mark">reach for.</span>
        </>
      }
      intro="The tools I use to take a product from the first screen to the server it runs on and the models behind it."
    />

    <Container className="pb-16 md:pb-24">
      {skillGroups.map((g) => (
        <section
          key={g.name}
          aria-labelledby={`skills-${g.num}`}
          className="flex flex-wrap gap-x-16 gap-y-6 border-t-[3px] border-ink pb-12 pt-7"
        >
          <div className="flex flex-[1_1_300px] flex-col gap-2.5">
            <p className="font-mono text-[13px] text-amber-text">{g.num}</p>
            <h2 id={`skills-${g.num}`} className="text-[40px] font-semibold leading-none md:text-[52px]">
              {g.name}
            </h2>
            <p className="text-[16px] leading-[1.55] text-muted">{g.blurb}</p>
          </div>
          <p className="min-w-0 flex-[999_1_560px] font-display text-[24px] leading-[1.35] tracking-[-0.02em] text-body md:text-[34px]">
            {g.list}
          </p>
        </section>
      ))}
    </Container>
  </Layout>
);

export default Skills;
