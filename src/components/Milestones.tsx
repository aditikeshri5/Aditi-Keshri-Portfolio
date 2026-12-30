import { Award, BadgeCheck, GraduationCap, Trophy } from 'lucide-react'
import { achievements, certifications, education } from '../data/portfolio'
import { Reveal, Section } from './ui'

export function Achievements() {
  return (
    <Section id="achievements" title="Milestones & Recognition">
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = i === 0 ? Trophy : Award
          return (
            <Reveal key={a.title} delay={i * 0.08}>
              <article className="card card-hover h-full p-7">
                <Icon size={28} className="text-violet" aria-hidden />
                <h3 className="mt-5 text-2xl font-semibold">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{a.detail}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
      <h3 className="mt-14 mb-4 text-xl font-semibold">Certifications</h3>
      <ul className="grid gap-4 md:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.title} className="card card-hover flex gap-3 p-5">
            <BadgeCheck size={20} className="shrink-0 text-azure" aria-hidden />
            <div>
              <p className="font-medium">{c.title}</p>
              <p className="mt-1 text-sm text-mist">{c.issuer}</p>
              {c.url && <a className="mt-2 inline-block text-sm text-azure underline" href={c.url} target="_blank" rel="noopener noreferrer">View certificate</a>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Academic Journey">
      <ol className="divide-y divide-line border-y border-line">
        {education.map((e) => (
          <li key={e.school} className="grid gap-3 py-7 md:grid-cols-[10rem_1fr_auto] md:items-start">
            <p className="text-sm text-mist">{e.years}</p>
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold"><GraduationCap size={20} className="text-violet" aria-hidden />{e.school}</h3>
              <p className="mt-1 text-mist">{e.degree}</p>
            </div>
            <ul className="text-sm md:text-right">{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
