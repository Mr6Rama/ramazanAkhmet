import type { MetadataRoute } from "next";
import { projects } from "../data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ramazanakhmet.vercel.app").replace(/\/$/, "");
  const paths = ["", "/about", "/work", "/lab", "/now", "/recognition", "/resume", ...projects.map(project => "/work/" + project.slug)];
  return paths.map(path => ({ url: siteUrl + path }));
}
