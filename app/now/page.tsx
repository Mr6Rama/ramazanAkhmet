import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "../../components/page-frame";

export const metadata: Metadata = {
  title: "Now",
  description: "Current areas of focus.",
  alternates: { canonical: "/now" },
};

export default function NowPage() {
  return (
    <PageFrame title="Now">
      <h2><Link href="/work/neuralese">Neuralese</Link></h2>
      <p>Building and bringing a visual AI learning platform to schools.</p>
      <h2><Link href="/work/society">Society Association</Link></h2>
      <p>Developing a student-led technology and entrepreneurship community through collaborative projects and events.</p>
      <h2>Learning</h2>
      <p>Exploring AI, mathematics, engineering, and how they can be used to build useful systems.</p>
    </PageFrame>
  );
}
