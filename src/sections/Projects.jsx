import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import { ArrowUpRight, ExpandIcon } from '../components/Icons'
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

const projectImages = (project) => (project.image ? [project.image, ...(project.gallery ?? [])] : [])

// Imagen clicable que abre el visor. `className` va a la <img>.
function ZoomableImage({ src, alt, onOpen, className = '', frameClass = '' }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block w-full overflow-hidden text-left ${frameClass}`}
      aria-label={`Ampliar: ${alt}`}
    >
      <img src={src} alt={alt} className={`aspect-[16/10] w-full object-cover object-top ${className}`} loading="lazy" />
      <span className="absolute inset-0 bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/30" aria-hidden />
      <span
        className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-ink-950/80 px-3 py-1.5 text-xs text-zinc-100 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden
      >
        <ExpandIcon /> Ampliar
      </span>
    </button>
  )
}

function Media({ project }) {
  const images = projectImages(project)
  const [current, setCurrent] = useState(0)
  const [viewing, setViewing] = useState(null)

  if (images.length === 0) {
    return (
      <div className="overflow-hidden rounded-2xl border border-zinc-800">
        <Diagram steps={project.diagram ?? []} />
      </div>
    )
  }

  return (
    <div>
      <ZoomableImage
        src={images[current]}
        alt={`Captura de ${project.title}`}
        onOpen={() => setViewing(current)}
        frameClass="rounded-2xl border border-zinc-800 bg-ink-900"
        className="transition duration-700 group-hover:scale-[1.02]"
      />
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
      <Lightbox
        images={images}
        index={viewing}
        title={project.title}
        onClose={() => setViewing(null)}
        onChange={(i) => {
          setViewing(i)
          setCurrent(i)
        }}
      />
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
      {project.status && (
        <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 normal-case tracking-normal text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
          {project.status}
        </span>
      )}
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
  const images = projectImages(project)
  const [viewing, setViewing] = useState(null)

  return (
    <article className="reveal flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-ink-950">
      <ZoomableImage
        src={project.image}
        alt={`Captura de ${project.title}`}
        onOpen={() => setViewing(0)}
        frameClass="border-b border-zinc-800"
        className="grayscale transition duration-500 group-hover:grayscale-0"
      />
      <Lightbox images={images} index={viewing} title={project.title} onClose={() => setViewing(null)} onChange={setViewing} />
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
