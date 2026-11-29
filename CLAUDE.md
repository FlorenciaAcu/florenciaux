# CLAUDE.md — Portfolio | Florencia Acuña

Contexto para cualquier sesión de Claude que trabaje en este proyecto.

## Repo de referencia — una sola fuente

El repo es **`FlorenciaAcu/florenciaux`** (público). Es el único.

- No trabajar sobre `FlorenciaAcu/MigraciNPortfolio` ni sobre `FlorenciaAcu/Portfolio`.
  Ambos son exports viejos de Figma Make del mismo código y quedan como respaldo histórico.
- Si aparece una referencia a esos repos en un README, un commit o un archivo, es residuo del
  export — corregirla, no seguirla.
- Clone local: `C:\Users\fasj\Documents\florenciaux`.

## Cómo se trabaja acá

- **Hay dos ramas, y solo esas** (decidido por Florcita el 2026-11-02; antes todo iba a `main`). No crear otras ramas ni abrir PRs.
  - **`main`** = producción (florenciaux.com). Español, más la infraestructura bilingüe **apagada**: `EN_PUBLISHED` y `EN_REVIEW`
    (`src/app/i18n/routes.ts`) vacíos, y stubs vacíos en `src/app/data/en/*`, `i18n/ui.en.ts` y `homeEn`/`homeEnOverlay` de `i18n/home.ts`.
    `scripts/check-i18n.mjs` salta los controles de inglés mientras no haya nada en inglés. El sitio público es solo español.
  - **`develop`** = `main` + las traducciones reales al inglés y el modo revisión (`EN_REVIEW` con las 15 páginas; se ven con `npm run dev`
    o `npm run build:review`). **Todo el trabajo en inglés va acá.** Nada en inglés se publica hasta que Florcita apruebe cada página.
  - Cambios en español → `main`; después se traen a `develop` con un merge de `main`. **`develop` no se mergea a `main` ni se sube sin que ella lo pida.**
  - Si el entorno arranca en otra rama, avisar antes de trabajar.
- **Nunca hacer commit ni push sin autorización explícita de Florcita.** Cuando ella lo autoriza, los commits van
  separados por tema y el push lo hace ella, salvo que pida que lo haga Claude.
- **Claude escribe archivos directo en la carpeta** del clone; aparecen en VS Code.
- Según el entorno, Claude puede o no ejecutar comandos (el entorno Linux dejó de arrancar tras una actualización de
  Windows del 8/9/2026). Si puede, corre `tsc` y el servidor de desarrollo para verificar. Si no puede, o si hay que
  borrar archivos, pasa el comando para que lo corra Florcita desde la terminal de VS Code.
- `.git/` se puede leer, pero no se escribe a mano.
- La página pública `/como-disene-mi-portfolio` (`ReferencesPage.tsx`, contenido en `src/app/data/referencias.ts`, ruta y SEO en `src/app/data/seo.ts`) cuenta cómo se diseñó este portfolio: las ideas que inspiraron las decisiones, nunca una lista de portfolios ajenos con nombre. Se enlaza desde "Cómo trabajo" en el home, es indexable y está en el sitemap. Reglas de mantenimiento en [`docs/REFERENCIAS.md`](docs/REFERENCIAS.md).
- La página pública `/como-trabajo-con-ia` (`AIProcessPage.tsx`, contenido en `src/app/data/procesoIA.ts`, ruta y SEO en `src/app/data/seo.ts`) explica cómo aborda proyectos de clientes y dónde usa IA; no es el caso del portfolio. Solo lleva lo confirmado por Florencia o documentado en los casos (sin métricas, plazos ni cantidades inventadas). Se enlaza desde "Cómo trabajo" en el home (`EditorialLink`). Pendiente: el documento real de relevamiento y más ejemplos con evidencia.

## Estética: reglas fijas

- **Nunca chips** (ni píldoras, ni tags, ni badges redondeados) en ninguna parte del sitio. Si hace falta una
  etiqueta, va como texto plano, con línea fina o con la tipografía de detalles. Decisión de Florcita, 2026-10-04.
