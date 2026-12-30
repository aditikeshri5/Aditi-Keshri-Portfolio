import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BuildStatus, ProjectLinks } from '../components/Projects'
import { Flow, Gallery } from '../components/Visuals'
import { projects } from '../data/portfolio'
import NotFound from './NotFound'

export default function ProjectDetails() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  useEffect(() => { if (project) document.title = `${project.name} | Aditi Keshri` }, [project])
  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="wrap pt-28 pb-20">
      <Link to="/#projects" state={{ t: 4 }} className="inline-flex items-center gap-2 text-sm text-mist hover:text-white"><ArrowLeft size={16} aria-hidden /> All projects</Link>
      <p className="mt-8 text-sm text-violet">{project.categories.join(', ')}</p>
      <h1 className="mt-3 text-5xl font-semibold sm:text-7xl">{project.name}</h1>
      <p className="mt-3 text-xl">{project.subtitle}</p>
      <p className="mt-2 text-sm text-amber-200">{project.status}</p>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mist">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-3"><ProjectLinks project={project} /></div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0"><Gallery key={project.slug} project={project} /></div>
        <div className="min-w-0 space-y-8">
          <section><h2 className="mb-3 text-2xl font-semibold">Problem</h2><p className="leading-relaxed text-mist">{project.problem}</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold">Solution</h2><p className="leading-relaxed text-mist">{project.solution}</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold">Technology stack</h2>
            <ul className="flex flex-wrap gap-2">{project.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul></section>
        </div>
      </div>

      <section className="mt-16"><h2 className="mb-5 text-2xl font-semibold">How it fits together</h2><Flow project={project} /></section>
      <section className="mt-16 max-w-3xl"><h2 className="mb-5 text-2xl font-semibold">Features and contributions</h2><BuildStatus project={project} /></section>

      <Link to={`/projects/${next.slug}`} className="card card-hover mt-16 block p-6">
        <span className="text-sm text-mist">Next project</span>
        <span className="mt-1 block font-display text-2xl font-semibold">{next.name}</span>
      </Link>
    </article>
  )
}
