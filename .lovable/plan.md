## Convert OpenMind Community → Personal Portfolio

Keep every section, layout, component, and structure exactly as-is. Only swap copy in `src/content/site.ts` and minor label tweaks in nav/footer to reframe the site as a personal portfolio.

### facts

- Owner name **"Friedrich Dikuwa"**
- Role: **Independent Designer, App and & Web Developer**.
- Single-page structure preserved (hash anchors, nav, hero, sections all unchanged).

### 1. `src/content/site.ts` — content rewrite


| Field                                                                                        | New value                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `communityName`                                                                              | `"Friedrich Dikuwa"`                                                                                                                                                                                 |
| `introLine`                                                                                  | `"Hey, I'm"`                                                                                                                                                                                         |
| `tagline`                                                                                    | `"Designing & Building Cinematic Web Experiences."`                                                                                                                                                  |
| `description`                                                                                | `"Independent designer, Mobile Apps and web developer crafting scroll-driven websites, internal tools, and full-stack apps for ambitious brands."`                                                   |
| `skills`                                                                                     | `01 Web Design` · `02 Parallax & Motion` · `03 Web Apps` · `04 Internal Tools`                                                                                                                       |
| `themes` (left rail)                                                                         | `Selected Work` · `Case Studies` · `Motion Reel` · `Experiments` · `About Me`                                                                                                                        |
| `about.title`                                                                                | `"Crafting digital products at the intersection of design and AI."`                                                                                                                                  |
| `about.body`                                                                                 | Short bio: 5+ years shipping interfaces, now blending AI tooling with cinematic design for clients worldwide.                                                                                        |
| `about.bullets`                                                                              | `Cinematic scroll-driven websites` · `full-stack apps` · `Internal tools & dashboards` · `Brand motion & micro-interactions`                                                                         |
| `paths` → rename concept to **Services** (data key stays `paths` to avoid structural change) | `Website Design` · `Web App Development` · `Internal Tools & Dashboards` · `Motion & Interaction Design` · `AI Integration` · `Creative Direction` — each with a 1-line service description          |
| `highlights`                                                                                 | Reframed as **Selected Projects**: 4 project entries with client/tag + project title (e.g. `Studio Nord — Brand Site`, `Helix Labs — AI Dashboard`, `Forma — Product Launch`, `Atlas — Motion Reel`) |
| `testimonials`                                                                               | 4 client quotes (Designer/Founder/CTO/Producer roles) praising delivery, craft, and AI workflow                                                                                                      |
| `faq`                                                                                        | `What services do you offer?` · `What's your process?` · `Do you work with startups?` · `How do we get started?`                                                                                     |
| `finalCta.title`                                                                             | `"Have a project in mind? Let's build something memorable."`                                                                                                                                         |
| `finalCta.primary`                                                                           | `{ label: "Start a Project", href: "#join" }`                                                                                                                                                        |
| `finalCta.secondary`                                                                         | `{ label: "View Selected Work", href: "#community" }`                                                                                                                                                |


### 2. `src/components/Navbar.tsx` — label tweaks only

- Logo letter `O` → `F` (initial of owner name)
- Brand text `OpenMind` → `Friedrich Dikuwa`
- Nav links: `About` · `Work` (was Paths) · `Projects` (was Community) · `FAQ`
- CTA button: `Join Now` → `Get in Touch`

### 3. `src/components/sections/Footer.tsx` — label tweaks only

- Logo `O` → `F`; brand text uses `siteConfig.communityName`
- Nav: `About` · `Work` · `Contact` · `Terms` · `Privacy`
- Tagline: `Built with Pation` → `Designed & built by Friedrich.D`

### 4. Section header copy (in-component strings)

Tiny label edits inside each section component — no structural change:

- `About.tsx`: eyebrow `About OpenMind` → `About Me`; card label `OpenMind` → owner name; `Est. 2025` kept.
- `Paths.tsx`: eyebrow `Featured Learning Paths` → `Services`; H2 `Pick your path. Ship in weeks.` → `What I do.`; sub-copy → "End-to-end design and development for brands that want to stand out."; chip `PATH /` → `SERVICE /`.
- `Highlights.tsx`: eyebrow `Student Highlights` → `Selected Work`; H2 → `Recent projects, shipped.`
- `Testimonials.tsx`: eyebrow `Community Proof` → `Kind Words`; H2 → `Trusted by founders & teams.`
- `Faq.tsx`: H2 unchanged (`Questions, answered.`).
- `FinalCta.tsx`: eyebrow `Ready when you are` kept (fits portfolio tone).

### What is NOT changing

- File structure, component tree, route, parallax hero, frame sequence, accent color (orange), dark theme, animations, layouts, grid systems, loader.

### Files touched

1. `src/content/site.ts` (full rewrite of values, same shape)
2. `src/components/Navbar.tsx` (5 strings)
3. `src/components/sections/Footer.tsx` (3 strings)
4. `src/components/sections/About.tsx` (2 strings)
5. `src/components/sections/Paths.tsx` (4 strings)
6. `src/components/sections/Highlights.tsx` (2 strings)
7. `src/components/sections/Testimonials.tsx` (2 strings)

After approval I'll apply all edits in a single pass. If you want a different owner name/role before I start, just tell me and I'll swap it in.