import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, person } from "@/data/content";
import { meta } from "@/data/meta";
import { TopBar } from "@/components/Controls";
import { Artwork, Contact, Pill } from "@/components/Shared";

type Route = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function findProject({ params }: Route) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(route: Route) {
  const p = await findProject(route);
  return meta(p.title + " — " + person.name, p.summary, "/work/" + p.slug + "/");
}
export default async function Project(route: Route) {
  const p = await findProject(route);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <div id="top">
      <TopBar />
      <main className="section study" id="main">
        <a className="back" href="/work/">
          <ArrowLeft size={18} /> All work
        </a>
        <h1>{p.title}</h1>
        <p className="dek">{p.summary}</p>
        <div className="specs">
          {[
            ["My role", p.role],
            ["Scope", p.scope],
            [p.tagsLabel ?? "Tools", p.tags.join(" · ")],
          ].map(([a, b]) => (
            <div key={a}>
              <div className="micro">{a}</div>
              {b}
            </div>
          ))}
        </div>
        <Artwork project={p} priority />
        <div className="story">
          {[["The challenge", p.challenge], ...p.decisions, ["The result", p.result]].map(([h, b]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{b}</p>
            </section>
          ))}
        </div>
        <div className="resources flex flex-wrap items-center gap-7">
          {p.demo ? (
            <Pill href={p.demo}>Visit demo</Pill>
          ) : (
            <Pill href="#contact">Discuss your store</Pill>
          )}
          {p.repo && (
            <a className="under" href={p.repo}>
              View source <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        <a href={"/work/" + next.slug + "/"} className="next">
          <span className="micro">Next project</span>
          {next.title} ↗
        </a>
      </main>
      <Contact />
    </div>
  );
}
