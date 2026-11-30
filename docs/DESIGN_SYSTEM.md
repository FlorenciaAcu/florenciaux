# Florencia UX — Design System

Documenta las reglas **aprobadas** del portfolio (fase 1: consolidación técnica; fase 2B.1: foundations y normalización estructural de Home). Cuando algo es solo un candidato a consolidar, se marca como tal.

Fuente de verdad de los tokens: `src/styles/globals.css` (importado por `src/styles/index.css`, único CSS del build).

## Marca compartida con florenciaacuna.com

Desde 2026-11-27 florenciaux.com (portfolio) y florenciaacuna.com (consultora, WordPress) comparten **un mismo sistema** y cada una tiene **su propia identidad**.
Regla: si un cambio es de sistema, se aplica en las dos webs; si es de personalidad, cada web decide. La decisión completa está en el documento
"Florencia Acuña · Consultora en productos digitales" (Google Drive), sección 06.

| Sistema (igual en las dos) | florenciaux.com, «el escritorio» | florenciaacuna.com, «el estudio» |
|---|---|---|
| Isologo: «FA» Space Grotesk 500 sobre tecla oscura `#0a0a0a` redondeada | FA **magenta** `#ff006e` (`IsologoFA.tsx`, `public/favicon.svg`) | FA **cian** (logo e ícono del sitio, `isologo-fa-cian.webp`) |
| Paleta, Space Grotesk + Manrope, escala de títulos (abajo) | Acento principal magenta | Acento principal cian en superficies (nunca como texto sobre claro); magenta para acciones |
| Botones píldora, círculo con flecha (`OpenCue`), filas con línea fina, foco magenta, Lucide | Cuaderno, stickers, sticky notes, marcos de Figma, grilla de puntos | Ilustraciones de interfaces, Bento, movimiento funcional; sin stickers |
| Cierre oscuro «Las buenas ideas necesitan claridad para avanzar.» | Contacto: WhatsApp y correo | Contacto: formulario |
| **Header idéntico** (`Header.tsx`; en WordPress, bloque "Header compartido" del CSS): vidrio fijo, logo 28 px + nombre Manrope 16/400, secciones 14/400 con subrayado magenta, Contacto en píldora magenta | Inicio, Sobre mí, Proyectos, Experiencia | Servicios, Proyectos, Cómo trabajo, Sobre mí |
| **Footer idéntico** (`Footer.tsx`; en WordPress, la parte de plantilla del footer + bloque "Footer compartido" del CSS): marca, Navegación, Contacto y pie con "Hecho con ♥ y mucho tecito" | Subtítulo "Product Designer"; enlaces del portfolio; "Preferencias de cookies" | Subtítulo "Consultora en productos digitales"; enlaces de la consultora |

