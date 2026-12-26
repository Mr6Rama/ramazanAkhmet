import Link from "next/link";
import { projects } from "../data/site";

export function ProjectIndex({ category }: { category: "work" | "lab" }) {
  return (
    <ul className="entry-list">
      {projects.filter(project => project.category === category).map(project => (
        <li key={project.slug}>
          <h3><Link href={"/work/" + project.slug}>{project.title}</Link></h3>
          <p className="muted">{project.role} · {project.period}</p>
          <p>{project.summary}</p>
        </li>
      ))}
    </ul>
  );
}
