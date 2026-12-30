import { Ticks } from "@/components/ticks";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  // Placeholders are for designing with. Visitors only ever see real quotes.
  const shown =
    process.env.NODE_ENV === "production"
      ? testimonials.filter((t) => !t.placeholder)
      : testimonials;
  if (shown.length === 0) return null;

  return (
    <section className="words" aria-labelledby="words-title">
      <h2 id="words-title">
        <span>Message</span> <span>received</span>
      </h2>
      <div className="bubbles">
        {shown.map((t, i) => (
          <figure key={i} className="bubble">
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span>
                <b>{t.name}</b>
                {t.role}
              </span>
              <Ticks count={2} />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
