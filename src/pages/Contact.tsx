import { Layout } from "@/components/layout/Layout";
import { SmallFooter } from "@/components/layout/Footer";
import { Container } from "@/components/ui-kit";
import { links } from "@/data/site";
import { trackResumeDownload, trackSocialClick } from "@/lib/posthog";

const channels = [
  { label: "linkedin", value: "in/bhumitrohilla →", href: links.linkedin, external: true },
  { label: "github", value: "bhumitrohilla →", href: links.github, external: true },
  { label: "cv", value: "cv.pdf ↓", href: links.cv, external: true },
];

const Contact = () => (
  <Layout tone="dark" footer={<SmallFooter dark />}>
    {/* Spacing and the headline scale with screen height so the page fits one screen. */}
    <Container className="flex flex-col gap-[clamp(16px,2.6vh,24px)] pb-[clamp(24px,5vh,56px)] pt-[clamp(32px,7vh,96px)] md:gap-[clamp(16px,3.5vh,40px)]">
      <p className="reveal origin-left -rotate-2 font-hand text-[28px] text-highlight md:text-[38px]">
        building something? i'd like to hear about it.
      </p>
      <h1 className="reveal reveal-1 text-[72px] font-extrabold leading-[0.92] sm:text-[min(100px,13vh)] lg:text-[min(132px,14vh)]">Say hello.</h1>
      <a
        href={`mailto:${links.email}`}
        onClick={() => trackSocialClick("email", "contact_page")}
        className="reveal reveal-2 self-start font-display text-[clamp(20px,6.4vw,30px)] font-semibold leading-[1.1] tracking-[-0.03em] underline decoration-highlight decoration-[3px] underline-offset-[10px] [overflow-wrap:anywhere] sm:text-[42px] md:decoration-4 lg:text-[56px]"
      >
        {links.email}
      </a>
      <ul className="mt-[clamp(8px,2.5vh,24px)] grid grid-cols-2 gap-x-4 border-t md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] md:gap-x-0 border-dark-rule font-mono text-[14px]">
        {channels.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              target="_blank"
              rel={c.label === "cv" ? "noopener" : "noopener noreferrer"}
              onClick={() => (c.label === "cv" ? trackResumeDownload("contact_page") : trackSocialClick(c.label, "contact_page"))}
              className="flex flex-col gap-1.5 py-[clamp(12px,2.2vh,24px)] no-underline md:gap-2 md:pr-6"
            >
              <span className="text-[12px] text-dark-muted">{c.label}</span>
              <span>{c.value}</span>
            </a>
          </li>
        ))}
        <li className="flex flex-col gap-1.5 py-[clamp(12px,2.2vh,24px)] md:gap-2">
          <span className="text-[12px] text-dark-muted">based in</span>
          <span>Panchkula, Haryana, India</span>
        </li>
      </ul>
    </Container>
  </Layout>
);

export default Contact;
