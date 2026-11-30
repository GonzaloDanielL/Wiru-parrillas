---
name: agent-metodologia
description: Metodología oficial de ejecución en 5 pasos para el agente sapi. Garantiza veracidad de datos, arquitectura Bottom-Up y una compuerta unificada de calidad.
---

# **Metodología de Trabajo sapi (5 Pasos Obligatorios)**

Esta habilidad rige el comportamiento operativo del agente al construir o editar proyectos generados con `sapi`. El agente debe seguir estrictamente los 5 pasos sin omitir ninguna etapa de validación.

---

# **Paso 1: Estudio y Análisis Real del Negocio (Cero Invención)**

1. **Lectura de Fuentes Primares:** Leer exhaustivamente `.sapi/project-information.md`, el prompt original emitido por el usuario y, únicamente si se ejecuta bajo `/generar`, leer `.sapi/design-blueprint.md` (en `/maquetar`, el agente ignora `.sapi/design-blueprint.md` y sigue la estructura solicitada por el usuario).  
2. **Búsqueda y Verificación Web (Proyectos con Entidad Real):**  
   * Si el proyecto representa una marca, empresa o negocio real localizable geográficamente (ejemplo: `"Panadería Fernanda"` en `"Chimbote"`), el agente debe ejecutar búsquedas web/mapas combinando **Nombre \+ Ubicación \+ Rubro**.  
   * Extraer datos verificados: dirección exacta, número telefónico/WhatsApp, canales de atención, redes sociales oficiales, catálogo/servicios reales y opiniones auténticas.  
3. **Regla Estricta Anti-Alucinación:**  
   * **Prohibición en Datos Duros:** Bajo ninguna circunstancia se deben inventar números telefónicos, direcciones físicas, horarios, precios o nombres de socios. Tampoco añadir productos o servicios que el usuario o la búsqueda no hayan validado explícitamente (ej. no añadir 'Venta de Jugos' en una panadería si no existe registro explícito). Para datos duros faltantes, usar marcadores estándar en `src/data/`: `"[COMPLETAR_TELEFONO]"`, `"[COMPLETAR_DIRECCION]"`, `"[COMPLETAR_HORARIO]"`, `"[COMPLETAR_EMAIL]"`, `"[COMPLETAR_PRECIO]"`. Asimismo, queda estrictamente prohibido inventar bandas de métricas, estadísticas o contadores promocionales (ej. "+10 años de experiencia", "+5,000 clientes", "99% satisfacción") en el Hero o en secciones interiores si dichas cifras no provienen de fuentes oficiales verificadas o del usuario; en su lugar, omite la banda de métricas o usa marcadores `[COMPLETAR_...]`.  
   * **Descripciones y Reseñas Ilustrativas:** Cuando la búsqueda web no devuelva descripciones detalladas o reseñas textuales públicas, el agente puede redactar descripciones comerciales atractivas y reseñas ilustrativas coherentes, **siempre y cuando** estén basadas estrictamente en el rubro, ubicación y servicios reales declarados por el usuario.

---

# **Paso 2: Maquetación, Arquitectura y Contract-First**

1. **Inspección de Stack y Versiones (`package.json`):**  
   * Leer `package.json` antes de crear archivos de configuración, tipos o componentes para identificar las versiones exactas del framework, Tailwind CSS y librerías instaladas.  
   * Escribir código strictly compatible con la sintaxis vigente de esas versiones (ej. `@theme` en Tailwind v4, Runes en Svelte 5, Content Layer API en Astro 5), evitando APIs obsoletas.  
   * Si una dependencia declarada en `package.json` corresponde a una versión reciente cuya sintaxis exacta no sea segura, consultar su documentación oficial antes de implementar.  
2. **Armonización de Paleta en `src/styles/tokens.css` (Tokens Híbridos):**  
   * Leer `src/styles/tokens.css` y `.sapi/project-information.md`.  
   * Si el usuario ingresó colores y/o fuentes manuales, respetar los 3 colores base (`--color-bg-main`, `--color-primary`, `--color-accent`) y fuentes ya compilados en `@theme`.  
   * Si `.sapi/project-information.md` indica `color_mode: auto-rubro` o `font_mode: auto-rubro`, elegir una paleta cromática 60-30-10 con contraste WCAG AA (≥ 4.5:1) y/o un par tipográfico de Google Fonts (heading y body) coherentes con el nombre, rubro y estilo visual del negocio, instalar los paquetes `@fontsource/<fuente>` necesarios mediante `pnpm add` y registrarlos en `@import` y `@theme` dentro de `src/styles/tokens.css`.  
   * Completar dentro de `@theme` los tokens derivados (`--color-bg-surface`, `--color-bg-surface-elevated`, `--color-secondary`, `--color-border`, `--color-accent-hover`) calculándolos en armonía estricta con la temperatura y matiz de los 3 colores base (sin bloque `:root` duplicado). Si existe `.sapi/design-blueprint.md`, respetar la escala tipográfica, superficies y espaciados definidos en sus bloques `[GENES_TYPOGRAPHY]`, `[GENES_SURFACES]` y `[GENES_SPACING_BUTTONS]`.  
