import type { Metadata } from "next";
import { BackToTop } from "@/components/back-to-top";
import {
  About,
  Benefits,
  Contact,
  Faq,
  Testimonials,
} from "@/components/sections/closing";
import { Audience, Band, Hero, Makes } from "@/components/sections/intro";
import { Process, Services, Start } from "@/components/sections/services";
import { HowAi, Work } from "@/components/sections/work";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { services, site } from "@/lib/site";
import { social } from "@/lib/social";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  logo: `${site.url}/assets/wedoms-logo.svg`,
  image: `${site.url}/opengraph-image.png`,
  description: site.description,
  sameAs: social.flatMap((s) => s.href || []),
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
        <Hero />
        <Makes />
        <Band />
        <Audience />
        <Work />
        <HowAi />
        <Services />
        <Process />
        <Start />
        <Benefits />
        <Testimonials />
        <About />
        <Faq />
        <Contact />
        <BackToTop />
      </main>
      <SiteFooter />
    </>
  );
}
