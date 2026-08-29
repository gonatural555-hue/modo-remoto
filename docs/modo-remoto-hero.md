# Modo Remoto — Hero y Header (v4)

Documentación del Hero y Header en `/modo-remoto`.

## Hero v4 — resumen

- **Desktop/tablet (≥768px):** `banner-en-remoto.png` full bleed + copy centrado + secundarias flotantes izq/der
- **Mobile (<768px):** `hero-mobile.png` + copy superpuesto (sin secundarias)
- Header fusionado: imagen bajo header transparente con nav claro
- Salida sticky + dispersión conservada (runway 2.0, hold 38%)

## Copy del Hero

| Elemento | Valor |
|----------|--------|
| Eyebrow | `MODO REMOTO · CURSO ONLINE` |
| Sub-eyebrow | `Trabajo online · Freelancing · Viajes` |
| H1 | `Aprendé a trabajar online` / `para vivir viajando.` |
| Caveat | `Empezá con lo que ya sabés.` |
| Metadata | Curso pregrabado · Acceso de por vida · Soporte por chat |
| CTA | `Ver cómo funciona` → `#como-funciona` |
| Scroll hint | `Deslizá para descubrir` |

## Medios

| Rol | Desktop/tablet | Mobile |
|-----|----------------|--------|
| Fondo | `/mode-remoto/images/banner-en-remoto.png` | `/mode-remoto/images/hero-mobile.png` |
| Flotante izq. | `hero-freelance.png` | — |
| Flotante der. | `hero-trabajo-online.png` | — |

## Header v4

- Sin caja redondeada; barra full width
- Sobre Hero: transparente, logo invertido, nav claro
- Scroll down: oculta (`-translate-y-full`)
- Scroll up: reaparece
- Fuera del Hero: fondo warm white + blur al mostrarse
- Hook: `useModeRemoteHeaderScroll()`

## Salida scroll (desktop/tablet)

- Copy → izquierda
- Flotante izq. → izquierda
- Flotante der. → derecha
- Fondo → scale + fade + `color-mix` a `#11110F`
- Handoff: `data-mr-hero-handoff-ready` en `.mode-remote-root` cuando exit ≥ 82%

## Transición `#problema`

- Overlap negativo (`-mt` clamp)
- Título entra con `.mr-pain-intro` tras handoff del Hero
- Fondo negro plano `bg-mr-soft-black`

## Archivos

- `ModeRemoteHero.tsx`
- `hero/HeroFloatingMedia.tsx`
- `hero/HeroTitleWords.tsx`
- `ModeRemoteHeader.tsx`
- `hooks/useModeRemoteHeaderScroll.ts`
- `hooks/useHeroDesktopScrollExit.ts`
- `lib/heroScrollExit.ts`
- `motion/mr-motion.css` (`.mr-hero-v4*`)
- `PainStorySection.tsx`

## Panel dev

Botón **Layout Hero** — calibra secundarias flotantes, overlay mobile, etc.
