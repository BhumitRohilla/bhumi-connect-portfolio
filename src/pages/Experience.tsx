import { Layout } from "@/components/layout/Layout";
import { CtaFooter } from "@/components/layout/Footer";
import { Container, PageIntro } from "@/components/ui-kit";
import { roles, educationBlock } from "@/data/experience";
import { links } from "@/data/site";
import { cn } from "@/lib/utils";

const Side = ({ period, title, where, id }: { period: string; title: string; where: string; id: string }) => (
  <div className="flex flex-[1_1_300px] flex-col gap-3">
    <p className="font-mono text-[13px] text-amber-text">{period}</p>
    <h2 id={id} className="text-[32px] font-semibold leading-none md:text-[44px]">
      {title}
    </h2>
    <p className="font-mono text-[13px] text-muted">{where}</p>
  </div>
);

const Experience = () => (
  <Layout footer={<CtaFooter note="the full story is in the cv" link={{ label: "cv.pdf ↓", to: links.cv, download: true }} />}>
    <PageIntro
      label="experience"
      title={
        <>
          From APIs to
          <br />
          <span className="mark">whole products.</span>
        </>
      }
      intro="All of it at CodeQuotient, where I started on APIs and now work across the platform, alongside the products I build on my own."
    />

    <Container className="pb-16 md:pb-[72px]">
      {roles.map((role) => (
        <article
          key={role.id}
          aria-labelledby={`${role.id}-title`}
          className="flex flex-wrap gap-x-16 gap-y-6 border-t-[3px] border-ink pb-14 pt-7"
        >
          <Side id={`${role.id}-title`} period={role.period} title={role.title} where={role.where} />
          <ul className="min-w-0 flex-[999_1_560px]">
            {role.points.map((pt, i) => (
              <li
                key={pt}
                className={cn(
                  "border-t border-rule py-4 text-[17px] leading-[1.55] text-body md:text-[18px]",
                  i === role.points.length - 1 && "border-b",
                )}
              >
                {pt}
              </li>
            ))}
          </ul>
        </article>
      ))}
      <article aria-labelledby="education-title" className="flex flex-wrap gap-x-16 gap-y-6 border-t-[3px] border-ink pb-6 pt-7">
        <Side id="education-title" period={educationBlock.period} title="Education" where={educationBlock.where} />
        <ul className="min-w-0 flex-[999_1_560px] font-mono text-[14px] leading-[1.7] md:text-[15px]">
          {educationBlock.degrees.map((d, i) => (
            <li
              key={d.title}
              className={cn(
                "flex flex-wrap gap-x-8 gap-y-1 border-t border-rule py-4",
                i === educationBlock.degrees.length - 1 && "border-b",
              )}
            >
              <span className="flex-[0_0_160px] text-amber-text">{d.period}</span>
              <span>{d.title}</span>
            </li>
          ))}
        </ul>
      </article>
    </Container>
  </Layout>
);

export default Experience;
