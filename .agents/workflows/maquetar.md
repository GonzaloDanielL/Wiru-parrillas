---
description: Construye el proyecto siguiendo las especificaciones estructurales y de diseño dictadas por el usuario (ignorando .sapi/design-blueprint.md), aplicando ui-ux-accessibility, agent-metodologia y consolidando .sapi/design-alternatives.md.
---

# Workflow: `/maquetar` (Construcción Personalizada Guiada por el Usuario)

Este workflow ejecuta el proceso de desarrollo cuando el usuario especifica explícitamente las secciones, distribución de tarjetas, tipo de hero o arquitectura visual que desea, sin depender de `.sapi/design-blueprint.md`.

## Secuencia de Ejecución

1. **Fase de Inicialización y Lectura:**
   - Verificar la presencia de `.sapi/project-information.md` y analizar detalladamente las instrucciones estructurales del prompt del usuario.
   - **No leer ni aplicar `.sapi/design-blueprint.md`** como plano constructor (el diseño estructural proviene del usuario).
   - Cargar las instrucciones estéticas y de accesibilidad de `.agents/skills/ui-ux-accessibility/SKILL.md`.
   - Activar la habilidad `.agents/skills/agent-metodologia/SKILL.md`.

2. **Ejecución de Pasos de la Metodología:**
   - **Paso 1:** Ejecutar búsqueda web si el negocio es real. Identificar datos oficiales y marcar datos faltantes con `[COMPLETAR_...]`.
   - **Paso 2:** Inspeccionar `package.json`, armonizar `src/styles/tokens.css` (resolviendo `auto-rubro` si aplica) y definir contratos en `src/types/` y `src/data/` (Contract-First).
   - **Paso 3:** Construir los componentes respetando la estructura solicitada por el usuario y el orden *Bottom-Up*:
     `ui/` ──► `cards/` ──► `sections/` (guiado por ~80 líneas, rango 90–130 para secciones complejas) ──► `layout/` ──► `pages/`.

3. **Ejecución del Single-Agent Gate (Paso 4):**
   - Ejecutar comando de build/check (`pnpm build`).
   - Auditar veracidad de información y ausencia de alucinaciones.
   - Chequear accesibilidad (WCAG AA), contraste y reglas de diseño 60-30-10.
   - Auditar la geometría del layout (simetría entre cantidad de datos y columnas, carrusel móvil en listas de 3+ tarjetas, alineación de `Container` y ausencia de desbordamiento).
   - Corregir de forma autónoma cualquier fallo encontrado.

4. **Cierre de Flujo y Consolidación en `.sapi/design-alternatives.md` (Paso 5):**
   - Leer `.sapi/design-blueprint.md` y `.sapi/design-alternatives.md` (si existen) para rescatar sus disposiciones estructurales (`[SECTION_*]` / `[PAGE_*]` / `[VIEW_*]`) y combinarlas dentro de `.sapi/design-alternatives.md` como variantes disponibles para `/redisenar-seccion` y `/redisenar-componente`.
   - Actualizar el bloque `[EXTRA_SECTIONS]` de `.sapi/design-alternatives.md` conservando únicamente las secciones estándar o adicionales que el usuario **no** incluyó en su diseño personalizado, para habilitar `/idear-seccion`.
   - Eliminar los archivos temporales `.sapi/project-information.md` y `.sapi/design-blueprint.md`.
   - Escribir el estado final en `.sapi/project-context.md` y emitir el resumen ejecutivo.
