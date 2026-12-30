import { ArrowUp } from "lucide-react";

/** Fades in after the first screen using a CSS scroll timeline, so it needs no JavaScript. */
export function BackToTop() {
  return (
    <a href="#top" className="to-top" aria-label="Back to top">
      <ArrowUp aria-hidden="true" />
    </a>
  );
}
