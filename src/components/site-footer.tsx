import { Phone, Mail, MapPin } from "lucide-react";
import { cacheLife } from "next/cache";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { menu, serviceLinks, site } from "@/lib/site";

/** Cached for a day at a time, so the year rolls over without a redeploy. */
async function Copyright() {
  "use cache";
  cacheLife("days");
  return (
    <p className="foot-copy">
      © {new Date().getFullYear()} {site.name}. All rights reserved.
    </p>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand">
          <Logo title="Wedoms" />
          <p>Visualizing Your Virtual Dreams</p>
          <SocialLinks />
        </div>
        <div className="foot-cols">
          <address>
            <h2>Get in touch</h2>
            <a href={`mailto:${site.email}`}>
              <Mail className="icon" aria-hidden="true" />
              <span>{site.email}</span>
            </a>
            <a href={site.phoneHref}>
              <Phone className="icon" aria-hidden="true" />
              <span>{site.phone}</span>
            </a>
            <a href={site.mapHref} target="_blank" rel="noopener noreferrer">
              <MapPin className="icon" aria-hidden="true" />
              <span>
                {site.address.street}, {site.address.city},{" "}
                {site.address.country}, {site.address.postcode}
              </span>
            </a>
          </address>
          <nav aria-label="Studio">
            <h2>Studio</h2>
            {menu.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Services">
            <h2>Services</h2>
            {serviceLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <Copyright />
    </footer>
  );
}
