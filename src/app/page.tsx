import { Phone, Mail, MapPin } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/back-to-top";
import { BriefForm } from "@/components/brief-form";
import { About } from "@/components/sections/about";
import { Benefits } from "@/components/sections/benefits";
import { Cases } from "@/components/sections/cases";
import { Features } from "@/components/sections/features";
import { Showcase } from "@/components/sections/showcase";
import { Statement } from "@/components/sections/statement";
import { Testimonials } from "@/components/sections/testimonials";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Ticks } from "@/components/ticks";
import { services, site } from "@/lib/site";
import automation from "@/images/automation.webp";
import custom from "@/images/custom.webp";
import dream from "@/images/dream.webp";
import mobile from "@/images/mobile.webp";
import saas from "@/images/saas.webp";
import website from "@/images/website.webp";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  logo: `${site.url}/assets/logo.svg`,
  image: `${site.url}/opengraph-image.png`,
  description: site.description,
  email: site.email,
  telephone: "+91 44 4205 0510",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postcode,
    addressCountry: "IN",
  },
  makesOffer: services.map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

/** A photograph seen through one stroke of the logo. */
function Stroke({
  src,
  alt,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`stroke ${className}`}>
      <div className="stroke-in">
        <Image
          src={src}
          alt={alt}
          fill
          quality={60}
          sizes="(max-width: 860px) 150vw, 90vw"
        />
      </div>
    </div>
  );
}

function Service({
  id,
  anchor,
  title,
  say,
  build,
  children,
}: {
  id: string;
  anchor: string;
  title: ReactNode;
  say: string;
  build: string;
  children: ReactNode;
}) {
  return (
    <article id={anchor} className={`svc svc-${id}`}>
      <h3>{title}</h3>
      <div className="svc-pic">{children}</div>
      <dl className="talk">
        <div>
          <dt>
            <Ticks count={1} />
            You say
          </dt>
          <dd className="talk-say">“{say}”</dd>
        </div>
        <div>
          <dt>
            <Ticks count={2} />
            We build
          </dt>
          <dd>{build}</dd>
        </div>
      </dl>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="main">
        <section className="hero">
          <h1>
            <span className="hero-dream">Dream it.</span>{" "}
            <span className="hero-done">Done.</span>
          </h1>
          <div className="hero-mark">
            <div className="tick tick-blue" />
            <div className="tick tick-photo">
              <Image
                src={dream}
                alt="A white staircase winding over green hills that rise out of the clouds"
                fill
                quality={60}
                sizes="(max-width: 860px) 130vw, 62vw"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
          <div className="hero-text">
            <p>
              Wedoms is a Chennai studio that turns ideas into websites, apps,
              SaaS products and AI automation.
            </p>
            <div className="actions">
              <a href="#contact" className="btn btn-big">
                Start a project
              </a>
              <a href="#services" className="link">
                See what we build
              </a>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="services-title">
          <div className="intro">
            <h2 id="services-title">
              You describe it in your words. We hand it back as software.
            </h2>
          </div>

          <Service
            id="website"
            anchor="website-development"
            title={
              <>
                <span>Website</span> <span>development</span>
              </>
            }
            say="Our site looks like everyone else’s, and nobody stays on it."
            build="A fast website designed from scratch around what you sell, easy to find on Google and simple for your team to update."
          >
            <Stroke
              src={website}
              alt="A white door standing open on a green hill, with clouds inside it"
            />
          </Service>

          <Service
            id="ai"
            anchor="ai-and-automation"
            title={
              <>
                <span>AI and</span> <span>automation</span>
              </>
            }
            say="Someone here copies the same data into three systems every day."
            build="Assistants and workflows that read, sort, reply and file for you, and pass the tricky cases to a person."
          >
            <div className="tick tick-photo">
              <Image
                src={automation}
                alt="Blue glass balls rolling along a looping white marble run in a meadow"
                fill
                quality={60}
                sizes="(max-width: 860px) 130vw, 75vw"
              />
            </div>
          </Service>

          <Service
            id="custom"
            anchor="custom-web-applications"
            title={
              <>
                <span>Custom web</span> <span>applications</span>
              </>
            }
            say="The whole business runs on one spreadsheet, and only one person understands it."
            build="A web application shaped to the way you already work, with your own roles, approvals and reports."
          >
            <div className="bar" />
            <Stroke
              src={custom}
              alt="White and green tools, each resting in a slot cut to its exact shape"
            />
          </Service>

          <Service
            id="saas"
            anchor="saas-development"
            title={
              <>
                <span>SaaS</span> <span>development</span>
              </>
            }
            say="We have an idea for a product, but not the product."
            build="Sign-up, billing, accounts and the one feature people will pay for. Launched small, structured to grow."
          >
            <Stroke
              src={saas}
              alt="A tower of identical white rooms above the clouds, each furnished differently"
            />
          </Service>

          <Service
            id="mobile"
            anchor="mobile-app-development"
            title={
              <>
                <span>Mobile app</span> <span>development</span>
              </>
            }
            say="Our customers do everything on their phones. Except deal with us."
            build="An app for Android and iOS that opens quickly, copes with patchy networks and feels at home on both."
          >
            <Stroke
              src={mobile}
              alt="A hand holding a phone whose screen is a window with grass growing in it and clouds drifting out"
            />
          </Service>
        </section>

        <Statement />
        <About />
        <Features />
        <Cases />
        <Showcase />

        <section
          id="process"
          className="process"
          aria-labelledby="process-title"
        >
          <h2 id="process-title">
            Our logo is two ticks. So is every project.
          </h2>
          <ol className="panels">
            <li className="panel panel-one">
              <div className="tick" aria-hidden="true" />
              <h3>One tick: understood</h3>
              <ol>
                <li>
                  <h4>We listen</h4>
                  <p>
                    You tell us the problem and who has it. We ask questions
                    until we can explain it back to you.
                  </p>
                </li>
                <li>
                  <h4>We draw it</h4>
                  <p>
                    You see the screens and agree the scope before anyone writes
                    code.
                  </p>
                </li>
              </ol>
            </li>
            <li className="panel panel-two">
              <div className="tick" aria-hidden="true" />
              <h3>Two ticks: delivered</h3>
              <ol>
                <li>
                  <h4>We build it</h4>
                  <p>
                    You get a working version to click through as it grows, so
                    changes happen early.
                  </p>
                </li>
                <li>
                  <h4>We launch it</h4>
                  <p>
                    We test it, put it live and show your team how to run it.
                  </p>
                </li>
              </ol>
            </li>
          </ol>
        </section>

        <Benefits />
        <Testimonials />

        <section
          id="contact"
          className="contact"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title">
            <span>Tell us</span> <span>the dream.</span>
          </h2>
          <BriefForm />
          <address className="reach">
            <p>
              Rather talk?
              <a href={site.phoneHref} className="reach-big">
                <Phone className="icon" aria-hidden="true" />
                <span>{site.phone}</span>
              </a>
            </p>
            <p>
              Rather write it yourself?
              <a href={`mailto:${site.email}`} className="reach-big">
                <Mail className="icon" aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </p>
            <p>
              Rather visit?
              <a href={site.mapHref} target="_blank" rel="noopener noreferrer">
                <MapPin className="icon" aria-hidden="true" />
                <span>
                  {site.address.street}, {site.address.city},{" "}
                  {site.address.country}, {site.address.postcode}
                </span>
              </a>
            </p>
          </address>
        </section>
        <BackToTop />
      </main>
      <SiteFooter />
    </>
  );
}
