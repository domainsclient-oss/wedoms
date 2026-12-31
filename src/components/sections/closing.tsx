import {
  AudioLines,
  CodeXml,
  Globe,
  Keyboard,
  KeyRound,
  Mail,
  MapPin,
  Phone,
  Plus,
  Pointer,
  Quote,
} from "lucide-react";
import Image from "next/image";
import night from "@/images/night.webp";
import street from "@/images/street.webp";
import { Arrow } from "@/components/arrow";
import { BriefForm } from "@/components/brief-form";
import { CopyEmail } from "@/components/copy-email";
import { site } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

const owned = [
  { what: "Code", icon: CodeXml },
  { what: "Domain", icon: Globe },
  { what: "Accounts", icon: KeyRound },
];

const ways = [
  { how: "Touch", icon: Pointer },
  { how: "Keyboard", icon: Keyboard },
  { how: "Screen reader", icon: AudioLines },
];

export function Benefits() {
  return (
    <section className="cards" aria-labelledby="keep-title">
      <div className="cards-head">
        <p className="label">What you keep</p>
        <h2 id="keep-title" className="word">
          Yours.
        </h2>
        <p className="cards-lead">
          When the project ends, nothing is locked away. All of this stays with
          you.
        </p>
      </div>
      <ul className="keep">
        <li className="card card-ink keep-own">
          <div>
            <h3>Your name on everything.</h3>
            <p>Take it anywhere, any time.</p>
            <ul>
              {owned.map(({ what, icon: Icon }) => (
                <li key={what}>
                  <Icon aria-hidden="true" />
                  {what}
                  <span>Yours</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="keep-photo">
            <Image
              src={street}
              alt=""
              fill
              quality={60}
              sizes="(max-width: 860px) 100vw, 26vw"
            />
          </div>
        </li>
        <li className="card card-teal">
          <div className="speed" aria-hidden="true">
            <div className="speed-bars">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="speed-page">
              <b />
              <span />
              <span />
              <span />
            </div>
          </div>
          <div>
            <h3>Speed</h3>
            <p>Pages that open quickly, even on a weak signal.</p>
          </div>
        </li>
        <li className="card card-mist">
          <ul className="ways">
            {ways.map(({ how, icon: Icon }) => (
              <li key={how}>
                <Icon aria-hidden="true" />
                {how}
              </li>
            ))}
          </ul>
          <div>
            <h3>Access for all</h3>
            <p>Built so every customer can use it, their own way.</p>
          </div>
        </li>
        <li className="card card-gold keep-grow">
          <div>
            <h3>Room to grow</h3>
            <p>
              Tidy, documented code, so the next feature is an addition and not
              a rebuild.
            </p>
          </div>
          <div className="steps" aria-hidden="true">
            <span>Website</span>
            <span>Booking</span>
            <span>App</span>
            <span>
              <Plus />
            </span>
          </div>
        </li>
      </ul>
    </section>
  );
}

const looks = ["card-ink", "card-teal", "card-mist", "card-gold"];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export function Testimonials() {
  // Placeholders are for designing with. Visitors only ever see real quotes.
  const shown =
    process.env.NODE_ENV === "production"
      ? testimonials.filter((t) => !t.placeholder)
      : testimonials;
  if (shown.length === 0) return null;

  return (
    <section className="cards" aria-labelledby="words-title">
      <div className="cards-head">
        <p className="label">What clients say</p>
        <h2 id="words-title" className="word">
          Thanks.
        </h2>
        <p className="cards-lead">In their words, not ours.</p>
      </div>
      <div className="quotes">
        {shown.map((t, i) => (
          <figure key={i} className={`card ${looks[i % looks.length]}`}>
            <Quote className="quote-mark" aria-hidden="true" />
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span className="face" aria-hidden="true">
                {initials(t.name)}
              </span>
              <span>
                <b>{t.name}</b>
                <br />
                {t.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div>
        <p className="label">About Wedoms</p>
        <h2 id="about-title" className="mega">
          You dream it. We draw it. Then it works.
        </h2>
        <p className="marked">
          <span>Visualizing Your Virtual Dreams.</span>{" "}
          <span>It is our tagline, and it is the job.</span>
        </p>
      </div>
      <div className="about-text">
        <h3>
          <span className="soft">A digital studio,</span> based in Chennai.
        </h3>
        <p>
          We build websites, apps, SaaS products and AI automation. You bring an
          idea, however rough. We show you what it looks like on a screen, and
          then we make it work.
        </p>
        <p>
          We speak plainly, so you always know what we are building and why. We
          show work early. And we call a project done when your customers can
          use it.
        </p>
        <a href="#contact" className="btn">
          Talk to us <Arrow />
        </a>
      </div>
    </section>
  );
}

const questions = [
  {
    q: "What does Wedoms do?",
    a: "Website development, AI and automation, custom web applications, SaaS development and mobile app development. You can start with one and add others later.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on what you need. Tell us the problem and we will agree the scope and the price with you before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "A small website takes far less time than a full product. We agree a timeline with you once we both know what is being built.",
  },
  {
    q: "Can you improve something we already have?",
    a: "Yes. Send us the link or show us the system. We will tell you what is worth keeping and what is worth replacing.",
  },
  {
    q: "Who owns the finished work?",
    a: "You do. The code, the domain and the accounts are in your name.",
  },
  {
    q: "Where are you?",
    a: `${site.address.street}, ${site.address.city} ${site.address.postcode}. You can also call ${site.phone} or write to ${site.email}.`,
  },
];

export function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" className="word">
          Ask.
        </h2>
        <p className="muted">
          Short answers to what people usually want to know first.
        </p>
        <p className="muted">
          Something else?{" "}
          <a href={`mailto:${site.email}`} className="under">
            {site.email}
          </a>
        </p>
      </div>
      <div className="faq-list">
        {questions.map((item, i) => (
          <details key={item.q} name="faq" open={i === 0}>
            <summary>
              <h3>{item.q}</h3>
              <Plus className="plus" aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <Image
        src={night}
        alt=""
        fill
        quality={60}
        sizes="100vw"
        className="contact-photo"
      />
      <div>
        <h2 id="contact-title" className="title">
          Tell us the dream.
        </h2>
        <BriefForm />
      </div>
      <address>
        <p className="contact-lead">
          Rather talk it through?{" "}
          <span>Call, write or come and see us in Chennai.</span>
        </p>
        <h3>Phone</h3>
        <p>
          <a href={site.phoneHref}>
            <Phone className="icon" aria-hidden="true" />
            <span>{site.phone}</span>
          </a>
        </p>
        <h3>Email</h3>
        <p>
          <a href={`mailto:${site.email}`}>
            <Mail className="icon" aria-hidden="true" />
            <span>{site.email}</span>
          </a>
          <CopyEmail />
        </p>
        <h3>Studio</h3>
        <p>
          <a href={site.mapHref} target="_blank" rel="noopener noreferrer">
            <MapPin className="icon" aria-hidden="true" />
            <span>
              {site.address.street}, {site.address.city}, {site.address.country}
              , {site.address.postcode}
            </span>
          </a>
        </p>
      </address>
    </section>
  );
}
