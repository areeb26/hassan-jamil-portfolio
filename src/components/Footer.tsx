import { PROFILE } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-on-dark)] px-6 py-10 text-center sm:px-8 md:px-10">
      <p className="text-sm font-light uppercase tracking-widest text-[var(--color-muted-subtle)]">
        {PROFILE.name} · Network Security Engineer · {PROFILE.location}
      </p>
      <a
        href={PROFILE.phoneHref}
        className="nav-link mt-3 inline-block text-sm"
      >
        {PROFILE.phone}
      </a>
    </footer>
  )
}
