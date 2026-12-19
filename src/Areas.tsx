import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { EnlaceConsulta, Titulo } from './Comunes'
import { Diente, Icono } from './Iconos'
import { servicios } from './consulta'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const porGrupo = 5

function GrupoServicios({ inicio }: { inicio: number }) {
  const lista = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      const cards = lista.current!.querySelectorAll('article')
      // Agrupar las tarjetas que entran juntas también al cambiar de columnas.
      context.add('mostrar', (fila: Element[]) => {
        gsap.from(fila, {
          opacity: 0.25, y: 14, duration: .46, ease: 'power2.out', stagger: .06,
          clearProps: 'opacity,transform',
        })
      })
      ScrollTrigger.batch(cards, { start: 'top 85%', once: true, onEnter: context.mostrar })
    })
    let activo = true
    document.fonts.ready.then(() => { if (activo) ScrollTrigger.refresh() })
    return () => {
      activo = false
      media.revert()
    }
  }, { scope: lista })

  return <div ref={lista} className="services flex flex-wrap justify-center">
    {servicios.slice(inicio, inicio + porGrupo).map((item, i) => <article key={item.icono} className="flex flex-col">
      <div className="flex justify-between">
        <em aria-hidden="true">{String(inicio + i + 1).padStart(2, '0')}</em>
        <Diente tipo={item.icono} />
      </div>
      <h3>{item.titulo}</h3>
      <p>{item.descripcion}</p>
      <EnlaceConsulta className="service-link" tema={item.tema}>{item.accion}</EnlaceConsulta>
    </article>)}
  </div>
}

export function Areas() {
  const [abierto, abrir] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const boton = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    ScrollTrigger.refresh()
    // El contenido nuevo precede al botón. Tab debe recorrerlo desde la primera ficha.
    if (abierto && panel.current && boton.current) {
      panel.current.focus({ preventScroll: true })
      const alto = boton.current.getBoundingClientRect().bottom - panel.current.getBoundingClientRect().top
      if (alto + 24 <= window.innerHeight) boton.current.scrollIntoView({ block: 'nearest' })
      else panel.current.scrollIntoView({ block: 'start' })
    } else if (boton.current === document.activeElement) {
      boton.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [abierto])

  return <section className="wrap areas" id="areas" tabIndex={-1}>
    <div className="text-center">
      <Titulo etiqueta="Áreas de atención">Información profesional en un solo lugar.</Titulo>
      <p>Conoce las áreas de atención de la Dra. Rebeca Cano.</p>
    </div>
    <GrupoServicios inicio={0} />
    <div ref={panel} id="otras-areas" tabIndex={-1} role="region" aria-label="Áreas adicionales" hidden={!abierto}>
      {abierto && <GrupoServicios inicio={porGrupo} />}
    </div>
    <button ref={boton} type="button" className="more flex items-center justify-between w-full text-left gap-4"
      aria-controls="otras-areas" aria-expanded={abierto} onClick={event => {
        event.currentTarget.focus({ preventScroll: true })
        abrir(!abierto)
      }}>
      <span>Otras áreas de atención
        <small>{abierto ? 'Ocultar áreas adicionales' : 'Ver carillas, estética, prótesis, endodoncia y odontología general'}</small>
      </span>
      <Icono nombre="flecha" size={22} />
    </button>
  </section>
}
