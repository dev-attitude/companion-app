import { siteConfig } from "@/content/site";

export function FinalCta() {
  return (
    <section id="join" className="relative py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-radial)" }}
      />
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-6">
          Ready when you are
        </p>
        <h2 className="display-font text-5xl md:text-7xl lg:text-8xl leading-[0.98] text-balance">
          {siteConfig.finalCta.title}
        </h2>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={siteConfig.finalCta.primary.href}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-primary-glow transition-colors accent-glow"
          >
            {siteConfig.finalCta.primary.label}
            <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a
            href={siteConfig.finalCta.secondary.href}
            className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
          >
            {siteConfig.finalCta.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
