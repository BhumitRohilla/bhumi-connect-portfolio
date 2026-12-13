// Copy from the "Version 2 — personal" canvas: PExperience.dc.html.

export interface Role {
  id: string;
  title: string;
  period: string;
  where: string;
  points: string[];
}

export const roles: Role[] = [
  {
    id: "sde",
    title: "Software Development Engineer",
    period: "jan 2024 — now",
    where: "CodeQuotient · Panchkula, Haryana",
    points: [
      "Built the first version of the desktop exam app, now used by 10,000+ students, and still work on it.",
      "Added suspicious-activity detection to the proctoring system.",
      "Scaled the live-exam infrastructure to handle 4,000 students at once.",
      "Added features to the compiler that runs and grades students' code in 12 programming languages.",
      "Added assignments to the LMS, used by 10,000+ students, and I'm moving its frontend from EJS to React.",
      "Built two AI products on my own: an archive for a legislative assembly and a city-monitoring platform.",
    ],
  },
  {
    id: "trainee",
    title: "SDE Trainee",
    period: "jun 2023 — jan 2024",
    where: "CodeQuotient · Panchkula, Haryana",
    points: ["Built REST APIs and services with Node.js and Express.", "Worked on real-time monitoring for the exam platform."],
  },
];

export const educationBlock = {
  period: "2018 — 2023",
  where: "MDU, Rohtak",
  degrees: [
    { period: "2021 — 2023", title: "MSc Computer Science" },
    { period: "2018 — 2021", title: "BSc Mathematics" },
  ],
};
