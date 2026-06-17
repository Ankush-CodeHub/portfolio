import { Mail, Phone, Linkedin, Github, Download } from 'lucide-react'
import FadeIn from './ui/FadeIn'
import ContactButton from './ui/ContactButton'

// Place the PDF in /public with this exact name (see public/README.md)
const RESUME_URL = '/Ankush_Ray_Resume.pdf'

const CONTACTS = [
  {
    icon: Mail,
    label: 'ankusharyan4@gmail.com',
    href: 'mailto:ankusharyan4@gmail.com',
  },
  { icon: Phone, label: '+91 9932291588', href: 'tel:+919932291588' },
  {
    icon: Linkedin,
    label: 'linkedin.com/in/ankush-ray-296594126',
    href: 'https://www.linkedin.com/in/ankush-ray-296594126',
  },
  {
    icon: Github,
    label: 'github.com/Ankush-CodeHub',
    href: 'https://github.com/Ankush-CodeHub',
  },
]

export default function ContactSection() {
  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-32 sm:pt-40 md:pt-48 pb-20 sm:pb-24 md:pb-28 border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-10 sm:gap-12">
        <FadeIn
          as="h2"
          y={40}
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)' }}
        >
          Let&apos;s talk
        </FadeIn>

        <FadeIn
          as="p"
          delay={0.1}
          className="text-[#D7E2EA] font-light uppercase tracking-wide text-center max-w-[480px]"
          style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.15rem)' }}
        >
          Open to senior frontend, React, Angular & Flutter roles across the UAE / GCC.
          Let&apos;s build something incredible together.
        </FadeIn>

        <FadeIn
          delay={0.2}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5"
        >
          <ContactButton />
          <a
            href={RESUME_URL}
            download
            className="glass glass-interactive inline-flex items-center gap-2 rounded-full font-medium uppercase tracking-widest text-[#D7E2EA] hover:-translate-y-0.5 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
          >
            <Download size={18} strokeWidth={2} />
            Download Resume
          </a>
        </FadeIn>

        <FadeIn
          delay={0.3}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mt-4"
        >
          {CONTACTS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-2 text-[#D7E2EA] font-light text-sm sm:text-base transition-opacity duration-200 hover:opacity-70"
            >
              <Icon size={18} strokeWidth={1.5} />
              <span>{label}</span>
            </a>
          ))}
        </FadeIn>

        <p className="text-[#D7E2EA]/40 text-xs sm:text-sm mt-6">
          © {2026} Ankush Ray · Senior Frontend Developer
        </p>
      </div>
    </footer>
  )
}
