import {
  ChevronRight,
  Check,
  CodeXml,
  MapPin,
  Clapperboard,
  Megaphone,
  Bot,
  MessagesSquare,
  ShoppingBag,
  Package,
} from "lucide-react";
import { solutions } from "@/data/solutions";
import { Pill } from "./Shared";

const icons: Record<string, typeof CodeXml> = {
  web: CodeXml,
  search: MapPin,
  content: Clapperboard,
  ads: Megaphone,
  chat: Bot,
  whatsapp: MessagesSquare,
  shopify: ShoppingBag,
  amazon: Package,
};

export function ServiceGuide() {
  return (
    <section id="services" className="section serviceGuide" aria-labelledby="guide-heading">
      <div className="sectionTitle">
        <h2 id="guide-heading">
          How I can help<sup>({String(solutions.length).padStart(2, "0")})</sup>
        </h2>
        <p>Choose a service to see what I can deliver and how to measure results.</p>
      </div>
      <div className="guideLayout">
        <div className="guideList" role="group" aria-label="Choose a service">
          {solutions.map(({ key, name }, i) => {
            const Icon = icons[key] || CodeXml;
            return (
              <button
                type="button"
                key={key}
                aria-pressed={i === 0}
                aria-controls={"solution-" + key}
                data-solution={key}
              >
                <Icon strokeWidth={1.75} size={20} />
                <span>{name}</span>
                <ChevronRight size={17} />
              </button>
            );
          })}
        </div>
        <div className="guideContent" aria-live="polite" aria-atomic="true">
          {solutions.map(({ key, title, name, scope, delivery, skills, additional, measure }, i) => (
            <div className="solution" key={key} id={"solution-" + key} aria-hidden={i !== 0}>
              <div className="micro">
                <span>
                  {String(i + 1).padStart(2, "0")} / {name}
                </span>
                <span>{scope}</span>
              </div>
              <h3>{title}</h3>
              <ul>
                {delivery.map((item) => (
                  <li key={item}>
                    <Check size={18} strokeWidth={2.3} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <dl>
                <div>
                  <dt>Skills &amp; tools</dt>
                  <dd>
                    {skills} {additional}
                  </dd>
                </div>
                <div>
                  <dt>What to measure</dt>
                  <dd>{measure}</dd>
                </div>
              </dl>
              <Pill href="#contact">Discuss this service</Pill>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