- Trabajo estético = solo forma. No se edita contenido (textos, títulos, datos, orden de secciones) salvo pedido explícito.
- Las referencias a herramientas (Figma, Google Docs, VS Code, GitHub, Vercel, Claude Code) se usan con balance:
  una por sección, y la misma referencia significa lo mismo en home y detalle. El marco de Figma = "se puede abrir".

## Stack

React 18.3.1 · Vite 6.3.5 · Tailwind CSS 4.1.12 · shadcn/ui (Radix) · motion 12.23.24 · TypeScript 5.6.3

```bash
npm install
npm run dev      # desarrollo
npm run build    # a dist/
npm run preview
```

## Estructura

```
src/
  main.tsx                  punto de entrada
  styles/index.css          único CSS que entra al build
  assets/                   imágenes que resuelve figma:asset/<hash>.png
  imports/                  fotos personales (jpg/jpeg)
  app/
    App.tsx                 router por path (History API), escrito a mano; helpers en lib/router.ts
    components/             secciones de página
    components/ui/          shadcn/ui (casi todo sin usar, pero es la librería base)
    data/projects.ts        contenido de proyectos y casos
    data/experiences.ts     contenido de trayectoria
```

Rutas (URLs reales): `/`, `/proyectos/:slug` (casos: CEMICO, Buscador Agrícola, Juan Gas, Audagno, InfoCasas),
`/experiencia/:slug` (experiencia laboral: Cintelink, Consultoría, Bridgenext), más secciones del home
(`/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`). Los links viejos con `#/…` se convierten solos en `lib/router.ts`.
`npm run build` corre `vite build` y después `scripts/prerender.mjs`: genera un HTML por caso (`dist/proyectos/cemico.html`)
con su título, descripción y canonical, y el `sitemap.xml`. `vercel.json` usa `cleanUrls` y reescribe el resto a `index.html`.

## Reglas del proyecto

1. **Las imágenes de `src/assets/` y `src/imports/` son placeholders.** Los archivos reales nunca se
   commitearon en el repo original. Al reemplazarlos hay que **mantener el nombre de archivo exacto y
   la carpeta** — el código importa por nombre y no se toca.
2. **No renombrar los hashes de `figma:asset/`.** `vite.config.ts` los resuelve contra `src/assets/`
   mediante el plugin `figmaAssetResolver`.
3. **`src/styles/index.css` es el único CSS que entra al build** (importa `globals.css`, donde viven los
   tokens; ver `docs/DESIGN_SYSTEM.md`). `tailwind.css` y `fonts.css` siguen sin referenciar.
4. **Los cambios de decisión se registran en `docs/`** en Markdown, no solo en el mensaje de commit.

## Reglas editoriales y de diseño (decididas por Florencia)

Son decisiones cerradas: no se reabren ni se "mejoran" sin un pedido explícito. Antes de proponer un cambio en un
texto ya aprobado hay que cumplir tres cosas: **(1)** citar la frase exacta que presenta el problema, **(2)** explicar
qué dificultad concreta genera para quien lee y **(3)** mostrar que un cambio mínimo lo resuelve sin perder información.
Si no se pueden justificar las tres, se mantiene el texto actual. No se elimina nada solo porque una idea aparezca a la
vez en un diagrama y en un párrafo: cada sección puede explicar algo distinto.

Principio general: cada detalle visual tiene que cambiar cómo se entiende el contenido. Si solo adorna, no va.

### Nunca debe mostrarse
- **Botones o enlaces deshabilitados**, ni nada que parezca un botón y no se pueda tocar (política del 2026-11-28, en las dos webs). Todo botón se ve activo; "Próximamente" o "En desarrollo" van como texto, nunca como botón.
- **Chips, pills ni etiquetas de tags** (Demo, Mobile, SaaS, Rediseño…) en ningún componente.
- **Adornos sin función:** el subrayado dibujado a mano, líneas laterales decorativas (la que se había puesto en
  "Cómo lo abordé"), la imagen que aparecía al pasar el mouse sobre "Proyectos destacados".
