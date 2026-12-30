import Image from "next/image";
import { MapPin } from "lucide-react";
import street from "@/images/street.webp";
import { site } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title">
        <span>About</span> <span>Wedoms</span>
      </h2>
      <div className="about-pic">
        <div className="about-bar" />
        <div className="about-window">
          <Image
            src={street}
            alt="A blue house with green shutters behind coconut palms"
            fill
            quality={60}
            sizes="(max-width: 860px) 60vw, 30vw"
          />
        </div>
        <p className="about-place">
          <MapPin className="icon" aria-hidden="true" />
          {site.address.city}, {site.address.country}
        </p>
      </div>
      <div className="about-text">
        <p className="about-lead">
          We are a Chennai studio that builds websites, apps, SaaS products and
          AI automation.
        </p>
        <p>
          Our tagline is Visualizing Your Virtual Dreams. In practice, you bring
          an idea, however rough. We show you what it looks like on a screen,
          and then we make it work.
        </p>
        <dl>
          <div>
            <dt>We speak plainly</dt>
            <dd>You will always know what we are building and why.</dd>
          </div>
          <div>
            <dt>We show, early</dt>
            <dd>A rough screen this week beats a long document next month.</dd>
          </div>
          <div>
            <dt>We finish</dt>
            <dd>A project is done when your customers can use it.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
