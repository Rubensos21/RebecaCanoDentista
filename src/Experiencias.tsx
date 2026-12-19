import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { consulta, muestra, type Testimonio } from './consulta'
import { Titulo } from './Comunes'
import { Icono } from './Iconos'

function Carrusel({ items }: { items: Testimonio[] }) {
  const varios = items.length > 1
  const [viewport, embla] = useEmblaCarousel({
    active: varios,
    duration: 20,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })
  const [actual, seleccionar] = useState(0)

  useEffect(() => {
    if (!embla || !varios) return
    const actualizar = () => seleccionar(embla.selectedScrollSnap())
    embla.on('select', actualizar).on('reInit', actualizar)
    return () => { embla.off('select', actualizar).off('reInit', actualizar) }
  }, [embla, varios])

  function mover(pasos: number, inmediato = false) {
    embla?.scrollTo((actual + pasos + items.length) % items.length, inmediato || matchMedia('(prefers-reduced-motion: reduce)').matches)
  }

  return <div className="carousel flex flex-col justify-between" role="group" aria-label="Testimonios"
    aria-roledescription={varios ? 'carrusel' : undefined}
    onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      mover(event.key === 'ArrowLeft' ? -1 : 1, true)
    }}>
    <div className="overflow-hidden" ref={viewport}>
      <div className="flex touch-pan-y">
        {items.map(({ nombre, texto, foto }, index) => (
          <figure key={nombre + index} className="slide grid min-w-0 shrink-0 basis-full"
            aria-hidden={index !== actual}>
            {foto ? <img loading="lazy" src={foto.src} srcSet={foto.srcSet} sizes="170px"
              alt={foto.alt} width="170" height="220" className="portrait object-cover" /> :
              import.meta.env.DEV && items === muestra?.testimonios && <div className="portrait grid place-items-center" aria-hidden="true">
                Foto pendiente
              </div>}
            <blockquote><em>{texto}</em></blockquote>
            <figcaption>{nombre}</figcaption>
          </figure>
        ))}
      </div>
    </div>
    {varios && <div className="carousel-controls flex items-center justify-between gap-2">
      <span className="sr-only" role="status" aria-atomic="true">Testimonio {actual + 1} de {items.length}</span>
      <div className="dots flex flex-wrap gap-2" aria-hidden="true">
        {items.map((_, i) => <span key={i} className={i === actual ? 'selected' : ''} />)}
      </div>
      <div className="flex gap-2">
        <button aria-label="Testimonio anterior" onClick={e => mover(-1, !e.detail)}>
          <Icono nombre="flecha" size={20} />
        </button>
        <button aria-label="Testimonio siguiente" onClick={e => mover(1, !e.detail)}>
          <Icono nombre="flecha" size={20} />
        </button>
      </div>
    </div>}
  </div>
}

export function Experiencias() {
  const fuente = consulta.fuenteSatisfaccionMaxima
  const items = consulta.testimonios.length ? consulta.testimonios : muestra?.testimonios ?? []
  const video = consulta.video
  const completo = video?.src && video.poster && video.subtitulos
  if (!muestra && !fuente && !items.length && !completo) return null

  return <div className="experiences">
    {(fuente || muestra) && <section className="wrap rating grid items-center">
      <div>
        <h2>Satisfacción de los pacientes</h2>
        <em>Satisfacción máxima</em>
      </div>
      <div className="segments flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(i => <span key={i} />)}
      </div>
      <p className="level inline-flex items-center gap-2"><Icono nombre="sonrisa" size={26} />Nivel máximo</p>
      <small>{fuente ? `Fuente de la medición · ${fuente}` : import.meta.env.DEV && 'Maqueta · Valoración sin verificar'}</small>
    </section>}
    {items.length > 0 && <section className="wrap reviews grid justify-between">
      <div><Titulo etiqueta="Experiencias de pacientes">Lo que dicen los pacientes.</Titulo></div>
      <Carrusel items={items} />
    </section>}
    {(completo || muestra) && <section className="wrap film grid items-center justify-between">
      <div>
        <Titulo etiqueta="En vídeo">Una experiencia contada en primera persona.</Titulo>
        <p>Mira el testimonio completo sin salir del sitio.</p>
      </div>
      <div className="video-frame grid place-items-center">
        {video && completo ? <video controls playsInline preload="none" src={video.src} poster={video.poster}
          aria-label="Testimonio de paciente" width="400" height="505">
          <track kind="captions" srcLang="es" label="Español" src={video.subtitulos} default />
        </video> : import.meta.env.DEV && <span>Vídeo pendiente</span>}
      </div>
    </section>}
  </div>
}
