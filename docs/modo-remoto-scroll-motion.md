# Modo Remoto — Scroll Motion

Sistema de animaciones ligadas al scroll para `/modo-remoto`.

**El scroll-jacking no se aplica globalmente ni en dispositivos táctiles.** Tres escenas desktop interceptan `wheel` con `preventDefault` mientras su recorrido está activo.

## Escenas con scroll lock (desktop)

| Archivo | Rol |
|---------|-----|
| `DesktopScrollLockStory.tsx` | Viewport sticky + track horizontal + wheel lock |
| `CreatorsScrollStory.tsx` | Escena narrativa de creadores (progreso 0→1) |
| `useDesktopScrollLockProgress.ts` | Hook compartido para progreso normalizado |
| `scrollLockUtils.ts` | Normalización wheel, offsets, segmentos creadores |
| `lib/sectionScrollLock.ts` | Coordinador global (una escena a la vez) |

Integración:

- `PainStorySection.tsx` → `lockId: "problem-story"`
- `CoursePillars.tsx` → `lockId: "pillars-story"`
- `CreatorsScrollStory.tsx` → `lockId: "creators-story"`

### Resumen por sección

| Sección | Actos | Sensibilidad | Exit threshold | Desktop | Mobile |
|---------|-------|--------------|----------------|---------|--------|
| Problema | 4 paneles horizontales | 1.0 | 140px | Scroll lock horizontal | Flujo vertical |
| Pilares | 3 paneles horizontales | 1.0 | 160px | Scroll lock horizontal | Flujo vertical |
| Creadores | Samuel / Aguasanta / Juntos | 0.75 | 150px | Scroll lock progreso | Flujo vertical |

## Condiciones de activación

```js
window.matchMedia(
  "(min-width: 1024px) and (min-height: 650px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)"
);
```

Cuando no se cumple:

- Sin listener `wheel` con `preventDefault`
- Sin transform horizontal dinámico
- Layout vertical (mobile existente)
- Sin `touchmove` interceptado

## Cómo funciona el wheel

1. `IntersectionObserver` marca si la sección intersecta el viewport.
2. Al entrar en zona (`sectionRect.top <= HEADER_OFFSET + 32px`), con scroll hacia abajo y progreso incompleto, o hacia arriba desde abajo, se solicita lock global.
3. Mientras `lockState === "locked"`, `window.addEventListener("wheel", …, { passive: false })` ejecuta `preventDefault()`.
4. **No** se usa `document.body.style.overflow = "hidden"`.

## Normalización de delta

```ts
function normalizeWheelDelta(event: WheelEvent) {
  let delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX)
    ? event.deltaY
    : event.deltaX;
  if (event.deltaMode === DOM_DELTA_LINE) delta *= 16;
  if (event.deltaMode === DOM_DELTA_PAGE) delta *= window.innerHeight;
  return delta;
}
```

Clamp: `±120px` por evento.

## progressPx y distancia horizontal

```ts
visibleWidth = viewportRef.clientWidth;
trackWidth = trackRef.scrollWidth;
maxHorizontalDistance = max(0, trackWidth - visibleWidth);

progressPx = clamp(progressPx + limitedDelta * sensitivity, 0, maxHorizontalDistance);
track.style.setProperty("--locked-horizontal-x", `${-progressPx}px`);
```

`progressPx` vive en refs (no React state). `ResizeObserver` recalcula al cambiar viewport, fuentes u orientación.

`HEADER_OFFSET` se lee de `[data-mr-header]` + 8px de margen, con fallback a `--modo-remoto-header-offset`.

## Liberación hacia adelante

Cuando `progressPx >= maxHorizontalDistance - 1` y el usuario sigue bajando:

- Se acumula delta en `exitAccumulator`
- El último panel permanece fijo
- Al superar `exitThreshold` (problema: **140px**, pilares: **160px**), pasa a `releasing-forward`, se quita el listener bloqueante y el siguiente wheel mueve el documento con normalidad

## Liberación hacia atrás

Cuando `progressPx <= 1` y el usuario sigue subiendo:

- Misma lógica con acumulador
- Al superar el umbral → `releasing-backward`

Entrada desde abajo (scroll up): progreso inicial = `maxHorizontalDistance` (último panel visible).

## Cooldown

**350ms** tras liberar. Durante ese intervalo la misma sección no reactiva lock.

## Sensibilidad

**1.0** en ambas escenas (problema y pilares).

## Teclado (solo con lock activo)

| Avanzar | Retroceder |
|---------|------------|
| ArrowDown, ArrowRight, PageDown, Space | ArrowUp, ArrowLeft, PageUp, Shift+Space |

**Escape:** libera el lock inmediatamente (forward si progreso > 50%, backward si no). No hay focus trap; Tab no se bloquea.

## Índice activo

