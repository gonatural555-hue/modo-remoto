# Modo Remoto — Checklist de lanzamiento

Usar esta lista antes de publicar la landing en producción. No marcar ítems como completados sin verificación real.

## 1. Contenido pendiente

- [ ] Confirmar temario exacto y reemplazar bloques provisionales en `modeRemoteContent.ts`
- [ ] Confirmar recursos incluidos (texto y materiales reales)
- [ ] Validar descripción final de Aguasanta (`isConfirmed: true`)
- [ ] Conseguir testimonios reales y poblar `testimonials[]`
- [ ] Revisar copy completo por repeticiones o promesas no respaldadas

## 2. Datos por confirmar

- [ ] Métricas: años online, destinos, colaboraciones (`provisionalMetrics.isConfirmed`)
- [ ] Proyectos de galería: título, categoría, lugar, año, cliente (`evidenceItems[].isConfirmed`)
- [ ] Rol y bio definitivos de Aguasanta
- [ ] Etiquetas y claims del perfil de Samuel

## 3. Medios por reemplazar

- [ ] Hero principal + posters (ver `docs/modo-remoto-assets.md`)
- [ ] Videos e imágenes de los tres pilares
- [ ] Fotos y videos de Samuel y Aguasanta
- [ ] Galería de evidencia (6 proyectos mínimo)
- [ ] Imagen/video del CTA final
- [ ] Comprimir todos los videos (&lt; 4 MB hero, &lt; 2 MB secundarios)
- [ ] Generar posters WebP (&lt; 300 KB)

## 4. Métricas

- [ ] Confirmar cifras con Samuel y Aguasanta
- [ ] Setear `provisionalMetrics.isConfirmed: true` solo después de validación
- [ ] Verificar que en producción no se muestren datos provisionales

## 5. Perfil de Aguasanta

- [ ] Validar rol profesional
- [ ] Validar descripción editorial
- [ ] Setear `isConfirmed: true` en su perfil

## 6. Enlaces sociales

- [ ] Configurar `samuelInstagramUrl` en `modeRemoteConfig`
- [ ] Configurar `aguasantaInstagramUrl` en `modeRemoteConfig`
- [ ] Probar que no aparezcan enlaces vacíos

## 7. Dominio

- [ ] Configurar `NEXT_PUBLIC_SITE_URL` en producción
- [ ] Verificar canonical `/modo-remoto`
- [ ] Probar Open Graph en WhatsApp, Facebook, X/Twitter

## 8. Analytics

- [ ] Conectar Google Tag Manager o GA (push a `window.dataLayer`)
- [ ] Verificar eventos: `mode_remote_view`, `mode_remote_begin_checkout`, `mode_remote_whatsapp_click`, `mode_remote_section_view`, `mode_remote_faq_open`
- [ ] Confirmar que no se envían datos personales en eventos

## 9. Legal

- [ ] Crear Política de privacidad
- [ ] Crear Términos y condiciones
- [ ] Configurar `legalLinks.privacy` y `legalLinks.terms`
- [ ] Revisar cookies y consentimiento si se activa analytics

## 10. QA

- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] Desktop Chrome
- [ ] Firefox
- [ ] Safari desktop
- [ ] Navegación con teclado (skip link, menú, FAQ)
- [ ] `prefers-reduced-motion`
- [ ] Anchors del header y footer
- [ ] Menú móvil (scroll lock, Escape, cierre al navegar)
- [ ] Sin scroll horizontal en 320px–1440px+
- [ ] Sin errores 404 repetidos en consola por medios
- [ ] Sin contenido inventado visible en producción

## 11. SEO

- [ ] `NEXT_PUBLIC_SITE_URL` configurado
- [ ] Title y description correctos
- [ ] Open Graph image generada (`app/modo-remoto/opengraph-image.tsx`)
- [ ] JSON-LD Course válido
- [ ] Indexación deseada (robots index, follow)

## 12. Producción / Comercial

- [ ] Precio regular USD 30 confirmado
- [ ] Precio actual USD 16.99 confirmado
- [ ] Probar checkout Hotmart en dispositivo real
- [ ] Probar WhatsApp con mensaje precargado
- [ ] Confirmar soporte por chat incluido
- [ ] Confirmar acceso de por vida
- [ ] Confirmar que **no** existe garantía adicional
- [ ] Reemplazar logo INZAID por identidad de Modo Remoto / Samuel

## Variables de entorno recomendadas

```env
NEXT_PUBLIC_SITE_URL=https://tudominio.com
```

Opcional (fallback): `NEXT_PUBLIC_BASE_URL`, `VERCEL_URL` automático en Vercel.
