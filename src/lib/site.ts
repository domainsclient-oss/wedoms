/** Falls back when unset or empty; accepts a bare domain or a trailing slash. */
function siteUrl(value?: string) {
  const url = value?.trim();
  if (!url) return "https://www.wedoms.com";
  return new URL(/^https?:\/\//.test(url) ? url : `https://${url}`).origin;
}

export const site = {
  name: "Wedoms",
  // Override with NEXT_PUBLIC_SITE_URL for preview or staging deployments.
  url: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  title: "Wedoms | Websites, apps and AI automation from Chennai",
  description:
    "Wedoms designs and builds websites, custom web applications, SaaS products, mobile apps and AI automation. Based in Chennai, India.",
  email: "contact@wedoms.com",
  phone: "+91 98407 79113",
  phoneHref: "tel:+919840779113",
  address: {
    street: "Bhoopathy Street",
    city: "Chennai",
    country: "India",
    postcode: "600092",
  },
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Bhoopathy+Street%2C+Chennai+600092%2C+India",
} as const;

export const services = [
  "Website development",
  "AI and automation",
  "Custom web applications",
  "SaaS development",
  "Mobile app development",
] as const;

export const menu = [
  { href: "/#top", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "How we work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

/** Submenu items. Each href matches the id of a service article on the home page. */
export const serviceLinks = services.map((label) => ({
  label,
  href: `/#${label.toLowerCase().replaceAll(" ", "-")}`,
}));
