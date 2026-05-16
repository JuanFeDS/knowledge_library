# Plan: Knowledge Library — Base de Conocimiento Dinámica

## Contexto

Base de conocimiento personal que crece de forma incremental. El contenido debe ser claro y accesible para cualquier persona (sin tecnicismos innecesarios). La UI tendrá un tema espacial. El almacenamiento es local con archivos `.md`. Sin backend por ahora, pero la arquitectura facilita agregarlo después, incluyendo un visor de conexiones tipo Obsidian y, eventualmente, capacidades de IA.

---

## Stack

| Capa | Tecnología | Razón |
|---|---|---|
| Framework | **Next.js 15** (App Router, SSG) | React facilita el grafo de conexiones (D3/force-graph); fácil path a backend con API routes |
| Estilos | **Tailwind CSS v4** | Utilidades rápidas, buen soporte para temas oscuros |
| Contenido | **Archivos `.md` locales** en `/content` | Sin base de datos; edición directa desde VS Code |
| Parsing | **gray-matter** + **remark** + **rehype** | Estándar para frontmatter + render de Markdown |
| Búsqueda | **Fuse.js** | Client-side full-text search, sin servidor |
| Animaciones | **Framer Motion** | Transiciones espaciales suaves |

---

## Estructura de Archivos

```
knowledge_library/
├── content/                  # Notas en Markdown
│   ├── machine-learning/
│   │   └── que-es-un-modelo-de-regresion.md
│   ├── estadistica/
│   │   └── que-es-la-desviacion-estandar.md
│   ├── python/
│   │   └── como-usar-pandas.md
│   └── ingenieria-de-datos/
│       └── que-es-un-pipeline.md
├── src/
│   ├── app/
│   │   ├── page.tsx          # Home — star field + entrada
│   │   ├── notas/
│   │   │   ├── page.tsx      # Lista de todas las notas
│   │   │   └── [slug]/
│   │   │       └── page.tsx  # Vista individual de nota
│   │   └── buscar/
│   │       └── page.tsx      # Búsqueda full-text
│   ├── components/
│   │   ├── StarField.tsx     # Fondo animado de estrellas (canvas)
│   │   ├── NoteCard.tsx      # Tarjeta de nota con tags
│   │   ├── SearchBar.tsx     # Barra de búsqueda (Fuse.js)
│   │   └── NoteReader.tsx    # Vista limpia de lectura
│   └── lib/
│       ├── content.ts        # Lee y parsea los .md del FS
│       └── search.ts         # Índice Fuse.js
├── public/
└── docs/
    └── plan.md               # Este archivo
```

---

## Frontmatter de las Notas

```yaml
---
title: "Qué es la regresión lineal"
summary: "Cómo un modelo aprende la relación entre variables numéricas"
category: "Machine Learning"
tags: ["regresión", "supervisado", "estadística"]
date: "2026-05-16"
links: ["que-es-un-modelo", "correlacion-vs-causalidad"]  # futuro grafo
---
```

---

## Fases de Implementación

### Fase 1 — Base
1. `npx create-next-app@latest` con TypeScript + Tailwind
2. Tema espacial: fondo negro, estrellas animadas (canvas), tipografía clara
3. `lib/content.ts` — leer todos los `.md` de `/content` con `gray-matter`
4. Página de inicio con star field + buscador prominente
5. Página `/notas` — grid de NoteCards con filtro por categoría/tag
6. Página `/notas/[slug]` — reader limpio y legible
7. Búsqueda client-side con Fuse.js
8. 3–5 notas de ejemplo con contenido real

### Fase 2 — Grafo de Conexiones
- Parsear campo `links:` del frontmatter para construir grafo
- Componente `GraphView.tsx` con **react-force-graph** o **D3.js**
- Visualización espacial: nodos = estrellas, aristas = constelaciones

### Fase 3 — IA
- Embeddings de notas con Anthropic API
- Búsqueda semántica + chat "pregunta a tu cosmos"

---

## Diseño (Tema Espacial)

- **Paleta**: negro profundo `#050810`, azul nebulosa `#1a1f3a`, blanco estelar `#e8eaf6`, acento `#7c83fd` (violeta)
- **Fondo**: canvas con ~200 estrellas, algunas parpadeantes
- **Cards**: fondo translúcido con blur (glassmorphism), borde sutil
- **Tipografía**: Inter para UI, prose limpia para el contenido de notas

---

## Verificación

- [ ] `npm run build` sin errores — páginas generadas estáticamente
- [ ] Agregar una nota `.md` nueva → aparece en `/notas` automáticamente
- [ ] Búsqueda devuelve resultados relevantes en tiempo real
- [ ] La nota individual se lee cómodamente (contraste, tamaño de fuente)
- [ ] Responsive: funciona bien en móvil y desktop
