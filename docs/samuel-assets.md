# Assets — Home Samuel (`/`)

Manifiesto de medios para la marca personal de Samuel. Colocar los archivos en `public/samuel/`.

## Hero

| Ruta | Sección | Tipo | Orientación | Resolución recomendada | Descripción |
| --- | --- | --- | --- | --- | --- |
| `/public/samuel/videos/hero-main.mp4` | Hero | Video | Horizontal 16:9 o 3:2 | 1920×1080 | Video principal del hero. Loop limpio, 5–12 s, sin audio, &lt; 4 MB. |
| `/public/samuel/videos/hero-secondary-01.mp4` | Hero | Video | Vertical 4:5 o 9:16 | 1080×1350 | Medio secundario izquierdo. Detalle de hotel o interior. 4–10 s, &lt; 2 MB. |
| `/public/samuel/videos/hero-secondary-02.mp4` | Hero | Video | Vertical 4:5 o 9:16 | 1080×1350 | Medio secundario derecho. Experiencia en movimiento. 4–10 s, &lt; 2 MB. |
| `/public/samuel/images/hero-main-poster.webp` | Hero | Imagen | Horizontal | 1920×1080 | Poster del video principal. |
| `/public/samuel/images/hero-secondary-01.webp` | Hero | Imagen | Vertical 4:5 | 1080×1350 | Poster del medio secundario 01. |
| `/public/samuel/images/hero-secondary-02.webp` | Hero | Imagen | Vertical 4:5 | 1080×1350 | Poster del medio secundario 02. |

## Story (posicionamiento)

| Ruta | Sección | Tipo | Orientación | Resolución recomendada | Descripción |
| --- | --- | --- | --- | --- | --- |
| `/public/samuel/videos/story-hotel.mp4` | Posicionamiento · Momento 01 | Video | Horizontal o 4:5 | 1920×1080 | Arquitectura, interior, luz, espacio. Movimiento lento, sin textos. |
| `/public/samuel/videos/story-experience.mp4` | Posicionamiento · Momento 02 | Video | Horizontal o 4:5 | 1920×1080 | Personas, movimiento, gastronomía, naturaleza. |
| `/public/samuel/videos/story-feeling.mp4` | Posicionamiento · Momento 03 | Video | Horizontal | 1920×1080 | Paisaje amplio, experiencia inmersiva, elemento humano. |
| `/public/samuel/images/story-hotel.webp` | Posicionamiento · Momento 01 | Imagen | Horizontal o 4:5 | 1920×1080 | Poster del momento hotel. |
| `/public/samuel/images/story-experience.webp` | Posicionamiento · Momento 02 | Imagen | Horizontal o 4:5 | 1920×1080 | Poster del momento experiencia. |
| `/public/samuel/images/story-feeling.webp` | Posicionamiento · Momento 03 | Imagen | Horizontal | 1920×1080 | Poster del momento sensación. |

## Recomendaciones generales

- **Hero principal:** horizontal, loop limpio, sin audio, peso &lt; 4 MB.
- **Medios secundarios:** vertical 4:5 o 9:16, 4–10 s, peso &lt; 2 MB.
- **Story:** movimiento lento, presencia humana, detalles del lugar, sin textos incorporados en el material.
- **Formato de imagen:** WebP preferido para posters.
- **Fallback:** si un archivo no existe, la UI muestra gradientes editoriales con etiquetas. En desarrollo aparece la badge «Media provisional».

## Futuro (portfolio)

Cuando se confirmen proyectos, agregar assets bajo `/public/samuel/projects/` y registrar cada item en `selectedProjects` dentro de `data/samuelContent.ts`.
