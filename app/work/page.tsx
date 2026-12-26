import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "../../components/page-frame";
import { ProjectIndex } from "../../components/project-index";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected products and communities built by Ramazan Akhmet.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageFrame title="Work">
      <ProjectIndex category="work" />
      <p>More technical experiments are in the <Link href="/lab">Lab</Link>.</p>
    </PageFrame>
  );
}
