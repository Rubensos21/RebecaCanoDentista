import { expect, test, type Page } from '@playwright/test'

const sizes = [
  [320, 640], [375, 667], [390, 844], [768, 1024], [844, 390],
  [640, 400], [1024, 768], [1280, 800], [1370, 900], [1440, 900], [1920, 1080],
]

const errors = new WeakMap<Page, string[]>()
test.beforeEach(async ({ page }) => {
  const problems: string[] = []
  errors.set(page, problems)
  page.on('pageerror', error => problems.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') problems.push(msg.text()) })
  page.on('response', res => { if (res.status() >= 400) problems.push(res.url()) })
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:)/, route => {
    problems.push(route.request().url())
    return route.abort()
  })
  page.on('requestfailed', req => {
    if (req.failure()?.errorText !== 'net::ERR_ABORTED') problems.push(req.url())
  })
})
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]))

async function open(page: Page, path = '/') {
  await page.goto(path)
  await expect(page.locator('h1')).toHaveCount(1)
  await page.evaluate(() => document.fonts.ready)
}

async function checkWidth(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
  expect(await page.locator('h1,h2,h3,p,a,button,video,figure').evaluateAll(nodes =>
    nodes.filter(el => {
      const r = el.getBoundingClientRect()
      return r.width && !el.closest('[aria-hidden=true]') && !el.matches('[href="#contenido"]') &&
        (r.left < -1 || r.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0)
    }).map(el => el.outerHTML.slice(0, 120)),
  )).toEqual([])
}

