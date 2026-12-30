"use client";

import { ChevronDown, Mail, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { menu, serviceLinks, site } from "@/lib/site";

/** Hamburger menu, shown on small screens only. */
export function MobileMenu() {
  const panel = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <button
        type="button"
        className="burger"
        popoverTarget="mobile-menu"
        aria-label="Menu"
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        ref={panel}
        id="mobile-menu"
        popover="auto"
        className="sheet"
        aria-label="Main"
      >
        <ul
          onClick={(e) => {
            if ((e.target as Element).closest("a"))
              panel.current?.hidePopover();
          }}
        >
          {menu.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
              {item.label === "Services" && (
                <>
                  <button
                    type="button"
                    className="sub-toggle"
                    aria-label="Services list"
                    aria-expanded={expanded}
                    aria-controls="mobile-services"
                    onClick={() => setExpanded(!expanded)}
                  >
                    <ChevronDown aria-hidden="true" />
                  </button>
                  <ul id="mobile-services" hidden={!expanded}>
                    {serviceLinks.map((service) => (
                      <li key={service.href}>
                        <a href={service.href}>{service.label}</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
        <div className="sheet-reach">
          <a href={site.phoneHref}>
            <Phone className="icon" aria-hidden="true" />
            <span>{site.phone}</span>
          </a>
          <a href={`mailto:${site.email}`}>
            <Mail className="icon" aria-hidden="true" />
            <span>{site.email}</span>
          </a>
        </div>
      </nav>
    </>
  );
}
