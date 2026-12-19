import type { servicios } from './consulta'

const trazos = {
  ortodoncia: <path d="M5 14C5 6 13 3 24 3s19 3 19 11c0 7-4 20-8 27-2 4-4 5-6 5-5 0-1-14-5-14s0 14-5 14c-2 0-4-1-6-5C9 34 5 21 5 14Zm8 6q11 5 22 0m-21-2v5m10-3v6m10-8v5" />,
  ortopedia: <path d="M31 5c-9 1-15 10-15 18 0 5-2 10-6 13l9 1c2 7 7 10 14 9M16 23h8m5-9c4 4 6 8 4 12l-1 1 7 5-7 2c-1 5-4 7-9 8" />,
  sueno: <path d="M28 5C20 7 14 15 15 24c1 6-1 10-6 14l10 1c3 5 7 7 15 6M26 17q6 4 4 9l6 4-6 3m6-16q3 1 5 5m-5-12q6 2 8 7" />,
  atm: <><path d="M12 7C5 24 11 44 26 44c11 0 16-6 17-16M16 18q11 4 20-1M16 27q8 10 20 4M23 13h6" /><circle cx="34" cy="13" r="5" /></>,
  implante: <path d="M24 4C14 4 7 10 9 20c2 11 5 20 10 20h10c5 0 8-9 10-20C41 10 34 4 24 4ZM31 10q4 7 0 15M22 40v-8q2-6 4 0v8m-7-5h10m-5 5v7m-3-2h6" />,
  carillas: <path d="M6 17C8 8 40 8 42 17c-2 15-9 24-18 24S8 32 6 17Zm4 1q14 10 28 0M16 21v9m8-7v11m8-13v9" />,
  estetica: <path d="M6 17C8 8 40 8 42 17c-2 15-8 24-18 24S8 32 6 17Zm3 0q15 11 30 0M15 20v9m9-6v10m9-13v9" />,
  protesis: <path d="M9 20q15-13 30 0M7 28q17 14 34 0M11 21v9m9-13v17m9-17v17m9-13v9M6 39h36" />,
  endodoncia: <path d="M24 3C13 3 6 6 8 16c2 11 6 28 12 28 4 0 0-14 4-14s0 14 4 14c6 0 10-17 12-28C42 6 35 3 24 3Zm0 7v16m-6-10 6 10 6-10" />,
  revisiones: <path d="M24 4C13 4 6 8 8 18c2 9 6 25 12 25 4 0 0-13 4-13s0 13 4 13c6 0 10-16 12-25C42 8 35 4 24 4Zm-7 18 5 5 10-12" />,
}

export function Diente({ tipo }: { tipo: typeof servicios[number]['icono'] }) {
  return <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{trazos[tipo]}</svg>
}

const controles = {
  flecha: <path d="M4 12h15m-6.5-6.5L19 12l-6.5 6.5" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".85" fill="currentColor" /></>,
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  cerrar: <path d="m5 5 14 14M19 5 5 19" />,
  sonrisa: <><circle cx="12" cy="12" r="10" /><path d="M7 13q5 8 10 0M9 9v.4M15 9v.4" /></>,
  whatsapp: <><path d="M3.8 17a9.5 9.5 0 1 1 3.4 3.2l-5 1.5Z" /><path d="M7.3 7.3q1.3-1.6 2.1.1l1.1 2.3-1.2 1.6q1.2 2.4 3.8 3.4l1.5-1.7 3 1.5c.3 2-1.7 3.4-3.8 2.7C9.4 16 5 10.6 7.3 7.3Z" /></>,
}

export function Icono({ nombre, size = 18 }: { nombre: keyof typeof controles; size?: number }) {
  return <svg className={nombre} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {controles[nombre]}
  </svg>
}
