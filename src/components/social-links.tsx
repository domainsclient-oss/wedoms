import { social, type SocialName } from "@/lib/social";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const icons: Record<SocialName, React.ReactNode> = {
  Instagram: (
    <g {...line}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </g>
  ),
  Facebook: (
    <path
      {...line}
      d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
    />
  ),
  LinkedIn: (
    <g {...line}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </g>
  ),
  X: <path {...line} d="M3 3l13.5 18H21L7.5 3zM20 3l-7 7.8M10.5 13.6L4 21" />,
};

export function SocialLinks() {
  const shown =
    process.env.NODE_ENV === "production"
      ? social.filter((s) => s.href)
      : social;
  if (shown.length === 0) return null;

  return (
    <ul className="social" aria-label="Social media">
      {shown.map(({ name, href }) => {
        const icon = (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {icons[name]}
          </svg>
        );
        return (
          <li key={name}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {icon}
                <span className="sr-only">Wedoms on {name}</span>
              </a>
            ) : (
              <span title={`Add your ${name} link in src/lib/social.ts`}>
                {icon}
                <span className="sr-only">{name} link not added yet</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
