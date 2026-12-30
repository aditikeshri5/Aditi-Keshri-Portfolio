import { Link } from 'react-router-dom'
import { experience, leadership } from '../data/portfolio'
import { Reveal, Section } from './ui'

const dot = 'absolute top-2 -left-[5px] size-2.5 rounded-full bg-linear-to-br from-violet to-azure shadow-[0_0_12px_#9b6bff]'

export function Experience() {
  return (
    <Section id="experience" title="Where I've Made an Impact">
      <ol className="border-l border-line">
        {experience.map((e) => (
          <li key={e.company} className="relative pl-6 sm:pl-10">
            <span aria-hidden className={dot} />
            <Reveal>
              <h3 className="text-xl font-semibold sm:text-2xl">{e.company}</h3>
              <p className="mt-1 text-violet">{e.role}{e.dates && `, ${e.dates}`}</p>
              <p className="mt-4 max-w-3xl leading-relaxed text-mist">{e.description}</p>
              <dl className="mt-7 grid gap-4 sm:grid-cols-2">
                {e.metrics.map((m) => (
                  <div key={m.value} className="card flex flex-col-reverse p-5">
                    <dt className="mt-1 text-sm text-mist">{m.label}</dt>
                    <dd className="bg-linear-to-r from-violet to-azure bg-clip-text font-display text-4xl font-semibold text-transparent">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 flex flex-wrap gap-2">{e.highlights.map((h) => <li key={h} className="chip">{h}</li>)}</ul>
              <Link to={`/projects/${e.project}`} className="btn btn-ghost mt-6">View AISecMonitor</Link>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Leadership() {
  return (
    <Section id="leadership" title="Leadership Beyond Engineering">
      <ol className="border-l border-line">
        {leadership.map((l) => (
          <li key={l.org} className="relative pb-10 pl-6 last:pb-0 sm:pl-10">
            <span aria-hidden className={dot} />
            <Reveal>
              <h3 className="text-xl font-semibold sm:text-2xl">{l.org}</h3>
              <p className="mt-1 text-violet">{l.role}</p>
              <p className="mt-3 max-w-3xl leading-relaxed text-mist">{l.description}</p>
              {l.highlights.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{l.highlights.map((h) => <li key={h} className="chip">{h}</li>)}</ul>}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
