import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageFrame } from "../../components/page-frame";

export const metadata: Metadata = {
  title: "About",
  description: "About Ramazan Akhmet, his work, and interests.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageFrame title="About">
      <p className="lead">I’m Ramazan, a product builder and founder from Kazakhstan.</p>
      <p>I work across artificial intelligence, engineering, and technology communities. I co-founded <Link href="/work/neuralese">Neuralese</Link>, where we’re exploring a more hands-on way to learn AI, and founded <Link href="/work/society">Society Association</Link>, a student-led innovation community.</p>
      <p>I’m interested in how technology can make complex ideas and systems more accessible — whether through software, robotics, or education.</p>
      <Image className="portrait" src="/images/ramazan-portrait.jpg" width={280} height={280} alt="Ramazan Akhmet" />
      <p>I study at the National School of Physics and Mathematics in Kazakhstan.</p>
      <p>For more about my projects, visit <Link href="/work">Work</Link> or <Link href="/lab">Lab</Link>. To see what I’m working on at the moment, visit <Link href="/now">Now</Link>.</p>
    </PageFrame>
  );
}
