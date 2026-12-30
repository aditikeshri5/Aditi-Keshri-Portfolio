import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, ChevronDown, ExternalLink, GitBranch, LayoutDashboard } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../data/portfolio'
import { Reveal, Section } from './ui'
import { Flow, Gallery } from './Visuals'

const linkTypes = [
  { key: 'github', label: 'GitHub Repository', Icon: GitBranch },
  { key: 'demo', label: 'Live Demo', Icon: ExternalLink },
  { key: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { key: 'resources', label: 'Project Resources', Icon: BookOpen },
] as const

/** Only links with a real URL are rendered. */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {linkTypes.filter((l) => /^https?:\/\//.test(project.links[l.key])).map(({ key, label, Icon }) => (
        <a key={key} className="btn btn-ghost" href={project.links[key]} target="_blank" rel="noopener noreferrer">
          <Icon size={16} aria-hidden /> {label}
        </a>
      ))}
    </>
  )
}

export function BuildStatus({ project }: { project: Project }) {
  const groups = [
    { title: 'What I built', items: project.contributions },
    { title: 'In progress', items: project.inProgress },
    { title: 'Planned', items: project.planned },
  ].filter((g) => g.items.length)
  return (
    <div className="space-y-5">
      {groups.map((g) => (
        <div key={g.title}>
          <h4 className="mb-2 text-sm font-semibold">{g.title}</h4>
          <ul className="space-y-1.5 text-sm leading-relaxed text-mist">
            {g.items.map((c) => (
              <li key={c} className="flex gap-2.5"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />{c}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Showcase({ project, flip }: { project: Project; flip: boolean }) {
  const [open, setOpen] = useState(false)
  const id = `more-${project.slug}`
  return (
    <Reveal>
      <article aria-label={project.name} className="card card-hover p-5 sm:p-8 lg:p-10">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}><Gallery project={project} /></div>
          <div className="min-w-0">
            <p className="text-sm text-violet">{project.categories.join(', ')}</p>
            <h3 className="mt-3 text-4xl font-semibold sm:text-5xl">{project.name}</h3>
            <p className="mt-2 text-lg">{project.subtitle}</p>
            <p className="mt-2 inline-block rounded-md border border-amber-400/30 px-2 py-0.5 text-xs text-amber-200">{project.status}</p>
            <p className="mt-5 leading-relaxed text-mist">{project.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">{project.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="btn btn-primary" to={`/projects/${project.slug}`}>Read the case study <ArrowRight size={16} aria-hidden /></Link>
              <button className="btn btn-ghost" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}>
                {open ? 'Hide' : 'Show'} details <ChevronDown size={16} aria-hidden className={`transition ${open ? 'rotate-180' : ''}`} />
              </button>
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
                <div className="space-y-5 text-sm leading-relaxed text-mist">
                  <div><h4 className="mb-2 font-semibold text-white">Problem</h4><p>{project.problem}</p></div>
                  <div><h4 className="mb-2 font-semibold text-white">Solution</h4><p>{project.solution}</p></div>
                </div>
                <BuildStatus project={project} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-8"><Flow project={project} /></div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <>
      <Section id="projects" title="Featured Projects" lead="Two builds in Android and security, with what is done and what is still underway.">
        <div className="space-y-8">
          {projects.filter((p) => p.featured).map((p, i) => <Showcase key={p.slug} project={p} flip={i % 2 === 1} />)}
        </div>
      </Section>
      <Section id="internship" title="Internship Project">
        {projects.filter((p) => !p.featured).map((p) => (
          <Reveal key={p.slug}>
            <article aria-label={p.name} className="card card-hover grid gap-8 p-5 sm:p-8 md:grid-cols-[1fr_1.2fr]">
              <div className="min-w-0"><Gallery project={p} /></div>
              <div className="min-w-0">
                <p className="text-sm text-azure">{p.status}</p>
                <h3 className="mt-2 text-3xl font-semibold">{p.name}</h3>
                <p className="mt-1">{p.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-mist">{p.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">Processed 1.007M+ cleaned security logs and reached a 0.9349 silhouette score with K-Means.</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link className="btn btn-ghost" to={`/projects/${p.slug}`}>Read the case study <ArrowRight size={16} aria-hidden /></Link>
                  <ProjectLinks project={p} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </Section>
    </>
  )
}
