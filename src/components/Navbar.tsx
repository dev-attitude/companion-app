import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
      <nav
        className={`flex items-center justify-between gap-6 rounded-full border border-white/15 bg-background/70 backdrop-blur-xl backdrop-saturate-150 px-4 md:px-6 py-2.5 md:py-3 shadow-elegant transition-all duration-300 ${
          scrolled ? "bg-background/80" : "bg-background/60"
        }`}
      >
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <div className="size-8 rounded-md bg-primary grid place-items-center accent-glow">
            <span className="text-primary-foreground font-black text-sm">F</span>
          </div>
          <span className="display-font text-base md:text-lg tracking-tight">
            Friedrich Dikuwa
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-foreground/70">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#paths" className="hover:text-primary transition-colors">Work</a>
          <a href="#community" className="hover:text-primary transition-colors">Projects</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
        </div>

        <a
          href="#join"
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-primary-glow transition-colors accent-glow shrink-0"
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}
