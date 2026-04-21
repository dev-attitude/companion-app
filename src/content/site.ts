// ⚙️ EDIT THIS FILE TO CHANGE ALL SITE CONTENT
// Community name, tagline, intro, accent color, themes, sections, etc.

export const siteConfig = {
  // Identity
  communityName: "OpenMind Community",
  introLine: "Hey, welcome to the",
  tagline: "Build Stunning Websites & AI Apps Faster With AI.",
  description:
    "Learn how to combine design, automation, and AI to create modern, scroll-animated websites, internal tools, and full AI-driven products. No coding experience required.",

  // Theme
  accent: "orange" as const,

  // Hero skill highlights
  skills: [
    { index: "01", label: "AI Website Building" },
    { index: "02", label: "Animated Parallax" },
    { index: "03", label: "AI-Assisted Web Apps" },
    { index: "04", label: "Internal Tools Automation" },
  ],

  // Parallax WebP frame sequence
  frames: {
    baseUrl:
      "https://nxnlepulprdfuddchwss.supabase.co/storage/v1/object/public/webp%20sequence/",
    pattern: (i: number) =>
      `frame_${String(i).padStart(3, "0")}_delay-0.041s.webp`,
    total: 192,
  },

  // Vertical learning theme switcher (changes accent + label, demo)
  themes: [
    { id: "websites", label: "Building Animated Websites" },
    { id: "tools", label: "AI-Powered Internal Tools" },
    { id: "apps", label: "AI-Assisted Web Apps" },
    { id: "motion", label: "Motion Graphics for Web" },
    { id: "vibecoding", label: "Complete Beginner Vibecoding Path" },
  ],

  // Social
  social: {
    youtube: "#",
    instagram: "#",
    twitter: "#",
  },

  // About section
  about: {
    title: "Shaping the Future of AI-Powered Creation",
    body:
      "OpenMind is a global community where designers, founders, hobbyists and curious beginners learn to ship beautiful AI-powered products — no traditional coding required.",
    bullets: [
      "Cinematic scroll-driven website design",
      "AI-assisted full-stack web apps",
      "Internal tool automation with AI",
      "Vibecoding workflow for absolute beginners",
    ],
  },

  // Featured Learning Paths
  paths: [
    {
      title: "Animated Websites",
      desc: "Master scroll-controlled WebP sequences and cinematic motion.",
    },
    {
      title: "AI Website Builders",
      desc: "Use Lovable, Firebase Studio and Opal to ship in hours.",
    },
    {
      title: "Internal AI Tools",
      desc: "Automate workflows with AI-powered dashboards and agents.",
    },
    {
      title: "AI App Development",
      desc: "Design and ship full-stack apps backed by modern AI APIs.",
    },
    {
      title: "Vibecoding for Hobbyists",
      desc: "A relaxed, creative path to building real products with AI.",
    },
    {
      title: "Motion Graphics for Web",
      desc: "Bring brands to life with purposeful, performant motion.",
    },
  ],

  // Highlights
  highlights: [
    { tag: "Google AI Studio", title: "Cinematic Portfolio" },
    { tag: "Firebase Studio", title: "AI Internal Dashboard" },
    { tag: "Opal", title: "Storyteller Microsite" },
    { tag: "Motion", title: "Brand Motion Reel" },
  ],

  // Testimonials
  testimonials: [
    {
      name: "Maya Lin",
      role: "Designer",
      quote:
        "I built a scroll-animated portfolio in a weekend. The community is unreal.",
    },
    {
      name: "David Okafor",
      role: "Founder",
      quote:
        "We replaced three SaaS tools with internal AI dashboards built here.",
    },
    {
      name: "Sara Beltran",
      role: "Hobbyist",
      quote:
        "Zero coding background. Now I ship sites that look like agency work.",
    },
    {
      name: "Ren Tanaka",
      role: "Developer",
      quote: "The vibecoding workflow completely changed how I prototype.",
    },
  ],

  // FAQ
  faq: [
    {
      q: "Do I need coding skills?",
      a: "No. OpenMind is built around AI-assisted vibecoding — anyone can ship real products from day one.",
    },
    {
      q: "What tools will I learn?",
      a: "Lovable, Firebase Studio, Google AI Studio, Opal, and modern motion + design tools.",
    },
    {
      q: "What is vibecoding?",
      a: "A relaxed, conversation-driven way of building software where AI writes the code while you direct the vision.",
    },
    {
      q: "Can complete beginners join?",
      a: "Absolutely. Most of our community started with zero technical background.",
    },
  ],

  // Final CTA
  finalCta: {
    title: "Start Building Beautiful AI Websites Today",
    primary: { label: "Join OpenMind Community", href: "#" },
    secondary: { label: "Explore Courses", href: "#" },
  },
};

export type SiteConfig = typeof siteConfig;
