import type { SiteConfig } from "@/content/site";

export function SocialIcons({ social }: { social: SiteConfig["social"] }) {
  const items = [
    {
      href: social.youtube,
      label: "YouTube",
      svg: (
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
      ),
    },
    {
      href: social.instagram,
      label: "Instagram",
      svg: (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.5" cy="6.5" r="1.2" />
        </>
      ),
    },
    {
      href: social.twitter,
      label: "X",
      svg: <path d="M18.244 3H21l-6.52 7.45L22 21h-6.86l-4.78-6.18L4.8 21H2l6.97-7.97L2 3h6.91l4.34 5.74L18.244 3Zm-1.205 16.2h1.55L7.06 4.7H5.4l11.64 14.5Z" />,
    },
  ];

  return (
    <div className="flex items-center gap-5">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          aria-label={it.label}
          target="_blank"
          rel="noreferrer"
          className="group text-foreground/60 hover:text-primary transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="size-5 fill-current"
          >
            {it.svg}
          </svg>
        </a>
      ))}
    </div>
  );
}
