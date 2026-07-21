import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header className="site-header sticky top-0 z-[300] border-b border-[var(--color-border-on-dark)] bg-[var(--color-paper)] px-6 py-5 sm:px-8 md:px-10">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#"
            className="display-heading min-w-0 truncate text-sm font-bold uppercase tracking-widest text-[var(--color-display)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)] sm:max-w-none sm:text-base md:text-lg"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 sm:flex sm:gap-6 md:gap-8 lg:gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link text-xs sm:text-sm md:text-base lg:text-lg"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="menu-btn sm:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden size={22} strokeWidth={1.75} /> : <Menu aria-hidden size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-nav-overlay fixed inset-0 z-[301] flex flex-col bg-[var(--color-paper)] sm:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="display-heading text-sm font-bold uppercase tracking-widest text-[var(--color-display)]">
                Menu
              </span>
              <button
                type="button"
                className="menu-btn"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <X aria-hidden size={22} strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-6 px-6 pb-16">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.25,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
