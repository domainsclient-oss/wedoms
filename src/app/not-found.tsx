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
        <div className="lost-mark" aria-hidden="true">
          <div className="tick tick-blue" />
          <svg viewBox="119.5 56.5 364.5 246">
            <path d="M147 193.1L228.7 274.7L456.2 84.2" />
          </svg>
        </div>
        <div className="lost-text">
          <h1>One tick. Not delivered.</h1>
          <p>
            There is no page at this address (error 404). The link may be old,
            or a letter may be out of place.
          </p>
          <div className="actions">
            <Link href="/" className="btn btn-big">
              Go to the home page
            </Link>
            <a href={`mailto:${site.email}`} className="link">
              Email us about it
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
