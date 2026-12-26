import type { Metadata } from "next";
import { PageFrame } from "../../components/page-frame";
import { recognition } from "../../data/site";

export const metadata: Metadata = {
  title: "Recognition",
  description: "Selected awards and recognition.",
  alternates: { canonical: "/recognition" },
};

export default function RecognitionPage() {
  return (
    <PageFrame title="Recognition">
      <ul className="entry-list">
        {recognition.map(item => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p className="muted">{item.context}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}