for (const [width, height] of sizes) {
  test(`composición ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await open(page)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('tu comodidad')
    await expect(page.locator('#areas article')).toHaveCount(5)
    if (width >= 1280) {
      await expect(page.getByRole('link', { name: 'Solicitar información' })).toBeInViewport({ ratio: 1 })
      const lines = await page.locator('h1').evaluate(h => h.clientHeight / parseFloat(getComputedStyle(h).lineHeight))
      expect(Math.round(lines)).toBe(4)
    }
    await checkWidth(page)
    if (width === 1370) {
      const fuentes = await page.evaluate(() => performance.getEntriesByType('resource')
        .filter(r => r.name.includes('.woff2')).map(r => new URL(r.name).pathname.split('/').at(-1)))
      expect(fuentes.sort()).toEqual(['dm-sans-latin-wght-normal.woff2', 'playfair-display-latin-wght-italic.woff2'])
      const boxes = [
        ['.cover', 717, 112, 605, 807], ['.agenda', 105, 991, 1160, 121],
        ['.services article:first-child', 105, 1485, 215, 425], ['.reception', 125, 2744, 448, 560],
        ['.bio', 553, 2770, 692, 508], ['.rating', 105, 3398, 1160, 124],
        ['.carousel', 643, 3618, 622, 406], ['.video-frame', 845, 4146, 420, 525],
      ] as const
      for (const [selector, x, y, w, h] of boxes) {
        const box = (await page.locator(selector).boundingBox())!
        expect(Math.abs(box.x - x), selector).toBeLessThan(4)
        expect(Math.abs(box.y - y), selector).toBeLessThan(12)
        expect(Math.abs(box.width - w), selector).toBeLessThan(4)
        expect(Math.abs(box.height - h), selector).toBeLessThan(6)
      }
      const contact = (await page.locator('#contacto').boundingBox())!
      expect(Math.abs(contact.y - 4791)).toBeLessThan(12)
    }
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.72) {
        window.scrollTo(0, y)
        await new Promise(requestAnimationFrame)
      }
      await Promise.all([...document.images].map(img => img.decode()))
      window.scrollTo(0, 0)
    })
    for (const card of await page.locator('#areas article').all()) await expect(card).toHaveCSS('opacity', '1')
    expect(await page.locator('a:visible, button:visible').evaluateAll(items =>
      items.filter(el => {
        const { width, height } = el.getBoundingClientRect()
        return width < 44 || height < 44
      }).map(el => el.outerHTML.slice(0, 100)),
    )).toEqual([])
    if ([390, 768, 1370, 1440].includes(width)) {
      await page.screenshot({ path: `capturas/landing-${width}.png`, fullPage: true })
    }
  })
}

test('menú móvil, foco, Escape, anclas y regreso al inicio', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await open(page)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  const menu = page.getByRole('button', { name: /menú/ })
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('navigation').getByRole('link').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  for (const id of ['areas', 'clinica', 'perfil', 'contacto']) {
    await menu.click()
    await page.locator(`nav a[href="#${id}"]`).click()
    await expect(page).toHaveURL(new RegExp('#' + id + '$'))
    await expect(page.locator('#' + id)).toBeInViewport()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  }
  await page.getByText('Volver al inicio').click()
  await expect(page.locator('header')).toBeInViewport()
  await menu.click()
  await page.setViewportSize({ width: 1024, height: 768 })
  await expect(menu).toBeHidden()
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('sin WhatsApp las diez áreas llevan a contacto', async ({ page }) => {
  await conDatos(page, { whatsapp: '' })
  const disclosure = page.getByRole('button', { name: /Otras áreas/ })
  await disclosure.focus()
  await page.keyboard.press('Space')
  await expect(disclosure).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#areas a[href="#contacto"]')).toHaveCount(10)
  await expect(page.getByRole('heading', { name: 'Endodoncia' })).toBeVisible()
  await disclosure.click()
  await expect(page.getByRole('heading', { name: 'Endodoncia' })).toBeHidden()
  await expect(page.locator('a[href*="wa.me"], a[href*="instagram"], #contacto a[href="#contacto"], video')).toHaveCount(0)
  await page.getByRole('link', { name: 'Solicitar información' }).click()
  await expect(page.locator('#contacto')).toBeInViewport()
})

for (const width of [1370, 1280, 1121, 768, 390, 320]) {
  test(`otras áreas muestra las tarjetas 06 a 10 antes del control a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page)
    const boton = page.getByRole('button', { name: /Otras áreas de atención/ })
    const fichas = page.locator('#areas article')
    await expect(fichas).toHaveCount(5)
    await boton.click()
    await expect(fichas).toHaveCount(10)
    const nuevas = page.locator('#otras-areas')
    await expect(nuevas.getByRole('heading')).toHaveText([
      'Carillas dentales y ultrafinas', 'Estética dental y blanqueamiento',
      'Prótesis dental', 'Endodoncia', 'Odontología general y revisiones',
    ])
    await expect(nuevas.locator('em')).toHaveText(['06', '07', '08', '09', '10'])
    await expect(nuevas.getByRole('link')).toHaveCount(5)
    await expect(boton).toContainText('Ocultar áreas adicionales')
    await expect(fichas.nth(5)).toBeInViewport()
    await expect(page.locator('.floating')).toBeHidden()
    const posiciones = await fichas.evaluateAll(cards => cards.map(card => ({
      y: card.getBoundingClientRect().top, fondo: getComputedStyle(card).backgroundColor,
    })))
    for (let i = 5; i < 10; i++) {
      expect(posiciones[i].fondo).toBe(posiciones[i % 2].fondo)
      if (width > 1120) expect(posiciones[i].y).toBe(posiciones[5].y)
    }
    expect((await boton.boundingBox())!.y).toBeGreaterThan(posiciones[9].y)
    if (width > 1120) {
      await expect(boton).toBeInViewport({ ratio: 1 })
      const lineas = await nuevas.locator('h3').nth(1).evaluate(h => h.clientHeight / parseFloat(getComputedStyle(h).lineHeight))
      expect(Math.round(lineas)).toBeLessThanOrEqual(3)
    }
    await checkWidth(page)
    if (width === 1370) await page.locator('#areas').screenshot({ path: 'capturas/areas-abiertas.png' })
    if (width === 390) await nuevas.screenshot({ path: 'capturas/areas-movil.png' })
    await page.keyboard.press('Tab')
    await expect(nuevas.getByRole('link').first()).toBeFocused()
    await boton.click()
    await expect(boton).toHaveAttribute('aria-expanded', 'false')
    await expect(boton).toBeInViewport()
    await expect(fichas).toHaveCount(5)
  })
}

