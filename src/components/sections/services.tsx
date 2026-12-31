import { Plus } from "lucide-react";
import Image from "next/image";
import sketches from "@/images/sketches.webp";
import table from "@/images/table.webp";
import { Arrow } from "@/components/arrow";
import { OpenService } from "@/components/open-service";
import { serviceLinks } from "@/lib/site";

// Same order as `services` in lib/site.ts, which provides the titles and ids.
const details = [
  {
    text: "A fast site designed from scratch around what you sell, easy to find on Google and simple for your team to update.",
    tags: [
      "Web design",
      "Landing pages",
      "Online shops",
      "Content editing",
      "SEO basics",
    ],
  },
  {
    text: "Assistants and workflows that read, sort, reply and file for you, and pass the tricky cases to a person.",
    tags: [
      "Chat assistants",
      "Document reading",
      "Email sorting",
      "Connected tools",
      "Reports",
    ],
  },
  {
    text: "Software shaped to the way you already work, with your own roles, approvals and reports.",
    tags: ["Dashboards", "Customer portals", "Booking systems", "Admin tools"],
  },
  {
    text: "Sign-up, billing, accounts and the one feature people will pay for. Launched small, structured to grow.",
    tags: ["First version", "Subscriptions", "Team accounts", "Admin area"],
  },
  {
    text: "An app that opens quickly, copes with patchy networks and feels at home on every phone.",
    tags: ["Android", "iOS", "Notifications", "Store launch"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="split services-head">
        <h2 id="services-title" className="mega">
          <span>You describe it.</span> <span>We build it.</span>
        </h2>
        <div className="aside">
          <p>
            What we do
            <br />
            Design and code, under one roof
          </p>
          <p>
            Websites, automation, web applications, SaaS products and mobile
            apps. Take one, or let them work together.
          </p>
        </div>
      </div>
      <div className="dark">
        <div className="photo photo-wall">
          <Image
            src={sketches}
            alt="Two teammates pinning paper sketches of website and app screens in a row on a teal wall"
            fill
            quality={60}
            sizes="100vw"
          />
        </div>
        <div className="rows">
          {serviceLinks.map((service, i) => (
            <details
              key={service.href}
              id={service.href.slice(2)}
              name="services"
              open={i === 0}
            >
              <summary>
                <span className="row-num" aria-hidden="true">
                  (0{i + 1})
                </span>
                <h3>{service.label}</h3>
                <Plus className="plus" aria-hidden="true" />
              </summary>
              <div className="row-body">
                <p>{details[i].text}</p>
                <ul aria-label="Includes">
                  {details[i].tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
        <OpenService />
        <div className="rows-end">
          <a href="#process" className="btn btn-white">
            How we work <Arrow />
          </a>
          <a href="#contact" className="btn btn-gold">
            Start a project <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Tell us the problem",
    text: "Call, write or visit. We ask questions until we can explain it back to you, then agree what to build.",
  },
  {
    title: "See it on a screen",
    text: "We draw every screen before anyone writes code, so changing your mind is quick and cheap.",
  },
  {
    title: "Build, test, go live",
    text: "You click through a working version as it grows. We launch it and show your team how to run it.",
  },
];

export function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="offset">
        <p className="label">How we work</p>
        <div>
          <h2 id="process-title" className="title">
            Agree on the picture.{" "}
            <span className="soft">Then write the code.</span>
          </h2>
          <p className="muted">
            Three steps, in this order. You always know which one we are on and
            what comes next.
          </p>
        </div>
      </div>
      <ol className="thirds">
        {steps.map((step, i) => (
          <li key={step.title}>
            <span aria-hidden="true">0{i + 1}</span>
            <h3>{step.title}</h3>
            <p className="muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Start() {
  return (
    <section className="start dark" aria-labelledby="start-title">
      <div className="start-photo">
        <Image
          src={table}
          alt=""
          fill
          quality={60}
          sizes="(max-width: 860px) 100vw, 70vw"
        />
      </div>
      <div className="start-text">
        <h2 id="start-title" className="title">
          Something new, or something better.
        </h2>
        <div>
          <p>
            Not sure which one you need?{" "}
            <span className="soft">Describe the problem and we will say.</span>
          </p>
          <a href="#contact" className="under">
            Ask us <Arrow />
          </a>
        </div>
      </div>
      <div className="start-card start-new">
        <p>From an idea</p>
        <h3>Start new</h3>
        <p>
          For things that do not exist yet. We help you decide what the first
          version needs.
        </p>
        <ul>
          <li>A website or online shop</li>
          <li>A mobile app</li>
          <li>A SaaS product</li>
          <li>A custom web application</li>
        </ul>
        <a href="#contact" className="btn">
          Start something new <Arrow />
        </a>
      </div>
      <div className="start-card">
        <p>From what you have</p>
        <h3>Make it better</h3>
        <p>
          For things that work, but only just. We keep what is good and fix what
          is not.
        </p>
        <ul>
          <li>Redesign a tired website</li>
          <li>Hand repeat work to AI</li>
          <li>Turn a spreadsheet into an app</li>
          <li>Connect tools that do not talk</li>
        </ul>
        <a href="#contact" className="btn">
          Improve what you have <Arrow />
        </a>
      </div>
    </section>
  );
}
