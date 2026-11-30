---
description: Inspecciona las secciones actuales de la web (vía .sapi/project-context.md o lectura directa del código) y cruza todo .sapi/design-alternatives.md para proponer nuevas secciones faltantes en modo solo lectura.
---

# Workflow: `/idear-seccion` (Ideación de Nuevas Secciones)

Este workflow opera en **modo solo lectura** (sin modificar código fuente) para sugerir secciones adicionales coherentes con el negocio y el estilo activo. *(Nota: `/idear-pagina` queda reservado para una futura versión).*

## Secuencia de Ejecución

1. **Mapeo Real de la Web Actual:**
   - Leer `.sapi/project-context.md` si existe; si aún no existe (proyectos en Opción 2), leer `.sapi/project-information.md` e inspeccionar directamente los archivos de páginas y secciones actuales del proyecto para listar qué secciones ya están construidas.
   - Leer completo `.sapi/design-alternatives.md` y cargar `.agents/skills/ui-ux-accessibility/SKILL.md`.

2. **Cruce Integral contra `.sapi/design-alternatives.md`:**
   - Revisar **tanto** los bloques estándar (`[SECTION_*]`) como las secciones adicionales (`[EXTRA_SECTIONS]`) dentro de `.sapi/design-alternatives.md` (sin restringirse a una sola categoría, ya que en proyectos de Opción 2 pueden faltar secciones estándar como testimonios, FAQ o beneficios).
   - Seleccionar de 3 a 4 propuestas de secciones faltantes relevantes para el rubro y objetivos del negocio.

3. **Presentación de Propuestas (Sin Editar Código):**
   - Presentar cada propuesta detallando: nombre de la sección, ubicación sugerida, propósito de conversión/UX, disposición espacial y datos reales necesarios (marcando `[COMPLETAR_...]` si faltan datos duros).
   - Esperar confirmación del usuario antes de implementar cualquier sección.
