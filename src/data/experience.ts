// Copy from the Claude Design canvas: Experience.dc.html and the Experience section of Main.dc.html.

export interface Role {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  /** One-line summary on the home page */
  homeSummary: string;
  points: string[];
}

export interface Degree {
  id: string;
  title: string;
  period: string;
}

export const roles: Role[] = [
  {
    id: "codequotient-sde",
    title: "Software Development Engineer",
    company: "CodeQuotient",
    location: "Panchkula, Haryana",
    period: "Jan 2024 – Present",
    homeSummary:
      "Lead the desktop exam app, built proctoring for live exams, worked on infrastructure for large live exams, and lead the LMS migration to React.",
    points: [
      "Lead development of the desktop exam app, which I originally built.",
      "Built proctoring and suspicious-activity detection for live exams.",
      "Worked on the infrastructure that runs large live exams reliably.",
      "Added assignments to the LMS and lead its frontend migration to React.",
      "Designed and built two AI platforms solo: a legislative-assembly knowledge repository and a city-monitoring system.",
    ],
  },
  {
    id: "codequotient-trainee",
    title: "SDE Trainee",
    company: "CodeQuotient",
    location: "Panchkula, Haryana",
    period: "Jun 2023 – Jan 2024",
    homeSummary: "Built REST APIs and real-time monitoring for the exam platform with Node.js and Express.",
    points: [
      "Worked on the exam platform's real-time monitoring and APIs.",
      "Built REST APIs and services with Node.js and Express.",
    ],
  },
];

export const educationInstitution = "MDU, Rohtak";

export const education: Degree[] = [
  { id: "msc-cs", title: "MSc Computer Science", period: "2021 – 2023" },
  { id: "bsc-math", title: "BSc Mathematics", period: "2018 – 2021" },
];
