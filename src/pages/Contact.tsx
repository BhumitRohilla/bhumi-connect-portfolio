import { Layout } from "@/components/layout/Layout";
import { btn, Container, Eyebrow } from "@/components/ui-kit";
import { links, LOCATION } from "@/data/site";
import { trackResumeDownload, trackSocialClick } from "@/lib/posthog";

const channels = [
  { name: "Email", value: links.email, href: `mailto:${links.email}`, external: false },
  { name: "LinkedIn", value: "linkedin.com/in/bhumitrohilla", href: links.linkedin, external: true },
  { name: "GitHub", value: "github.com/bhumitrohilla", href: links.github, external: true },
];

const Contact = () => (
  <Layout footer="home">
    <Container className="flex flex-wrap items-stretch gap-10 pb-16 pt-12 sm:gap-12 sm:pb-24 sm:pt-[88px]">
      <div className="reveal flex min-w-0 flex-[999_1_520px] flex-col gap-6">
        <Eyebrow tone="amber">Contact</Eyebrow>
        <h1 className="text-[40px] leading-[1.06] sm:text-[52px] lg:text-[60px] lg:leading-[1.04]">Get in touch</h1>
        <p className="max-w-[520px] text-[17px] leading-[1.6] text-text-2 sm:text-[19px]">
          Building something? I'd like to hear about it.
        </p>
        <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
          <a href={`mailto:${links.email}`} onClick={() => trackSocialClick("email", "contact_page")} className={btn.primary}>
            Email me
          </a>
          <a
            href={links.cv}
            target="_blank"
            rel="noopener"
            onClick={() => trackResumeDownload("contact_page")}
            className={btn.secondary}
          >
            Download CV
          </a>
        </div>
      </div>

      <ul className="reveal reveal-2 flex min-w-0 flex-[1_1_380px] flex-col gap-2.5 rounded-[22px] bg-panel p-4">
        {channels.map((c) => (
          <li key={c.name}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => trackSocialClick(c.name.toLowerCase(), "contact_page")}
              className="group flex flex-col gap-1 rounded-[14px] bg-raised px-[22px] py-5"
            >
              <span className="text-[13px] text-muted-foreground">{c.name}</span>
              <span className="break-words text-[17px] font-medium text-foreground group-hover:text-primary">
                {c.value}
              </span>
            </a>
          </li>
        ))}
        <li className="flex flex-col gap-1 rounded-[14px] px-[22px] py-5">
          <span className="text-[13px] text-amber-text">Location</span>
          <span className="text-[17px] font-medium text-foreground">{LOCATION}</span>
        </li>
      </ul>
    </Container>
  </Layout>
);

export default Contact;
