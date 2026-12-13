// Copy from the "Version 2 — personal" Claude Design canvas:
// Personal.dc.html (home), PMobile.dc.html (home on phones), PWork.dc.html (work page).

export type IllustrationKind = "learn" | "mail" | "archive" | "city";

export interface Project {
  id: string;
  num: string;
  title: string;
  illustration: IllustrationKind;
  /** e.g. "built solo · live" */
  meta: string;
  /** handwritten note, if any */
  note?: string;
  home: { summary: string; mobileSummary: string; stack: string };
  work: { kind: string; story: string; stack: string; points: { k: string; v: string }[] };
}

export const projects: Project[] = [
  {
    id: "learning-testing-platform",
    num: "01",
    title: "Learning & Testing Platform",
    illustration: "learn",
    meta: "core contributor · CodeQuotient",
    home: {
      summary:
        "Where institutions run courses, coding tests and proctored exams for 10,000+ students, with up to 4,000 at once. I built the first version of the desktop exam app, added suspicious-activity detection, and I'm moving the LMS to React.",
      mobileSummary:
        "Courses, coding tests and proctored exams for 10,000+ students. I built the first version of the desktop exam app.",
      stack: "Electron · React · Node.js · real-time monitoring · code execution",
    },
    work: {
      kind: "learning + assessments",
      story:
        "Institutions run courses, coding tests and proctored exams here for 10,000+ students, with up to 4,000 at once. I built the first version of the desktop exam app and still work on it.",
      stack: "Electron · React · Node.js · WebSocket · MongoDB",
      points: [
        { k: "desktop app", v: "Built the first version, now used by 10,000+ students, and still work on it." },
        { k: "proctoring", v: "Added suspicious-activity detection to the proctoring system." },
        { k: "live exams", v: "Scaled the infrastructure to handle 4,000 students at once." },
        { k: "code execution", v: "Added features to the compiler that runs and grades code in 12 programming languages." },
        { k: "lms", v: "Added assignments, and I'm moving the frontend from EJS to React." },
      ],
    },
  },
  {
    id: "email-workspace-suite",
    num: "02",
    title: "Business Email & Workspace Suite",
    illustration: "mail",
    meta: "built solo · live",
    note: "live with 3 organizations",
    home: {
      summary:
        "Google Workspace, but affordable for small Indian businesses: mail on their own domain, chat, meetings, calendar and files. Mail is held, never bounced, when a team runs out of space.",
      mobileSummary: "Google Workspace, but affordable for small Indian businesses.",
      stack: "multi-tenant SaaS · DKIM/SPF/DMARC · email API · Node SDK · webhooks",
    },
    work: {
      kind: "saas",
      story:
        "Google Workspace, but affordable for small Indian businesses: mail on their own domain, with chat, meetings, calendar and files in one app. Live today with 3 organizations.",
      stack: "multi-tenant SaaS · DKIM / SPF / DMARC · SMTP · Node SDK · webhooks",
      points: [
        { k: "workspace", v: "Mail, chat, video meetings, calendars, contacts and Drive in one installable app." },
        { k: "deliverability", v: "Ongoing domain checks; sending pauses itself if a domain's reputation drops." },
        { k: "never lost", v: "When a team runs out of space, new mail is held, not bounced." },
        { k: "admin", v: "People, groups, aliases, storage, billing and security in one console." },
        { k: "api + ai", v: "An email API for developers, and AI drafts the user always sends." },
      ],
    },
  },
  {
    id: "legislative-archive",
    num: "03",
    title: "AI Archive for a Legislative Assembly",
    illustration: "archive",
    meta: "built solo",
    home: {
      summary:
        "Every Assembly session, searchable in Hindi or English. Ask a question and the answer cites the exact moment in the video, with each speaker identified by voice.",
      mobileSummary:
        "Assembly sessions, searchable in Hindi or English, with answers cited to the exact video moment.",
      stack: "speech-to-text · speaker recognition · retrieval with citations",
    },
    work: {
      kind: "ai · government",
      story:
        "Every session of the Haryana Legislative Assembly, searchable in Hindi or English. Ask a question and the answer points to the exact moment in the video.",
      stack: "speech-to-text · speaker embeddings · retrieval with citations",
      points: [
        { k: "transcripts", v: "Line by line in Hindi and English, with the speaker on every line." },
        { k: "right moment", v: "Results show who said what, and play only the relevant parts." },
        { k: "cited answers", v: "The assistant cites the source video and timestamp." },
        { k: "speaker id", v: "Voice matching that gets better with each session." },
        { k: "staff side", v: "Role-based workspace for uploading, reviewing and indexing." },
      ],
    },
  },
  {
    id: "city-monitoring",
    num: "04",
    title: "AI City-Monitoring Platform",
    illustration: "city",
    meta: "built solo",
    note: "trained the models myself",
    home: {
      summary:
        "700+ city CCTV cameras, turned into a live issue tracker. My models spot potholes, garbage and open manholes; staff confirm them; each issue is tracked until it's fixed.",
      mobileSummary: "700+ city CCTV cameras, turned into a live issue tracker.",
      stack: "computer vision · edge inference · human review · live maps",
    },
    work: {
      kind: "computer vision · edge",
      story:
        "700+ city CCTV cameras, turned into a live issue tracker. My models spot problems on the street, staff confirm them, and each issue is tracked until it's fixed.",
      stack: "detection + segmentation models · edge devices · live maps",
      points: [
        { k: "models", v: "Potholes, garbage, open manholes, stagnant water, fallen poles, fire, cattle and hawkers." },
        { k: "on-site", v: "Edge devices run the models on 700+ cameras, on the city's own network." },
        { k: "human review", v: "Staff accept real detections and reject false ones." },
        { k: "lifecycle", v: "From detection to confirmed fix, live on a city map." },
        { k: "field tools", v: "A mobile reporting app with GPS, plate lookup and camera health." },
      ],
    },
  },
];
