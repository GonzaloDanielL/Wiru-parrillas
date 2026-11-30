---
description: Inspecciona un proyecto existente sin modificar código, evalúa cumplimiento de UI/UX, veracidad y tipos, y genera el informe .sapi/audit-report.md.
---

# Workflow: `/auditoria` (Inspección y Diagnóstico de Calidad)

Este workflow ejecuta la revisión estática del proyecto para auditar su estado técnico y visual sin alterar el código fuente.

## Secuencia de Ejecución

1. **Carga de Contexto y Herramientas:**
   - Leer `.sapi/project-context.md` o `.sapi/project-information.md` si están disponibles.
   - Cargar los estándares de `.agents/skills/ui-ux-accessibility/SKILL.md`.
   - Iniciar la metodología de evaluación definida en `.agents/skills/agent-metodologia/SKILL.md` (Modo Auditoría).

2. **Proceso de Diagnóstico (Solo Lectura):**
   - **Verificación de Tipado:** Ejecutar `pnpm build` o `astro check` en modo comprobación y capturar inconsistencias.
   - **Auditoría de Veracidad:** Buscar datos probablemente inventados en `src/data/` o componentes UI, así como el uso inadecuado de marcadores de sustitución.
   - **Auditoría de UI/UX y Accesibilidad:**
     - Buscar usos de `bg-clip-text` o texto con gradientes.
     - Detectar clases con valores arbitrarios no estandarizados (ej. `w-[327px]`, `mt-[11px]`).
     - Evaluar la relación de contraste de color 60-30-10.
     - Validar etiquetas HTML semánticas y atributos `aria-label`, `alt` y `<label>`.
   - **Auditoría de Granularidad:** Identificar archivos monolíticos en `sections/` o `pages/` que excedan sustancialmente el rango recomendado sin justificación modular.

3. **Generación del Reporte `.sapi/audit-report.md`:**
   - Escribir las observaciones estructurando los hallazgos por nivel de severidad (Crítica, Alta, Media).
   - Incluir la ruta del archivo, número de línea y recomendación concreta de refactorización.

4. **Notificación Final:**
   - Mostrar un resumen en consola con el recuento total de hallazgos e indicar la ubicación del reporte generado.
