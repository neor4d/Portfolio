import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, CloseIcon, ZoomIcon } from './Icons'

// Visor de imágenes a pantalla completa sobre <dialog> nativo: Escape cierra y el foco
// queda atrapado dentro mientras está abierto.
// Teclado: ← / → cambian de imagen. Clic en la imagen alterna entre ajustada y tamaño real.
function Lightbox({ images, index, title, onClose, onChange }) {
  const dialogRef = useRef(null)
  const [zoomed, setZoomed] = useState(false)
  const open = index !== null
  const total = images.length

  const go = useCallback(
    (step) => {
      setZoomed(false)
      onChange((index + step + total) % total)
    },
    [index, total, onChange],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    if (!open || total < 2) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, total, go])

  const handleClose = () => {
    document.documentElement.style.overflow = ''
    setZoomed(false)
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-zinc-200 backdrop:bg-ink-950/95 backdrop:backdrop-blur-sm"
      aria-label={`Capturas de ${title}`}
    >
      {open && (
        <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}>
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="font-mono text-xs text-zinc-400">
              <span className="text-zinc-100">{title}</span>
              {total > 1 && (
                <span className="ml-3">
                  {index + 1} / {total}
                </span>
              )}
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="rounded-full p-2 text-zinc-300 hover:bg-zinc-800"
                aria-pressed={zoomed}
              >
                <span className="sr-only">{zoomed ? 'Ajustar a la pantalla' : 'Ver a tamaño real'}</span>
                <ZoomIcon out={zoomed} />
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current.close()}
                className="rounded-full p-2 text-zinc-300 hover:bg-zinc-800"
                autoFocus
              >
                <span className="sr-only">Cerrar</span>
                <CloseIcon />
              </button>
            </div>
          </div>

          <div
            className={`relative flex-1 ${zoomed ? 'overflow-auto' : 'flex items-center justify-center overflow-hidden px-4 pb-6 sm:px-20'}`}
            onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
          >
            <img
              src={images[index]}
              alt={`Captura ${index + 1} de ${title}`}
              onClick={() => setZoomed((z) => !z)}
              className={
                zoomed
                  ? 'mx-auto max-w-none cursor-zoom-out'
                  : 'max-h-full max-w-full cursor-zoom-in rounded-lg border border-zinc-800 object-contain shadow-2xl'
              }
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-zinc-800 bg-ink-950/80 p-3 text-zinc-200 hover:border-zinc-600 sm:left-6"
              >
                <span className="sr-only">Imagen anterior</span>
                <ChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-zinc-800 bg-ink-950/80 p-3 text-zinc-200 hover:border-zinc-600 sm:right-6"
              >
                <span className="sr-only">Imagen siguiente</span>
                <ChevronRight />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}

export default Lightbox
