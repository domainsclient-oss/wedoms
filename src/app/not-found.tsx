import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="lost">
        <p className="word" aria-hidden="true">
          404.
        </p>
        <div className="lost-text">
          <h1 className="title">This page is still a dream.</h1>
          <p>
            There is nothing at this address. The link may be old, or a letter
            may be out of place.
          </p>
          <div className="actions">
            <Link href="/" className="btn">
              Go to the home page
            </Link>
            <a href={`mailto:${site.email}`} className="under">
              Email us about it
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