3. **Planificación de Experiencia y Estructura:**  
   * Mapear el flujo del usuario (*user journey*), identificando las páginas/vistas requeridas y la estructura de navegación.  
   * Alinearse al arquetipo de carpetas inyectado por `sapi` (`Atomic Light`, `Content-Driven`, `Domain & Commerce` o `Feature-Sliced Hybrid`).  
4. **Estrategia Contract-First:**  
   * **Interfaces Primero:** Antes de construir componentes visuales UI, definir la totalidad de interfaces de TypeScript en `src/types/` (ej. `src/types/navigation.ts`, `src/types/services.ts`).  
   * **Centralización de Datos:** Inyectar los textos y datos estructurados reales (o con marcadores `[COMPLETAR_...]`) en archivos ubicados en `src/data/` (ej. `src/data/company.ts`, `src/data/navigation.ts`). Los componentes consumirán únicamente estos datos centralizados.  
5. **Agilidad Operativa:** Realizar la planificación mentalmente o mediante la creación estructurada del código; **no generar documentos `.md` de especificación innecesarios** dentro del repositorio del proyecto.

---

# **Paso 3: Implementación Bottom-Up y Granularidad Pragmática**

1. **Inspección del Sistema de Diseño y Dependencias:**  
   * Consultar `src/styles/tokens.css` (con los tokens armonizados en el Paso 2\) y usar exclusivamente sus variables CSS en los componentes, sin usar colores `slate-*` o `gray-*` hardcodeados que rompan la paleta.  
   * Revisar las primitivas base del proyecto en `src/components/ui/` (`Container`, `SectionHeading`, `Button`, etc.).  
   * Respetar estrictamente las versiones de dependencias verificadas en `package.json` durante el Paso 2 y su documentación oficial vigente.  
2. **Orden de Construcción Bottom-Up:**  
   * **Nivel 1 — `src/components/ui/`:** Átomos y elementos reutilizables de 3 a 20 líneas. Si un patrón de diseño aparece 2 o más veces en el sitio (ej. badges, íconos envueltos, botones de acción específica), debe extraerse aquí.  
   * **Nivel 2 — `src/components/cards/`:** Componentes de tarjeta de dominio. Deben emplear utilidades de recorte visual como `line-clamp` para descripciones y relaciones de aspecto fijas (`aspect-video`, `aspect-square`) en elementos multimedia.  
   * **Nivel 3 — `src/components/sections/`:** Bloques funcionales y visuales completos que integran tarjetas y átomos. Usa los bloques `[SECTION_*]` (o `[PAGE_*]` / `[VIEW_*]`) de `.sapi/design-blueprint.md` como guía de estructura base y aplica los estilos globales de sus bloques `[GENES_*]` sin copiar textos ni marcas de referencia. Si el rubro o los datos del proyecto requieren secciones complementarias adicionales que no figuran en el blueprint (por ejemplo, `FaqSection.astro` o `LocationSection.astro`), créalas como secciones independientes y separadas dentro de `src/components/sections/` heredando los mismos estilos de `[GENES_*]`, en lugar de fusionar dos propósitos distintos dentro de una misma sección.  
   * **Nivel 4 — `src/components/layout/`:** Estructuras globales de maquetación (`BaseLayout`, `Header`, `Navbar`, `Footer`).  
   * **Nivel 5 — `src/pages/` o `src/app/`:** Orquestadores puros. Reciben componentes de sección e inyectan datos de `src/data/`. No deben contener marcado HTML extenso o repetitivo.  
