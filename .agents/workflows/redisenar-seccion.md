---
description: Presenta alternativas estructurales para una sección existente usando todo .sapi/design-alternatives.md y aplica el rediseño elegido manteniendo intactos los datos y cumpliendo las reglas UI/UX.
---

# Workflow: `/redisenar-seccion` (Rediseño Estructural de Sección)

Este workflow permite rediseñar la disposición espacial de una sección específica (Hero, Header, Servicios, Testimonios, Galería, Footer, etc.) en dos etapas. *(Nota: `/redisenar-pagina` queda reservado para una futura versión).*

## Secuencia de Ejecución

1. **Inspección de la Sección Actual y Alternativas:**
   - Identificar la sección objetivo indicada por el usuario y leer su implementación actual en el código del proyecto junto con `.sapi/project-context.md` (si existe) y los estilos/tokens globales.
   - Leer completo `.sapi/design-alternatives.md` (revisando tanto variantes de secciones estándar como `[EXTRA_SECTIONS]`) y cargar `.agents/skills/ui-ux-accessibility/SKILL.md`.

2. **Etapa 1 — Propuesta de Variantes (Solo Lectura):**
   - Presentar de 2 a 3 alternativas claras de layout para esa sección (basadas en `.sapi/design-alternatives.md` y adaptadas al contenido existente), explicando distribución de columnas, jerarquía visual y comportamiento en escritorio y móvil, sin modificar código aún.
   - Esperar confirmación explícita de la variante elegida.

3. **Etapa 2 — Ejecución y Verificación (Tras Aprobación):**
   - Reestructurar la sección elegida (y crear o ajustar sus subcomponentes internos únicamente si la nueva disposición lo requiere), manteniendo el orden modular del proyecto sin alterar los datos existentes ni inventar información nueva.
   - Aplicar los 4 filtros del **Single-Agent Gate** (compilación limpia, cero alucinación, cumplimiento UI/UX/accesibilidad y geometría responsiva en escritorio y móvil).
   - Actualizar `.sapi/project-context.md` (o crearlo si aún no existía) reflejando la nueva estructura de la sección.
