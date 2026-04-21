import { siteConfig } from "@/content/site";

export function Highlights() {
  return (
    <section id="community" className="relative py-28 md:py-40 px-6 md:px-12 bg-card/40">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            Student Highlights
          </p>
          <h2 className="display-font text-4xl md:text-6xl leading-[1.02] max-w-3xl">
            Real projects, shipped by the community.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.highlights.map((h, i) => (
            <div
              key={h.title}
              className="group aspect-[4/5] rounded-xl overflow-hidden relative border border-border bg-background"
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  background: `linear-gradient(${135 + i * 25}deg, oklch(0.74 0.18 55 / ${0.4 - i * 0.05}), oklch(0.14 0.005 60))`,
                }}
              />
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <span className="text-[10px] tracking-[0.25em] uppercase text-foreground/60 px-2 py-1 rounded-full border border-border w-fit bg-background/40 backdrop-blur">
                  {h.tag}
                </span>
                <h3 className="display-font text-xl md:text-2xl leading-tight">
                  {h.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
