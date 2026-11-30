---
description: Orquesta el flujo automático de construcción inicial del proyecto en sapi usando .sapi/design-blueprint.md, valida datos, aplica arquitectura Bottom-Up y genera .sapi/project-context.md.
---

# Workflow: `/generar` (Creación y Maquetación Automática de Proyecto)

Este workflow ejecuta el proceso integral de desarrollo utilizando la metodología de `agent-metodologia`.

## Secuencia de Ejecución

1. **Fase de Inicialización y Lectura:**
   - Verificar la presencia de `.sapi/project-information.md`.
   - Leer `.sapi/design-blueprint.md` para cargar el plano de genes visuales y disposición de secciones.
   - Cargar las instrucciones estéticas de `.agents/skills/ui-ux-accessibility/SKILL.md`.
   - Activar la habilidad `.agents/skills/agent-metodologia/SKILL.md`.

2. **Ejecución de Pasos de la Metodología:**
   - **Paso 1:** Ejecutar búsqueda web si el negocio es real. Identificar datos oficiales y marcar datos faltantes con `[COMPLETAR_...]`.
   - **Paso 2:** Inspeccionar `package.json` para trabajar con las versiones declaradas y documentación vigente; definir interfaces en `src/types/` y estructuras de datos en `src/data/` (Contract-First).
   - **Paso 3:** Construir los componentes respetando el orden *Bottom-Up*:
     `ui/` ──► `cards/` ──► `sections/` (guiado por ~80 líneas, rango 90–130 para secciones complejas) ──► `layout/` ──► `pages/`.

3. **Ejecución del Single-Agent Gate (Paso 4):**
   - Ejecutar comando de build/check (`pnpm build`).
   - Auditar veracidad de información y ausencia de alucinaciones.
   - Chequear accesibilidad (WCAG AA), contraste y reglas de diseño 60-30-10.
   - Auditar la geometría del layout (simetría entre cantidad de datos y columnas grid-cols-*, alineación de Container y ausencia de desbordamiento).
   - Corregir de forma autónoma cualquier fallo encontrado.

4. **Cierre de Flujo (Paso 5):**
   - Eliminar `.sapi/project-information.md` y `.sapi/design-blueprint.md`.
   - Escribir el estado final en `.sapi/project-context.md`.
   - Emitir el informe final y la instrucción para iniciar el entorno de desarrollo.
