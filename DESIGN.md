---
name: "Dra. Rebeca Cano"
description: "Arcos fotográficos, cursiva azul y franjas de color en la web de la consulta."
colors:
  paper: "#f4f3f5"
  ink: "#23342f"
  body: "#5e6a65"
  label: "#536779"
  accent: "#4c91ce"
  blue: "#71afe6"
  navy: "#17354e"
  pink: "#e8cad9"
  blush: "#f3e3eb"
  mist: "#e5eaee"
  line: "#c8d1d9"
  plum: "#685665"
  white: "#fff"
  link: "#28608b"
  figure: "#4688c5"
  secondary: "#435969"
  outline: "#6c8093"
  hover: "#87bff0"
  pressed: "#66a7e1"
  green: "#25d366"
  deep-green: "#075e54"
typography:
  display:
    fontFamily: "'DM Sans Variable', system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 4.52vw, 3.875rem)"
    fontWeight: 500
    lineHeight: 1.034
    letterSpacing: "-.093em"
  emphasis:
    fontFamily: "'Playfair Display Variable', Georgia, serif"
    fontSize: "1.032em"
    fontWeight: 450
    lineHeight: 0.9
    letterSpacing: "-.055em"
  headline:
    fontFamily: "'DM Sans Variable', system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 3.95vw, 3.375rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-.082em"
  title:
    fontFamily: "'DM Sans Variable', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 620
    lineHeight: 1.25
    letterSpacing: "-.03em"
  body:
    fontFamily: "'DM Sans Variable', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "'DM Sans Variable', system-ui, sans-serif"
    fontSize: ".75rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: ".14em"
  action:
    fontFamily: "'DM Sans Variable', system-ui, sans-serif"
    fontSize: ".875rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  pill: "99px"
  circle: "50%"
  service: "19px"
  panel: "20px"
spacing:
  margin: "clamp(24px, 5vw, 80px)"
  section-gap: "clamp(72px, 8.76vw, 120px)"
  gap: "21.5px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.navy}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.hover}"
  button-primary-active:
    backgroundColor: "{colors.pressed}"
  button-secondary:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.navy}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.line}"
  navigation-contact:
    rounded: "{rounded.pill}"
    textColor: "{colors.ink}"
  heading-label:
    textColor: "{colors.label}"
    typography: "{typography.label}"
  service-card:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.ink}"
    rounded: "{rounded.service}"
    padding: "36px 32px 28px"
  service-card-even:
    backgroundColor: "{colors.mist}"
  more-areas:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    padding: "20px 28px"
  carousel-control:
    rounded: "{rounded.circle}"
    textColor: "{colors.link}"
  floating-contact:
    backgroundColor: "{colors.green}"
    textColor: "{colors.deep-green}"
    rounded: "{rounded.circle}"
    size: "58px"
---

# Sistema de diseño de la Dra. Rebeca Cano

## Overview

**Arcos fotográficos y cursiva azul**

La portada combina un titular compacto con una fotografía de luz natural. La frase final en cursiva azul pone el acento en la comodidad del paciente.

Los fondos rosa y gris azulado separan grupos de contenido. Los márgenes amplios dejan espacio para las fotografías y para leer los párrafos sin perder de vista la acción principal.

- Columnas asimétricas y arcos de base casi recta.
- Rótulos en mayúsculas con un filete azul.
- Acciones en cápsulas e ilustraciones de trazo fino.

## Colors

Los nombres corresponden a las variables de `src/index.css`. El azul cambia con el tamaño del texto y el fondo.

- **Azules.** La cursiva grande usa `accent` sobre `paper` (3,04:1). En las tarjetas, `figure` mantiene la numeración grande por encima de 3:1 y `link` lleva los enlaces pequeños por encima de 5:1. Las acciones combinan `navy` sobre `blue`.
- **Rosas y grises.** Agenda y contacto usan `pink` con texto `secondary`. El perfil usa `blush` y las experiencias, `mist`. Las tarjetas alternan ambos tonos.
- **Lectura.** Sobre `paper`, los títulos usan `ink`, los párrafos usan `body` y los rótulos usan `label`. El granate del símbolo dental se limita a la marca y los verdes al acceso de WhatsApp.

## Typography

DM Sans Variable en redonda da forma a los títulos, el cuerpo y los controles. Playfair Display Variable en cursiva destaca el cierre del H1, los números, las citas y la leyenda de la foto.

A 1370 px el H1 ocupa cuatro líneas. En móvil se eliminan los saltos forzados, el tamaño ronda los 36–42 px y el interlineado sube a 1,07. El texto de la clínica admite hasta 492 px de ancho con interlineado de 1,8. El filete de los rótulos mide 28 × 1 px y se acorta a 22 px en móvil.

## Layout

El contenido se centra en 1160 px como máximo. Cabecera, contacto y pie admiten 1178 px. A 1370 px, la foto de portada sobresale unos 57 px a la derecha. El panel de perfil cubre 20 px de la foto hasta que el ancho baja a 920 px.

| Ancho de pantalla | Tarjetas por fila | Composición |
| --- | ---: | --- |
| Desde 1121 px | 5 | Dos columnas. La separación de tarjetas baja a 16 px por debajo de 1250 px. |
| 760–1120 px | 3 | Última fila centrada. Se mantienen las dos columnas de texto y foto. |
| 590–759 px | 2 | Menú desplegable, texto antes de la foto y separación de 64 px entre bloques principales. |
| Hasta 589 px | 1 | Acciones apiladas a todo el ancho. Margen lateral fluido de 16 a 24 px. |

## Elevation & Depth

Las superficies son planas. La leyenda blanca se apoya sobre una base oscura con un degradado hacia la foto. Solo la insignia de satisfacción y el acceso flotante llevan sombra sólida de 4 px en ambos ejes. En el marco de vídeo la sombra rosa se desplaza 14 px, o 9 px en móvil.

## Shapes

`Arco` recorta las fotos con `object-fit: cover`. Portada en proporción 3:4 con esquinas inferiores de 22 px. Recepción y marco de vídeo en 4:5 con base de 20 px. Los radios superiores porcentuales de `src/App.css` conservan un tramo plano entre las curvas.

## Components

- **Navegación.** La marca vuelve al inicio. Contacto lleva un contorno fino. El menú móvil enfoca el primer enlace al abrirse y Escape devuelve el foco al botón.
- **Acciones.** Las cápsulas miden al menos 53 px de alto y los controles, 44 × 44 px. El foco usa un contorno marino de 3 px separado 4 px. Con puntero preciso, la acción primaria se aclara y la secundaria cambia a gris. Al pulsar, los controles con movimiento activo se reducen al 97 %.
- **Áreas.** Cada ficha alinea número e ilustración de 48 px arriba y separa el enlace con una línea. El desplegable inferior gira la flecha al abrirse. Las fichas entran una vez desde 14 px más abajo en 460 ms, con 60 ms de desfase.
- **Experiencias.** El carrusel manual ofrece flechas circulares e indicadores cuando hay varias citas. El vídeo usa controles nativos. Con movimiento reducido, las fichas aparecen en su estado final y el carrusel cambia sin transición.

## Do's and Don'ts

### Do

- Mantén el texto de las fotos seleccionable y el foco visible sobre cada fondo.
- Deja que el contenido determine la altura y centra la portada cuando falte la foto.

### Don't

- Evita el azul de la cursiva en texto pequeño sobre las tarjetas.
- Evita animar la portada o avanzar el carrusel automáticamente.