**Puente entre las dos webs:** al final de Navegación del footer, cada una enlaza a la otra (`CONSULTING_URL` en `data/contact.ts`, texto `ui.footer.sisterSite` "Servicios para negocios"; la consultora enlaza de vuelta con "Portfolio de diseño"). Mismo lugar y formato: texto + flecha `ArrowUpRight`, se abre en otra pestaña.
Además, desde 2026-11-28 la home del portfolio cierra con un banner a la consultora (`SisterSiteBanner.tsx`, textos en `ui.sister`), justo antes del contacto: toda la tarjeta es el enlace con `OpenCue`, no muestra los servicios (se descubren en la consultora, para no adelantar todo) y a la derecha tiene una escena en bucle de 10 s: se escribe "florenciaacuna.com", carga la consultora con su titular real, el cursor hace clic en el botón y llega un mensaje de WhatsApp (clases `.sb-*` en `globals.css`; se pausa con hover y queda quieta con reducir movimiento). Sin marco de Figma.
**Servicios: son 3 en las dos webs (2026-11-28).** 1) Diseño de producto (UX/UI): diseño o rediseño, siempre a partir de un diagnóstico (la auditoría va siempre). 2) Desarrollo: "Llevo el diseño a una web o un prototipo funcional, con ayuda de IA" (landing pages, webs institucionales, WordPress, prototipos funcionales con IA, SEO on-page básico; nunca prometer productos completos ni programación a mano). 3) Datos y dashboards, "Próximamente". En la consultora cada tarjeta lleva subtítulo y etiquetas de lo que incluye (`.fa-service-tags`); el formulario y el "¿Qué necesitas resolver?" apuntan a estas tres. No dice "solo para negocios": nombra emprendimientos, equipos y negocios.
**Servicios de la consultora, v2 (2026-11-28):** una tarjeta grande por servicio, con trabajo real (CEMICO, Juan Audagno, Juan Gas), que se apilan al hacer scroll (`position: sticky`, la anterior se achica y oscurece con `animation-timeline: view()`); un acento por tarjeta (negro/magenta, blanco/cian, petróleo/cian) y un enlace "Caso real ↗" bien visible. Clases `.fa-sx-*`; anclas `#diseno`, `#desarrollo`, `#datos`.
**"¿Qué necesitas resolver?" — ELIMINADA el 2026-11-28.** Se probaron cuatro versiones (dos pasos, un paso desplegable, recuadro aparte, reemplazo de opciones) y Florencia decidió quitar la sección: confundía más de lo que orientaba. No volver a proponerla sin pedido explícito. Historial de la última versión:
**(histórico) "¿Qué necesitas resolver?" como mini diagnóstico (2026-11-28):** las cuatro opciones en lista (`<details>` exclusivos con `name`, sin contenido) y, debajo, un recuadro aparte que cambia según la opción elegida (`.fa-qz:has(.qa[open]) .pa`): ícono, "Te recomiendo empezar por", el servicio, una frase y "Hablemos" (a `#contacto`). Sin JS ni cambio de URL; sin elegir, un aviso punteado "Elige una opción…".
**Splash de entrada en la home de la consultora (2026-11-28, idea de daniladigital.com.ar):** pantalla negra con el isologo cian y "Florencia Acuña", una línea magenta→cian que se completa y la pantalla se va hacia arriba a los 1,45 s. Solo CSS (`.fa-splash`), sin bloquear clics; no aparece con reducir movimiento. Se probó con dos pasos y Florencia lo encontró confuso: tiene que orientar, no hacer pensar. Clases `.fa-qz-*`.
**(reemplazado) Filas de proyectos de la consultora (2026-11-28):** toda la fila llevaba al caso de estudio en florenciaux.com. Desde el 2026-11-29 la card abre una ficha (abajo).
**"Casos" en la consultora (2026-11-29):** lo que era "Proyectos" se llama "Casos" (menú, footer, "Casos seleccionados", "Ver todos los casos", h1 y URL: la página ahora es `/casos/` y el ancla de la home `#casos`; bajada "Te invito a recorrer los trabajos que hice: qué necesitaba cada cliente y cómo lo resolvimos juntos."). No "casos de éxito": promete resultados medidos que no publicamos.
**Cards de casos y fichas (2026-11-29):** las cards de la home (4 destacados) y de /proyectos/ (los 5) son tarjetas blancas con borde, captura enmarcada y círculo con flecha; al pasar el mouse suben 6 px y el borde toma el magenta. Sin enlaces de texto ni divisor final: toda la card abre la ficha del caso (`#ficha-<slug>`, `.fa-sheet`, solo CSS con `:target`). Ficha: panel lateral derecho en escritorio y bottom sheet en celular, siempre del alto de la pantalla y sin scroll interno (las capturas se achican para que entre todo). Contenido fijo y sin repetir datos: nombre + botón de cerrar (solo ícono), etiquetas, 1 o 2 capturas, "Sobre el proyecto" (sustantivos: "Arquitectura…", "Documentación…", no "Hice…"), "Sobre el cliente", y los botones "Ver caso de estudio" (a florenciaux.com) y "Ver sitio"/"Ver portal". Etiquetas de color (`.fa-tag-<slug>`, solo en la consultora): servicio (Diseño de producto magenta, Desarrollo cian, Datos y dashboards violeta, con punto) e industria (Salud, Agtech, Combustible, Legal).
**Contacto (2026-11-29):** las dos webs comparten las piezas: título "Las buenas ideas necesitan claridad para avanzar.", bajada, tarjetas de WhatsApp y correo (redondeadas, de vidrio, ícono en círculo y flecha; sin marco de Figma) y "Respondo en 24–48 hs.". En el portfolio va todo centrado; en la consultora, título, bajada y tarjetas a la izquierda y el formulario a la derecha, sobre vidrio oscuro (sin fondo blanco), con las dos columnas centradas en altura. La agenda vive en el footer ("Agendar una videollamada" abre el modal `#agenda`).
**Footer (2026-11-29):** en las dos webs, LinkedIn e Instagram como íconos redondos debajo del subtítulo; en Contacto, correo y teléfono (WhatsApp). La consultora suma "Agendar una videollamada"; el portfolio, Medium y CV.
**Banner al portfolio en "Sobre mí" de la consultora (2026-11-29):** espejo del banner del portfolio hacia la consultora: sin fondo, con borde punteado gris y el mismo ancho que los párrafos (65ch), magenta solo en la etiqueta, para no competir con la sección: "Mi portfolio", "Detrás de cada pantalla hay un proceso." y una línea; sin botón, toda la tarjeta es el enlace con el círculo con flecha (`.fa-uxb`). En el portfolio, el banner dice "¿Tienes un proyecto y no sabes por dónde empezar?" y "Ver servicios" (lleva a `florenciaacuna.com/#servicios`).
**Hero de la consultora: "De tu situación a la solución" (2026-11-29):** reemplaza la ilustración genérica ("Digital studio", "Aa", barras). Escena de 12 s en tres tiempos con indicador "01 Hoy · 02 Diagnóstico · 03 Solución": el mensaje de un cliente con las notificaciones de tres canales desordenadas; la nota de diagnóstico con resaltador (magenta y cian), la prioridad marcada y "una app propia" tachada como "puede esperar"; y una bandeja simple "Todas en un lugar" con el sello punteado "La solución más simple". Cuenta el método del titular, se pausa con el mouse y con reducir movimiento queda quieta en la solución (`.fa-ds-*`).
**Cards de casos en fila (2026-11-29):** home 4 por fila y /casos/ 3 por fila (2 en tablet, 1 en celular); orden: captura, título, descripción completa (sin cortar) y etiquetas ancladas abajo para que la fila quede alineada; título 18 px, descripción 14,5 px.
**Cabecera de /casos/ v2 (2026-11-29):** sin marco de Figma. Arriba, un solo enlace "← Volver al inicio" en texto gris (`.fa-back-link`; la flecha se corre y se pone magenta al pasar el mouse). Se quitaron las migas "Inicio › Casos" y el botón circular: repetían el título y entre ellos, y en una página de primer nivel no suman (en los detalles del portfolio sí, porque hay dos niveles). Después, "Casos" (56 px) con un subrayado en degradado magenta → cian y la bajada; la bajada ocupa todo el ancho, en una línea. Debajo, tras una línea punteada, **filtros por servicio** (`.fa-cfilter`): "Filtrar por servicio" · Todos · Diseño de producto · Desarrollo · Datos y dashboards, como pestañas de texto con línea magenta debajo (no chips), de 40 px de alto. Son `<details name>` exclusivos y `:has()` oculta las tarjetas sin la etiqueta `fa-tag-*` correspondiente: solo CSS (WordPress no permite JS) y escala a ~20 casos sin tocar nada; al sumar un caso basta con que su tarjeta lleve sus etiquetas de servicio. Reemplazó al índice de los 5 casos (`.fa-cidx`), que no escalaba. Fondo oscuro con grilla de puntos y brillos. Compacta (no ocupa una pantalla) y sin "Casos realizados" debajo, que repetía el título. Se probó un abanico de capturas y se descartó. En las fichas, "Ver sitio" queda solo en Buscador Agrícola y Juan Audagno.
**Una sección = una pantalla (consultora, 2026-11-29):** cada sección de la home mide el alto de la pantalla menos el header (`calc(100svh - 81px)`) con el contenido centrado; las que no entraban se comprimen (padding según el alto de la pantalla, escena del recorrido 33vh, captura 2:1 en Casos). Excepción: Servicios, porque sus tarjetas apiladas ya miden una pantalla cada una.

