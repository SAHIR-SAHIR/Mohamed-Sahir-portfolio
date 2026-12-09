import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { primaryBtn, scrollToSection } from './ui'

const useActiveSection = () => {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

const Navbar = () => {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-lg focus:bg-(--pf-accent) focus:px-4 focus:py-2 focus:font-bold focus:text-(--pf-on-accent)"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
          scrolled || open
            ? 'border-(--pf-border) bg-(--pf-nav-bg) backdrop-blur-md shadow-lg shadow-black/20'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <button
            onClick={() => go('home')}
            className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-(--pf-border) bg-(--pf-bg-alt)">
              <img src="/my_logo.png" alt="" className="h-full w-full object-contain" />
            </span>
            <span className="text-sm font-semibold text-(--pf-text)">{profile.name}</span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => go(id)}
                  aria-current={active === id ? 'page' : undefined}
                  className={`relative cursor-pointer px-3 py-2 text-sm font-medium transition-colors hover:text-(--pf-text) ${
                    active === id ? 'text-(--pf-text)' : 'text-(--pf-muted)'
                  }`}
                >
                  {label}
                  {active === id && !reduce && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-(--pf-accent)"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {active === id && reduce && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-(--pf-accent)" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => go('contact')}
            className={`${primaryBtn} hidden! py-2! lg:inline-flex!`}
          >
            Let's Connect
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="cursor-pointer rounded-lg p-2 text-(--pf-text) transition-colors hover:text-(--pf-accent) lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border-t border-(--pf-border) bg-(--pf-bg) px-4 py-3 lg:hidden"
            >
              {navLinks.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  aria-current={active === id ? 'page' : undefined}
                  className={`block w-full cursor-pointer rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors ${
                    active === id
                      ? 'bg-(--pf-bg-alt) text-(--pf-accent)'
                      : 'text-(--pf-muted) hover:text-(--pf-text)'
                  }`}
                >
                  {label}
                </button>
              ))}
              <button onClick={() => go('contact')} className={`${primaryBtn} mt-2 w-full`}>
                Let's Connect
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

export default Navbar