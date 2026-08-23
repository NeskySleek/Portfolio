export type AiProject = {
  number: string;
  title: string;
  description: string;
  status: string;
  repositoryUrl: string;
  tools: string[];
};

export const aiProjects: AiProject[] = [
  {
    number: "01",
    title: "Newman Ogbo Portfolio",
    description:
      "A design-led portfolio shaped through iterative AI-assisted prototyping, interaction design, and frontend implementation.",
    status: "Evolving",
    repositoryUrl: "https://github.com/NeskySleek/Portfolio",
    tools: ["Next.js", "TypeScript", "Motion"],
  },
  {
    number: "02",
    title: "Malex School Portal",
    description:
      "A responsive school website and role-based management portal explored through an AI-assisted product and engineering workflow.",
    status: "In progress",
    repositoryUrl: "https://github.com/NeskySleek/Malex",
    tools: ["Next.js", "Supabase", "Product systems"],
  },
];
