/** Benefits as a loose pile of differently shaped cards. */
export function Benefits() {
  return (
    <section className="gains" aria-labelledby="gains-title">
      <h2 id="gains-title">What you keep after we leave</h2>
      <ul className="pile">
        <li className="gain gain-own">
          <h3>The keys</h3>
          <p>
            Code, domain and accounts are in your name. You are free to take
            them anywhere.
          </p>
        </li>
        <li className="gain gain-fast">
          <h3>Speed</h3>
          <p>Pages that open quickly, even on a weak signal.</p>
        </li>
        <li className="gain gain-calm">
          <h3>Quiet nights</h3>
          <p>
            Secure defaults, sensible backups and updates that are easy to
            apply.
          </p>
        </li>
        <li className="gain gain-all">
          <h3>Every customer</h3>
          <p>
            Built to work by keyboard, by screen reader and in bright sunlight.
          </p>
        </li>
        <li className="gain gain-grow">
          <h3>Room to grow</h3>
          <p>
            Tidy, documented code, so the next feature is an addition and not a
            rebuild.
          </p>
        </li>
      </ul>
    </section>
  );
}
