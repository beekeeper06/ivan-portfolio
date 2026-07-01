export interface ExperienceItem {
  
  title: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    title: "Frontend Developer",
    company: "Freelance / Personal Projects",
    period: "2024 - Present",
    description:
      "Building polished, responsive web experiences with modern React and Next.js workflows.",
    highlights: [
      "Developed interactive portfolio and product landing pages",
      "Focused on animation, accessibility, and performance",
      "Used TypeScript, Tailwind CSS, and modern UI libraries",
    ],
  },
  {
      title: "Bug Bounty Hunter",
      company: "Independent Research",
      description: "Conducted web application security testing, vulnerability research, and responsible disclosure.",
      period: "",
      highlights: []
  },
  {
    title: "Developer",
    company: "Open Source & Community",
    period: "2023 - Present",
    description:
      "Exploring creative builds, improving UI details, and contributing to projects with clean architecture.",
    highlights: [
      "Built reusable UI components",
      "Experimented with 3D visuals and motion-driven interfaces",
      "Continued learning through hands-on implementation",
    ],
  },
];
