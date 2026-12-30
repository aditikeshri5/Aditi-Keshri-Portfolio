import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { person } from '../data/portfolio'
import { navItems } from './Navbar'
import { SocialLinks } from './ui'

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export default function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-display text-xl font-semibold">{person.name}</p>
            <p className="mt-2 text-sm text-mist">{person.tagline}</p>
          </div>
          <SocialLinks />
        </div>
        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist">
            {navItems.map((n) => <li key={n}><Link className="hover:text-white" to={`/#${n.toLowerCase()}`} state={{ t: Date.now() }}>{n}</Link></li>)}
          </ul>
        </nav>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-mist">
          <p>© {new Date().getFullYear()} {person.name}</p>
          <button onClick={toTop} className="cursor-pointer hover:text-white">Back to top ↑</button>
        </div>
      </div>
      {show && (
        <button onClick={toTop} aria-label="Back to top" className="fixed right-4 bottom-4 z-30 grid size-11 cursor-pointer place-items-center rounded-lg border border-line bg-panel/90 backdrop-blur hover:border-violet">
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  )
}
