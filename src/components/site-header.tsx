/* eslint-disable @next/next/no-html-link-for-pages --
   Plain anchors on purpose: next/link ignores a second click on the same #section. */
import { Phone } from "lucide-react";
import Image from "next/image";
import { MobileMenu } from "@/components/mobile-menu";
import { ServicesMenu } from "@/components/services-menu";
import { menu, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <a href="/#top" className="top-logo">
          <Image
            src="/assets/logo.svg"
            alt="Wedoms home"
            width={484}
            height={390}
            unoptimized
            loading="eager"
          />
        </a>
        <nav aria-label="Main" className="top-nav">
          {menu
            .filter((item) => item.label !== "Contact")
            .map((item) =>
              item.label === "Services" ? (
                <ServicesMenu key={item.href} />
              ) : (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ),
            )}
          <a href={site.phoneHref} className="top-phone">
            <Phone className="icon" aria-hidden="true" />
            <span>{site.phone}</span>
          </a>
          <a href="/#contact" className="btn top-cta">
            Start a project
          </a>
        </nav>
        <MobileMenu />
      </header>
      <nav aria-label="Quick actions" className="thumbbar">
        <a href={site.phoneHref}>
          <Phone className="icon" aria-hidden="true" />
          Call us
        </a>
        <a href="/#contact" className="btn">
          Start a project
        </a>
      </nav>
    </>
  );
}
