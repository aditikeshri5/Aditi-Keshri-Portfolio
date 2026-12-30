import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { findImage } from './ui'

const shotSrc = (p: Project, file: string) => findImage(`images/projects/${p.slug}/${file}`)

/** Abstract layout drawing shown until a real screenshot exists. Deliberately carries no data. */
function Sketch({ kind }: { kind: Project['visual'] }) {
  const bar = 'rounded bg-white/10'
  if (kind === 'mobile')
    return (
      <div aria-hidden className="flex size-full flex-col gap-2 p-3 pt-7">
        <div className={`${bar} h-3 w-1/2`} />
        <div className="flex gap-1.5">{[0, 1, 2].map((i) => <div key={i} className="h-4 flex-1 rounded-full border border-violet/40" />)}</div>
        {[0, 1, 2].map((i) => <div key={i} className="flex-1 rounded-lg border border-line bg-linear-to-br from-violet/10 to-azure/5" />)}
      </div>
    )
  return (
    <div aria-hidden className="grid size-full grid-cols-3 grid-rows-[auto_1fr_1fr] gap-2 p-3">
      {[0, 1, 2].map((i) => <div key={i} className="h-7 rounded border border-line bg-white/5" />)}
      <div className="col-span-2 rounded border border-line p-2">
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="size-full">
          {kind === 'security'
            ? <path d="M0 45 L25 38 L50 44 L75 22 L100 34 L125 18 L150 30 L175 12 L200 24" fill="none" stroke="#9b6bff" strokeWidth="1.5" />
            : [[30, 40], [38, 30], [46, 44], [28, 28], [100, 18], [110, 26], [92, 24], [118, 14], [160, 42], [172, 34], [150, 36], [166, 48]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3" fill={i < 4 ? '#9b6bff' : i < 8 ? '#3d8bff' : '#64748b'} />
              ))}
        </svg>
      </div>
      <div className="grid place-items-center rounded border border-line"><div className="aspect-square h-3/5 rounded-full border-4 border-line border-t-azure border-r-violet" /></div>
      <div className="col-span-3 flex flex-col justify-around rounded border border-line px-3">
        {[80, 60, 70].map((w) => <div key={w} className={`${bar} h-1.5`} style={{ width: `${w}%` }} />)}
      </div>
    </div>
  )
}

function Screen({ project, index }: { project: Project; index: number }) {
  const shot = project.shots[index]
  const src = shotSrc(project, shot.file)
  if (src) return <img src={src} alt={`${project.name}: ${shot.label}`} loading="lazy" className="size-full object-contain" />
  return (
    <div className="relative size-full" role="img" aria-label={`${project.name}: ${shot.label}, screenshot placeholder`}>
      <div className="size-full opacity-60"><Sketch kind={project.visual} /></div>
      <p className="absolute inset-x-2 bottom-3 rounded-md border border-line bg-ink/90 px-2 py-1.5 text-center text-[11px] leading-tight text-slate-300">
        <ImageIcon size={12} className="mr-1 inline" aria-hidden />{shot.label}: screenshot coming soon
      </p>
    </div>
  )
}

export function Gallery({ project }: { project: Project }) {
  const [i, setI] = useState(0)
  const [full, setFull] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const n = project.shots.length
  const go = (d: number) => setI((v) => (v + d + n) % n)
  const mobile = project.visual === 'mobile'

  useEffect(() => {
    const d = dialog.current
    if (full && !d?.open) d?.showModal()
    if (!full && d?.open) d.close()
  }, [full])

  const arrow = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-line bg-ink/80 hover:border-violet'

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-line bg-[#0c0e15] p-4 sm:p-6">
        <div aria-hidden className="absolute -top-20 right-0 size-64 rounded-full bg-violet/15 blur-3xl" />
        {mobile ? (
          <div className="relative mx-auto aspect-[9/19] w-[min(15rem,70%)] overflow-hidden rounded-[2rem] border-[6px] border-[#262a3a] bg-ink shadow-2xl">
            <span aria-hidden className="absolute top-1.5 left-1/2 z-10 h-3 w-14 -translate-x-1/2 rounded-full bg-[#262a3a]" />
            <Screen project={project} index={i} />
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-lg border border-line bg-ink shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
              {[0, 1, 2].map((d) => <span key={d} aria-hidden className="size-2 rounded-full bg-line" />)}
              <span className="ml-2 truncate text-xs text-mist">{project.name}: {project.shots[i].label}</span>
            </div>
            <div className="aspect-[16/10]"><Screen project={project} index={i} /></div>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button className={arrow} onClick={() => go(-1)} aria-label={`Previous ${project.name} screen`}><ChevronLeft size={18} /></button>
        <button className="btn btn-ghost min-w-0 flex-1" onClick={() => setFull(true)}>
          <Expand size={14} aria-hidden /><span className="truncate">{project.shots[i].label}</span><span className="text-mist">{i + 1}/{n}</span>
        </button>
        <button className={arrow} onClick={() => go(1)} aria-label={`Next ${project.name} screen`}><ChevronRight size={18} /></button>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setFull(false)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
        aria-label={`${project.name} screenshots`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-4 text-white backdrop:bg-black/80"
      >
        {full && (
          <div className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm">{project.name}: {project.shots[i].label}</p>
              <button className={arrow} onClick={() => setFull(false)} aria-label="Close full screen"><X size={18} /></button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
                  className={`h-full max-h-full ${mobile ? 'aspect-[9/19] max-w-full' : 'w-full max-w-5xl'}`}>
                  <Screen project={project} index={i} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex justify-center gap-3">
              <button className={arrow} onClick={() => go(-1)} aria-label="Previous"><ChevronLeft size={18} /></button>
              <button className={arrow} onClick={() => go(1)} aria-label="Next"><ChevronRight size={18} /></button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

export function Flow({ project, column = false }: { project: Project; column?: boolean }) {
  return (
    <ol className={`grid gap-2 ${column ? '' : 'sm:grid-cols-4'}`} aria-label={`How ${project.name} fits together`}>
      {project.flow.map((step, i) => (
        <li key={step.title} className="relative rounded-lg border border-line bg-ink/60 px-3 py-3">
          <p className="text-sm font-medium">{step.title}</p>
          <p className="mt-0.5 text-xs text-mist">{step.detail}</p>
          {i < project.flow.length - 1 && (
            <span aria-hidden className={`absolute bg-azure ${column ? 'top-full left-5 h-2 w-px' : 'top-full left-5 h-2 w-px sm:top-1/2 sm:left-full sm:h-px sm:w-2'}`} />
          )}
        </li>
      ))}
    </ol>
  )
}