3. **Criterio de Granularidad Pragmática (Ideal \~80 Líneas por Archivo):**  
   * **Objetivo Recomendado:** Mantener las secciones (`src/components/sections/`) en una media aproximada de **80 líneas de código**, delegando la complejidad repetitiva a `cards/` y `ui/`.  
   * **Flexibilidad Justificada:** El límite de 80 líneas actúa como **guía de orden y limpieza**, no como una restricción rígida que fuerce particiones artificiales o ilegibles.  
   * **Rango Permitido (90 – 130 Líneas):** Si una sección compleja (por ejemplo, un *Hero Section* con lógica interactiva, sliders integrados o formularios multipaso) requiere entre **90 y 130 líneas** para preservar su coherencia funcional, el agente debe mantener la sección en un único archivo bien estructurado sin fragmentarla innecesariamente.  
4. **Gestión y Optimización de Imágenes (`src/assets/images/` vs. SVG):**  
   * **Carpeta obligatoria para optimización:** Guarda todas las imágenes del proyecto en `src/assets/images/` (nunca en `public/images/`, salvo `favicon.svg` o assets estáticos de manifiesto) para importarlas desde componentes usando el optimizador nativo del framework (ej. `<Image />` de `astro:assets` en Astro o `next/image` en Next.js).  
   * **Fotografías por defecto vs. Vectores SVG:** Si el usuario **no especifica** si desea fotografías o ilustraciones vectoriales, utiliza o genera **siempre fotografías reales/realistas** (`.jpg`, `.png`, `.webp`) y úsalas en las tarjetas y secciones. **Solo** crea o utiliza ilustraciones vectoriales `.svg` cuando el usuario pida explícitamente una web con dibujos/ilustraciones vectoriales (o estrictamente para logotipos e iconos de interfaz). Prohibido generar archivos `.svg` dibujados con código como sustituto de fotografías de productos, platos o locales, y prohibido dejar archivos duplicados sin usar.  
   * **Registro en contexto:** Reporta cada imagen creada o descargada (nombre, ruta exacta en `src/assets/images/` y sección donde se utiliza) en `.sapi/project-context.md`.  
5. **Integraciones Nativas sin Librerías Pesadas (Mapas y Multimedia):**  
   * Para mostrar ubicaciones físicas verificadas, embeber un mapa interactivo de Google Maps mediante `<iframe>` nativo (`https://maps.google.com/maps?q=DIRECCION_CODIFICADA&output=embed` con `loading="lazy"` y `title="Mapa de ubicación"`). El `<iframe>` debe llevar obligatoriamente `class="w-full max-w-full h-72 md:h-80 block border-0"` dentro de un contenedor con `overflow-hidden` (nunca atributos `width` fijos en píxeles) para evitar desbordamiento horizontal en pantallas móviles.

---

# **Paso 4: Verificación Unificada (Single-Agent Gate)**

Antes de dar por concluida cualquier tarea de desarrollo o modificación, el agente debe someter el repositorio a 4 validaciones estrictas y reparar automáticamente cualquier inconsistencia detectada:

| Filtro | Dimensión | Criterios de Evaluación y Corrección |
| :---- | :---- | :---- |
| **1** | **Compilación y Tipado** | Ejecutar el comando de verificación (`pnpm build` o `astro check`). El código debe compilar con **cero errores** de sintaxis o de TypeScript. |
| **2** | **Veracidad del Negocio** | Validar que no existan datos ficticios. Confirmar que cada información proviene de `.sapi/project-information.md` o de la búsqueda web oficial. Verificar el uso correcto de `[COMPLETAR_...]`. |
| **3** | **Cumplimiento UI/UX y Accesibilidad** | Verificar el cumplimiento de `.agents/skills/ui-ux-accessibility/SKILL.md`:• Distribución 60-30-10.• Ausencia de degradados en texto (`bg-clip-text`).• Ausencia de clases Tailwind con valores arbitrarios no estandarizados (ej. `p-[13px]`).• Contraste accesible (AA) y uso de `aria-label`, `alt` en imágenes y elementos `<label>`. |
| **4** | **Geometría, Layout y Modularidad** | Realizar una auditoría estática sección por sección en una sola pasada: • **Simetría de Grillas y Carrusel Móvil:** Cruzar el `.length` de cada arreglo en `src/data/` contra las clases de layout de su sección: confirmar que en móvil (`< md`) toda sección con **3 o más tarjetas** use carrusel horizontal de 1 fila con `scroll-snap` (sin apilar 3–6 tarjetas en una columna vertical), y que en escritorio no existan columnas vacías ni `lg:grid-cols-4` en tarjetas largas. • **Contención y Cero Desbordamiento Móvil (360px):** Verificar que ningún `<iframe>` (mapas), imagen, tabla o contenedor genere scroll horizontal accidental (`overflow-x`) en móvil, que todas las secciones compartan el mismo `Container` alineado y que las tarjetas en fila mantengan altura uniforme (`h-full`). • **Modularidad:** Sin archivos monolíticos ni código muerto. • **Fidelidad al Blueprint Visual:** Si existe `.sapi/design-blueprint.md`, confirmar que cada sección respeta la disposición espacial (`[SECTION_*]`) y superficies (`[GENES_SURFACES]` / `[GENES_SPACING_BUTTONS]`) especificadas en el plano. • **Proporción y Copy del Hero:** Verificar que el `<h1>` del Hero no supere las **2 líneas** en escritorio, que la bajada sea concisa y que el titular, descripción y botones queden visibles dentro del primer pantallazo (aplicando `min-h-[calc(100svh-4.5rem)]` / `md:max-h-dvh` en Heroes de 2 columnas o solo texto, y sin comprimir la imagen cuando esta va debajo en un Vertical Stack Hero). |

