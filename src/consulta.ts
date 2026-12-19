export type Foto = {
  src: string
  srcSet?: string
  alt: string
  provisional?: boolean
}

export type Testimonio = {
  nombre: string
  texto: string
  foto?: Foto
}

type Consulta = {
  nombre: string
  whatsapp: string
  instagram: string
  direccion: string
  horario: string
  especialidad: string
  cedula: string
  biografia: string
  consultorio?: Foto
  recepcion?: Foto
  equipo: string
  serviciosConfirmados: boolean
  testimonios: Testimonio[]
  video?: { src: string; poster: string; subtitulos: string }
  fuenteSatisfaccionMaxima: string
}

// Único registro editorial. Completar solo con material confirmado y autorizado.
// Archivos definitivos en public/ con rutas desde la raíz, p. ej. /fotos/sala.webp.
export const consulta: Consulta = {
  nombre: 'Dra. Rebeca Cano',
  whatsapp: '522226802839', // Número internacional, solo dígitos. Activa los borradores y el acceso flotante.
  instagram: '', // Usuario confirmado sin @. Añade enlaces en portada, perfil, contacto y pie.
  direccion: '', // Información de atención.
  horario: '', // Información de atención.
  especialidad: '', // Perfil y pie.
  cedula: '', // Perfil y pie.
  biografia: '', // Perfil profesional.
  consultorio: undefined, // Foto de portada 3:4. Indicar src, srcSet y alt.
  recepcion: undefined, // Foto del perfil 4:5. Indicar src, srcSet y alt.
  equipo: '', // Párrafo revisado sobre personal, especialidades y formación en la clínica.
  serviciosConfirmados: false, // Revisar las diez fichas antes de habilitar la sección en producción.
  testimonios: [], // Con autorización para publicar texto, nombre y foto. Dos o más activan controles.
  video: undefined, // Requiere src, poster y subtitulos en español (.vtt). Activa el vídeo.
  fuenteSatisfaccionMaxima: '', // Fuente y fecha que acrediten el máximo. Activa la franja y su fuente.
}

export const servicios = [
  {
    icono: 'ortodoncia',
    titulo: 'Ortodoncia e Invisalign',
    tema: 'ortodoncia e Invisalign',
    descripcion: 'Alineación dental con aparatos fijos o alineadores transparentes.',
    accion: 'Agenda tu evaluación para Invisalign',
  },
  {
    icono: 'ortopedia',
    titulo: 'Ortopedia facial',
    tema: 'ortopedia facial',
    descripcion: 'Acompaña el crecimiento facial y ayuda a corregir las alteraciones de la mordida.',
    accion: 'Agenda una consulta preventiva',
  },
  {
    icono: 'sueno',
    titulo: 'Medicina del sueño',
    tema: 'medicina del sueño',
    descripcion: 'Dispositivos personalizados que ayudan a controlar los ronquidos y la apnea del sueño.',
    accion: 'Mejora la calidad de tu sueño',
  },
  {
    icono: 'atm',
    titulo: 'ATM, DTM y bruxismo',
    tema: 'ATM, DTM y bruxismo',
    descripcion: 'Evaluación y atención del dolor, los chasquidos y la tensión en la articulación de la mandíbula.',
    accion: 'Consulta por dolor facial y DTM',
  },
  {
    icono: 'implante',
    titulo: 'Implantes dentales',
    tema: 'implantes dentales',
    descripcion: 'Reemplazo de dientes perdidos para recuperar la confianza al sonreír y masticar.',
    accion: 'Recupera tu sonrisa',
  },
  {
    icono: 'carillas',
    titulo: 'Carillas dentales y ultrafinas',
    tema: 'carillas dentales y ultrafinas',
    descripcion: 'Soluciones estéticas para mejorar la forma, la proporción y el aspecto de los dientes.',
    accion: 'Transforma tu sonrisa',
  },
  {
    icono: 'estetica',
    titulo: 'Estética dental y blanqueamiento',
    tema: 'estética dental y blanqueamiento',
    descripcion: 'Procedimientos para iluminar la sonrisa y realzar su aspecto natural.',
    accion: 'Consigue una sonrisa más luminosa',
  },
  {
    icono: 'protesis',
    titulo: 'Prótesis dental',
    tema: 'prótesis dental',
    descripcion: 'Rehabilitación de dientes dañados para recuperar la función masticatoria y la armonía de la sonrisa.',
    accion: 'Recupera tu sonrisa y vuelve a masticar con confianza',
  },
  {
    icono: 'endodoncia',
    titulo: 'Endodoncia',
    tema: 'endodoncia',
    descripcion: 'Tratamiento de conducto para aliviar el dolor y conservar el diente natural.',
    accion: 'Solicita atención urgente por dolor dental',
  },
  {
    icono: 'revisiones',
    titulo: 'Odontología general y revisiones',
    tema: 'odontología general y revisiones',
    descripcion: 'Cuidados preventivos, limpieza y seguimiento regular de la salud bucal.',
    accion: 'Agenda tu limpieza o revisión',
  },
] as const

// Esta rama se elimina al compilar. Las muestras nunca se usan como destinos de enlaces.
export const muestra = import.meta.env.DEV && !new URLSearchParams(location.search).has('publicable')
  ? {
      consultorio: {
        src: '/src/maqueta/consultorio-1086.webp',
        srcSet: '/src/maqueta/consultorio-640.webp 640w, /src/maqueta/consultorio-1086.webp 1086w',
        alt: 'Vista ilustrativa de un consultorio con sillón dental junto a una ventana.',
        provisional: true,
      },
      recepcion: {
        src: '/src/maqueta/recepcion-896.webp',
        srcSet: '/src/maqueta/recepcion-448.webp 448w, /src/maqueta/recepcion-896.webp 896w',
        alt: 'Vista ilustrativa de una recepción con flores blancas y luz cálida.',
        provisional: true,
      },
      equipo: 'Nuestro equipo está altamente capacitado y cuenta con especialistas en las principales áreas de la odontología, que se mantienen al día en los principales congresos nacionales e internacionales.',
      horario: 'De lunes a viernes, de 9:00 a 17:30',
      testimonios: [
        { nombre: 'Muestra 01', texto: 'Espacio para un testimonio autorizado.' },
        { nombre: 'Muestra 02', texto: 'Espacio para una segunda experiencia.' },
      ],
    }
  : null

export function perfilInstagram() {
  const usuario = consulta.instagram
  return /^(?!.*\.\.)[a-zA-Z0-9_](?:[a-zA-Z0-9_.]{0,28}[a-zA-Z0-9_])?$/.test(usuario)
    ? `https://www.instagram.com/${usuario}/` : null
}

export function whatsapp(tema?: string) {
  if (!/^[1-9]\d{6,14}$/.test(consulta.whatsapp)) return null
  const mensaje = `Hola, quisiera información sobre las consultas${tema ? ' de ' + tema : ''}. ¿Qué horarios tienen disponibles?`
  return `https://wa.me/${consulta.whatsapp}?text=${encodeURIComponent(mensaje)}`
}
