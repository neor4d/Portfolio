import SectionHeading from '../components/SectionHeading'
import { services } from '../data/content'

function Services() {
  return (
    <section id="servicios" className="border-t border-zinc-800/80 bg-ink-900/40 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading index="04" eyebrow="Servicios" title="Lo que puedo construir para ti.">
          Definimos juntos las funcionalidades y el diseño; yo me encargo de llevarlo a producción.
        </SectionHeading>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="reveal group flex min-h-[220px] flex-col justify-between bg-ink-950 p-8 transition-colors duration-300 hover:bg-ink-900"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="font-mono text-sm text-zinc-600 transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-medium text-zinc-50">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.description}</p>
              </div>
            </li>
          ))}
          <li className="flex min-h-[220px] flex-col justify-end bg-ink-950 p-8">
            <p className="text-sm text-zinc-500">¿Tienes otra idea?</p>
            <a href="#contacto" className="mt-2 text-xl font-medium text-zinc-50 underline decoration-accent decoration-1 underline-offset-8 hover:text-accent">
              Cuéntamela
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Services
