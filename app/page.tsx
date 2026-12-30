import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Plus,
  FileDown,
  Globe,
  ArrowDownToLine,
} from "lucide-react";
import { TopBar, MenuButton } from "@/components/Controls";
import { Pill, Artwork, Contact } from "@/components/Shared";
import { person, origin, navigation, projects, services, experience } from "@/data/content";

function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="poster">
        <div className="masthead">
          <a className="identity" href="#top">
            <b aria-hidden="true">RK.</b>
            {person.name}
          </a>
          <span className="location micro">
            <Globe size={19} strokeWidth={1.65} />
            {person.city}
          </span>
          <MenuButton home />
        </div>
        <svg className="name" aria-hidden="true" viewBox="0 0 736 245">
          <text x="23" y="220" textLength="690" lengthAdjust="spacingAndGlyphs" fill="white">
            RITESH
          </text>
        </svg>
        <img
          className="portrait"
          src="/images/ritesh.webp"
          srcSet="/images/ritesh-sm.webp 700w, /images/ritesh.webp 1024w"
          sizes="(max-width: 850px) 80vw, 52vw"
          alt="Ritesh Kubde"
          width="1024"
          height="1026"
          fetchPriority="high"
        />
        <a href="#work" className="scrollWork" aria-label="Scroll to selected work">
          <ArrowDown size={26} strokeWidth={1.6} />
        </a>
      </div>
      <div className="panel">
        <nav aria-label="Introduction">
          {navigation.slice(0, 3).map(([label, id]) => (
            <a key={id} href={"#" + id}>
              {label}
            </a>
          ))}
          <a className="mini" href="#contact">
            Let’s talk <ArrowUpRight size={21} strokeWidth={1.7} />
          </a>
        </nav>
        <div className="intro">
          <svg className="burst" aria-hidden="true" viewBox="0 0 44 44">
            {[0, 30, 60, 90, 120, 150].map((angle) => (
              <path
                key={angle}
                d="M0 22H44"
                transform={`rotate(${angle} 22 22)`}
                stroke="currentColor"
                strokeWidth="6.4"
              />
            ))}
          </svg>
          <h1>
            <span className="sr-only">Ritesh Kubde, </span>Frontend developer{" "}
            <span>&amp; digital marketer.</span>
          </h1>
          <p>
            I build websites and run my own brand. I design the Shopify store and manage Meta and Amazon
            ads.
          </p>
          <div className="heroLinks">
            <Pill href="#work" down>
              View work
            </Pill>
            <a className="resumeLink" href={person.resume} download>
              Résumé <ArrowDownToLine size={19} />
            </a>
          </div>
        </div>
        <ul className="proof" aria-label="Career highlights">
          <li>
            <b>4+</b> Years in frontend
          </li>
          <li>
            <b>15+</b> UI features shipped
          </li>
          <li>
            <b>3</b> Modules led
          </li>
        </ul>
      </div>
    </section>
  );
}

function Work() {
  const [featured, ...rest] = projects.map((p, i) => (
    <article className={"project " + (i % 2 ? "dark" : "")} key={p.slug}>
      <div className="projectInfo">
        <div className="micro flex justify-between gap-3">
          <span>
            {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          {p.type}
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <ul className="tags flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="caseButton">
          <Pill href={"/work/" + p.slug + "/"} light={i % 2 === 1}>
            View case study<span className="sr-only"> for {p.title}</span>
          </Pill>
        </div>
      </div>
      <Artwork project={p} />
    </article>
  ));
  return (
    <section id="work" className="section stack">
      <div className="workLead">
        <div className="sectionTitle">
          <h2>
            Selected work<sup>({String(projects.length).padStart(2, "0")})</sup>
          </h2>
          <p>A look inside my e-commerce business and the web apps I’ve built.</p>
        </div>
        {featured}
      </div>
      {rest}
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section split">
      <h2>
        How I <br />
        can help
      </h2>
      <div>
        {services.map(([name, body, example, slug], i) => (
          <details key={slug + i} id={"service-" + (i + 1)} name="services" open={i === 0}>
            <summary>
              <span className="micro">0{i + 1}</span>
              {name}
              <Plus />
            </summary>
            <div className="answer">
              <p>{body}</p>
              <a href={"/work/" + slug + "/"}>
                {example}
                <ArrowRight size={18} />
              </a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="bio">
        <div>
          <div className="micro">About me</div>
          <h2>From building pages to running a store.</h2>
        </div>
        <div>
          <p>
            I started out translating designs into web interfaces. At Sreeb, I led UI development for
            three modules and worked alongside designers, QA and backend engineers.
          </p>
          <p>
            Then I launched my own brand. Suddenly I was paying for the clicks that landed on my pages.
            That changed the questions I ask when I build a site.
          </p>
          <p>
            Does the page deliver what the ad promised? Can someone find the right product on a phone?
            Where might they hesitate before checkout?
          </p>
        </div>
      </div>
      <div className="sectionTitle" id="experience">
        <h2>Experience</h2>
        <a className="pill" href={person.resume} download>
          Download CV
          <span className="coin">
            <FileDown size={18} />
          </span>
        </a>
      </div>
      {experience.map(([org, role, date, body]) => (
        <article key={org} className="job">
          <div className="micro">{date}</div>
          <div>
            <h3>{org}</h3>
            <div>{role}</div>
          </div>
          <p>{body}</p>
        </article>
      ))}
      <div className="job">
        <div className="micro">Education</div>
        <div>
          <h3>B.E. in Information Technology</h3>
          <div>2016 – 2020</div>
        </div>
        <p>
          Additional training in HTML5 through LinkedIn Learning, React through Meta and digital
          marketing through Google.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: origin,
    image: origin + "/images/ritesh.webp",
    jobTitle: "Web Developer & Digital Marketer",
    sameAs: [person.linkedin, person.github],
    knowsAbout: ["React", "Angular", "Shopify", "Performance marketing"],
  };
  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <TopBar home />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <About />
      </main>
      <Contact />
    </div>
  );
}
