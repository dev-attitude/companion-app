import { siteConfig } from "@/content/site";

export function Testimonials() {
  return (
    <section className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            Community Proof
          </p>
          <h2 className="display-font text-4xl md:text-6xl leading-[1.02] max-w-3xl">
            Loved by builders worldwide.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-6 hover:border-primary/40 transition-colors"
            >
              <blockquote className="text-sm md:text-base text-foreground/85 leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-auto">
                <div
                  className="size-10 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.74 0.18 55), oklch(0.4 0.05 40))",
                  }}
                />
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-primary">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
