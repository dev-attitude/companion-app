import { siteConfig } from "@/content/site";
import { SocialIcons } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-md bg-primary grid place-items-center">
            <span className="text-primary-foreground font-black text-sm">F</span>
          </div>
          <span className="display-font text-base tracking-tight">
            {siteConfig.communityName}
          </span>
        </div>
        <nav className="flex flex-wrap gap-6 md:gap-8 text-xs uppercase tracking-[0.22em] text-foreground/60">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#paths" className="hover:text-primary transition-colors">Work</a>
          <a href="#join" className="hover:text-primary transition-colors">Contact</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        </nav>
        <SocialIcons social={siteConfig.social} />
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-border text-[11px] text-foreground/40 flex flex-wrap justify-between gap-3">
        <span>© {new Date().getFullYear()} {siteConfig.communityName}. All rights reserved.</span>
        <span className="uppercase tracking-[0.25em]">Designed & built by Friedrich.D</span>
      </div>
    </footer>
  );
}
