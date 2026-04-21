import { createFileRoute } from "@tanstack/react-router";
import { siteConfig } from "@/content/site";
import { useFrameSequence } from "@/hooks/useFrameSequence";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { ParallaxHero } from "@/components/ParallaxHero";
import { About } from "@/components/sections/About";
import { Paths } from "@/components/sections/Paths";
import { Highlights } from "@/components/sections/Highlights";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "OpenMind Community — Build Stunning AI Websites & Apps" },
      {
        name: "description",
        content:
          "OpenMind is a community for beginners, hobbyists and pros learning to build cinematic websites, AI-powered web apps and internal tools — no coding required.",
      },
      { property: "og:title", content: "OpenMind Community" },
      {
        property: "og:description",
        content:
          "Learn to build cinematic AI-powered websites, web apps and internal tools — no coding required.",
      },
    ],
  }),
});

function Index() {
  const { progress, done } = useFrameSequence(
    siteConfig.frames.baseUrl,
    siteConfig.frames.total,
    siteConfig.frames.pattern
  );

  return (
    <main className="relative bg-background text-foreground">
      <Loader progress={progress} done={done} />
      <Navbar />
      <ParallaxHero framesReady={done} />
      <About />
      <Paths />
      <Highlights />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
