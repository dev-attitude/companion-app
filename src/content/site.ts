// ⚙️ EDIT THIS FILE TO CHANGE ALL SITE CONTENT
// Owner name, tagline, intro, accent color, services, projects, etc.

export const siteConfig = {
  // Identity
  communityName: "Friedrich Dikuwa",
  introLine: "Hey, I'm",
  tagline: "Designing & Building Cinematic Web Experiences.",
  description:
    "Independent designer, Mobile Apps and web developer crafting scroll-driven websites, internal tools, and full-stack apps for ambitious brands.",

  // Theme
  accent: "orange" as const,

  // Hero skill highlights
  skills: [
    { index: "01", label: "Web Design" },
    { index: "02", label: "Parallax & Motion" },
    { index: "03", label: "Web Apps" },
    { index: "04", label: "Internal Tools" },
  ],

  // Parallax WebP frame sequence
  frames: {
    baseUrl:
      "https://nxnlepulprdfuddchwss.supabase.co/storage/v1/object/public/webp%20sequence/",
    pattern: (i: number) =>
      `frame_${String(i).padStart(3, "0")}_delay-0.041s.webp`,
    total: 192,
  },

  // Vertical theme switcher (left rail)
  themes: [
    { id: "selected", label: "Selected Work" },
    { id: "case", label: "Case Studies" },
    { id: "motion", label: "Motion Reel" },
    { id: "experiments", label: "Experiments" },
    { id: "about", label: "About Me" },
  ],

  // Social
  social: {
    youtube: "https://www.youtube.com/@growthcodinghub",
    instagram: "https://www.instagram.com/__friedrich.sr/",
    twitter: "https://x.com/hackeh_1",
  },

  // About section
  about: {
    title: "Crafting digital products at the intersection of design and AI.",
    body:
      "5+ years shipping interfaces for startups and studios — now blending AI tooling with cinematic design to build scroll-driven sites, internal tools, and full-stack apps for clients worldwide.",
    bullets: [
      "Cinematic scroll-driven websites",
      "Full-stack apps",
      "Internal tools & dashboards",
      "Brand motion & micro-interactions",
    ],
  },

  // Services (data key kept as `paths` to preserve structure)
  paths: [
    {
      title: "Website Design",
      desc: "Brand-led, conversion-focused websites with a cinematic edge.",
    },
    {
      title: "Web App Development",
      desc: "Full-stack products built with modern frameworks and AI tooling.",
    },
    {
      title: "Internal Tools & Dashboards",
      desc: "Custom dashboards and automations that replace bloated SaaS.",
    },
    {
      title: "Motion & Interaction Design",
      desc: "Purposeful, performant motion that brings interfaces to life.",
    },
    {
      title: "AI Integration",
      desc: "Embed AI features — chat, search, automation — into real products.",
    },
    {
      title: "Creative Direction",
      desc: "End-to-end art direction for digital launches and brand systems.",
    },
  ],

  // Selected Projects
  highlights: [
    { tag: "Studio Nord", title: "Brand Site" },
    { tag: "Helix Labs", title: "AI Dashboard" },
    { tag: "Forma", title: "Product Launch" },
    { tag: "Atlas", title: "Motion Reel" },
  ],

  // Testimonials
  testimonials: [
    {
      name: "Maya Lin",
      role: "Designer",
      quote:
        "Friedrich turned our rough vision into a site that feels like a film. Every detail considered.",
    },
    {
      name: "David Okafor",
      role: "Founder",
      quote:
        "He shipped our MVP in three weeks. The AI workflow he uses is genuinely next-level.",
    },
    {
      name: "Sara Beltran",
      role: "CTO",
      quote:
        "Our internal dashboard is faster and cleaner than the SaaS we replaced. Worth every cent.",
    },
    {
      name: "Ren Tanaka",
      role: "Producer",
      quote: "Calm, fast, and obsessive about craft. Easiest collaborator I've worked with this year.",
    },
  ],

  // FAQ
  faq: [
    {
      q: "What services do you offer?",
      a: "Website design, full-stack web apps, internal tools, motion design, AI integration, and creative direction.",
    },
    {
      q: "What's your process?",
      a: "Discovery, rapid prototyping with AI tooling, design + build in tight loops, then a polished launch with handoff.",
    },
    {
      q: "Do you work with startups?",
      a: "Yes — most of my clients are early-stage founders and small teams who need to ship fast without sacrificing craft.",
    },
    {
      q: "How do we get started?",
      a: "Send a short brief through the contact button. I'll reply within 48 hours with next steps and availability.",
    },
  ],

  // Final CTA
  finalCta: {
    title: "Have a project in mind? Let's build something memorable.",
    primary: { label: "Start a Project", href: "#join" },
    secondary: { label: "View Selected Work", href: "#community" },
  },
};

export type SiteConfig = typeof siteConfig;
