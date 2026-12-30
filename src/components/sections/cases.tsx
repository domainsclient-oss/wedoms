import Image from "next/image";
import type { ReactNode } from "react";
import clinic from "@/images/clinic.webp";
import greens from "@/images/greens.webp";
import yard from "@/images/yard.webp";
import { Ticks } from "@/components/ticks";

const cases = [
  {
    id: "grocer",
    title: "A greengrocer drowning in phone orders",
    problem:
      "Orders arrive by call, text and voice note. Some are written down twice. Some are not written down at all.",
    idea: "One shop for every channel, with an assistant that turns a message into a packed basket.",
    parts: ["Online shop", "Mobile app", "AI assistant"],
    image: greens,
    alt: "Fresh leafy greens and chillies laid out on a blue table",
    snippet: (
      <div className="snip snip-chat">
        <p>2 keerai, 1 drumstick, same as last week</p>
        <p>
          Packed for 7 am. Anything else? <Ticks count={2} />
        </p>
      </div>
    ),
  },
  {
    id: "clinic",
    title: "A clinic where everyone waits",
    problem:
      "Patients turn up early to be safe, doctors run late, and the front desk answers the same question all day.",
    idea: "Live booking that tells patients when to leave home, not just when to arrive.",
    parts: ["Website", "Booking system", "Reminders"],
    image: clinic,
    alt: "A bright clinic waiting room with blue chairs and green plants",
    snippet: (
      <div className="snip snip-slots">
        <p>Thursday</p>
        <ul>
          <li>9:00</li>
          <li>9:20</li>
          <li className="on">9:40</li>
          <li>10:00</li>
          <li>10:20</li>
          <li>10:40</li>
        </ul>
      </div>
    ),
  },
  {
    id: "yard",
    title: "A container yard run from memory",
    problem:
      "Only the yard manager knows where everything is. When they take a day off, trucks queue at the gate.",
    idea: "A live map of the yard that several depots can subscribe to and share.",
    parts: ["Custom web app", "SaaS accounts", "Live map"],
    image: yard,
    alt: "A container yard seen from directly above, in blue, green and white",
    snippet: (
      <div className="snip snip-rows">
        <p>
          <b>B-14</b> Ready
        </p>
        <p>
          <b>C-02</b> Loading
        </p>
        <p>
          <b>C-09</b> At the gate
        </p>
      </div>
    ),
  },
] satisfies { snippet: ReactNode; [key: string]: unknown }[];

export function Cases() {
  return (
    <section id="work" className="cases" aria-labelledby="cases-title">
      <div className="cases-head">
        <h2 id="cases-title">Three problems, worked through</h2>
        <p>
          These are concept projects. The businesses are invented, the problems
          are not. They show how we think before we build.
        </p>
      </div>
      {cases.map((c) => (
        <article key={c.id} className={`case case-${c.id}`}>
          <div className="case-text">
            <h3>{c.title}</h3>
            <dl>
              <dt>The problem</dt>
              <dd>{c.problem}</dd>
              <dt>Our answer</dt>
              <dd>{c.idea}</dd>
            </dl>
            <ul className="case-parts" aria-label="What it includes">
              {c.parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </div>
          <div className="case-pic">
            <div className="case-window">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                quality={60}
                sizes="(max-width: 860px) 100vw, 60vw"
              />
            </div>
            <div aria-hidden="true">{c.snippet}</div>
          </div>
        </article>
      ))}
    </section>
  );
}