- **Pies de foto** en las imágenes de los detalles: solo la imagen.
- **Una sección "Resultado"** en los detalles, ni resultados, métricas o afirmaciones que no estén documentados.
- **"San Juan, Argentina" junto a "Product Designer"** (pie de página y similares): solo "Product Designer". La ubicación
  que va bajo el título de cada detalle sí se muestra: es la del proyecto o la empresa.
- **Filas "Para" / "Trabajé para" ni "Plataformas"** en los datos rápidos: para quién se trabajó ya se dice en "Qué es".
- **"Imagen pendiente"** en una página publicada. Cada detalle lleva exactamente 2 imágenes: una después de
  "Cómo trabajé" y otra justo antes de "Qué aprendí".
- **Frases de relleno:** "Participé en otros proyectos que no se detallan aquí", "A continuación, algunos de los
  proyectos…", "Es una selección…", "input/output" en las etapas de "Cómo trabajo".
- **Enlaces de texto** tipo "Ver detalle →" o "Ver proyecto en Behance" dentro de las tarjetas de proyecto: la tarjeta
  entera es el enlace y lleva la flecha arriba a la derecha (`ArrowUpRight`), igual que las de Experiencia.
- **Tono informal** ("che", "pibe"): el tono es semiformal. Los botones y enlaces van en infinitivo ("Ver proyectos",
  "Descubrir más").
- **Una franja de credibilidad** (cifras, logos) bajo el hero.

### Estructura y diseño
- **Consistencia:** si se cambia algo en un detalle, se cambia en todos. Un elemento que aparece en dos lugares se ve y se comporta igual en ambos.
- **Cards y diagramas:** número, título y descripción van siempre adentro de la card. En desktop los diagramas son siempre horizontales, nunca verticales; solo en pantallas chicas se colapsan en vertical.
- **Marco de Figma (esquinas con manijas):** solo en la cabecera de los detalles y en el diagrama "Cómo se conecta". Las tarjetas de contacto del cierre (WhatsApp y correo) lo tuvieron del 2026-11-28 al 2026-11-29; ahora son tarjetas redondeadas de vidrio, iguales en las dos webs. Los bloques de Proyectos son filas iguales con línea fina arriba; la flecha arriba a la derecha indica que se abre.
- **Lo que se puede abrir se nota:** toda fila o tarjeta que es un link lleva el círculo con flecha arriba a la derecha (`OpenCue`, en `NavArrow.tsx`); al pasar el mouse el círculo se llena de magenta y el título también. Mismo comportamiento en el home y en los detalles.
- **Sticky notes:** son los pasos del diagrama "Cómo se conecta" (como en FigJam, unidos por flechas). Los datos rápidos (Rol, Industria…) siguen como lista de líneas finas.
- **Hoja de cuaderno:** el texto de "Sobre mí" va sobre una hoja rayada (`.bg-notebook`). El renglón es 1.65rem, igual al interlineado de `.type-body`: si se toca el interlineado, el espacio entre párrafos o el padding vertical, tienen que seguir siendo múltiplos de 1.65rem.
- **Identidad:** el sitio transmite el escritorio de Florencia (cuaderno, sticky notes, pizarra, pestañas) y conserva los stickers.
- **Una sola estructura:** si falta un dato, se oculta el campo. Nunca se arma una estructura alternativa para ese caso.
- **Anchos:** los textos de los detalles y los subtítulos de la home ocupan todo el ancho (sin `max-w-*` en párrafos).
  El encabezado y el contenido de los detalles usan el mismo `page-container`.
- **"Cómo trabajo"** es la grilla tradicional de 4 etapas, sin círculo ni animación atada al scroll.
- **Divisores** con criterio, no por defecto.
- **Diagramas "Cómo se conecta":** se conservan en todos los casos donde existen y van justo después de "Cómo trabajé"
  y su imagen.
