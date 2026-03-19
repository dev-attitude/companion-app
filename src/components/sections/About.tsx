import { siteConfig } from "@/content/site";

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20">
        <div className="md:col-span-5 relative">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden relative border border-border">
            <img
              src="/Friedrich.png"
              alt="Portrait of Friedrich Dikuwa"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.12 0.01 60 / 0.06), oklch(0.12 0.01 60 / 0.52) 72%, oklch(0.12 0.01 60 / 0.82))",
              }}
            />
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute inset-0 flex items-end p-8">
              <div>
                <div className="text-[10px] tracking-[0.3em] text-primary uppercase">
                  Est. 2025
                </div>
                <div className="display-font text-3xl md:text-4xl mt-2">
                  {siteConfig.communityName}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">
            About Me
          </p>
          <h2 className="display-font text-4xl md:text-6xl leading-[1.02] text-balance">
            {siteConfig.about.title}
          </h2>
          <p className="mt-6 text-base md:text-lg text-foreground/75 max-w-xl leading-relaxed">
            {siteConfig.about.body}
          </p>
          <ul className="mt-10 grid sm:grid-cols-2 gap-4">
            {siteConfig.about.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-2 size-1.5 rounded-full bg-primary shrink-0 accent-glow" />
                <span className="text-sm md:text-base text-foreground/85">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
