import { about, facts } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" title="Beyond the Code.">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5 leading-relaxed text-mist">
          {about.map((p, i) => <p key={i} className={i === 0 ? 'text-xl text-white leading-relaxed' : ''}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map((f) => (
              <div key={f.value} className="flex flex-col-reverse py-5">
                <dt className="mt-1 text-sm text-mist">{f.label}</dt>
                <dd className="font-display text-3xl font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
