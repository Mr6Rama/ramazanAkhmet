import Link from "next/link";
import { PageFrame } from "../components/page-frame";

export default function NotFound() {
  return (
    <PageFrame title="Page not found">
      <p>This page does not exist. Return to the <Link href="/">index</Link>.</p>
    </PageFrame>
  );
}
