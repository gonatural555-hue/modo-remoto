type CreatorSocialLinksProps = {
  links: readonly { label: string; href: string }[];
  className?: string;
};

export default function CreatorSocialLinks({
  links,
  className = "",
}: CreatorSocialLinksProps) {
  const visible = links.filter((link) => Boolean(link.href));
  if (visible.length === 0) return null;

  return (
    <ul
      className={[
        "flex flex-wrap items-center gap-x-4 gap-y-2",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {visible.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mr-tropical-green transition-colors hover:text-mr-soft-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
