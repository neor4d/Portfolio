import { profile } from '../data/content'
import { ArrowUpRight, ChatIcon, GithubIcon } from './Icons'

function Footer() {
  return (
    <footer id="contacto" className="relative overflow-hidden border-t border-zinc-800/80">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[360px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />

      <div className="container-page relative py-28 md:py-36">
        <p className="eyebrow reveal">Contacto</p>
        <h2 className="reveal mt-6 max-w-3xl text-4xl font-medium tracking-tight text-zinc-50 md:text-6xl">
          ¿Tienes un proyecto en mente? <span className="text-zinc-500">Conversemos.</span>
        </h2>

        <div className="reveal mt-12 flex flex-wrap gap-3">
          <a href={profile.contactUrl} target="_blank" rel="noreferrer" className="btn-primary">
            <ChatIcon className="h-4 w-4" /> Escríbeme por WhatsApp
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">
            <GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="relative border-t border-zinc-800/80">
        <div className="container-page flex flex-col gap-2 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-xs">Hecho con React y Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
