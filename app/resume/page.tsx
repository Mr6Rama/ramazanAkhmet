import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "../../components/page-frame";
import { person, projects, recognition } from "../../data/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Ramazan Akhmet — selected professional and engineering experience.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <PageFrame title="Ramazan Akhmet">
      <p className="muted">{person.location} · <a href={"mailto:" + person.email}>{person.email}</a></p>
      <p>Product builder and founder working across AI, engineering, and youth technology communities.</p>
      <h2>Experience & projects</h2>
      <ul className="entry-list">
        {projects.map(project => (
          <li key={project.slug}>
            <h3><Link href={"/work/" + project.slug}>{project.title}</Link></h3>
            <p className="muted">{project.role} · {project.period}</p>
            <p>{project.summary}</p>
          </li>
        ))}
      </ul>
      <h2>Education</h2>
      <p>National School of Physics and Mathematics, Kazakhstan.</p>
      <h2>Selected recognition</h2>
      <ul>{recognition.slice(0, 5).map(item => <li key={item.title}>{item.title}</li>)}</ul>
    </PageFrame>
  );
}
