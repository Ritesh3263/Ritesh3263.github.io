import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { TopBar } from "@/components/Controls";
import { Artwork, Contact } from "@/components/Shared";
import { projects } from "@/data/content";
import { meta } from "@/data/meta";

const introduction =
  "Explore my e-commerce business and the web apps I’ve built for property search, buyer enquiries, bus booking and AI-assisted travel.";

export const metadata = meta("Work — Ritesh Kubde", introduction, "/work/");

export default function WorkPage() {
  return (
    <div id="top">
      <TopBar workIndex />
      <main id="main" className="section workArchive">
        <header className="archiveIntro">
          <h1>
            Work<sup aria-label={projects.length + " projects"}>({projects.length})</sup>
          </h1>
          <div>
            <p>{introduction}</p>
            <a className="under" href="#contact">
              Discuss a project <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </header>
        <div className="archiveBody">
          <fieldset className="archiveControls">
            <legend className="sr-only">Project layout</legend>
            <div className="archiveToggle">
              <input className="sr-only" type="radio" id="work-grid" name="work-layout" defaultChecked />
              <label htmlFor="work-grid">
                <LayoutGrid aria-hidden="true" size={16} /> Grid
              </label>
              <input className="sr-only" type="radio" id="work-index" name="work-layout" />
              <label htmlFor="work-index">
                <List aria-hidden="true" size={16} /> Index
              </label>
            </div>
          </fieldset>
          <ul className="archiveGrid" aria-label="Project gallery">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  className="archiveCard"
                  href={`/work/${project.slug}/`}
                  aria-labelledby={`title-${project.slug}`}
                >
                  <Artwork project={project} />
                  <div className="archiveCaption">
                    <div>
                      <h2 id={`title-${project.slug}`}>{project.title}</h2>
                      <p>{project.type}</p>
                    </div>
                    <span className="archiveArrow">
                      <ArrowUpRight aria-hidden="true" size={20} />
                    </span>
                  </div>
                  <p className="archiveTools">{project.tags.join(" · ")}</p>
                </a>
              </li>
            ))}
          </ul>
          <ul className="archiveIndex" aria-label="Project index">
            {projects.map((project) => (
              <li key={project.slug}>
                <a className="archiveRow" href={`/work/${project.slug}/`}>
                  <h2>{project.title}</h2>
                  <p>{project.role}</p>
                  <p>{project.scope}</p>
                  <p>{project.tags.join(" · ")}</p>
                  <ArrowUpRight aria-hidden="true" size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Contact />
    </div>
  );
}
