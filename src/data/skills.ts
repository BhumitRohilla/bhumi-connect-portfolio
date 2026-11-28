// Copy from the Claude Design canvas: Skills.dc.html (tags) and Main.dc.html (sentence lists).

export interface SkillGroup {
  name: string;
  items: string[];
  /** Home page shows each group as one sentence-style list */
  list: string;
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Product",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "Redis", "BullMQ", "Electron", "Tailwind CSS"],
    list: "React, Next.js, TypeScript, JavaScript, Node.js, Express, MongoDB, PostgreSQL, Redis, BullMQ, Electron, Tailwind CSS",
  },
  {
    name: "AI",
    items: ["Computer vision", "Model training", "Speech-to-text", "Speaker recognition", "Retrieval with citations", "LLM integration", "LangChain", "LangGraph"],
    list: "Computer vision, model training, speech-to-text, speaker recognition, retrieval with citations, LLM integration, LangChain, LangGraph",
  },
  {
    name: "Infrastructure",
    items: ["Auto-scaling", "Edge devices", "Docker", "CI/CD", "Nginx", "Monitoring", "Linux", "Cloudflare"],
    list: "Auto-scaling, edge devices, Docker, CI/CD, Nginx, monitoring, Linux, Cloudflare",
  },
];
