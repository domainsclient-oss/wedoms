/* eslint-disable @next/next/no-html-link-for-pages --
   Plain anchors on purpose: next/link ignores a second click on the same #section. */
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ServicesMenu } from "@/components/services-menu";
import { menu } from "@/lib/site";

function HomeLink() {
  return (
    <a href="/#top" className="logo">
      <Logo title="Wedoms home" />
    </a>
  );
}

function Links() {
  return menu.map((item) =>
    item.label === "Services" ? (
      <ServicesMenu key={item.href} />
    ) : (
      <a key={item.href} href={item.href}>
        {item.label}
      </a>
    ),
  );
}

/** A plain header at the top of the page, and a floating dark bar once you scroll. */
export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <HomeLink />
        <nav aria-label="Main" className="links">
          <Links />
        </nav>
        <a href="/#contact" className="btn">
          Start a project
        </a>
      </header>
      <div className="pill" role="region" aria-label="Quick navigation">
        <HomeLink />
        <nav aria-label="Floating" className="links">
          <Links />
        </nav>
        <a href="/#contact" className="btn btn-gold">
          Start a project
        </a>
        <MobileMenu />
      </div>
    </>
  );
}
