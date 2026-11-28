export const SITE_URL = "https://bhumitrohilla.in";
export const NAME = "Bhumit Rohilla";
export const JOB_TITLE = "Full-Stack Product Engineer";

export const links = {
  email: "bhumit73rohilla@gmail.com",
  linkedin: "https://linkedin.com/in/bhumitrohilla",
  github: "https://github.com/bhumitrohilla",
  cv: "/resume.pdf",
};

export const LOCATION = "Panchkula, Haryana, India";

export interface PageMeta {
  title: string;
  description: string;
}

/** Per-route <title> and description. Used by the prerenderer and on client navigation. */
export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: "Bhumit Rohilla — Full-Stack Product Engineer",
    description:
      "Full-stack product engineer. I design and build complete products: a business email suite, AI platforms for government, and learning platforms for institutions.",
  },
  "/projects": {
    title: "Work — Bhumit Rohilla",
    description:
      "Products I've built and helped build: a learning and testing platform, a business email and workspace suite, the Vidhan Sabha Digital Knowledge Repository and Urban Vision.",
  },
  "/experience": {
    title: "Experience — Bhumit Rohilla",
    description:
      "Software Development Engineer at CodeQuotient. Experience building the desktop exam app, proctoring, live-exam infrastructure and AI platforms.",
  },
  "/skills": {
    title: "Skills — Bhumit Rohilla",
    description:
      "Product, AI and infrastructure skills: React, Next.js, TypeScript, Node.js, computer vision, speech-to-text, retrieval with citations, Docker and more.",
  },
  "/contact": {
    title: "Get in touch — Bhumit Rohilla",
    description:
      "Get in touch with Bhumit Rohilla by email, LinkedIn or GitHub. Building something? I'd like to hear about it.",
  },
};

export const notFoundMeta: PageMeta = {
  title: "Page not found — Bhumit Rohilla",
  description: "This page doesn't exist.",
};

export const ROUTES = Object.keys(pageMeta);
