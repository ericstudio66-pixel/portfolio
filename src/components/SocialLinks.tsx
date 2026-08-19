export function SocialLinks({
  links,
  className = "",
}: {
  links: { platform: string; url: string }[];
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-5 ${className}`}>
      {links.map((link) => (
        <li key={link.platform}>
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer noopener"
            className="text-[0.85rem] uppercase tracking-[0.06em] text-text-muted hover:text-navy"
          >
            {link.platform}
          </a>
        </li>
      ))}
    </ul>
  );
}
