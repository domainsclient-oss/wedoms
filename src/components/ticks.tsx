/** Small status ticks, echoing the logo: one = understood, two = delivered. */
export function Ticks({ count }: { count: 1 | 2 }) {
  return (
    <svg className="ticks" viewBox="0 0 34 20" aria-hidden="true">
      <g
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path stroke="var(--blue)" d="M3 11l6 6L23 4" />
        {count === 2 && <path stroke="var(--green)" d="M11 11l6 6L31 4" />}
      </g>
    </svg>
  );
}
