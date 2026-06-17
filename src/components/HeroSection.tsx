import FadeIn from './ui/FadeIn'
import ContactButton from './ui/ContactButton'
import { InteractiveRobotSpline } from './ui/InteractiveRobotSpline'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const ROBOT_SCENE_URL =
  'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode'

export default function HeroSection() {
  return (
    <section
      className="relative flex h-screen flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* Interactive 3D robot — anchored to the right of the text, follows the cursor */}
      <InteractiveRobotSpline
        scene={ROBOT_SCENE_URL}
        className="absolute inset-y-0 right-0 z-0 w-full md:w-3/5 lg:w-1/2"
      />

      {/* Mask the "Built with Spline" watermark (baked into the free-plan canvas) */}
      <div className="absolute bottom-0 right-0 z-10 h-14 w-48 bg-[#0C0C0C] pointer-events-none" />

      {/* Navbar — minimal, centered links with animated underline */}
      <FadeIn
        as="nav"
        y={-20}
        delay={0}
        className="relative z-30 flex items-center justify-center gap-6 sm:gap-10 md:gap-14 px-6 pt-6 md:pt-8"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="nav-link font-display text-[#D7E2EA] font-medium uppercase tracking-[0.2em] transition-opacity duration-200 hover:opacity-90 text-xs sm:text-sm md:text-base"
          >
            {link.label}
          </a>
        ))}
      </FadeIn>

      {/* Hero heading — fluid single line that scales with the viewport.
          pointer-events-none lets the robot stay interactive beneath the text. */}
      <div className="relative z-20 px-6 md:px-10 mt-8 sm:mt-10 md:mt-6 pointer-events-none">
        <FadeIn
          as="h1"
          y={40}
          delay={0.15}
          className="hero-heading font-black uppercase tracking-tight whitespace-nowrap"
          style={{ lineHeight: 0.85, fontSize: 'clamp(2.5rem, 11.5vw, 13rem)' }}
        >
          hi, i&apos;m ankush
        </FadeIn>

        {/* Prominent tagline + CTA directly under the name */}
        <div className="mt-6 sm:mt-7 md:mt-9 flex flex-col items-start gap-6 sm:gap-7">
          <FadeIn
            as="p"
            y={20}
            delay={0.35}
            className="text-[#D7E2EA] font-light leading-snug tracking-wide max-w-[18rem] sm:max-w-[28rem] md:max-w-[38rem]"
            style={{ fontSize: 'clamp(1.05rem, 2.4vw, 2rem)' }}
          >
            A senior frontend developer crafting striking, scalable web &amp; mobile
            experiences.
          </FadeIn>

          <FadeIn y={20} delay={0.5} className="pointer-events-auto">
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
