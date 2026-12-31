export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Placeholders show in development only and never reach the live site. */
  placeholder?: boolean;
};

// Replace each entry with a real, approved client quote and delete `placeholder`.
// Four quotes fill the row. The section appears on the live site
// as soon as at least one real quote is here.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Your strongest client quote goes here. Ask them: what was broken before, and what is different now?",
    name: "Client name",
    role: "Role, company",
    placeholder: true,
  },
  {
    quote: "A short quote about working together goes here.",
    name: "Client name",
    role: "Role, company",
    placeholder: true,
  },
  {
    quote: "A quote with one concrete result goes here.",
    name: "Client name",
    role: "Role, company",
    placeholder: true,
  },
  {
    quote: "A quote from someone who would hire you again goes here.",
    name: "Client name",
    role: "Role, company",
    placeholder: true,
  },
];
