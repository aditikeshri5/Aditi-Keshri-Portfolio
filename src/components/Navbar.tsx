import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { person } from '../data/portfolio'
import { ResumeButton } from './ui'

export const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact']

/** Sections without their own nav item light up the closest one. */
const owner: Record<string, string> = {
  home: 'home', about: 'about', skills: 'skills', projects: 'projects', internship: 'projects',
  experience: 'experience', leadership: 'experience', achievements: 'achievements', education: 'achievements', contact: 'contact',
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      if (pathname !== '/') return setActive('projects')
      let current = 'home'
      for (const id of Object.keys(owner)) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(owner[current])
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const links = (mobile: boolean) =>
    navItems.map((label) => {
      const id = label.toLowerCase()
      const on = active === id
      return (
        <li key={id}>
          <Link
            to={{ pathname: '/', hash: id }}
            state={{ t: Date.now() }}
            onClick={() => setOpen(false)}
            aria-current={on ? 'location' : undefined}
            className={`relative block transition-colors hover:text-white ${mobile ? 'py-3 text-lg' : 'px-3 py-2 text-sm'} ${on ? 'text-white' : 'text-mist'}`}
          >
            {label}
            {on && !mobile && (
              <motion.span layoutId="nav-indicator" className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-linear-to-r from-violet to-azure" />
            )}
          </Link>
        </li>
      )
    })

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition ${scrolled || open ? 'border-line bg-ink/80 backdrop-blur-md' : 'border-transparent'}`}>
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Link to="/#home" state={{ t: 1 }} className="font-display text-lg font-semibold whitespace-nowrap">{person.name}</Link>
        <ul className="hidden items-center lg:flex">{links(false)}</ul>
        <ResumeButton className="btn btn-ghost !hidden !min-h-9 !px-3 lg:!inline-flex" label="Resume" />
        <button className="grid size-11 place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden lg:hidden">
            <div className="wrap max-h-[calc(100svh-4rem)] overflow-y-auto pb-6">
              <ul>{links(true)}</ul>
              <ResumeButton className="btn btn-primary mt-3 w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
