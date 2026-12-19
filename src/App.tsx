import { useEffect, useRef, useState } from 'react'
import { consulta, muestra, perfilInstagram, whatsapp } from './consulta'
import { Arco, EnlaceConsulta, Instagram, Marca, Titulo } from './Comunes'
import { Icono } from './Iconos'
import { Areas } from './Areas'
import { Experiencias } from './Experiencias'
import './App.css'

const hayAreas = consulta.serviciosConfirmados || !!muestra
const hayPerfil = !!(muestra || consulta.especialidad || consulta.cedula || consulta.biografia || consulta.recepcion)
const instagram = perfilInstagram()

function Cabecera() {
  const [abierto, abrir] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!abierto) return
    nav.current?.querySelector('a')?.focus()
    const escritorio = matchMedia('(min-width: 760px)')
    const cerrar = () => abrir(false)
    escritorio.addEventListener('change', cerrar)
    return () => escritorio.removeEventListener('change', cerrar)
  }, [abierto])

  return <header className="wide flex items-center justify-between" id="inicio" tabIndex={-1}>
    <Marca />
    <div className="navigation" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) abrir(false)
    }} onKeyDown={event => {
      if (event.key === 'Escape' && abierto) {
        abrir(false)
        boton.current?.focus()
      }
    }}>
      <button ref={boton} aria-expanded={abierto} aria-controls="navegacion"
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => abrir(!abierto)}>
        <Icono nombre={abierto ? 'cerrar' : 'menu'} size={24} />
      </button>
      <nav ref={nav} id="navegacion" aria-label="Principal" onClick={() => abrir(false)}>
        {hayAreas && <a href="#areas">Áreas</a>}
        <a href="#clinica">Sobre la clínica</a>
        {hayPerfil && <a href="#perfil">Perfil profesional</a>}
        <a href="#contacto">Contacto</a>
      </nav>
    </div>
  </header>
}

function Portada() {
  const foto = consulta.consultorio ?? muestra?.consultorio
  return <>
    <section className="wrap hero grid items-center">
      <div>
        <p className="label">Atención odontológica para niños</p>
        <h1>Una forma de hacer <br />odontología centrada <br />en <em>tu comodidad y tu <br />calidad de vida.</em></h1>
        <p className="intro">Conoce el trabajo de la Dra. Rebeca Cano y ponte en contacto para resolver dudas o pedir información sobre las consultas.</p>
        <div className="actions flex flex-wrap">
          <a href="#contacto" className="button">Solicitar información<Icono nombre="flecha" /></a>
          <Instagram className="button secondary">Ver Instagram</Instagram>
        </div>
      </div>
      {foto && <Arco foto={foto} portada />}
    </section>
    {(muestra || whatsapp() || instagram) && <section className="wrap agenda flex justify-between">
      <div>
        <h2>Agenda tu consulta</h2>
        <p>Habla directamente con nuestro equipo para consultar los horarios disponibles y recibir las indicaciones iniciales.</p>
      </div>
      <EnlaceConsulta>{whatsapp() || muestra ? 'Agendar por WhatsApp' : 'Consultar disponibilidad'}</EnlaceConsulta>
    </section>}
  </>
}

function Clinica() {
  const equipo = consulta.equipo || muestra?.equipo
  const foto = consulta.recepcion ?? muestra?.recepcion
  return <>
    <section id="clinica" tabIndex={-1} className="wrap clinic grid justify-between">
      <div>
        <Titulo etiqueta="Sobre la clínica">Una comunicación clara en cada etapa de tu atención.</Titulo>
        <p className="motto"><em>Practicamos una odontología humanizada</em></p>
      </div>
      <div className="story">
        <p>Creemos que la excelencia en odontología combina la tecnología de vanguardia con un trato humano.</p>
        {equipo && <p>{equipo}</p>}
        <p>Aquí, cada consulta comienza escuchándote con atención para comprender tus deseos y necesidades y transformar tu sonrisa con un trato cercano y personalizado.</p>
      </div>
    </section>
    {hayPerfil && <section id="perfil" tabIndex={-1} className="wrap profile grid items-center">
      {foto && <Arco foto={foto} />}
      <div className="bio relative">
        <Titulo etiqueta="Perfil profesional">{consulta.nombre}</Titulo>
        <Credenciales />
        {consulta.biografia ? <p>{consulta.biografia}</p> : muestra && <p>Biografía profesional pendiente de confirmación.</p>}
        <Instagram>Seguir en Instagram</Instagram>
      </div>
    </section>}
  </>
}