Centro de cada panel vs centro visible del viewport. React state solo cuando cambia el índice (barra `01 / 04`, fondo de `#problema`, etc.).

## Layout compacto

```css
.mr-scroll-lock-section {
  min-height: calc(100dvh - var(--modo-remoto-header-offset) + var(--mr-exit-space));
}
--mr-exit-space: clamp(80px, 12vh, 150px);
```

**Eliminado:** wrappers de `300vh`/`400vh`, `itemCount × 100vh`, altura vertical por panel, sticky individual, progreso basado en scroll del documento.

### Tamaños de paneles

**Problema:** `clamp(720px, 78vw, 1160px)` × `clamp(400px, 60vh, 650px)`, gap `clamp(24px, 3vw, 52px)`

**Pilares:** `clamp(760px, 82vw, 1240px)` × `clamp(440px, 66vh, 700px)`, gap `clamp(24px, 3vw, 52px)`

Solo el bloque “Los tres pilares” usa scroll lock; la intro de `#como-funciona` queda fuera.

## Coordinador global

```ts
requestScrollLock(id)  // "problem-story" | "pillars-story"
releaseScrollLock(id)
isScrollLockAvailable(id)
```

Nunca dos locks simultáneos. Cleanup al desmontar libera el lock.

## Analytics

Una sola vez al liberar hacia adelante tras completar:

- `mode_remote_problem_story_complete`
- `mode_remote_pillars_story_complete`

No se registran eventos wheel.

## Cleanup

Al desmontar, cambiar a mobile, reduced motion, orientación, pestaña oculta o error:

- Quitar listeners `wheel` / `keydown`
- Cancelar `requestAnimationFrame`
- Desconectar `ResizeObserver` / `IntersectionObserver`
- `releaseScrollLock(id)`
- Quitar `data-scroll-locked` y `will-change`

## Mobile / reduced motion

Tarjetas verticales, sin interceptación. Estilos `transform: none` en `@media (prefers-reduced-motion: reduce)`.

## Riesgos conocidos

- Trackpads con inercia alta: mitigado con clamp, exit accumulator y reset al cambiar dirección
- Safari: `overflow: clip` con fallback a `hidden`
- Cambio rápido entre escenas: cooldown + coordinador global
- Menú móvil usa su propio `body` lock (no relacionado con scroll lock desktop)

## Escena #nosotros — Creadores

Introducción (`h2` + párrafo) **fuera** del lock. Métricas y transición al precio **fuera** del lock.

### Segmentos de progreso (`--creators-progress`)

| Segmento | Rango | Variable local |
|----------|-------|----------------|
| Acto 01 — Samuel | 0.00 → 0.32 | `--samuel-progress` |
| Transición | 0.32 → 0.44 | `--transition-progress` |
| Acto 02 — Aguasanta | 0.44 → 0.76 | `--aguasanta-progress` |
| Salida Aguasanta | 0.76 → 0.86 | `--aguasanta-exit-progress` |
| Cierre conjunto | 0.76 → 1.00 | `--together-progress` |

`mapProgress()` en `scrollLockUtils.ts` evita NaN.

### Animaciones

- **Samuel:** texto izquierda, medio derecha; entrada desde derecha/abajo; salida hacia izquierda con escala ~0.94 y opacidad ~0.45.
- **Transición:** cruce parcial Samuel ↔ Aguasanta.
- **Aguasanta:** composición invertida; entrada desde izquierda; salida lateral hacia cierre.
- **Juntos:** Samuel + Aguasanta + copy existente (`intro`, firma Caveat con `titleLine2`); medio `/mode-remoto/images/creators-together.webp` con fallback abstracto si falta.

### Indicador

`CreatorsActIndicator`: `01 — Samuel`, `02 — Aguasanta`, `03 — Juntos` + barra de tres segmentos.

### Medios futuros

Preparados: `creators-together.webp`, `creators-together.mp4`. Si no existen, `MediaPlaceholder` muestra fallback sin enlace roto.

### Calibración visual

- `CREATORS_PROGRESS_TRAVEL_PX` (1080)
- Segmentos en `CREATORS_ACT_SEGMENTS`
- Rack focus: la capa anterior pierde foco con `filter: blur()` + opacidad (Samuel 10px/0.28 en el acto 02 y 15px/0.13 en el 03; Aguasanta 12px/0.30 en el 03)
- Altura útil: `--mr-creators-chrome` reserva el aire del indicador y acota las medias en laptops de poca altura
- `sensitivity` (0.65–0.9)
- `exitThreshold` (150px)
- `SCROLL_LOCK_COOLDOWN_MS` (350ms)

## Resto de la landing

Hero, precio, FAQ, CTA y demás secciones siguen usando scroll nativo con hooks de progreso (`useElementScrollProgress`, etc.). Sin scroll-jacking global.

## Aislamiento

Estilos `mr-*` solo en `/modo-remoto`. La ruta `/` no se modifica.
