/** Three promises, each told by an oversized number with its own look. */
export function Features() {
  return (
    <section className="feats" aria-label="How our work is different">
      <article className="feat feat-zero">
        <p className="feat-num" aria-hidden="true">
          0
        </p>
        <div className="feat-text">
          <h3>Zero templates</h3>
          <p>
            Every layout starts from an empty page and your business. If a
            competitor could swap in their logo and use it, we start again.
          </p>
        </div>
      </article>

      <article className="feat feat-one">
        <div className="feat-text">
          <h3>One team, start to finish</h3>
          <p>
            The people who draw your screens sit with the people who build them.
            You explain things once.
          </p>
        </div>
        <div className="feat-pillar" aria-hidden="true">
          <p className="feat-num">1</p>
          <ul>
            <li>Idea</li>
            <li>Design</li>
            <li>Code</li>
            <li>Launch</li>
          </ul>
        </div>
      </article>

      <article className="feat feat-hundred">
        <p className="feat-num" aria-hidden="true">
          <span>1</span>
          <span className="hoop" />
          <span className="hoop" />
        </p>
        <div className="feat-text">
          <h3>One hundred, on our own site first</h3>
          <p>
            This page scores 100 out of 100 for accessibility in Google’s
            Lighthouse test. We aim for the same on yours.
          </p>
        </div>
      </article>
    </section>
  );
}
