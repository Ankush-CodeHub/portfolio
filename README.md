# Ankush Ray — 3D Interactive Portfolio

An interactive, scroll-driven personal portfolio for **Ankush Ray**, Senior Frontend
Developer (React · Angular · Flutter · TypeScript). Features an interactive 3D robot in
the hero, frosted-glass UI, and scroll-driven animations — built with the same modern
stack the portfolio showcases.

## Tech Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** for styling (with custom glassmorphism utilities)
- **Framer Motion** for scroll & reveal animations
- **@splinetool/react-spline** for the interactive 3D robot
- **Lucide React** for icons
- Fonts: **Kanit** (headings & body) + **Space Grotesk** (navbar links & Contact CTA)

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Structure

```
public/
  Ankush_Ray_Resume.pdf   # résumé served at /Ankush_Ray_Resume.pdf (add this file)
src/
  App.tsx                 # composes all sections
  index.css               # global reset, dark theme, .hero-heading gradient,
                          # .glass* utilities, .nav-link underline, .font-display
  components/
    HeroSection.tsx       # centered navbar + fluid name + tagline + 3D Spline robot
    AboutSection.tsx      # char-by-char scroll reveal + 3D corner art
    ExpertiseSection.tsx  # 5 areas of expertise (white section)
    ProjectsSection.tsx   # sticky-stacking project cards (bullet points)
    ContactSection.tsx    # contact footer (email/phone/socials + Download Resume)
    ui/
      InteractiveRobotSpline.tsx  # lazy-loaded Spline 3D robot (Suspense)
      FadeIn.tsx                  # scroll-triggered fade/slide wrapper
      AnimatedText.tsx            # character-by-character scroll reveal
      ContactButton.tsx           # primary frosted-glass pill (Space Grotesk)
      LiveProjectButton.tsx       # secondary frosted-glass pill
      Magnet.tsx                  # magnetic hover effect (currently unused)
  data/
    expertise.ts          # expertise items
    projects.ts           # project data (title, tech, bullet points, optional liveUrl)
```

## Design Notes

- **Dark theme** `#0C0C0C` with accent `#D7E2EA`.
- **Glassmorphism** buttons via `.glass` / `.glass-primary` / `.glass-interactive`
  utilities in `index.css` (backdrop blur, translucent fill, hairline border).
- **Hero heading** scales fluidly on one line via CSS `clamp()` (no JS measuring).
- **Projects** render as bullet-point cards; the "Live Project" button only shows when a
  project has a `liveUrl` in `src/data/projects.ts`.
- **Download Resume** button in the contact footer links to `RESUME_URL` (`/Ankush_Ray_Resume.pdf`).

## Replace Before Launch (placeholders)

The site uses external demo assets so it looks complete out of the box. Swap these for
your own (ideally moved into `public/`):

- **Résumé PDF** — add your file at `public/Ankush_Ray_Resume.pdf` so the **Download
  Resume** button works (or change `RESUME_URL` in `src/components/ContactSection.tsx`).
- **3D robot scene** — `ROBOT_SCENE_URL` in `src/components/HeroSection.tsx`. The current
  scene shows a free-plan **"Built with Spline" watermark**, which is masked by a small
  patch in the hero. Removing it cleanly requires a paid Spline plan + re-export.
- **About 3D corner art** — image URLs in `src/components/AboutSection.tsx`
  (figma.site placeholders).
- **Project links** — `liveUrl` in `src/data/projects.ts` (e.g. the Google Play link for
  the Flutter app, and the Atlas/React placeholders currently set to `#`).

> Note: placeholder assets load from third-party hosts (spline.design, figma.site) and may
> break if those hosts change — replacing them with local assets is recommended.
