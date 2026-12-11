import { profile, stack } from '../data/content'
import { ArrowDown, ArrowUpRight } from '../components/Icons'

function CodeCard() {
  const line = (n, content) => (
    <div className="flex">
      <span className="w-8 shrink-0 select-none text-zinc-700">{n}</span>
      <span>{content}</span>
    </div>
  )
  const k = (t) => <span className="text-zinc-500">{t}</span>
  const s = (t) => <span className="text-accent">&apos;{t}&apos;</span>

  return (
    <div className="reveal relative" style={{ transitionDelay: '200ms' }}>
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-zinc-700/60 to-transparent" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl bg-ink-900">
        <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-3 font-mono text-xs text-zinc-500">perfil.js</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-zinc-300">
          {line(1, <>{k('const')} desarrollador = {'{'}</>)}
          {line(2, <>&nbsp;&nbsp;nombre: {s(profile.name)},</>)}
          {line(3, <>&nbsp;&nbsp;título: {s('Ingeniero en Sistemas')},</>)}
          {line(4, <>&nbsp;&nbsp;rol: {s('Programador Fullstack')},</>)}
          {line(5, <>&nbsp;&nbsp;empresa: {s(profile.company)},</>)}
          {line(6, <>&nbsp;&nbsp;frontend: [{s('React')}, {s('Vite')}, {s('TypeScript')}],</>)}
          {line(7, <>&nbsp;&nbsp;backend: [{s('Firebase')}, {s('Node.js')}],</>)}
          {line(8, <>&nbsp;&nbsp;móvil: [{s('React Native')}],</>)}
          {line(9, <>{'}'}</>)}
        </pre>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />

      <div className="container-page relative grid min-h-[calc(100svh-4rem)] items-center gap-16 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow reveal">{profile.role}</p>

          <h1 className="reveal mt-6 text-5xl font-medium leading-[1.05] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
            Desarrollo software <span className="text-zinc-500">sólido, claro y a medida.</span>
          </h1>

          <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
            Soy <span className="text-zinc-100">{profile.name}</span>, Ingeniero en Sistemas y programador fullstack en{' '}
            <span className="text-zinc-100">{profile.company}</span>. Construyo plataformas web y móviles en tiempo real
            con React, TypeScript y Firebase.
          </p>

          <div className="reveal mt-10 flex flex-wrap gap-3">
            <a href="#trabajos" className="btn-primary">
              Ver proyectos <ArrowDown />
            </a>
            <a href={profile.contactUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              Hablemos <ArrowUpRight />
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="btn-ghost">
                Descargar CV
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <CodeCard />
        </div>
      </div>

      <div className="relative border-y border-zinc-800/80 bg-ink-900/50">
        <div className="container-page flex flex-wrap items-center gap-x-10 gap-y-3 py-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-600">Stack</span>
          {stack.map((tech) => (
            <span key={tech} className="text-sm text-zinc-400">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
