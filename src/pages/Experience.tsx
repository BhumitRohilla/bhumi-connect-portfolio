import { Layout } from "@/components/layout/Layout";
import { Container, Eyebrow } from "@/components/ui-kit";
import { roles, education, educationInstitution } from "@/data/experience";

const Experience = () => (
  <Layout>
    <Container className="flex flex-col gap-4 pb-8 pt-12 sm:pb-12 sm:pt-[88px]">
      <Eyebrow tone="amber" className="reveal">
        Experience
      </Eyebrow>
      <h1 className="reveal reveal-1 text-[36px] leading-[1.08] sm:text-[48px] lg:text-[56px] lg:leading-[1.05]">
        From trainee to leading the desktop exam app at CodeQuotient.
      </h1>
    </Container>

    <Container className="flex flex-col gap-5 pb-14 sm:pb-[72px]">
      {roles.map((role) => (
        <article
          key={role.id}
          aria-labelledby={`${role.id}-title`}
          className="reveal flex flex-wrap gap-6 rounded-[18px] border border-border bg-card p-6 sm:gap-10 sm:rounded-[22px] sm:p-11"
        >
          <div className="flex flex-[1_1_280px] flex-col gap-2.5">
            <p className="text-[14px] font-medium text-amber-text">{role.period}</p>
            <h2 id={`${role.id}-title`} className="text-[24px] leading-[1.15] sm:text-[28px]">
              {role.title}
            </h2>
            <p className="text-[15px] text-muted-foreground">
              {role.company} · {role.location}
            </p>
          </div>
          <ul className="flex min-w-0 flex-[999_1_520px] flex-col">
            {role.points.map((point) => (
              <li key={point} className="border-t border-divider py-3.5 text-[16px] leading-[1.6] text-text-3">
                {point}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </Container>

    <section aria-labelledby="education-heading" className="bg-panel">
      <Container className="flex flex-wrap gap-8 py-14 sm:gap-10 sm:py-[72px]">
        <div className="flex flex-[1_1_280px] flex-col gap-3">
          <Eyebrow tone="amber">Education</Eyebrow>
          <h2 id="education-heading" className="text-[28px] leading-[1.15] sm:text-[32px]">
            {educationInstitution}
          </h2>
        </div>
        <ul className="grid min-w-0 flex-[999_1_520px] grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
          {education.map((degree) => (
            <li key={degree.id} className="flex flex-col gap-1.5 rounded-2xl bg-raised p-6">
              <h3 className="text-[20px]">{degree.title}</h3>
              <p className="text-[15px] text-muted-foreground">{degree.period}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  </Layout>
);

export default Experience;
