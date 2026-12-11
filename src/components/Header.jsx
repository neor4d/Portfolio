import { useEffect, useState } from 'react'
import Icon from '../assets/logo/Ico_Neor.png'
import { navLinks, profile } from '../data/content'
import { useActiveSection } from '../hooks/useReveal'
import { CloseIcon, MenuIcon } from './Icons'

function Header() {
  const active = useActiveSection(navLinks.map((link) => link.id))
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cierra el menú móvil con Escape o al pasar a escritorio.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const linkClass = (id) =>
    `relative text-sm transition-colors duration-200 ${
      active === id ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-100'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-zinc-800/80 bg-ink-950/80 backdrop-blur-lg' : 'border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Principal">
        <a href="#inicio" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={Icon} alt="" className="h-8 w-8 invert" width="32" height="32" />
          <span className="font-medium tracking-tight text-zinc-50">{profile.alias}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={linkClass(link.id)} aria-current={active === link.id ? 'page' : undefined}>
                {link.label}
                {active === link.id && <span className="absolute -bottom-1.5 left-0 h-px w-full bg-accent" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.contactUrl} target="_blank" rel="noreferrer" className="btn-primary hidden !px-5 !py-2 md:inline-flex">
            Contáctame
          </a>
          <button
            type="button"
            className="rounded-full p-2 text-zinc-300 hover:bg-zinc-900 md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <div id="menu-movil" className={`border-t border-zinc-800/80 md:hidden ${open ? 'block' : 'hidden'}`}>
        <ul className="container-page flex flex-col py-4">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={`block py-3 ${linkClass(link.id)}`} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href={profile.contactUrl} target="_blank" rel="noreferrer" className="btn-primary w-full">
              Contáctame
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header
