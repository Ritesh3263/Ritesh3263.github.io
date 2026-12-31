import { ArrowDown, ArrowUp, ArrowUpRight, BusFront, Plane, ArrowRight } from "lucide-react";
import { person, type Project } from "@/data/content";
import { CopyEmail } from "./Controls";

export function Pill({
  href,
  children,
  light = false,
  down = false,
  download = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  down?: boolean;
  download?: boolean;
}) {
  return (
    <a href={href} download={download} className={"pill " + (light ? "light" : "")}>
      {children}
      <span className="coin">{down ? <ArrowDown size={20} /> : <ArrowUpRight size={20} />}</span>
    </a>
  );
}

export function Artwork({ project: p, priority = false }: { project: Project; priority?: boolean }) {
  const box = p.image === "parcel";
  const [imageWidth, imageHeight] =
    p.imageSize ?? [1600, p.image === "bus" ? 766 : p.image === "shoes" ? 783 : 760];
  return (
    <div className={"art " + p.image}>
      {!priority && <ArtDetail name={p.image} />}
      {box ? (
        <img
          src="/parcel.svg"
          width="900"
          height="700"
          alt={p.alt}
          loading={priority ? "eager" : "lazy"}
        />
      ) : (
        <div className="browser">
          <div className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <img
            alt={p.alt}
            width={imageWidth}
            height={imageHeight}
            src={"/images/" + p.image + ".webp"}
            srcSet={"/images/" + p.image + "-sm.webp 820w, /images/" + p.image + ".webp " + imageWidth + "w"}
            sizes={priority ? "96vw" : "(max-width: 850px) 92vw, 52vw"}
            loading={priority ? "eager" : "lazy"}
          />
        </div>
      )}
    </div>
  );
}
// Editorial details are illustrative. The study pages show the unobstructed originals.
function ArtDetail({ name }: { name: string }) {
  switch (name) {
    case "bus":
      return (
        <div aria-hidden="true" className="boarding detail">
          <div>
            <BusFront /> Green Bus
          </div>
          <b>
            Pune <ArrowRight /> Nagpur
          </b>
          <span />
        </div>
      );
    case "travel":
      return (
        <div aria-hidden="true" className="flight detail">
          <svg viewBox="0 0 420 130" fill="none">
            <path
              d="M1 107C46 23 140 10 161 59S108 114 119 75C136 21 252 126 402 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="7 7"
            />
          </svg>
          <Plane fill="currentColor" strokeWidth={1.1} />
        </div>
      );
    case "shoes":
      return (
        <div aria-hidden="true" className="sample detail">
          <div>
            <img alt="" loading="lazy" src="/images/shoes.webp" width="1600" height="783" />
          </div>
          <b>Nike React Miler</b>
          <span>$130</span>
        </div>
      );
    default:
      return null;
  }
}
export function Contact() {
  return (
    <footer id="contact">
      <div className="closing">
        <div>
          <div className="micro">Contact</div>
          <h2>Let’s talk.</h2>
          <p>
            Hiring for your team or planning a project? Tell me what you’re working on and where you need
            a hand.
          </p>
          <a className="email" href={"mailto:" + person.email}>
            {person.email}
            <ArrowUpRight />
          </a>
          <CopyEmail />
        </div>
        <span aria-hidden="true" className="sign">
          RK<span>.</span>
        </span>
      </div>
      <div className="footline">
        <span>
          © {new Date().getFullYear()} {person.name}
        </span>
        <a href={person.linkedin}>
          LinkedIn <ArrowUpRight size={16} />
        </a>
        <a href={person.github}>
          GitHub <ArrowUpRight size={16} />
        </a>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
