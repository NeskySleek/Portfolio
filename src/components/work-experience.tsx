import { ArrowDownToLine } from "lucide-react";

const roles = [
  ["2025 - Present", "Product Designer", "Meetro"],
  ["2024 - Present", "Product & Visual Designer", "Lipaworld"],
  ["2023 - 2024", "UI Designer", "Rivala"],
  ["2022 - 2023", "Product Designer", "Caretaker"],
] as const;

export function WorkExperience({ showDownload = false }: { showDownload?: boolean }) {
  return <section className="f-experience" aria-labelledby="work-experience-heading">
    <h2 id="work-experience-heading">Work Experience</h2>
    {roles.map(([period, role, company]) => <div key={company}>
      <time>{period}</time><strong>{role}</strong><span>{company}</span>
    </div>)}
    {showDownload && <a className="experience-cv-link" href="/resume/newman-ogbo-resume.pdf" target="_blank" rel="noreferrer"><ArrowDownToLine /> Download Full CV</a>}
  </section>;
}
