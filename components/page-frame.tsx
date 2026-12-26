import Link from "next/link";
import type { ReactNode } from "react";

export function PageFrame({
  title,
  children,
  backHref = "/",
  backLabel = "Home",
}: {
  title: string;
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <main className="reading-page" id="main-content">
      <nav aria-label="Back" className="back-nav">
        <Link className="back-link" href={backHref}>
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
      </nav>
      <h1 className="page-title">{title}</h1>
      <div className="prose">{children}</div>
    </main>
  );
}
