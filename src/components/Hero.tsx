import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { person } from '../data/portfolio'
import { findImage, ResumeButton, SocialLinks } from './ui'

function Portrait() {
  const src = findImage(person.photo)
  const corner = 'absolute size-7 border-violet'
  return (
    <div className="group relative mx-auto w-full max-w-[22rem] lg:max-w-[25rem]">
      <div aria-hidden className="absolute -top-10 -left-10 size-56 rounded-full bg-violet/30 blur-3xl transition group-hover:bg-violet/45" />
      <div aria-hidden className="absolute -right-10 -bottom-10 size-56 rounded-full bg-azure/25 blur-3xl transition group-hover:bg-azure/40" />
      <span aria-hidden className={`${corner} -top-3 -left-3 border-t-2 border-l-2`} />
      <span aria-hidden className={`${corner} -top-3 -right-3 border-t-2 border-r-2 !border-azure`} />
      <span aria-hidden className={`${corner} -bottom-3 -left-3 border-b-2 border-l-2 !border-azure`} />
      <span aria-hidden className={`${corner} -right-3 -bottom-3 border-r-2 border-b-2`} />
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-linear-to-b from-[#171a27] to-panel">
        {src ? (
          <img src={src} alt={`Portrait of ${person.name}`} width={800} height={1000} fetchPriority="high" className="size-full object-cover transition duration-700 group-hover:scale-[1.03]" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center" role="img" aria-label="Photo placeholder">
            <span className="bg-linear-to-br from-violet to-azure bg-clip-text font-display text-8xl font-semibold text-transparent">{person.initials}</span>
            <p className="text-sm text-slate-300">Photo placeholder</p>
            <code className="text-xs text-mist">public/images/profile.jpg</code>
          </div>
        )}
        <span aria-hidden className="scan absolute inset-x-0 h-px bg-linear-to-r from-transparent via-azure to-transparent" />
      </div>
    </div>
  )
}

export default function Hero() {
  const [first, second] = person.headline.split('. ')
  const item = (i: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.08 * i, duration: 0.55 } })
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-x-clip pt-24 pb-16">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p {...item(0)} className="text-sm font-medium tracking-[0.2em] text-mist">HELLO, I'M</motion.p>
          <motion.h1 {...item(1)} className="mt-3 text-[clamp(3rem,9vw,6rem)] leading-[0.95] font-semibold">{person.name}</motion.h1>
          <motion.p {...item(2)} className="mt-6 max-w-xl font-display text-2xl leading-snug sm:text-3xl">
            <span className="block">{first}.</span>
            <span className="block text-mist">{second}</span>
          </motion.p>
          <motion.p {...item(3)} className="mt-5 max-w-xl leading-relaxed text-mist">{person.intro}</motion.p>
          <motion.p {...item(4)} className="mt-6 flex items-start gap-3 text-sm text-slate-200">
            <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            {person.availability}
          </motion.p>
          <motion.div {...item(5)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link className="btn btn-primary" to="/#projects" state={{ t: 2 }}>Explore My Work <ArrowRight size={16} aria-hidden /></Link>
            <ResumeButton />
            <Link className="btn btn-ghost" to="/#contact" state={{ t: 3 }}>Let's Connect</Link>
          </motion.div>
          <motion.div {...item(6)} className="mt-6"><SocialLinks /></motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
