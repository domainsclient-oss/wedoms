import { Phone, Mail, MapPin } from "lucide-react";
import { cacheLife } from "next/cache";
import Image from "next/image";
import { site } from "@/lib/site";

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
      <Image
        src="/assets/logo.svg"
        alt="Wedoms, Visualizing Your Virtual Dreams"
        width={484}
        height={390}
        unoptimized
      />
      <address>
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
            {site.address.street}, {site.address.city}, {site.address.country},{" "}
            {site.address.postcode}
          </span>
        </a>
      </address>
      <Copyright />
    </footer>
  );
}
