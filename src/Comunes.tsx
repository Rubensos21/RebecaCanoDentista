import type { ReactNode } from 'react'
import { consulta, perfilInstagram, whatsapp, type Foto } from './consulta'
import { Icono } from './Iconos'

export function Marca() {
  return <a className="brand inline-flex items-center gap-3" href="#inicio">
    <img width="44" height="44" src="/favicon.svg" alt="" />
    {consulta.nombre.replace('Dra.', 'Dra')}
  </a>
}

export function Titulo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return <>
    <p className="label">{etiqueta}</p>
    <h2 className="headline">{children}</h2>
  </>
}

export function EnlaceConsulta({ children, tema, className = 'button' }: {
  children: ReactNode
  tema?: string
  className?: string
}) {
  return <a className={className} href={whatsapp(tema) ?? '#contacto'}>
    {children}<Icono nombre="flecha" />
  </a>
}

export function Instagram({ children, className = 'social inline-flex items-center gap-2' }: {
  children: ReactNode
  className?: string
}) {
  const instagram = perfilInstagram()
  return instagram && <a className={className} href={instagram}>
    <Icono nombre="instagram" />{children}
  </a>
}

export function Arco({ foto, portada = false }: { foto: Foto; portada?: boolean }) {
  return <figure className={`arch relative ${portada ? 'cover' : 'reception'}`}>
    <img className="absolute inset-0 size-full object-cover" alt={foto.alt} src={foto.src} srcSet={foto.srcSet}
      width={portada ? 605 : 448} height={portada ? 807 : 560}
      sizes={portada ? '(max-width: 759px) 92vw, (max-width: 1330px) 46vw, 605px'
        : '(max-width: 759px) 92vw, (max-width: 1260px) 37vw, 448px'}
      loading={portada ? 'eager' : 'lazy'} fetchPriority={portada ? 'high' : 'auto'} />
    {portada && <figcaption><span>Atención</span><em>con cercanía y dedicación</em></figcaption>}
    {import.meta.env.DEV && foto.provisional && <small>Imagen ilustrativa</small>}
  </figure>
}
