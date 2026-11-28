// Copy from the Claude Design canvas: Work.dc.html (project page),
// Main.dc.html (home cards) and Mobile.dc.html (home cards on phones).

export interface Project {
  id: string;
  num: string;
  title: string;
  /** Work page */
  subtitle: string;
  role: string;
  summary: string;
  points: { k: string; v: string }[];
  tags: string[];
  /** Home cards */
  home: {
    role: string;
    summary: string;
    tags: string[];
    /** Phone layout: shorter role and summary */
    mobileRole: string;
    mobileSummary: string;
  };
}

export const projects: Project[] = [
  {
    id: "learning-testing-platform",
    num: "01",
    title: "Learning & Testing Platform",
    subtitle: "CodeQuotient",
    role: "Core contributor",
    summary:
      "A platform where institutions run courses, coding and academic tests, and proctored exams in one place, used by thousands of students at once during live exams.",
    points: [
      { k: "Desktop exam app", v: "Built the original version and now lead its development." },
      { k: "Proctoring", v: "Built the suspicious-activity detection that flags integrity issues during live exams." },
      { k: "Live exams at scale", v: "Worked on the infrastructure that keeps the platform stable when large exams run at the same time." },
      { k: "Code execution", v: "Added features to the compiler that runs and grades students' code." },
      { k: "Learning", v: "Added assignments to the LMS, and now leading its frontend migration to React." },
    ],
    tags: [
      "Secure desktop clients",
      "Real-time monitoring",
      "High-concurrency systems",
      "Code execution and grading",
      "Incremental frontend migration",
    ],
    home: {
      role: "Core contributor · CodeQuotient",
      summary:
        "A platform where institutions run courses, coding and academic tests, and proctored exams in one place, used by thousands of students at once during live exams.",
      tags: ["Secure desktop clients", "High-concurrency systems", "Code execution"],
      mobileRole: "Core contributor",
      mobileSummary:
        "Courses, coding and academic tests, and proctored exams for institutions, used by thousands of students at once.",
    },
  },
  {
    id: "email-workspace-suite",
    num: "02",
    title: "Business Email & Workspace Suite",
    subtitle: "Business email and workspace suite · live product",
    role: "Designed and built solo",
    summary:
      "An affordable alternative to Google Workspace for small Indian businesses, with email on their own domain plus chat, meetings, calendar and files. Teams of up to five use it free.",
    points: [
      { k: "Full workspace", v: "Mail, chat and spaces, video meetings and calls, calendars, contacts and Drive in one installable app." },
      { k: "Domain health", v: "Ongoing MX, DKIM, SPF and DMARC checks, with sending paused automatically if a domain's reputation drops." },
      { k: "Mail is never lost", v: "When a team runs out of space, new mail is held for a few days instead of bounced." },
      { k: "Admin console", v: "People, groups, aliases, storage, billing, security and signatures." },
      { k: "Email API and AI", v: "HTTPS and SMTP sending, a Node SDK and webhooks; AI drafts that the user always sends." },
    ],
    tags: ["Email deliverability", "Multi-tenant SaaS", "Real-time communication", "API design", "Safe AI permissions"],
    home: {
      role: "Built solo · live",
      summary:
        "An affordable alternative to Google Workspace for small Indian businesses: email on their own domain, plus chat, meetings, calendar and files.",
      tags: ["Email deliverability", "Multi-tenant SaaS", "API design"],
      mobileRole: "Built solo · live",
      mobileSummary: "An affordable alternative to Google Workspace for small Indian businesses.",
    },
  },
  {
    id: "vidhan-sabha-repository",
    num: "03",
    title: "Vidhan Sabha Digital Knowledge Repository",
    subtitle: "AI-powered archive for the Haryana Legislative Assembly",
    role: "Designed and built solo",
    summary:
      "A searchable archive of the Assembly's proceedings, bills, questions and committee reports. Ask in Hindi or English, and every AI answer links back to the exact moment in the original video.",
    points: [
      { k: "Searchable video", v: "Every session transcribed line by line in Hindi and English, with speaker names, topics and a summary." },
      { k: "Right moment", v: "Results show who said what and when, and can play only the relevant moments." },
      { k: "Cited answers", v: "A chat assistant searches the archive and cites the source video and timestamp." },
      { k: "Speaker ID", v: "Voice-matching models identify who is speaking, improving with each session." },
      { k: "Staff workspace", v: "Secure sign-in with role-based access for uploading, reviewing and indexing." },
    ],
    tags: ["Grounded retrieval", "Multilingual search", "Speech pipelines", "Speaker recognition", "Role-based access"],
    home: {
      role: "Built solo",
      summary:
        "A searchable archive of the Assembly's proceedings. Ask in Hindi or English, and every AI answer links to the exact moment in the original video.",
      tags: ["Grounded retrieval", "Speech pipelines", "Speaker recognition"],
      mobileRole: "Built solo",
      mobileSummary:
        "Search the Assembly's proceedings in Hindi or English, with answers cited to the exact video moment.",
    },
  },
  {
    id: "urban-vision",
    num: "04",
    title: "Urban Vision",
    subtitle: "AI city-monitoring platform for a municipal corporation",
    role: "Designed and built solo",
    summary:
      "Turns a city's CCTV network into a live issue tracker. Custom vision models spot civic problems, staff confirm them, and each issue is tracked until it's fixed.",
    points: [
      { k: "Custom models", v: "Potholes, garbage, open manholes, stagnant water, fallen poles, fire, stray cattle and hawkers." },
      { k: "Runs on-site", v: "Edge devices process camera feeds locally on the city's network, on per-camera schedules." },
      { k: "Human review", v: "Staff accept real detections and raise complaints, or reject false ones." },
      { k: "Issue lifecycle", v: "Tracked from detection to confirmed clearance, live on a city map." },
      { k: "Field tools", v: "Mobile reporting app with GPS, plate lookup and camera health monitoring." },
    ],
    tags: ["Computer vision", "Edge inference", "Human-in-the-loop review", "Geospatial tracking", "Workflow state machines"],
    home: {
      role: "Built solo",
      summary:
        "Turns a city's CCTV network into a live issue tracker, with custom vision models running on edge devices and staff confirming each issue until it's fixed.",
      tags: ["Computer vision", "Edge inference", "Human-in-the-loop"],
      mobileRole: "Built solo",
      mobileSummary: "Turns a city's CCTV network into a live issue tracker with custom vision models.",
    },
  },
];
