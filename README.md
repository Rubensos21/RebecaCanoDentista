# Dra. Rebeca Cano

Landing local en español. React y TypeScript sobre Vite, con Tailwind CSS 4, GSAP ScrollTrigger y Embla.

## Revisar la página

Usar pnpm desde la raíz. En este equipo las dependencias y Chromium ya están disponibles. En otra instalación ejecutar primero `pnpm install --frozen-lockfile` y, si hace falta, `pnpm exec playwright install chromium`.

```sh
pnpm dev
```

- La [vista local](http://localhost:5173/) muestra la maqueta completa. Los dos interiores son ilustrativos y el horario está pendiente de confirmación. El carrusel utiliza fichas de posición sin atribuir opiniones a nadie.
- La [vista sin muestras](http://localhost:5173/?publicable) permite revisar los datos disponibles sin recompilar. También se puede añadir `?publicable` al puerto que indique Vite.
- `pnpm build` genera la versión pública en `dist/` sin los recursos de muestra. `pnpm preview` sirve esa compilación en local. No se ha desplegado.
- El panel de Vite está desactivado para que no tape las capturas. Se puede activar iniciando el servidor con la variable de entorno `VITE_DEVTOOLS=1`.

## Contenido y publicación

**El único registro de pendientes es [src/consulta.ts](src/consulta.ts).** Cada campo tiene un comentario con el formato y el bloque que activa. Completarlo únicamente con información confirmada y conservar los permisos de publicación. Colocar solo archivos aprobados en `public/`. El PNG de referencia no se usa en la aplicación.

«Hablar por WhatsApp» prepara un mensaje editable para el número confirmado **+52 222 680 2839**. Cada tarjeta incluye el nombre del área en el borrador. Si falta el número, las consultas llevan a Contacto. La web no envía mensajes automáticamente, registra datos ni reserva citas. Los enlaces sociales requieren un usuario confirmado.

En [Áreas](http://localhost:5173/#areas), «Otras áreas de atención» muestra las fichas 06 a 10 antes del mismo botón. Al abrirlas, el foco pasa al grupo y la tecla Tab recorre las consultas desde la ficha 06. Las diez fichas están disponibles en desarrollo. Para incluirlas en la compilación pública, revisar la oferta y los textos de la clínica y activar `serviciosConfirmados` en el registro editorial.

La salida actual de producción es informativa. Solo incluye las secciones que tienen contenido disponible y omite sus anclas cuando faltan. El símbolo dental es una recreación vectorial de la referencia. Validar su uso antes de publicar. La URL canónica, las etiquetas sociales y los datos estructurados quedan fuera hasta disponer de una URL y recursos definitivos.

## Comprobación reproducible

```sh
pnpm lint
pnpm build
pnpm exec playwright test
```

[Playwright](playwright.config.ts) arranca Vite en 127.0.0.1 con los puertos 4174 para desarrollo y 4175 para la compilación. Ambos deben estar libres. Las [pruebas](tests/landing.spec.ts) utilizan Chromium, bloquean solicitudes externas y controlan errores de página, consola y recursos. Las pruebas de enlaces, vídeo, subtítulos y testimonio individual sustituyen datos solo dentro del navegador de prueba. El vídeo se produce en memoria. No se abren WhatsApp ni Instagram.

Las capturas se regeneran tras cargar las fuentes, recorrer el documento y esperar el estado final de las tarjetas. El tamaño de referencia sirve para comparar la composición. El CSS no fija la altura de la página.

| Escritorio | Tableta | Móvil | Producción |
| --- | --- | --- | --- |
| [1370 px](capturas/landing-1370.png) · [1440 px](capturas/landing-1440.png) | [768 px](capturas/landing-768.png) | [390 px](capturas/landing-390.png) | [Sin muestras](capturas/produccion.png) |

[Contacto en escritorio](capturas/contacto.png) · [Contacto en móvil](capturas/contacto-movil.png) · [Áreas desplegadas en escritorio](capturas/areas-abiertas.png) · [Fichas adicionales en móvil](capturas/areas-movil.png)

Las pruebas parten de la configuración con WhatsApp confirmado. Al incorporar datos reales, actualizar las expectativas de contenido correspondientes. No usar las capturas de la maqueta como publicaciones.

### Resultado de la revisión local

Las pruebas de Chromium cubren anchos de 320, 375, 390, 640, 768, 844, 1024, 1121, 1280, 1370, 1440 y 1920 px. Incluyen el texto al 200 %, el despliegue de las tarjetas, los destinos de WhatsApp, la navegación con teclado y Escape, el movimiento reducido, el carrusel con cero, uno y varios elementos y la reproducción con subtítulos. Se verificó por separado el deslizamiento táctil emulado y el cambio a orientación horizontal. No se probaron dispositivos físicos.

La comparación local de Impeccable a 1370 px, anterior a la activación de WhatsApp, arrojó una similitud global del 95 %. Las pruebas de composición comprueban las posiciones siguientes con las tarjetas adicionales plegadas.

| Elemento | Referencia | Captura redondeada |
| --- | --- | --- |
| Foto de portada | x 717, y 112, 605 × 807 | x 717, y 112, 605 × 807 |
| Agenda | y 991, 1160 × 121 | y 991, 1160 × 121 |
| Primera tarjeta | y 1485, 215 × 425 | y 1485, 215 × 425 |
| Panel del perfil | y 2770, 692 × 508 | y 2770, 692 × 508 |
| Marco de vídeo | y 4146, 420 × 525 | y 4146, 420 × 525 |
| Inicio de contacto | y 4791 | y 4791 |

## Decisiones visuales

- Los textos y enlaces son HTML. Los diez iconos de área y los controles están dibujados en SVG. Los marcos reservan espacio antes de que carguen los medios.
- Se importan los estilos de peso variable solicitados de Fontsource con `font-display: swap`. Chromium descarga únicamente los dos subconjuntos latinos. Se verifica en la prueba de 1370 px.
- El azul de la cursiva grande `#4C91CE` sobre el fondo general alcanza 3,04 a 1. Los números de las tarjetas usan `#4688C5` para superar 3 a 1 en los dos fondos. Los enlaces pequeños y la cita usan `#28608B`. El texto secundario sobre rosa o gris usa `#435969` y los contornos de los controles claros `#6C8093`. El degradado bajo la leyenda blanca se adapta a la altura del texto.
- Se mantienen el rótulo, la cursiva azul, las dos filas de cinco fichas y las sombras desplazadas específicas del diseño aunque las sugerencias generales de Hallmark y Taste desaconsejen esos recursos. La comprobación de Impeccable de imágenes originales y aprobación manual queda abierta. Para la revisión local se usaron medidas, comparación por secciones y Playwright, sin recortar fotos de la maqueta ni crear una identidad de paciente.

[Procedencia de las imágenes de muestra](src/maqueta/ORIGEN.md)
