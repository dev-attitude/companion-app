import { siteConfig } from "@/content/site";

export function Paths() {
  return (
    <section id="paths" className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
              Featured Learning Paths
            </p>
            <h2 className="display-font text-4xl md:text-6xl leading-[1.02] max-w-2xl">
              Pick your path. Ship in weeks.
            </h2>
          </div>
          <p className="text-sm text-foreground/60 max-w-sm">
            Each path is a curated curriculum of projects, lessons, and
            community challenges built around real AI tooling.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {siteConfig.paths.map((p, i) => (
            <article
              key={p.title}
              className="group relative bg-background p-8 md:p-10 min-h-[280px] flex flex-col justify-between transition-colors hover:bg-card"
            >
              <div className="flex items-start justify-between">
                <span className="text-primary text-xs font-semibold tracking-[0.25em]">
                  PATH / {String(i + 1).padStart(2, "0")}
                </span>
                <span className="size-8 rounded-full border border-border grid place-items-center group-hover:border-primary group-hover:text-primary transition-colors">
                  <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="display-font text-2xl md:text-3xl mt-10 leading-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