function Credenciales() {
  const datos = [consulta.especialidad, consulta.cedula && `Cédula profesional ${consulta.cedula}`].filter(Boolean)
  return datos.length ? <p className="credentials">{datos.join(' · ')}</p> : null
}

function Contacto() {
  const enlace = whatsapp()
  const telefono = ('+' + consulta.whatsapp).replace(/^\+52(\d{3})(\d{3})(\d{4})$/, '+52 $1 $2 $3')
  const horario = consulta.horario || muestra?.horario
  const hayDatos = enlace || horario || consulta.direccion
  const hayCanal = enlace || instagram || muestra
  return <section id="contacto" tabIndex={-1}>
    <div className="wide contact grid justify-between">
      <div>
        <Titulo etiqueta={hayCanal ? '¿Hablamos?' : 'Contacto'}>
          {hayCanal ? 'Tu atención puede empezar con un mensaje.' : 'Información de la consulta.'}
        </Titulo>
        {hayCanal ?
          <p>Ponte en contacto para resolver dudas o pedir información sobre las consultas.</p> :
          <p>En este momento no hay un canal de contacto disponible.</p>}
        {enlace ? <EnlaceConsulta>Hablar por WhatsApp</EnlaceConsulta> :
          <Instagram className="button">Ver Instagram</Instagram>}
      </div>
      {hayDatos && <div className="details">
        <h3>Información de atención</h3>
        <dl>
          {enlace && <div><dt>WhatsApp</dt><dd><a href={enlace}>{telefono}</a></dd></div>}
          {(consulta.direccion || muestra) && <div><dt>Ubicación</dt><dd>{consulta.direccion || 'Por confirmar'}</dd></div>}
          {horario && <div><dt>Horario</dt><dd>{horario}</dd></div>}
        </dl>
        {muestra && !consulta.horario && <small>Horario pendiente de confirmación.</small>}
      </div>}
    </div>
  </section>
}

// Al llegar a los controles o al pie, se conserva la vía de contacto dentro del flujo.
function AccesoFlotante({ href }: { href: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const boton = ref.current
    if (!boton) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute('data-visible', entry.isIntersecting)
    }, { rootMargin: '0px 0px 12px' })
    document.querySelectorAll('video, footer, .carousel-controls, #areas, #contacto')
      .forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return <a ref={ref} href={href} className="floating" aria-label="Consultar por WhatsApp">
    <Icono nombre="whatsapp" size={26} />
  </a>
}

export default function App() {
  const enlace = whatsapp()
  return <>
    <a href="#contenido" className="skip">Saltar al contenido</a>
    <Cabecera />
    <main id="contenido" tabIndex={-1}>
      <Portada />
      {hayAreas && <Areas />}
      <Clinica />
      <Experiencias />
      <Contacto />
    </main>
    <footer className="wide">
      <div className="footer-links flex items-center justify-between">
        <div><Marca /><Credenciales /></div>
        <div className="flex items-center gap-6">
          {instagram && <a href={instagram}>Instagram</a>}
          <a href="#inicio">Volver al inicio</a>
        </div>
      </div>
      <p>© {new Date().getFullYear()} {consulta.nombre}. Todos los derechos reservados.</p>
    </footer>
    {enlace && <AccesoFlotante href={enlace} />}
  </>
}
