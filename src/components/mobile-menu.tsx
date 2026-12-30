"use client";

import { Mail, Phone } from "lucide-react";
import { useRef } from "react";
import { menu, site } from "@/lib/site";

/** Hamburger menu, shown on small screens only. */
export function MobileMenu() {
  const panel = useRef<HTMLElement>(null);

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
        <ul onClick={() => panel.current?.hidePopover()}>
          {menu.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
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
