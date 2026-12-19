# Dra. Rebeca Cano

Landing local en español. React y TypeScript sobre Vite, con Tailwind CSS 4, GSAP ScrollTrigger y Embla.

## Revisar la página

Usar pnpm desde la raíz. En este equipo las dependencias y Chromium ya están disponibles. En otra instalación ejecutar primero `pnpm install --frozen-lockfile` y, si hace falta, `pnpm exec playwright install chromium`.

```sh
pnpm dev
```

- La [vista local](http://localhost:5173/) y la compilación para Vercel usan las mismas secciones, imágenes y tarjetas. No hay que definir variables de entorno ni añadir parámetros a la URL.
- Para revisar la compilación de producción, ejecutar `pnpm build` y después `pnpm preview`. Vite genera `dist/` e incluye las dos resoluciones de cada imagen en `dist/assets/`.
- El panel de Vite está desactivado para que no tape las capturas. Se puede activar iniciando el servidor con la variable de entorno `VITE_DEVTOOLS=1`.

## Contenido y publicación

**El único registro de pendientes es [src/consulta.ts](src/consulta.ts).** Cada campo tiene un comentario con el formato y el bloque que activa. Completarlo únicamente con información confirmada y conservar los permisos de publicación. Colocar solo archivos aprobados en `public/`. El PNG de referencia no se usa en la aplicación.

«Hablar por WhatsApp» prepara un mensaje editable para el número confirmado **+52 222 680 2839**. Cada tarjeta incluye el nombre del área en el borrador. Si falta el número, las consultas llevan a Contacto. La web no envía mensajes automáticamente, registra datos ni reserva citas. Los enlaces sociales requieren un usuario confirmado.

En [Áreas](http://localhost:5173/#areas) se muestran las fichas 01 a 05. «Otras áreas de atención» despliega las fichas 06 a 10 antes del mismo botón. Al abrirlas, el foco pasa al grupo y la tecla Tab recorre las consultas desde la ficha 06.

La compilación conserva los interiores ilustrativos y los espacios reservados para la biografía, las fotos de pacientes, los testimonios y el vídeo. Los datos de `consulta` sustituyen las muestras compartidas al completarlos. El vídeo requiere un archivo, un póster y subtítulos. El horario y la valoración conservan avisos visibles mientras estén pendientes de verificación. Revisar las descripciones de los servicios y del equipo antes de publicar. El símbolo dental es una recreación vectorial de la referencia.

## Comprobación reproducible

```sh
pnpm lint
pnpm build
pnpm exec playwright test
```

[Playwright](playwright.config.ts) arranca Vite en 127.0.0.1 con los puertos 4174 para desarrollo y 4175 para la compilación. Ambos deben estar libres. Las [pruebas](tests/landing.spec.ts) utilizan Chromium, bloquean solicitudes externas y controlan errores de página, consola y recursos. Las pruebas de enlaces, vídeo, subtítulos y testimonio individual sustituyen datos solo dentro del navegador de prueba. El vídeo se produce en memoria. No se abren WhatsApp ni Instagram.

Playwright compara las capturas completas de desarrollo y producción, y vuelve a comparar la sección de áreas con las diez tarjetas desplegadas a 390, 768 y 1370 px. Las capturas se realizan después de cargar las fuentes y las imágenes.

| Escritorio | Tableta | Móvil | Producción |
| --- | --- | --- | --- |
| [1370 px](capturas/landing-1370.png) · [1440 px](capturas/landing-1440.png) | [768 px](capturas/landing-768.png) | [390 px](capturas/landing-390.png) | [1370 px](capturas/produccion.png) |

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