test('el botón de contacto prepara el mensaje al WhatsApp de la consulta', async ({ page }) => {
  await page.setViewportSize({ width: 1370, height: 900 })
  await open(page, '/#contacto')
  const boton = page.getByRole('link', { name: 'Hablar por WhatsApp', exact: true })
  await expect(boton).toBeVisible()
  const texto = 'Hola, quisiera información sobre las consultas. ¿Qué horarios tienen disponibles?'
  const destino = 'https://wa.me/522226802839?text=' + encodeURIComponent(texto)
  await expect(boton).toHaveAttribute('href', destino)
  await expect(page.locator('#contacto dd a')).toHaveAttribute('href', destino)
  await expect(page.locator('#contacto dd a')).toHaveText('+52 222 680 2839')
  await page.locator('#contacto').screenshot({ path: 'capturas/contacto.png' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('#contacto').screenshot({ path: 'capturas/contacto-movil.png' })
})

test('carrusel manual, teclado, arrastre y movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  await expect(page.locator('#areas article').first()).toHaveCSS('transform', 'none')
  const next = page.getByRole('button', { name: 'Testimonio siguiente' })
  const status = page.getByRole('status')
  await next.click()
  await expect(status).toHaveText('Testimonio 2 de 2')
  await next.press('ArrowLeft')
  await expect(status).toHaveText('Testimonio 1 de 2')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const quote = page.locator('blockquote:visible').first()
  await quote.scrollIntoViewIfNeeded()
  const { x, y, width } = (await quote.boundingBox())!
  await page.mouse.move(x + width * .8, y + 14)
  await page.mouse.down()
  await page.mouse.move(x - 90, y + 14, { steps: 7 })
  await page.mouse.up()
  await expect(status).toHaveText('Testimonio 2 de 2')
})

const produccion = 'http://127.0.0.1:4175/'

test('producción incluye las secciones, las fotos locales y las diez áreas', async ({ page }) => {
  await open(page, produccion)
  await expect(page.locator('#areas article')).toHaveCount(5)
  for (const selector of ['.cover', '.agenda', '#clinica', '#perfil', '.rating', '.carousel', '.video-frame', '#contacto', 'footer']) {
    await expect(page.locator(selector)).toBeVisible()
  }
  await expect(page.locator('.arch img')).toHaveCount(2)
  for (const foto of await page.locator('.arch img').all()) {
    await expect(foto).toHaveAttribute('src', /^\/assets\/.+\.webp$/)
    await expect(foto).toHaveAttribute('srcset', /^\/assets\/.+\.webp \d+w, \/assets\/.+\.webp \d+w$/)
  }
  const abrir = page.getByRole('button', { name: /Otras áreas/ })
  await abrir.click()
  await expect(page.locator('#areas article em')).toHaveText(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'])
  await expect(page.locator('#areas a[href^="https://wa.me/522226802839?text="]')).toHaveCount(10)
  await expect(page.locator('a[href=""], a[href="#"], video')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Hablar por WhatsApp' })).toBeVisible()
  for (const link of await page.locator('a[href^="http"]').all()) {
    await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\/522226802839\?text=Hola/)
  }
  for (const link of await page.locator('a[href^="#"]').all()) {
    await expect(page.locator((await link.getAttribute('href'))!)).toHaveCount(1)
  }
  await checkWidth(page)
  await abrir.click()
  await expect(page.locator('#otras-areas')).toBeHidden()
})

for (const [width, height] of [[1370, 900], [768, 1024], [390, 844]]) {
  test(`producción coincide visualmente con desarrollo a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    async function capturar(url: string) {
      await open(page, url)
      await page.mouse.move(0, 0)
      await page.locator('.reception').scrollIntoViewIfNeeded()
      await page.waitForFunction(() => [...document.images].every(img => img.complete && img.naturalWidth > 0))
      await page.evaluate(async () => {
        await Promise.all([...document.images].map(img => img.decode()))
        window.scrollTo(0, 0)
        // El acceso flotante se ajusta al contenido visible mediante IntersectionObserver.
        await new Promise(requestAnimationFrame)
        await new Promise(requestAnimationFrame)
      })
      const path = url === produccion && width === 1370 ? 'capturas/produccion.png' : undefined
      const pagina = await page.screenshot({ fullPage: true, path })
      await page.getByRole('button', { name: /Otras áreas/ }).click()
      await expect(page.locator('#areas article')).toHaveCount(10)
      await expect(page.locator('.floating')).toBeHidden()
      const areas = await page.locator('#areas').screenshot()
      return { pagina, areas }
    }
    const local = await capturar('/')
    const dist = await capturar(produccion)
    expect(dist.pagina.equals(local.pagina), 'Página completa').toBe(true)
    expect(dist.areas.equals(local.areas), 'Áreas desplegadas').toBe(true)
  })
}

// Se cambia únicamente el registro de datos de este navegador. No hay interruptores
// de prueba en la página ni números de prueba en el paquete de producción.
async function conDatos(page: Page, values: Record<string, unknown>) {
  await page.route('**/src/consulta.ts*', async route => {
    const response = await route.fetch()
    const body = await response.text() + '\nObject.assign(consulta, ' + JSON.stringify(values) + ')'
    await route.fulfill({ response, body })
  })
  await open(page)
}

test('un testimonio queda visible sin controles ni carrusel activo', async ({ page }) => {
  await conDatos(page, { testimonios: [{ nombre: 'Ficha A', texto: 'Prueba de lectura.' }] })
  await expect(page.getByRole('blockquote')).toHaveText('Prueba de lectura.')
  await expect(page.getByRole('button', { name: /Testimonio/ })).toHaveCount(0)
  await expect(page.getByRole('status')).toHaveCount(0)
})

test('los borradores son editables, específicos de cada área y solo apuntan al número configurado', async ({ page }) => {
  await conDatos(page, {
    whatsapp: '12025550123', instagram: 'prueba_local', biografia: 'Ficha de prueba.',
  })
  const flotante = page.getByRole('link', { name: 'Consultar por WhatsApp' })
  await expect(flotante).toBeVisible()
  const redes = page.locator('a[href^="https://www.instagram.com/"]')
  await expect(redes).toHaveCount(3)
  for (const link of await redes.all()) await expect(link).toHaveAttribute('href', 'https://www.instagram.com/prueba_local/')
  await page.getByRole('button', { name: /Otras áreas/ }).click()
  const temas = ['ortodoncia e Invisalign', 'ortopedia facial', 'medicina del sueño', 'ATM, DTM y bruxismo',
    'implantes dentales', 'carillas dentales y ultrafinas', 'estética dental y blanqueamiento',
    'prótesis dental', 'endodoncia', 'odontología general y revisiones']
  const links = page.locator('#areas a')
  await expect(links).toHaveCount(temas.length)
  for (const [i, tema] of temas.entries()) {
    const texto = 'Hola, quisiera información sobre las consultas de ' + tema + '. ¿Qué horarios tienen disponibles?'
    await expect(links.nth(i)).toHaveAttribute('href', 'https://wa.me/12025550123?text=' + encodeURIComponent(texto))
  }
  await page.locator('footer').scrollIntoViewIfNeeded()
  await expect(flotante).toBeHidden()
  await expect(page.getByRole('link', { name: 'Hablar por WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/12025550123\?text=Hola/)
})

test('datos incompletos no crean enlaces ni reproductores rotos', async ({ page }) => {
  await conDatos(page, { whatsapp: '+00 123', instagram: '../perfil', video: { src: '/sin-poster.webm' } })
  await expect(page.locator('video, a[href^="https"]')).toHaveCount(0)
  await expect(page.locator('#contacto')).toBeVisible()
})

test('vídeo local con controles, póster y subtítulos, sin descarga inicial', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  const bytes = await page.evaluate(async () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const stream = canvas.captureStream(15)
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' })
    const ready = new Promise<Blob>(resolve => { recorder.ondataavailable = e => resolve(e.data) })
    recorder.start()
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(i, i, 20, 20)
      await new Promise(requestAnimationFrame)
    }
    recorder.stop()
    const blob = await ready
    stream.getTracks().forEach(track => track.stop())
    return Array.from(new Uint8Array(await blob.arrayBuffer()))
  })
  let peticiones = 0
  await page.route('**/ficha.webm', route => {
    peticiones++
    return route.fulfill({ contentType: 'video/webm', body: Buffer.from(bytes) })
  })
  await page.route('**/ficha.vtt', route => route.fulfill({
    contentType: 'text/vtt', body: 'WEBVTT\n\n00:00:00.000 --> 00:00:03.000\nSubtítulo de prueba\n',
  }))
  await conDatos(page, {
    whatsapp: '12025550123',
    video: { src: '/ficha.webm', poster: '/favicon.svg', subtitulos: '/ficha.vtt' },
  })
  const video = page.locator('video')
  await video.scrollIntoViewIfNeeded()
  await expect(video).toHaveJSProperty('controls', true)
  await expect(video).toHaveJSProperty('playsInline', true)
  await expect(video).toHaveAttribute('preload', 'none')
  await expect(video).toHaveAttribute('poster', '/favicon.svg')
  await expect(video.locator('track[srclang="es"]')).toHaveJSProperty('readyState', 2)
  await expect(page.getByRole('link', { name: 'Consultar por WhatsApp' })).toBeHidden()
  expect(peticiones).toBe(0)
  await video.evaluate((el: HTMLVideoElement) => el.play())
  expect(peticiones).toBeGreaterThan(0)
  await checkWidth(page)
})

test('texto al 200 % y cambio de tamaño mantienen legibles las acciones', async ({ page }) => {
  await open(page)
  await page.getByRole('button', { name: /Otras áreas/ }).click()
  await page.addStyleTag({ content: 'html { font-size: 200% }' })
  for (const width of [1370, 1280, 1121, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 })
    await checkWidth(page)
  }
})
