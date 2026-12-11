import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { ArrowUpRight } from '../components/Icons'
import { projects } from '../data/content'

// Los proyectos que empiezan desde este año se muestran destacados; el resto, como "anteriores".
const FEATURED_FROM = 2025
const isRecent = (p) => parseInt(p.period, 10) >= FEATURED_FROM
const featured = projects.filter(isRecent)
const previous = projects.filter((p) => !isRecent(p))

function Diagram({ steps }) {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-ink-900 p-8">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
      <ol className="relative flex w-full max-w-sm flex-col items-stretch">
        {steps.map((step, i) => (
          <li key={step} className="flex flex-col items-center">
            <span className="w-full rounded-lg border border-zinc-800 bg-ink-950/90 px-4 py-2.5 text-center font-mono text-xs text-zinc-300 sm:text-sm">
              <span className="mr-2 text-accent">{String(i + 1).padStart(2, '0')}</span>
              {step}
            </span>
            {i < steps.length - 1 && <span className="h-3 w-px bg-zinc-700 sm:h-4" aria-hidden />}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Media({ project }) {
  const images = project.image ? [project.image, ...(project.gallery ?? [])] : []
  const [current, setCurrent] = useState(0)

  if (images.length === 0) {
    return (
      <div className="overflow-hidden rounded-2xl border border-zinc-800">
        <Diagram steps={project.diagram ?? []} />
      </div>
    )
  }

  return (
    <div>
      <div className="group overflow-hidden rounded-2xl border border-zinc-800 bg-ink-900">
        <img
          src={images[current]}
          alt={`Captura de ${project.title}`}
          className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setCurrent(i)}
              className={`w-24 overflow-hidden rounded-lg border transition-colors ${
                i === current ? 'border-accent' : 'border-zinc-800 opacity-60 hover:opacity-100'
              }`}
              aria-label={`Ver captura ${i + 1} de ${project.title}`}
              aria-pressed={i === current}
            >
              <img src={img} alt="" className="aspect-[16/10] w-full object-cover object-top" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectLink({ project, className = '' }) {
  if (!project.url) return <span className={`text-sm text-zinc-600 ${className}`}>{project.urlNote}</span>
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-medium text-zinc-50 underline decoration-zinc-700 underline-offset-8 transition-colors hover:decoration-accent ${className}`}
    >
      Visitar sitio <ArrowUpRight />
    </a>
  )
}

function Meta({ project, index }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">
      {index !== undefined && <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>}
      {index !== undefined && <span className="h-px w-6 bg-zinc-700" />}
      <span>{project.category}</span>
      <span className="text-zinc-700">/</span>
      <span>{project.period}</span>
    </div>
  )
}

function TechList({ tech }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li key={t} className="rounded-full border border-zinc-800 px-3 py-1 font-mono text-xs text-zinc-400">
          {t}
        </li>
      ))}
    </ul>
  )
}

function FeaturedProject({ project, index }) {
  const reversed = index % 2 === 1

  return (
    <article className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
        <Media project={project} />
      </div>

      <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
        <Meta project={project} index={index} />
        <h3 className="mt-4 text-3xl font-medium tracking-tight text-zinc-50">{project.title}</h3>
        {project.client && <p className="mt-1 text-sm text-zinc-500">{project.client}</p>}
        <p className="mt-4 leading-relaxed text-zinc-400">{project.description}</p>
        <div className="mt-6">
          <TechList tech={project.tech} />
        </div>
        <div className="mt-8">
          <ProjectLink project={project} />
        </div>
      </div>
    </article>
  )
}

function PreviousProject({ project }) {
  return (
    <article className="reveal flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-ink-950">
      <div className="overflow-hidden border-b border-zinc-800">
        <img
          src={project.image}
          alt={`Captura de ${project.title}`}
          className="aspect-[16/10] w-full object-cover object-top grayscale transition duration-500 hover:grayscale-0"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Meta project={project} />
        <h3 className="mt-3 text-xl font-medium text-zinc-50">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
        <p className="mt-4 font-mono text-xs text-zinc-500">{project.tech.join(' · ')}</p>

        {project.demo && (
          <div className="mt-4 rounded-lg border border-zinc-800 bg-ink-900 p-3 font-mono text-xs leading-6 text-zinc-400">
            <p className="uppercase tracking-[0.15em] text-zinc-600">Acceso demo</p>
            <p>
              usuario: <span className="select-all text-zinc-200">{project.demo.user}</span>
            </p>
            <p>
              clave: <span className="select-all text-zinc-200">{project.demo.pass}</span>
            </p>
          </div>
        )}

        <div className="mt-auto pt-6">
          <ProjectLink project={project} />
        </div>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section id="trabajos" className="border-t border-zinc-800/80 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading index="03" eyebrow="Trabajos" title="Proyectos seleccionados.">
          Plataformas, servicios y sitios que he desarrollado, desde la infraestructura hasta la interfaz.
        </SectionHeading>

        <div className="flex flex-col gap-24 md:gap-32">
          {featured.map((project, i) => (
            <FeaturedProject key={project.title} project={project} index={i} />
          ))}
        </div>

        {previous.length > 0 && (
          <div className="mt-32">
            <div className="reveal mb-10 flex items-end justify-between gap-6 border-b border-zinc-800 pb-6">
              <h3 className="text-2xl font-medium tracking-tight text-zinc-50">Proyectos anteriores</h3>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">2023 — 2024</span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {previous.map((project) => (
                <PreviousProject key={project.title} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
