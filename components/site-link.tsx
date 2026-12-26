import Link from "next/link";
import type { NavigationLink } from "../data/site";

export function SiteLink({ link, className }: { link: NavigationLink; className?: string }) {
  if (link.external) {
    const isWeb = link.href.startsWith("https://");
    return (
      <a className={className} href={link.href} target={isWeb ? "_blank" : undefined} rel={isWeb ? "noopener noreferrer" : undefined}>
        {link.label}
        {isWeb && <span className="external-mark" aria-hidden="true">↗</span>}
        {isWeb && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return <Link className={className} href={link.href}>{link.label}</Link>;
}
