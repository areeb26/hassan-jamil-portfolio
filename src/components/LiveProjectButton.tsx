interface LiveProjectButtonProps {
  href?: string
  label?: string
  className?: string
}

export default function LiveProjectButton({
  href = '#',
  label = 'Case Study',
  className = '',
}: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      className={`btn-ghost shrink-0 px-8 py-3 text-sm sm:px-10 sm:py-3.5 sm:text-base ${className}`}
    >
      {label}
    </a>
  )
}