- **Títulos de sección:** pueden responder a su contenido. AUDAGNO es "Quién es Juan Audagno" y Bridgenext es "Mi
  recorrido"; no se normalizan a "Qué es…" / "El desafío".
- **"Decisiones de diseño":** sin cantidad fija. Solo decisiones concretas con problema, intervención y valor; sin
  justificaciones, investigaciones ni métricas inventadas; una regla de negocio no es automáticamente una decisión de
  diseño. Si una decisión solo vuelve a describir el diagrama, no va (en CEMICO se quitó la del anunciador).
- **Aprobados y no se tocan:** el titular del hero ("Transformo ideas en sistemas que escalan."), "Sobre mí" (incluido el
  párrafo personal) y el "Qué aprendí" de Consultoría. Único cambio pedido por Florencia (2026-11-29): el primer párrafo de "Sobre mí"
  suma "y Técnica en Sistemas de Información por la Universidad Nacional de San Juan"; el mismo dato va en "Sobre mí" y en una
  respuesta del FAQ de florenciaacuna.com, y en los datos estructurados (`alumniOf`, `hasCredential` en `site.ts`).

### SEO
- Los datos estructurados (Person + WebSite, con `sameAs` de LinkedIn, Medium e Instagram y los nombres alternativos) viven en un solo lugar, `structuredData()` de `src/app/data/site.ts`; los usan `SEOHead.tsx` (navegador) y `scripts/prerender.mjs` (HTML compilado). `sameAs` es solo para perfiles propios: las notas de prensa no van ahí.

- Toda página tiene su canónica ya escrita en el HTML (no solo puesta por JavaScript): los casos y experiencias apuntan a sí mismos; el home y sus secciones (`/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`) apuntan a `https://www.florenciaux.com/`. Lo abierto desde una fila o tarjeta tiene que ser un `<a href>` real, no un botón, para que Google lo siga.

### Imágenes
- Cada texto alternativo se escribe **mirando la imagen real**, no por el nombre del archivo.
- Cuando Florencia manda imágenes para un caso, se usan exactamente esas. Los archivos nuevos van en `src/imports/` y
  los viejos que queden sin uso se informan para que ella los borre.

### Privacidad y analítica
- Google Analytics y Clarity **solo cargan después de "Aceptar"** (`src/app/lib/consent.ts`); no se usa Google Tag Manager. Nunca se
  pegan en `index.html` ni se agrega el `<noscript>` con iframe. "Aceptar" y "Rechazar" se ven iguales.

### Cómo se trabajan los cambios
- **No hacer commit ni push sin autorización de Florencia.** Commits separados por tema; el push lo hace ella.
- No aprovechar un pedido para modificar otras secciones, decisiones o diagramas.

## Pendientes conocidos

Detalle completo en [`docs/AUDITORIA.md`](docs/AUDITORIA.md).

- Reemplazar los 18 placeholders por los exports reales de Figma.
- Borrar el código muerto del export: `src/app/imports/` (24 archivos), `ProjectGrid.tsx`,
  `ContactSection.tsx`, `TestimonialsSection.tsx`, `WritingSection.tsx`, `data/caseStudies.ts`,
  `src/app/supabase/`, `src/app/utils/supabase/`. De 98 archivos `.ts`/`.tsx`, solo 20 se alcanzan
  desde `main.tsx`.
- Sacar `<meta name="robots" content="noindex, nofollow">` de `index.html` cuando el sitio sea público.
- Mover la carga de fuentes de `@import url(...)` en CSS a `<link>` en `index.html`.
- Clarity y Google Analytics ya cargan solo con consentimiento (`src/app/lib/consent.ts`, banner
  `CookieConsent.tsx`). Falta una página de política de privacidad a la que enlazar.
- Para ver el splash de inicio: `/?splash` lo fuerza y `/?splash=hold` lo deja quieto hasta un clic o tecla.
- Escribir los casos que hoy dicen "próximamente" en `data/projects.ts`.
- La "evidencia visual" de los casos son `<ImagePlaceholder />` vacíos, nunca hubo imágenes reales.
