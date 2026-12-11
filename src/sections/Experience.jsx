import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/content'

// Se muestra solo cuando `experience` en data/content.js tiene entradas.
function Experience() {
  if (experience.length === 0) return null

  return (
    <section id="experiencia" className="border-t border-zinc-800/80 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading index="02" eyebrow="Experiencia" title="Trayectoria profesional." />

        <ol className="border-t border-zinc-800">
          {experience.map((item) => (
            <li key={`${item.company}-${item.period}`} className="reveal grid gap-4 border-b border-zinc-800 py-8 md:grid-cols-12">
              <p className="font-mono text-sm text-zinc-500 md:col-span-3">{item.period}</p>
              <div className="md:col-span-9">
                <h3 className="text-xl font-medium text-zinc-50">
                  {item.role} <span className="text-zinc-500">· {item.company}</span>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-zinc-400">{item.description}</p>
                {item.tech?.length > 0 && (
                  <p className="mt-4 font-mono text-xs text-zinc-500">{item.tech.join(' · ')}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
