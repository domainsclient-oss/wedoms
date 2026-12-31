/** The "w" is two closed, dreaming eyes. One of them is holding the dream. */
export function Logo({ title }: { title: string }) {
  return (
    <svg
      className="logo-art"
      viewBox="0 14 535 93.5"
      role="img"
      aria-label={title}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="15"
        strokeLinejoin="round"
        d="M7.5 32.5V75a25 25 0 0 0 50 0V32.5M57.5 75a25 25 0 0 0 50 0V32.5M131.5 70H191.5A30 30 0 1 0 186.19 87.04M212.5 70a30 30 0 1 0 60 0a30 30 0 1 0 -60 0M272.5 14V107.5M296.5 70a30 30 0 1 0 60 0a30 30 0 1 0 -60 0M380.5 107.5V62a22 22 0 0 1 44 0V107.5M424.5 62a22 22 0 0 1 44 0V107.5M526.5 49A20 15 0 0 0 510.5 40H506.5a15 15 0 0 0 0 30H512.5a15 15 0 0 1 0 30H508.5A20 15 0 0 1 490.5 91"
      />
      <circle cx="82.5" cy="75" r="11" fill="var(--gold)" />
    </svg>
  );
}
