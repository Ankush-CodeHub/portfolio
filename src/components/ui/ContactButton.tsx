interface ContactButtonProps {
  href?: string
  label?: string
  className?: string
}

/**
 * Primary glass (frosted) pill CTA. Defaults to opening the user's email client.
 */
export default function ContactButton({
  href = 'mailto:ankusharyan4@gmail.com',
  label = 'Contact Me',
  className = '',
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`font-display glass-primary glass-interactive inline-block rounded-full font-medium uppercase tracking-widest text-white hover:-translate-y-0.5 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ${className}`}
    >
      {label}
    </a>
  )
}
