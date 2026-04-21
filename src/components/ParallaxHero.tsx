import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";
import { SocialIcons } from "@/components/SocialIcons";

interface ParallaxHeroProps {
  framesReady: boolean;
}

const SCROLL_DEPTH_VH = 300; // hero takes 4x viewport height

export function ParallaxHero({ framesReady }: ParallaxHeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFrame, setActiveFrame] = useState(0);

  useEffect(() => {
    if (!framesReady) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const scrolled = Math.min(Math.max(-rect.top, 0), total);
        const ratio = total > 0 ? scrolled / total : 0;
        const idx = Math.min(
          siteConfig.frames.total - 1,
          Math.max(0, Math.round(ratio * (siteConfig.frames.total - 1)))
        );
        setActiveFrame(idx);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [framesReady]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `${SCROLL_DEPTH_VH + 100}vh` }}
      aria-label="OpenMind Community Hero"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden rounded-b-[32px] md:rounded-b-[48px] bg-black">
        {/* Frame stack (opacity switching for max smoothness) */}
        <div className="absolute inset-0">
          {Array.from({ length: siteConfig.frames.total }).map((_, i) => (
            <img
              key={i}
              src={siteConfig.frames.baseUrl + siteConfig.frames.pattern(i)}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-100"
              style={{ opacity: i === activeFrame ? 1 : 0 }}
            />
          ))}
        </div>

        {/* Vignette overlay */}
        <div className="absolute inset-0 vignette" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/80 pointer-events-none" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 pt-6 md:pt-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-md bg-primary grid place-items-center accent-glow">
              <span className="text-primary-foreground font-black text-sm">O</span>
            </div>
            <span className="display-font text-base md:text-lg tracking-tight">
              OpenMind
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-foreground/70">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#paths" className="hover:text-primary transition-colors">Paths</a>
            <a href="#community" className="hover:text-primary transition-colors">Community</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </nav>
          <a
            href="#join"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-primary-glow transition-colors accent-glow"
          >
            Join Now
          </a>
        </div>

        {/* LEFT: Identity block */}
        <div className="absolute left-6 md:left-12 top-[18%] md:top-[22%] z-10 max-w-[640px] animate-fade-in-up">
          <p className="text-xs md:text-sm text-primary uppercase tracking-[0.32em] mb-4 md:mb-6">
            {siteConfig.introLine}
          </p>
          <h1 className="display-font leading-[0.92] text-foreground text-[14vw] sm:text-[10vw] md:text-[7.5vw] lg:text-[6.5vw]">
            <span className="block">OpenMind</span>
            <span className="block text-primary">Community</span>
          </h1>

          {/* Skill highlights */}
          <div className="mt-8 md:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5 max-w-[640px]">
            {siteConfig.skills.map((s) => (
              <div key={s.index} className="border-l border-primary/60 pl-3">
                <div className="text-primary text-[10px] tracking-[0.25em] font-semibold">
                  #{s.index}
                </div>
                <div className="mt-1 text-xs md:text-sm text-foreground/90 leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Value proposition */}
        <div className="absolute right-6 md:right-12 top-[55%] md:top-[42%] z-10 max-w-md md:max-w-lg text-right animate-fade-in-up">
          <h2 className="display-font text-2xl md:text-4xl lg:text-5xl leading-[1.05] text-foreground text-balance">
            {siteConfig.tagline}
          </h2>
          <p className="mt-4 md:mt-5 text-sm md:text-base text-foreground/75 leading-relaxed text-balance">
            {siteConfig.description}
          </p>
        </div>

        {/* Bottom: socials + scroll hint */}
        <div className="absolute bottom-6 md:bottom-10 left-0 right-0 z-10 flex flex-col items-center gap-4">
          <SocialIcons social={siteConfig.social} />
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-foreground/50">
            <span>Scroll</span>
            <span className="block w-8 h-px bg-foreground/30" />
          </div>
        </div>

        {/* Vertical theme switcher */}
        <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-10 flex-col gap-3">
          {siteConfig.themes.map((t, i) => (
            <button
              key={t.id}
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-foreground/50 hover:text-primary transition-colors"
            >
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="h-px w-6 bg-foreground/30 group-hover:w-10 group-hover:bg-primary transition-all" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
