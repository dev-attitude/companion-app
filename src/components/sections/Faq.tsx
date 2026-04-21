import { useState } from "react";
import { siteConfig } from "@/content/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-28 md:py-40 px-6 md:px-12 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            FAQ
          </p>
          <h2 className="display-font text-4xl md:text-5xl leading-[1.05]">
            Questions, answered.
          </h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {siteConfig.faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <button
                key={item.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left py-6 md:py-7 px-2 group"
              >
                <div className="flex items-center justify-between gap-6">
                  <span className="display-font text-lg md:text-2xl">{item.q}</span>
                  <span
                    className={`size-9 rounded-full border border-border grid place-items-center shrink-0 transition-all ${
                      isOpen ? "bg-primary text-primary-foreground border-primary rotate-45" : "group-hover:border-primary"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </div>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm md:text-base text-foreground/70 max-w-2xl leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