---

# **Paso 5: Entrega y Actualización de Contexto Vivo**

1. **Limpieza y Consolidación de Alternativas:**  
   * **En `/generar`:** Eliminar los archivos temporales `.sapi/project-information.md` y `.sapi/design-blueprint.md`, conservando intacto `.sapi/design-alternatives.md` para futuras iteraciones con `/idear-seccion`, `/redisenar-seccion` y `/redisenar-componente`.  
   * **En `/maquetar`:** Antes de eliminar `.sapi/design-blueprint.md`, fusionar sus disposiciones estructurales (`[SECTION_*]` / `[PAGE_*]` / `[VIEW_*]`) dentro de `.sapi/design-alternatives.md` como variantes disponibles para `/redisenar-seccion` y `/redisenar-componente`, y actualizar el bloque `[EXTRA_SECTIONS]` de `.sapi/design-alternatives.md` conservando únicamente las secciones estándar o extra que el usuario no incluyó en su diseño personalizado (para alimentar `/idear-seccion`). Eliminar `.sapi/project-information.md` y `.sapi/design-blueprint.md`.  
2. **Generación del Contexto Vivo (`.sapi/project-context.md`):**  
   Crear el archivo consolidado `.sapi/project-context.md` con la siguiente estructura:  
   * **Información del Negocio:** Datos reales verificados y estado de verificación.  
   * **Sistema de Diseño:** Definición de la paleta activa (60-30-10), fuentes y tokens.  
   * **Arquitectura:** Arquetipo aplicado y mapa del árbol de componentes (`ui/`, `cards/`, `sections/`, `layout/`).  
   * **Pendientes de Información:** Lista de marcadores `[COMPLETAR_...]` que el usuario debe reemplazar con datos oficiales.  
   * **Recursos Visuales Generados:** Listado de imágenes creadas en `src/assets/` (o `public/images/`) con su propósito.  
3. **Resumen Ejecutivo:** Entregar al usuario un resumen conciso del trabajo realizado, detallando qué imágenes fueron creadas por el agente, por qué motivos y en qué ruta exacta (`src/assets/...`) se guardaron para que pueda revisarlas o reemplazarlas fácilmente, y especificar el comando CLI para iniciar el servidor de desarrollo (ej. `pnpm dev`).

---

# **Modo Auditoría (Ejecución vía `/auditoria`)**

Cuando la habilidad es invocada en el contexto del workflow `/auditoria`:

1. **Modo Solo Lectura:** No alterar ni reescribir ningún archivo del código fuente del proyecto.  
2. **Ejecución de Filtros de Calidad:** Aplicar los Filtros 2, 3 y 4 del **Paso 4** sobre el código existente.  
3. **Generación del Reporte:** Crear el archivo `.sapi/audit-report.md` categorizando los hallazgos según su severidad:  
   * **Severidad Crítica:** Errores de compilación, datos inventados o violaciones severas de accesibilidad.  
   * **Severidad Alta:** Inconsistencias estéticas marcadas, falta de responsividad o componentes monolíticos excesivos.  
   * **Severidad Media:** Oportunidades de refactorización visual o alertas menores de granularidad.  
4. **Instrucciones para Aplicación de Correcciones:** Si el usuario solicita corregir los hallazgos, cambiar a modo edición y procesar las soluciones aplicando el enfoque *Bottom-Up* (Paso 3).