import { ArrowDown } from "lucide-react";
import Image from "next/image";
import shop from "@/images/shop.webp";
import { Arrow } from "@/components/arrow";
import { HeroPanels } from "@/components/hero-panels";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-head">
        <h1 className="title">
          Websites, apps and automation.{" "}
          <span className="soft">Built by one team in Chennai.</span>
        </h1>
        <div className="hero-side">
          <p>
            You bring the idea, however rough. We design it, build it and put it
            live.
          </p>
          <div className="actions">
            <a href="#contact" className="btn">
              Start a project <Arrow />
            </a>
            <a href="#work" className="plain">
              See our work <ArrowDown className="arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <HeroPanels />
    </section>
  );
}

const makes = [
  "Online shops",
  "Booking systems",
  "AI assistants",
  "Customer portals",
  "Android apps",
  "iOS apps",
  "Dashboards",
  "Subscription products",
  "Landing pages",
];

/** A moving list of what we make. The pause control needs no JavaScript. */
export function Makes() {
  return (
    <section className="makes" aria-labelledby="makes-title">
      <div className="makes-head">
        <h2 id="makes-title" className="label">
          Things we make
        </h2>
        <label className="makes-pause">
          <input type="checkbox" /> Pause
        </label>
      </div>
      <div className="makes-view">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {makes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export function Band() {
  return (
    <section className="band split" aria-labelledby="band-title">
      <h2 id="band-title" className="mega">
        <span>Say it once.</span> <span>We take it from there.</span>
      </h2>
      <div className="aside">
        <p>
          Why Wedoms
          <br />
          One team from idea to launch
        </p>
        <p>
          The people who draw your screens sit with the people who build them.
          Nothing gets lost on the way, and every layout starts from an empty
          page, never a template.
        </p>
      </div>
    </section>
  );
}

const audiences = [
  {
    title: "Local businesses",
    text: "Customers look you up before they visit. We give them a site worth finding, and a simple way to buy or book.",
    link: "Website development",
    href: "#website-development",
  },
  {
    title: "Busy teams",
    text: "Still copying data between systems? We build the tool, or the automation, that ends it.",
    link: "AI and automation",
    href: "#ai-and-automation",
  },
  {
    title: "Founders",
    text: "You have the idea for a product. We build the first version people can sign up to and pay for.",
    link: "SaaS development",
    href: "#saas-development",
  },
];

export function Audience() {
  return (
    <section className="who dark" aria-labelledby="who-title">
      <div className="photo">
        <Image
          src={shop}
          alt="A shop owner in a gold sari and a young man smiling at a tablet, with shelves of folded silk behind them"
          fill
          quality={60}
          sizes="100vw"
        />
        <div className="photo-text">
          <p className="label">Who we work with</p>
          <h2 id="who-title" className="title">
            Shops, offices and new founders.
          </h2>
        </div>
      </div>
      <ul className="thirds">
        {audiences.map((a) => (
          <li key={a.title}>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <a href={a.href} className="under">
              {a.link} <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