**Una sección = una pantalla (portfolio, 2026-11-29):** misma regla en el home de florenciaux.com con la utilidad `section-screen` (`globals.css`): `min-height: calc(100svh - var(--header-h))`, contenido centrado y `scroll-margin-top` del alto del header (`--header-h`: 61 px en celulares, 81 px desde 768 px), así al llegar desde el menú la sección queda justo debajo del header. Todas las secciones usan `py-14` como padding mínimo. Para que entren en desktop (837 px de alto → 756 px visibles), en Proyectos la bajada lleva `mb-10` y las filas `lg:py-5`. En celulares, las secciones con más contenido que una pantalla (Sobre mí, Cómo trabajo, Experiencia) crecen: nunca se recortan.

**Transiciones entre secciones (las dos webs, 2026-11-29):** al hacer scroll, el contenido de cada sección entra subiendo 48 px, crece de 0.97 a 1 y aparece (en los primeros 360 px de entrada, con easing `cubic-bezier(.16,1,.3,1)`). Al salir por arriba, en los últimos 240 px, se desvanece hasta 0.2 y sube 32 px. Solo CSS con `animation-timeline: view()`: en navegadores sin soporte (Firefox) la sección se ve quieta, y con "reducir movimiento" no hay animación.
- **Portfolio:** `section-screen > .page-container` (`globals.css`, keyframes `section-in` / `section-out`). Las apariciones de motion de cada elemento siguen encima.
- **Consultora:** cada bloque hijo de las secciones (`fa-sec-in` / `fa-sec-out`), así entran escalonados. En Contacto solo cambia la opacidad, porque adentro hay un modal fijo que un `translate` rompería.
- **No llevan:** los heros y **Servicios**, que conserva su animación propia (decisión de Florencia: "esa es hermosa").
- **Mobile (2026-11-30, portfolio < 768 px, consultora ≤ 781 px):** solo sube 24 px y aparece en los primeros 160 px de entrada; sin escala y sin desvanecido al salir. En mobile las secciones son más altas que la pantalla y se leen mientras entran: la escala corría el texto unos 5 px fuera de la línea del margen y la salida apagaba lo que se estaba leyendo (`section-in-mobile` / `fa-sec-in-m`).
- **Mobile 10/10 (2026-11-30):** las reglas de "una sección por pantalla" (alturas fijas para desktop) no se aplican a las escenas en el celular. En florenciaacuna.com, "Así es trabajar conmigo" vuelve a 440 px de alto (a 280 las tarjetas se tapaban). Las etapas de la escena del hero van con el número arriba y el nombre en una línea, iguales las tres. "Caso real" puede pasar a dos líneas dentro de la tarjeta. En las dos webs, el correo de contacto no se corta en medio de la palabra. En el portfolio, la escena del banner a la consultora también se ve en mobile, debajo de la invitación.
- **Margen lateral igual en las dos webs (2026-11-30): 24 px en todos los anchos**, como el `page-container` del portfolio. En la consultora todo usa `--fa-gutter` (antes bajaba a 20 y 16 px en mobile); el header, el menú abierto y la cabecera de /casos/ ya no tienen valores fijos, y el ícono del menú queda alineado a los 24 px.
- **Servicios en mobile (consultora):** las tarjetas se apilan como en desktop (sticky bajo el header, 8 px de escalón, la de atrás se achica y oscurece), en versión compacta (24/16 px de padding). Solo con pantallas de 780 px de alto o más; en las más bajas van una debajo de otra para que ninguna tape texto.
**Grilla de 8 puntos (las dos webs, 2026-11-29):** espacios, tamaños de componentes y radios en múltiplos de 8, o de 4 para pasos finos (4, 8, 12, 16, 24, 32, 40, 48, 56, 64…). Nada de `clamp()` ni `vh` en espaciados: se usan pasos fijos por breakpoint (en la consultora, secciones de 56 px, Casos 32 y recorrido/contacto 40; con pantallas de 900 px de alto o más, 64 y 48). Radios: 8 (campos e íconos), 16 (capturas, notas), 24 (cards y paneles), 32 (tarjetas de servicios). En la consultora vive en el bloque "Grilla de 8 puntos" al final del CSS. Excepciones: líneas de 2 px de alto, círculos (50 %) y el header de WordPress (81 px).
**Punteado fino (1px, gris) = informativo o esbozo, nunca un botón:** banner al portfolio, tarjetas de "Formas de trabajar", lista de lo que incluye cada servicio y el sello del hero.
**Hero, historia elegida (2026-11-29): "Producto que confunde".** Hoy: "Mis usuarios llaman para todo porque no encuentran nada en la app" con llamadas perdidas; Auditoría UX: turnos y resultados escondidos en cuatro menús, prioridad "a un toque", "Rediseñar toda la app" puede esperar; Solución: inicio con "Sacar un turno", "Mis resultados" y "Ayuda". La primera versión (bandeja de consultas) se descartó porque no es un servicio que ofrece.
**"Dos formas de trabajar juntos" (2026-11-29, idea de Two.Zero):** sección justo debajo de "Así es trabajar conmigo" (`#formas-de-trabajo`, `.fa-modes`). Dos tarjetas informativas, sin flecha ni hover porque no son enlaces: "Proyecto con principio y fin" (alcance cerrado) y "Acompañamiento mensual" (horas por mes que se priorizan juntos), cada una con su "Ideal si…". Se probó sumar "Cómo entrego" (cuatro principios) y se quitó el mismo día: repetía el hero, la bajada de "Así es trabajar conmigo" y las etapas 03 y 04. Separa el proceso (cómo trabajo) de la modalidad (cómo contratar).
**"Así es trabajar conmigo" clickeable (2026-11-29):** cada etapa es un `<details name="fa-jx">`; sin elegir, el recorrido avanza solo cada 6 s; al tocar una etapa, el recorrido arranca desde esa etapa y sigue solo a la siguiente (4 sets de escenas `.fa-jx-setN`, uno por punto de partida; el set aparece con `display:block` y eso reinicia sus animaciones; los pasos usan los alias `fa-jx-actN`/`fa-jx-progN` para reiniciarse a la vez). Sin elegir, se ve el set 1 y se pausa con el mouse encima. La primera etapa ya no asume una videollamada: "por mensaje, correo o en una llamada".
**Isologo idéntico en las dos webs (2026-11-28):** el logo de florenciaacuna.com (`isologo-fa-cian-v2.webp`, medio 384, también ícono del sitio) se generó desde la misma geometría de `IsologoFA.tsx` (caja 28, FA en Space Grotesk 500 de 13, línea base 19,2), solo cambia el color a cian `#00E5FF`. La versión anterior era otra tipografía y con zoom, y el FA se veía más grande.

