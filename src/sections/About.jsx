import Photo from '../assets/photo/anderson.jpg'
import SectionHeading from '../components/SectionHeading'
import { about, profile } from '../data/content'

function About() {
  return (
    <section id="acerca" className="py-28 md:py-36">
      <div className="container-page">
        <SectionHeading index="01" eyebrow="Sobre mí" title="Ingeniero en Sistemas, enfocado en producto." />

        <div className="grid gap-12 md:grid-cols-12">
          <figure className="reveal md:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-zinc-800">
              <img
                src={Photo}
                alt={`Fotografía de ${profile.name}`}
                className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0"
                loading="lazy"
                width="640"
                height="800"
              />
            </div>
            <figcaption className="mt-4 font-mono text-xs text-zinc-500">
              {profile.name} — {profile.location}
            </figcaption>
          </figure>

          <div className="md:col-span-7 md:col-start-6">
            {about.paragraphs.map((p) => (
              <p key={p} className="reveal mb-6 text-lg leading-relaxed text-zinc-300 md:text-xl">
                {p}
              </p>
            ))}

            <dl className="reveal mt-10 divide-y divide-zinc-800 border-y border-zinc-800">
              {about.facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 py-5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">{fact.label}</dt>
                  <dd className="text-zinc-200 sm:col-span-2">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
