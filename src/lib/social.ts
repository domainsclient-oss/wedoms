export type SocialName = "Instagram" | "Facebook" | "LinkedIn" | "X";

// Paste the full profile address between the quotes, for example
// "https://www.instagram.com/your-name". An icon without an address shows
// in development only and never reaches the live site.
export const social: { name: SocialName; href: string }[] = [
  { name: "Instagram", href: "" },
  { name: "Facebook", href: "" },
  { name: "LinkedIn", href: "" },
  { name: "X", href: "" },
];
