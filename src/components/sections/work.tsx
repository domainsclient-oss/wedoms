import Image, { type StaticImageData } from "next/image";
import clinic from "@/images/clinic.webp";
import greens from "@/images/greens.webp";
import tailor from "@/images/tailor-table.webp";
import yard from "@/images/yard.webp";
import { Arrow } from "@/components/arrow";
import { Screen } from "@/components/ui-screens";

type Concept = {
  name: string;
  kind: string;
  text: string;
  image: StaticImageData;
  alt: string;
};

const concepts: Concept[] = [
  {
    name: "The clinic",
    kind: "Website and booking",
    text: "Everyone waits. Live booking tells patients when to leave home, not just when to arrive.",
    image: clinic,
    alt: "A bright clinic waiting room with teal chairs and golden plants",
  },
  {
    name: "The yard",
    kind: "Custom web app",
    text: "One manager knows where every container is. A live map lets the whole team know too.",
    image: yard,
    alt: "A container yard seen from directly above, in teal, gold and white",
  },
  {
    name: "The tailor",
    kind: "Mobile app",
    text: "Measurements live in a paper notebook. An app keeps them, and tells customers when to collect.",
    image: tailor,
    alt: "A tailor cutting gold silk beside a notebook with a blouse sketch and a measuring tape",
  },
];

export function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="work-top">
        <div className="work-lead">
          <p className="label">Concept projects</p>
          <h2 id="work-title" className="title">
            Real problems, worked through.
          </h2>
          <p className="muted">
            The businesses are invented, the problems are not. Each one shows
            how we think before we build.
          </p>
          <a href="#contact" className="btn">
            Bring us yours <Arrow />
          </a>
          <div className="work-small" aria-hidden="true">
            <Screen kind="chat" />
          </div>
        </div>
        <article className="work-big">
          <div className="pic">
            <Image
              src={greens}
              alt="Fresh leafy greens and chillies laid out on a teal table"
              fill
              quality={60}
              sizes="(max-width: 860px) 100vw, 50vw"
            />
            <div className="work-ui" aria-hidden="true">
              <Screen kind="shop" />
            </div>
          </div>
          <h3>The greengrocer</h3>
          <p className="kind">Online shop and AI assistant</p>
          <p className="muted">
            Orders arrive by call, text and voice note. One shop collects them
            all, and an assistant turns a message into a packed basket.
          </p>
        </article>
      </div>
      <div className="work-row">
        {concepts.map((c) => (
          <article key={c.name}>
            <div className="pic">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                quality={60}
                sizes="(max-width: 860px) 100vw, 33vw"
              />
            </div>
            <h3>{c.name}</h3>
            <p className="kind">{c.kind}</p>
            <p className="muted">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Overlapping circles that draw themselves as the section scrolls in. */
function Orbits() {
  return (
    <svg className="orbits" viewBox="0 0 720 400" aria-hidden="true">
      <path className="axis" d="M0 180H720" />
      {[190, 245, 295, 338, 372, 398, 418].map((cx, i) => (
        <circle
          key={cx}
          className="orbit"
          cx={cx}
          cy="180"
          r="155"
          pathLength="1"
          style={{ opacity: 1 - i * 0.12 }}
        />
      ))}
      <circle
        className="orbit orbit-end"
        cx="455"
        cy="180"
        r="155"
        pathLength="1"
      />
      <circle className="node" cx="35" cy="180" r="5" />
      <circle className="node node-end" cx="610" cy="180" r="5" />
      <svg x="140" y="140" width="100" height="80" viewBox="136 164 240 180">
        <path
          className="mark-w"
          d="M156 170V266a50 50 0 0 0 100 0V170M256 266a50 50 0 0 0 100 0V170"
        />
        <circle className="mark-ball" cx="306" cy="252" r="22" />
      </svg>
      <text x="35" y="385">
        People decide
      </text>
      <text x="610" y="385" textAnchor="end">
        AI does the routine
      </text>
    </svg>
  );
}

export function HowAi() {
  return (
    <section className="ai" aria-labelledby="ai-title">
      <div>
        <p className="label">How we use AI</p>
        <h2 id="ai-title" className="title">
          Software for the routine.{" "}
          <span className="soft">People for the decisions.</span>
        </h2>
        <h3>What does this mean for you?</h3>
        <p className="muted">
          We build assistants and workflows that read, sort, reply and file.
          When a case is tricky, it goes to a person on your team, with
          everything they need to decide.
        </p>
        <a href="#ai-and-automation" className="under">
          AI and automation <Arrow />
        </a>
      </div>
      <Orbits />
    </section>
  );
}
