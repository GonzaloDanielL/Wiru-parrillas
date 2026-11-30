---
description: Mejora el diseño UI/UX de componentes específicos (botones, tarjetas, inputs, badges, etc.) aplicando ui-ux-accessibility/SKILL.md y .sapi/project-context.md.
---

# Workflow: `/redisenar-componente` (Mejora Visual de Componentes)

Este workflow optimiza la estética, estados interactivos y accesibilidad de uno o más componentes puntuales sin alterar la arquitectura general de secciones ni páginas.

## Secuencia de Ejecución

1. **Etapa 1 — Análisis y Propuesta de Mejora (Solo Lectura):**
   - Localizar y leer el/los componente(s) indicados por el usuario (ej. `Button`, `ServiceCard`, formularios, badges) junto con `.sapi/project-context.md` (si existe) y las variables de estilo/tokens globales.
   - Evaluar el componente frente a `.agents/skills/ui-ux-accessibility/SKILL.md` (escala de 8pt, tokens 60-30-10, estados `:hover` / `:focus-visible`, contraste WCAG AA, objetivos táctiles ≥ 44x44px y consistencia visual).
   - Presentar al usuario la propuesta concreta de mejora visual y de interacción sin editar archivos aún, esperando su aprobación.

2. **Etapa 2 — Implementación y Verificación (Tras Aprobación):**
   - Aplicar las mejoras visuales en el componente respetando sus props/contratos existentes para no romper las secciones donde se utiliza.
   - Ejecutar `pnpm build` (o compilación del proyecto) y verificar contraste, estados interactivos y ausencia de regresiones visuales.
   - Actualizar `.sapi/project-context.md` si existiera en el repositorio.
