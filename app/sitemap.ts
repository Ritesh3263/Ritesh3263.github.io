import { origin, projects } from "@/data/content";
export default function sitemap() {
  return ["/", "/work/", ...projects.map((p) => "/work/" + p.slug + "/")].map((path) => ({ url: origin + path }));
}
export const dynamic = "force-static";
