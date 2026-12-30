import { Code2, Cpu, Database, Server, ShieldCheck, Smartphone } from 'lucide-react'
import { skills } from '../data/portfolio'
import { Reveal, Section } from './ui'

const icons = { code: Code2, phone: Smartphone, server: Server, database: Database, shield: ShieldCheck, cpu: Cpu }

export default function Skills() {
  return (
    <Section id="skills" title="My Technical Arsenal" lead="Languages, tools and fundamentals I work with.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.06}>
              <article className="card card-hover h-full p-6">
                <h3 className="mb-5 flex items-center gap-3 text-lg font-medium">
                  <Icon size={20} className="text-violet" aria-hidden /> {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">{group.items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
