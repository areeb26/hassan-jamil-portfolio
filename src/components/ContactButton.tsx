import { PROFILE } from '../data/portfolio'

interface ContactButtonProps {
  className?: string
}

export default function ContactButton({ className = '' }: ContactButtonProps) {
  return (
    <a
      href={PROFILE.phoneHref}
      className={`btn-primary px-8 py-3 text-xs sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
    >
      Contact Me
    </a>
  )
}
