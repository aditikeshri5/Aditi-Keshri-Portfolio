import { motion } from 'framer-motion'
import { Download, Mail, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import images from 'virtual:images'
import { person, socials } from '../data/portfolio'

/** Returns the URL of an image in public/ if it exists, whatever its extension. */
export const findImage = (stem: string) =>
  images.find((f) => f.replace(/\.[^.]+$/, '') === '/' + stem)

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="mb-10 max-w-2xl sm:mb-14">
          <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-5xl">{title}</h2>
          {lead && <p className="mt-4 text-mist leading-relaxed">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export const ResumeButton = ({ className = 'btn btn-ghost', label = 'Download Resume' }) => (
  <a className={className} href={person.resume} download={person.resumeFileName}>
    <Download size={16} aria-hidden /> {label}
  </a>
)

const paths = {
  github: 'M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.300.7-4-1.600-4-1.600-.6-1.400-1.400-1.800-1.400-1.800-1.100-.7.100-.7.100-.7 1.200.1 1.800 1.200 1.800 1.200 1.100 1.800 2.800 1.300 3.500 1 .1-.8.4-1.300.8-1.600-2.700-.3-5.500-1.300-5.500-5.900 0-1.300.5-2.400 1.200-3.200-.1-.3-.5-1.500.1-3.200 0 0 1-.3 3.300 1.200a11.500 11.500 0 0 1 6 0c2.300-1.500 3.300-1.200 3.300-1.200.6 1.700.2 2.900.1 3.200.8.8 1.200 1.900 1.200 3.200 0 4.600-2.800 5.600-5.500 5.900.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A12 12 0 0 0 12 .5z',
  linkedin: 'M4.980 3.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM3 9.750h4V21H3zM9.500 9.750h3.800v1.550h.1c.5-.95 1.800-1.950 3.700-1.950 4 0 4.700 2.600 4.700 6V21h-4v-5c0-1.200 0-2.700-1.700-2.700s-1.900 1.300-1.900 2.650V21h-4z',
  leetcode: 'M13.5 1.5 6 9.4a6.4 6.4 0 0 0 0 8.9l1.9 1.9a6.3 6.3 0 0 0 8.9 0l1.5-1.5-1.7-1.7-1.500 1.500a3.900 3.900 0 0 1-5.500 0l-1.900-1.900a3.900 3.900 0 0 1 0-5.500l7.500-7.9zM9.5 12.6h11.5v2.4H9.500z',
}

export function SocialLinks({ labelled = false, phone = false }) {
  const items = [
    { name: 'LinkedIn', href: socials.linkedin, d: paths.linkedin },
    { name: 'GitHub', href: socials.github, d: paths.github },
    { name: 'LeetCode', href: socials.leetcode, d: paths.leetcode },
    { name: 'Email', href: person.email && `mailto:${person.email}`, d: '' },
    ...(phone ? [{ name: 'Phone', href: person.phone && `tel:${person.phone.replace(/\s/g, '')}`, d: '' }] : []),
  ].filter((i) => i.href)

  return (
    <ul className={labelled ? 'grid gap-3' : 'flex flex-wrap gap-2'}>
      {items.map(({ name, href, d }) => {
        const external = href.startsWith('http')
        const text = name === 'Email' ? person.email : name === 'Phone' ? person.phone : name
        return (
          <li key={name}>
            <a
              href={href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              aria-label={labelled ? undefined : name}
              className={labelled
                ? 'card card-hover flex items-center gap-3 px-4 py-3.5 text-sm break-all'
                : 'grid size-11 place-items-center rounded-lg border border-line text-mist transition hover:-translate-y-0.5 hover:border-violet/60 hover:text-white'}
            >
              {d ? (
                <svg viewBox="0 0 24 24" className="size-[18px] shrink-0 fill-current" aria-hidden><path d={d} /></svg>
              ) : name === 'Email' ? <Mail size={18} className="shrink-0" aria-hidden /> : <Phone size={18} className="shrink-0" aria-hidden />}
              {labelled && text}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
