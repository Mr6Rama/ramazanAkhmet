import type { Metadata } from "next";
import { PageFrame } from "../../components/page-frame";
import { ProjectIndex } from "../../components/project-index";

export const metadata: Metadata = {
  title: "Lab",
  description: "Robotics, satellite systems, and engineering experiments.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <PageFrame title="Lab">
      <p>Selected hardware and engineering projects.</p>
      <ProjectIndex category="lab" />
    </PageFrame>
  );
}
