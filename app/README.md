# Guía de Crianza (PWA)

Aplicación web progresiva (PWA) en español para acompañar el embarazo y el primer año del bebé.
Es mobile-first, instalable y funciona **sin conexión**. Reúne la guía de crianza (28 archivos
Markdown), el Calendario Nacional de Vacunación de Argentina, checklists interactivas de seguridad
y compras, y un buscador local.

Está pensada para uso personal (por ejemplo, para el usuario y su pareja) y se despliega como sitio
estático en Netlify.

## Características

- Lectura de los capítulos Markdown (con tablas GFM) renderizados en pantalla.
- Buscador local instantáneo (Fuse.js) con resultados agrupados por capítulo.
- Recordatorios de vacunas: cargás la fecha de nacimiento (o la probable de parto) y la app estima
  vencimientos, marca atrasadas/próximas y permite tildarlas como aplicadas.
- Checklists interactivas con progreso y reinicio.
- Datos guardados en el dispositivo (Zustand + `localStorage`).
- PWA offline con service worker (Workbox) y manifest para instalarla en el teléfono.
- Estética cálida: tonos crema, terracota y salvia, tipografía Nunito.

> ⚠️ **Aviso:** todo el contenido es educativo y orientativo. No reemplaza al obstetra, matrona/partera
> ni pediatra. Confirmá siempre el esquema de vacunas y cualquier indicación con tu equipo de salud.

## Requisitos

- Node.js 18 o superior (probado con Node 22).
- npm 9 o superior.

## Instalación

```bash
npm install
```

## Comandos

```bash
npm run dev        # entorno de desarrollo (regenera el contenido primero)
npm run build      # compila para producción (regenera contenido + tipos + bundle)
npm run preview    # sirve localmente la build de producción
npm test           # tests en modo watch (Vitest)
npm run test:run   # tests una sola vez (CI)
```

Antes de `dev` y `build` se ejecuta automáticamente el pipeline de contenido (`npm run content`).

## Pipeline de contenido (`../guia-crianza` → `src/content`)

El script `scripts/build-content.mjs` lee todos los `*.md` de `../guia-crianza` (excepto `README.md`),
los ordena por el número inicial del nombre y genera:

- `src/content/chapters.json`: capítulos con metadatos (`slug`, `order`, `title`, `shortTitle`,
  `group`, `summary`, `disclaimer`) y sus secciones.
- `src/content/searchIndex.json`: índice plano por sección para el buscador.

Para regenerar el contenido manualmente (por ejemplo, si editás los Markdown):

```bash
npm run content
```

Los archivos JSON generados están incluidos en el repositorio para que la app compile aunque el
script no se ejecute; se sobrescriben en cada `dev`/`build`.

## Cómo se agrega o cambia contenido

1. Editá o agregá archivos `.md` dentro de `../guia-crianza` (no toques `README.md`).
2. El nombre debe empezar con un número (por ejemplo, `28-mi-capitulo.md`) para el orden.
3. Volvé a correr `npm run dev` o `npm run build`: el contenido se regenera solo.

## Despliegue en Netlify

La configuración está en `netlify.toml` **en la raíz del repositorio** (un nivel arriba de `app/`),
porque el repo contiene la guía (`/guia-crianza`) y la app (`/app`):

- **Base directory:** `app`
- **Build command:** `npm run build`
- **Publish directory:** `app/dist`

El archivo ya define `base`, `command` y `publish`, más la redirección de SPA
(`public/_redirects` también la incluye). No requiere backend: es 100 % estático.

**Deploy continuo (recomendado):** conecta el repositorio de Git a Netlify (New site from Git).
Cada `git push` a la rama de producción dispara un deploy automático; las ramas/PR generan
*deploy previews*.

**Deploy manual:** subí la carpeta `app/dist` generada con `npm run build` (drag & drop en Netlify).

## Estructura

```
app/
├─ scripts/build-content.mjs   # pipeline de contenido Markdown → JSON
├─ public/                     # icons, _redirects
├─ src/
│  ├─ components/              # Layout, ChapterCard, MarkdownView, Checklist, VaccineList, ...
│  ├─ content/                 # chapters.json y searchIndex.json (generados)
│  ├─ data/                    # vaccines.ts, checklists.ts
│  ├─ hooks/useSearch.ts       # buscador con Fuse.js
│  ├─ lib/                     # chapters, dates, notifications, cn
│  ├─ pages/                   # Inicio, Capítulo, Buscar, Checklists, Recordatorios, Ajustes, 404
│  ├─ store/useAppStore.ts     # estado persistente (Zustand)
│  └─ test/setup.ts            # setup de tests
└─ vite.config.ts
```

`netlify.toml` está en la raíz del repositorio (no dentro de `app/`).

## Tests

```bash
npm run test:run
```

Incluye tests de `buildSchedule` (vacunas), de la checklist, del buscador y del store.

## Íconos

- `public/icon.svg`: ícono vectorial (favicon y favicon de la PWA).
- `public/pwa-512x512.png`: PNG 512×512 generado a partir del SVG, usado como
  `apple-touch-icon` y como ícono del manifest. Si cambias el SVG, regenéralo con:
  `npx sharp-cli -i public/icon.svg -o public/pwa-512x512.png resize 512 512`