Versiones planas del logo (FA negro sobre cuadrado cian o magenta) para avatares, redes e imágenes para compartir; blanco sobre negro para un solo color.
En WordPress la escala de títulos vive en los estilos globales y en un bloque marcado del CSS adicional ("Escala de títulos compartida con florenciaux.com").

## Principles

> **Los componentes que cumplen la misma función deben compartir una regla visual. Las diferencias funcionales o editoriales pueden mantener tratamientos distintos de forma deliberada.**

- **Claridad:** cada sección cumple una función editorial y tiene un solo nombre.
- **Jerarquía:** título → pregunta o subtítulo → texto → elementos de orientación (números, eyebrows, flechas).
- **Contenido primero:** el texto narrativo se muestra como párrafos; las listas solo cuando el contenido es una enumeración real.
- **Consistencia:** una sección con el mismo nombre cumple la misma función en todas las páginas.
- **Responsive:** los tamaños cambian solo en breakpoints (`sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem).
- **Accesibilidad:** foco visible en magenta, decoraciones con `aria-hidden`, `prefers-reduced-motion` respetado (`MotionConfig reducedMotion="user"`).

## Foundations

### Typography

Dos familias, cargadas desde Google Fonts en `index.css`:

- **Space Grotesk:** display, headings (`h1`–`h3`) y la utilidad `font-mono` (detalles "de código" y números).
- **Manrope:** texto y UI. Peso base 300; texto chico 400; `font-medium` → 400, `font-semibold`/`font-bold` → 500.

#### Roles tipográficos

Cada función semántica tiene **un nombre principal**. Los tamaños cambian solo en `md` y `lg`.

| Rol | Clase | Función | Mobile → md → lg |
|---|---|---|---|
| Display | `type-display` | Título protagonista de una página (sin uso hoy) | 2.625rem → 4.25rem → 5.25rem |
| Heading 1 | `type-h1` | Título principal de sección (Sobre mí, Proyectos destacados, Cómo trabajo, Experiencia, título del CTA) | 1.625 → 2.125 → 2.375rem (26 → 34 → 38 px) |
| Heading 2 | `type-h2` | Bloques importantes dentro de una sección o caso (nombres de proyecto, secciones de los detalles) | 1.375 → 1.75 → 1.875rem (22 → 28 → 30 px) |
| Heading 3 | `type-h3` | Subbloques, preguntas, títulos internos | 1.25 → 1.375 → 1.5rem (20 → 22 → 24 px) |
| Compact item title | `type-title-compact` | Título de ítem dentro de una lista densa (empresas en Experiencia). Space Grotesk 1rem / 500 | 1rem |
| Lead | `type-s1` | Introducción destacada de una sección | 1.0625 → 1.125rem (17 → 18 px) |
| Body | `type-body` | Texto narrativo o corrido | 1rem |
| Caption / Meta | `type-caption` | Información secundaria: fechas, estados, captions, metadata | 0.875rem |
| Eyebrow | `type-eyebrow` | Ver regla abajo | 0.75rem, 500, mayúsculas |

- **Un solo peso en los títulos (2026-11-27):** todo título en Space Grotesk va en **500** con letras juntas (`hero-title` −0.04em, `type-h1` −0.035em, `type-h2` −0.03em, `type-h3` −0.025em, `type-title-compact` −0.02em). Mezclar 700, 400 y 300 se leía como "muchas tipografías" (feedback). El hero es el único título grande.
- **Escala v2 (2026-11-29):** todos los títulos bajaron un 12–15 % porque se sentían gigantes (sobre todo en las fichas de la consultora). Mismos valores en florenciaacuna.com (bloque "Escala tipográfica v2" al final del CSS adicional). El texto corrido sigue en 16 px.
- **Específico del Hero:** `hero-title` (1.875 → 2.625 en sm → 3.25 → 3.75rem en xl; 30 → 42 → 52 → 60 px), igual en las dos webs. Los títulos de los detalles (`DetailHero`, páginas de IA y del portfolio) usan `type-h1` con tamaño propio de 2.125 → 3.375rem (34 → 54 px); la página /casos/ de la consultora usa lo mismo.
- **Deprecated:** `type-s2` es un alias de `type-body`. Se conserva solo porque lo usan los bloques de los casos (`CaseStudyBlocks.tsx`). El código nuevo usa `type-body`.
- **Eliminados** (sin consumidores): `display-hero`, `display-section`, `display-block` y `lead`.

#### Eyebrow

**Eyebrow = categoría, clasificación o contexto breve que aporta información que el heading no contiene.** No es "texto chico arriba de un título".

- Válido: el sector sobre cada proyecto destacado ("Combustible" sobre Cintelink); etiquetas de UI que clasifican ("Personas con acceso"); agrupaciones del Footer ("Navegación", "Contacto").
- No válido: un kicker que repite o anuncia lo que dice el título (por eso se eliminó "Hablemos" del CTA).

### Color

| Token | Valor | Uso |
|---|---|---|
| `--brand-magenta` | `#ff006e` | Marca, CTAs, acento sobre fondo oscuro |
| `--brand-magenta-strong` | `#cc0058` | Acento accesible sobre fondo claro: eyebrows, links, numeración, bullets |
| `--brand-cyan` | `#00e5ff` | Detalles puntuales |
| `--brand-cyan-strong` | `#00b8d4` | Cian del degradado sobre fondo claro |
| `--gradient-brand` | magenta-strong → cyan-strong | `.text-gradient-brand` (números 01–04, etc.) |
| `--gradient-brand-dark` | magenta → cyan | `.text-gradient-brand-dark` |
| `--text-primary` / `--text-secondary` / `--text-muted` | gray-900 / gray-700 / gray-600 | Alias de los grises de Tailwind que usan los componentes |
| `--text-inverse` | `#ffffff` | Texto sobre fondo oscuro |
| `--text-accent` / `--text-accent-inverse` | magenta-strong / magenta | Acento según el fondo |
| `--border-subtle` | gray-200 | Divisores y bordes neutros |

Utilidades de Tailwind: `text-magenta`, `text-magenta-strong`, `bg-cyan`, `bg-surface-page`, `bg-surface-dark`, etc. (definidas en `@theme inline`).

Los nombres anteriores (`--brand-primary`, `--brand-primary-dark`, `--brand-accent`, `--brand-ink`, `--brand-surface`, `--brand-surface-alt`) quedan como alias de los nuevos, porque el mapeo de shadcn (`--primary`, `--background`, `--ring`…) los usa.

### Surfaces

| Token | Valor | Uso |
|---|---|---|
| `--surface-page` | `#fafafa` | Fondo de página |
| `--surface-subtle` | `#f0f0f0` | Fondo secundario (cards, badges) |
| `--surface-elevated` | `#ffffff` | Superficies blancas |
| `--surface-dark` | `#0a0a0a` | Footer, secciones oscuras |
| `--surface-glass` | blanco 55 % | `.glass-panel` |

Efectos de vidrio existentes: `.glass-panel`, `.glass-header`, `.glass-header-dark`, `.glass-pill`. Fondos decorativos: `.bg-dot-grid`, `.bg-dot-grid-dark`, blobs animados (`.animate-blob-1/2/3`).

### Spacing

- **Section spacing** (secciones editoriales principales de Home): `py-20 lg:py-36` (`--section-y` 5rem / `--section-y-lg` 9rem).
- **Section header rhythm** (cuando la sección tiene título → intro → contenido; Proyectos destacados, Cómo trabajo, Experiencia): título `mb-5`, intro `type-s1 max-w-3xl mb-14 lg:mb-20`.
- **Excepciones deliberadas:** el Hero (`min-h-screen`, ritmo propio), el CTA de cierre (`py-16 lg:py-24`, función de cierre) y el Footer (`py-16`).
- Detalles: bloques separados con `space-y-20 lg:space-y-32`; dentro de la intro, `space-y-16 lg:space-y-24`.
- Filas de decisiones: `py-10 lg:py-12`; párrafos dentro de un bloque: `space-y-4`.

### Layout

Cuatro conceptos distintos, que no se deben confundir:

| Concepto | Qué es | Implementación |
|---|---|---|
| **Full-width section** | La sección ocupa todo el ancho (fondo, blobs, tema del header) | `<section>` sin max-width |
| **PageContainer** | El único eje horizontal del sitio | Utilidad `page-container` (= `max-w-7xl mx-auto px-6`, definida con `@utility` en `globals.css`) |
| **Reading width** | Medida de lectura dentro del contenedor | `max-w-3xl` para intros; anchos centrados propios cuando la sección es centrada |
| **Component width** | Ancho propio de un componente | p. ej. el diálogo del CTA (`max-w-2xl`), la card del toggle (`max-w-md`) |

Regla: **toda sección de Home usa `page-container` como contenedor exterior**; si su contenido es más angosto o centrado, ese ancho va *adentro* del contenedor.

- CTA de cierre: `page-container` sin wrapper común; cada elemento tiene su propio ancho centrado: título `max-w-6xl` (ancho editorial; entra en 2 líneas desde ~1200px), descripción `max-w-3xl` (reading width), share card `max-w-4xl` (component width).
- DesignCodeToggle: `page-container` → ancho centrado `max-w-[39rem]` (ídem con `max-w-2xl`).
- Excepción pendiente: el Hero sigue con las clases de Tailwind escritas a mano (congelado).

| Token | Valor | Tailwind actual |
|---|---|---|
| `--content-wide` | 80rem | `max-w-7xl` / `page-container` |
| `--content-reading` | 48rem | `max-w-3xl` (medida de lectura) |
| `--content-narrow` | 42rem | `max-w-2xl` |

Detalles de proyecto y experiencia: grilla `lg:grid-cols-[13rem_minmax(0,1fr)]` con el índice lateral a la izquierda.

### Radius

| Token | Valor | Uso |
|---|---|---|
| `--radius-pill` | 999px | Botones y badges (`rounded-full`, el más usado) |
| `--radius-media` | 0.75rem | Imágenes y capturas (`rounded-xl`) |
| `--radius` | 1.25rem | Base de shadcn (`components/ui`) |

También se usan `rounded-2xl` y `rounded-3xl` en paneles puntuales; candidato a consolidación futura.

### Iconography

- **Lucide** es el sistema base para iconografía funcional (acciones, información, navegación). Íconos decorativos junto a un texto o dentro de un control con nombre accesible llevan `aria-hidden="true"`.
- **Nunca emojis ni símbolos de texto como ícono** (↗ → ← ↑ ✓ ▤), en ninguna de las dos webs: el celular los dibuja como emoji. Siempre un ícono SVG (Lucide). En florenciaacuna.com (2026-11-30) las flechas de "Caso real", del diagnóstico, de las fichas de casos, de "Volver" y el tilde del chat pasaron a íconos SVG con máscara, con las variables `--fa-gi-*` del CSS global.
- **SVG propio** solo cuando hay una razón: marca (`IsologoFA`), ilustración (stickers, cursor del Hero) o íconos de marca de terceros (`WhatsAppIcon`).
- **Navigation Arrow** (`NavArrow.tsx`): lleva al contenido detallado desde una fila (Proyectos destacados, Experiencia). Lucide `ArrowRight` 16px, stroke por defecto (2), en un círculo de 40px con borde gris; aparece en hover/focus de la fila (`group`), se desliza y se rellena de magenta.
- **Process Connector** (Cómo trabajo): marca de secuencia, no de navegación. Sin círculo, más liviano (stroke 1.5, magenta al 60 %), estático; `ArrowRight` desde `lg`, `ArrowDown` cuando las etapas se apilan.

### Motion

Coherencia por función: interacciones con la misma función comparten comportamiento (p. ej. la Navigation Arrow); no hace falta que interacciones distintas tengan valores idénticos. Toda animación cumple una función (narrativa, orientación o feedback) — nunca es decorativa sin propósito.

**Escala de duración** (candidata a token; hoy son valores literales en cada componente, documentados acá como referencia única):

| Nombre | Valor | Uso |
|---|---|---|
| Instant | 150ms | feedback de tap/click (`whileTap`) |
| Fast | 250ms | cambios de estado de UI: hover, focus, toggle |
| Base | 450–550ms | entradas `whileInView` estándar (reveal de secciones) |
| Slow | 700–800ms | momentos narrativos puntuales: splash, dibujo de un diagrama al entrar |

**Easing:** `[0.16, 1, 0.3, 1]` (expo-out) es el estándar de facto para toda entrada — usarlo como token, no reescribirlo a mano por componente. Loops (`repeat: Infinity`) solo con `easeInOut`, y solo para elementos ya aceptados como movimiento continuo (p. ej. el cursor del bloque de código).

Patrones que existen (librería `motion`):

- **Reveal al entrar en viewport:** `opacity 0 → 1`, `y 20 → 0`, duration *Base*, `viewport once`.
- **Stagger:** `delay: i * 0.05–0.1` en listas.
- **Tap feedback:** `whileTap={{ scale: 0.96 }}` en todos los botones (`Button.tsx`).
- **Crossfade de contenido:** `AnimatePresence mode="wait"` al cambiar de estado sin desmontar el layout (`DesignCodeToggle`).
- **Blobs** de fondo con keyframes CSS largos (16–24 s).

**Compartido con florenciaacuna.com (2026-11-27):** misma curva expo-out y mismas duraciones (150 ms al tocar, 250 ms en hover y estados, ~500 ms al aparecer una sección, sube 20 px). En WordPress vive en el bloque "Movimiento compartido" del CSS adicional (variables `--fa-ease`, `--fa-dur-instant`, `--fa-dur-fast`; las secciones aparecen con `animation-timeline: view()`). El header de la consultora también se vuelve oscuro sobre el hero con una animación ligada al scroll. No se suman GSAP, Rive ni kits pagos de landing. Personalidad: stickers con rebote acá; ilustraciones animadas allá.

#### Sistema de movimiento compartido (2026-11-28)

Tres tipos de movimiento, en las dos webs:

| Tipo | Para qué | Cómo |
|---|---|---|
| Respuesta | Confirmar lo que la persona hace (hover, foco, tap) | 150–250 ms, expo-out, solo color, `transform` u `opacity` |
| Entrada | Ordenar la lectura cuando algo aparece | ~500 ms, sube 20 px, una vez, escalonado 50–100 ms |
| Escena | Contar algo que con texto solo cuesta (un proceso, una herramienta en uso) | Ciclo largo en bucle, con pausa al pasar el mouse o con foco |

Reglas fijas:
- Solo se anima `transform` y `opacity` (y color en estados). Nada de animar tamaño, `filter: blur` ni sombras en bucle: es lo que castiga el rendimiento en celular.
- Nada se mueve si no explica algo. Si solo adorna, no va.
- Toda escena se pausa con hover y con foco de teclado, y con `prefers-reduced-motion` queda quieta, mostrando su primer estado completo.
- El texto real nunca vive solo dentro de una escena: la escena es `aria-hidden` y el contenido está en el HTML al lado.
- Cada escena muestra una herramienta real "a nuestra manera": sin logos de marcas, con la paleta, el isologo FA y los avatares "FA" / "Tú".

**Catálogo de escenas.** Son mini interfaces que se arman una vez y se combinan:

| Escena | Representa | Dónde se usa |
|---|---|---|
| Chat | La primera conversación (mensaje real del botón de WhatsApp) | Consultora: "Así es trabajar conmigo", etapa 1 |
| Invitación de calendario | La reunión acordada ("Aceptada") | Consultora: etapa 1 |
| Documento + panel "Compartir" | La propuesta escrita y quién decide | Consultora: etapa 2 |
| Frame de diseño con cursores | Diseñar y validar en conjunto (Florencia en magenta, Tú en cian) | Consultora: etapa 3 |
| Correo de entrega + navegador "Publicado" | La entrega | Consultora: etapa 4 |
| Planilla / dashboard | Datos que se ordenan | Pendiente (servicio de dashboards) |

En florenciaacuna.com las escenas son solo HTML y CSS (WordPress.com Premium no permite scripts). El recorrido vive en el bloque "Así es trabajar conmigo: recorrido vivo con herramientas" del CSS adicional, con clases `fa-jx-*`: ciclo de 24 s, 6 s por etapa, y cada etapa se desfasa con `animation-delay` negativo.

**Lottie (cambia lo decidido el 2026-11-27):** solo en florenciaux.com, para uno o dos momentos especiales (por ejemplo un sticker que cobra vida o el splash), en formato dotLottie, cargado recién cuando aparece en pantalla y con su versión quieta para `prefers-reduced-motion`. Las piezas se diseñan en Figma. En la consultora no se usa.

**`prefers-reduced-motion`, en dos capas** (antes solo cubría una):
1. `MotionConfig reducedMotion="user"` en `App.tsx` — cubre toda animación hecha con `motion/react` (reveals, crossfades, el marcador del círculo de "Cómo trabajo").
2. `@media (prefers-reduced-motion: reduce)` en `globals.css` — cubre las animaciones en **CSS puro** que `MotionConfig` no alcanza: `.animate-blob-1/2/3` y `.animate-pulse` se congelan en vez de girar o titilar. Sin esta capa, alguien con la preferencia activada igual veía las manchas de fondo moviéndose sin parar.

## Components

| Componente | Estado | Notas |
|---|---|---|
| `Button` | Existente / reutilizable | |
| `NavArrow` | Existente / reutilizable | Navigation Arrow de las filas de Proyectos destacados y Experiencia |
| `page-container` (utilidad) | Existente / reutilizable | Contenedor de página de Home |
| `Header` | Existente / reutilizable | Cambia a `glass-header-dark` sobre secciones con `data-header-theme="dark"` |
| `Footer` | Existente / reutilizable | Links desde `data/contact.ts` |
| `ClosingCTA` | Existente / reutilizable | Email y WhatsApp desde `data/contact.ts`; la agenda vive en `BookingModal` |
| `SEOHead` | Existente / reutilizable | Ver "Metadata" |
| Encabezados de sección (`type-h1` + intro `type-s1` + section header rhythm) | Patrón, no componente | Candidato a componente (`SectionHeader`) |
| Fila de proyecto destacado (`FeaturedProjects`) | Existente / específico | |
| Fila de experiencia (`ExperienceSection`) | Existente / específico | |
| `DetailHero` | Existente / específico | Apertura Product / Interface: frame general con handles, título limpio, sticker y metadata inferior. No es regla global del sistema |
| `CaseOutline` + `buildOutline` | Existente / reutilizable | Índice "En esta página", solo desde `lg` |
| `ExperienceIntro` | Existente / reutilizable | Qué es + metadata, El desafío, Cómo trabajé |
| `MetaList` | Existente / reutilizable | Metadata clave-valor con hairlines |
| `WorkParagraphs` | Existente / reutilizable | "Cómo trabajé" siempre en párrafos |
| Bloque de decisiones (`CaseStudyDetails`) | Existente / reutilizable | Número magenta + pregunta `type-h3` + párrafo; imagen opcional al costado |
| `ScreenGroups` (evidencia + captions) | Existente / reutilizable | `figure` + `figcaption`, `rounded-xl` + `ring-1 ring-gray-200` |
| Links de prototipos | Existente / reutilizable | Filas con `border-b` y flecha |
| `CaseStudyFeatures` (proyectos internos de InfoCasas) | Existente / específico | Contexto, exploración opcional, "Lo que diseñé" |
| `CaseStudyLearned` | Existente / reutilizable | Cierre de la página |
| Selection frame / cursor del Hero | Existente / específico | En revisión aparte. No usarlo como base del sistema |
| Selection frame (4 handles en las esquinas) | Existente / acotado | Decisión 2026-10-04: significa "esto se puede abrir". Se usa en las filas de Experiencia del home y en los proyectos de `ProjectList` que tienen `slug` o `externalLink`. Los proyectos sin destino son filas con hairline arriba, y los nodos de "Cómo se conecta" (`SystemMap`) no llevan frame. Motivo: en el home aparecía una sola vez y en los detalles se repetía en cada proyecto y cada nodo, hasta saturar |

## Patterns

### Home

Hero → DesignCodeToggle → Sobre mí → Proyectos destacados → Cómo trabajo → Experiencia → CTA de cierre → Footer.

### Project case study (`#/proyectos/:slug`)

1. Qué es (o Quién es, cuando el proyecto es la presencia de una persona)
2. El desafío
3. Cómo trabajé (párrafos)
4. Evidencia (cover y pantallas), cuando existe
5. Proyectos internos, cuando existen (InfoCasas)
6. Decisiones de diseño, cuando corresponde (pregunta + párrafo; intro opcional)
7. Prototipos, cuando existen
8. Resultado, solo con un resultado real y verificable
9. Etapas posteriores (`nextStage`), cuando existen (Juan Gas: "Etapa 2 · Datos para la operación")
10. Qué aprendí, al final

### Experience (`#/experiencia/:slug`)

1. Qué es
2. El desafío
3. Cómo trabajé
4. Proyectos (filas: "Qué hice" + "Cómo lo abordé/abordamos", link a caso o a Behance)
5. Bloques adicionales cuando corresponde (evidencia, decisiones, resultado)
6. Qué aprendí, al final

## Metadata

- Datos del sitio en `src/app/data/site.ts` (`SITE_URL`, `OG_IMAGE_PATH`, `canonicalFor`).
- Cada proyecto y experiencia acepta un campo opcional `seo` (`title`, `description`, `path`, `image`). Sin él, `src/app/data/seo.ts` deriva el título del nombre ("CEMICO | Florencia Acuña") y la descripción del primer párrafo de "Qué es".
- OG image: `public/images/og-image.png`, publicada como URL absoluta.
- **Canonical y hash routing:** el fragmento (`#/…`) no forma parte de la URL para los buscadores, así que todas las páginas son el mismo documento. Hasta migrar a rutas reales, todas declaran la raíz como canonical a propósito (`canonicalFor`). Cuando las rutas sean paths reales: `canonicalFor(path)` debe devolver `absoluteUrl(path)`, y `og:url` pasa a ser específico de cada página.

## Future patterns

Solo mencionados, sin implementar:

- **Article / Note**
- **Landing page**
