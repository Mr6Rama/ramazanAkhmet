import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "../../../components/page-frame";
import { SiteLink } from "../../../components/site-link";
import { projects } from "../../../data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? {
    title: project.title,
    description: project.summary,
    alternates: { canonical: "/work/" + project.slug },
  } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <PageFrame title={project.title} backHref={project.category === "lab" ? "/lab" : "/work"} backLabel={project.category === "lab" ? "Lab" : "Work"}>
      <p className="muted">{project.role} · {project.period}</p>
      <p className="lead">{project.summary}</p>
      {project.details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <h2>My contribution</h2>
      <ul>
        {project.contribution.map(item => <li key={item}>{item}</li>)}
      </ul>
      {project.recognition && <>
        <h2>Recognition</h2>
        <ul>{project.recognition.map(item => <li key={item}>{item}</li>)}</ul>
      </>}
      {project.links && <>
        <h2>Links</h2>
        <ul>{project.links.map(link => <li key={link.href}><SiteLink link={link} /></li>)}</ul>
      </>}
    </PageFrame>
  );
}
