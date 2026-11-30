---
name: ui-ux-accessibility
description: Estándares de UI, Leyes UX y Accesibilidad WCAG 2.2 AA filtrados para @landing.
---

# **Archivo Maestro de Lineamientos UI, Leyes UX y Accesibilidad Web (`sapi`)**

# **Introducción y Mecanismo de Filtrado por `@tags`**

Este documento constituye la base de conocimiento maestra para la herramienta CLI `sapi` (`@chalo_l/sapi`). Contiene el conjunto unificado de estándares técnicos de diseño de interfaz (UI), leyes de experiencia de usuario (UX) y pautas de accesibilidad web (WCAG 2.2 AA y ARIA).

El motor de compilación de `sapi` (`skills-generator.ts`) procesa este archivo mediante un sistema de parsing basado en etiquetas de alcance (`[@tag]`). Durante la inicialización o configuración de un proyecto web, el CLI identifica la tipología seleccionada por el usuario y ejecuta las siguientes reglas de extracción:

* **Inclusión Base:** Se incluyen automáticamente todas las directivas marcadas con `[@global]`.  
* **Inclusión Específica:** Se filtran y concatenan únicamente las reglas que coincidan con la etiqueta del tipo de proyecto elegido:  
  * `[@landing]`: Páginas de aterrizaje y conversión rápida.  
  * `[@corporate]`: Sitios corporativos e institucionales.  
  * `[@portfolio]`: Portafolios profesionales y vitrinas creativas.  
  * `[@blog]`: Blogs, revistas digitales y sitios de contenido editorial.  
  * `[@catalog]`: Catálogos de productos o servicios sin pasarela de pago directa.  
  * `[@commerce]`: Tiendas virtuales y plataformas de comercio electrónico.  
  * `[@dashboard]`: Paneles de administración, gestión de datos y analítica.  
  * `[@saas]`: Aplicaciones Software as a Service e interfaces complejas.  
* **Compilación de Destino:** El resultado filtrado se escribe de forma optimizada en `.agents/skills/ui-ux-accessibility/SKILL.md`, garantizando un archivo de contexto liviano, libre de redundancias y ajustado exactamente al dominio del proyecto objetivo.

## **Matriz de Cobertura de Etiquetas**

| Código de Regla | Ámbito de Aplicación Primario | Etiqueta de Filtrado (sapi) |
| :---- | :---- | :---- |
| `UI-4.1` – `UI-4.3`, `UI-4.6` | Estructura, Layout y Espaciado | `[@global]` |
| `UI-1.4` | Densidad de Datos Grillas Adaptativas vs. Carrusel de 3 en 3 | `UI-1.4` `UI-1.5` `[@global]` |
| `UI-2.1` – `UI-2.3` | Sistema de Color y Contraste | `[@global]` |
| `UI-3.1` – `UI-3.2` | Tipografía Escalar y Tipos | `[@global]` |
| `UI-3.3` | Lectabilidad y Párrafos | `[@global] [@blog] [@portfolio]` |
| `UI-3.4` | Cifras y Tablas | `[@global] [@dashboard] [@commerce]` |
| `UI-3.5` | Contención OOUX y Layout | `[@global] [@catalog] [@commerce]` |
| `UI-4.1` – `UI-4.3` | Elevación, Bordes, Interacción y Movimiento Sutil | `[@global]` |
| `UI-4.4` | Estados del Sistema | `[@dashboard] [@saas] [@catalog] [@commerce]` |
| `UI-4.5` | Iconografía | `[@global]` |
| `UX-1.1` – `UX-1.2` | Gestalt y Organización | `[@global] [@saas]` |
| `UX-1.3` | Prägnanz y Carruseles | `[@global] [@portfolio] [@catalog]` |
| `UX-2.1` | Ley de Miller | `[@global] [@corporate] [@dashboard]` |
| `UX-2.2` | Posición Serial y Von Restorff | `[@landing] [@corporate] [@commerce]` |
| `UX-2.3` | Efecto Zeigarnik | `[@commerce] [@saas]` |
| `UX-2.4` | Microcopy Técnico | `[@landing] [@corporate] [@portfolio]` |
| `UX-3.1` | Ley de Hick | `[@landing] [@corporate] [@commerce]` |
| `UX-3.2` – `UX-3.3` | Patrones de Fricción y Fitts | `[@global] [@commerce] [@saas] [@dashboard]` |
| `A11Y-1.1` – `A11Y-1.2` | Semántica y ARIA Básica | `[@global]` |
| `A11Y-1.3` | Componentes Dinámicos ARIA | `[@global] [@dashboard] [@saas] [@commerce]` |
| `A11Y-1.4` | Enlaces y Contenido Visual | `[@global] [@blog] [@catalog]` |
| `A11Y-2.1` – `A11Y-3.1` | Movimiento y Foco por Teclado | `[@global] [@portfolio]` |
| `A11Y-3.2` | Formularios y Validación | `[@global] [@landing] [@commerce] [@saas]` |

## **UI-1.1 Sistema de espaciado de 8pt (8-point grid) `[@global]`**

Queda estrictamente obligatorio construir el layout empleando incrementos exactos de 8px mediante las clases nativas de Tailwind CSS. Las propiedades de margen (`m`), relleno (`p`), separación de contenedores (`gap`) y dimensiones deben alinearse a la escala estándar (`1` \= 4px, `2` \= 8px, `3` \= 12px, `4` \= 16px, `6` \= 24px, `8` \= 32px, `12` \= 48px, `16` \= 64px, `24` \= 96px).

* **Prohibido:** El uso de valores arbitrarios en corchetes que rompan la grilla armónica, tales como `p-[13px]`, `mt-[22px]`, `gap-[7px]` o `w-[311px]`.  
* **Correcto:**

```
<div class="p-6 gap-4 py-16 m-8"></div>
```

## **UI-1.2 Uso estratégico del espacio en blanco (Negative space) `[@global]`**

Las secciones principales dentro de la etiqueta `<main>` deben mantener una separación vertical mínima de `py-16` (64px) en pantallas móviles y `py-24` (96px) en pantallas de escritorio (`md:py-24`). Las tarjetas y contenedores de información deben aplicar un relleno interno (padding) de al menos `p-6` (24px) o `p-8` (32px).

* **Correcto:**

```
<section class="py-16 md:py-24">
  <div class="p-6 md:p-8 rounded-xl"></div>
</section>
```

## **UI-1.3 Contenedores y bordes sutiles (Dividerless design) `[@global]`**

Está restringido el uso de líneas divisorias gruesas (`border-t-2`, `hr` oscuros) para separar bloques de contenido adyacentes. La demarcación debe realizarse mediante alternancia de tonos de fondo sutiles (`bg-slate-50` vs `bg-white`) o separación por espacio negativo (`py-16`). Cuando un borde sea técnicamente necesario para la definición estructural de una tarjeta o componente, debe utilizar opacidades reducidas sobre el color del trazo.

* **Correcto:**

```
<div class="bg-white border border-slate-900/10 dark:bg-slate-900 dark:border-white/10 rounded-lg p-6"></div>
```

## **UI-1.5 Proporción de Grillas vs. Carrusel de 3 en 3 `[@global]`**

La distribución de tarjetas debe adaptarse tanto a la cantidad de elementos en `src/data/` como al tamaño de pantalla para evitar columnas vacías en escritorio o listas verticales interminables en dispositivos móviles:

* **Comportamiento Obligatorio en Móvil (\< md) — Carrusel Horizontal de 1 Fila:** Siempre que una sección muestre **3 o más tarjetas** (platos de carta, servicios, testimonios, productos o proyectos), queda prohibido apilarlas en una sola columna vertical (`grid-cols-1`). En móvil deben renderizarse en una **sola fila horizontal deslizable con** `scroll-snap` (`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:overflow-visible`), donde cada tarjeta use `w-[85%] sm:w-[70%] shrink-0 snap-center md:w-auto` para mostrar una tarjeta completa con avance intuitivo.  
* **Comportamiento en Escritorio (md: / lg:):**  
  * **2 o 4 tarjetas con texto:** Grilla de 2 columnas (`md:grid-cols-2`), evitando dejar columnas vacías a la derecha.  
  * **3 tarjetas (o 6 tarjetas compactas de catálogo/servicios):** Grilla de 3 columnas (`md:grid-cols-2 lg:grid-cols-3`), prohibiendo `lg:grid-cols-4` en tarjetas con párrafos largos.  
  * **Más de 3–4 tarjetas con texto extenso (ej. 6 o 9 testimonios):** Mantener el carrusel horizontal también en escritorio con botones anterior/siguiente accesibles (`aria-label`), mostrando **3 tarjetas por vista** (`lg:w-[calc(33.333%-1rem)]`).

## **UI-2.1 Jerarquía cromática 60-30-10 `[@global]`**

La distribución de color en cualquier vista debe respetar strictly la proporción de impacto visual. Al derivar tonos secundarios de superficie (`--color-bg-surface`, `--color-border`, `--color-secondary`), conserva estrictamente la temperatura y matiz de `--color-bg-main` (ej. si el fondo es carbón neutro `#262626`, deriva grises neutros como `#2E2E2E` y `#404040`; nunca introduzcas subtonos azulados o morados `slate` ajenos a la paleta corporativa):

1. **60% Dominante:** Superficies principales, fondos de página y contenedores primarios mediante tokens neutros (`bg-slate-50`, `bg-white` o `bg-slate-950`).  
2. **30% Secundario:** Tarjetas, paneles laterales, footers, estados de superficie y tipografía principal (`bg-slate-100`, `text-slate-900`, `text-slate-100`).  
3. **10% Acento:** Reservado **únicamente** a elementos de conversión y acción crítica (CTA principal, estado activo en navegación, indicadores de foco y datos clave).  
* **Correcto:**

```
<body class="bg-slate-50 text-slate-900">
  <aside class="bg-slate-100 border-r border-slate-200/80">...</aside>
  <button class="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md">Guardar</button>
</body>
```

## **UI-2.2 Prohibición de degradados en texto y efectos neón gratuitos `[@global]`**

Queda expresamente prohibido el uso de degradados cromáticos sobre texto (`bg-clip-text text-transparent bg-gradient-to-r`), así como la aplicación de resplandores flotantes ("glow effects"), sombras con color saturado (`shadow-blue-500/50`) o bordes con brillo neón alrededor de tarjetas o botones. Todo titular y tarjeta debe utilizar colores sólidos declarados en las variables de sistema.

* **Prohibido:** `<h1 class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Título</h1>`  
* **Correcto:** `<h1 class="text-slate-900 dark:text-slate-50 font-bold text-4xl">Título estructural</h1>`

## **UI-2.3 Evitar negro puro sobre blanco puro `[@global]`**

Queda prohibido utilizar el color negro absoluto (`#000000` o `text-black`) sobre fondos blancos absolutos (`#FFFFFF` o `bg-white`), y viceversa. Para el texto de cuerpo y encabezados sobre fondo claro, deben emplearse tonos carbón o pizarra de alta profundidad (`text-slate-900` / `#0F172A` o `text-gray-900` / `#111827`).

* **Correcto:**

```
<p class="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">Contenido legible.</p>
```

## **UI-3.1 Límite de tipografías: máximo 2 familias por proyecto `[@global]`**

El diseño debe operar con un máximo de dos familias tipográficas inyectadas desde `tokens.css`: una variable sans-serif para cuerpo/interfaz (ej. *Inter*, *System UI*) y opcionalmente una para titulares (*Display* o *Serif*). Queda prohibido cargar fuentes adicionales desde CDN externas en componentes individuales.

## **UI-3.2 Escala modular tipográfica y límite de grosor `[@global]`**

Los tamaños de fuente deben seguir la escala nativa de Tailwind (`text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`). Los encabezados (`<h1>` a `<h6>`) deben limitar su peso visual a `font-semibold` (600) o `font-bold` (700). Queda strictly prohibido el uso de `font-black` (900) o `font-extrabold` (800) en bloques de texto continuo o titulares de más de tres palabras. **Prohibición de Eyebrow / Antetítulos en el Hero y de Píldoras en Secciones:** En la sección **Hero**, queda estrictamente prohibido colocar cualquier antetítulo, kicker, etiqueta o texto superior encima del `<h1>` (arranca directamente con el `<h1>`, su bajada y los botones). En secciones interiores (`<h2>`), quedan prohibidas las etiquetas encapsuladas en forma de píldora (`rounded-full` con fondo o borde); si una sección interior usa antetítulo, debe ser únicamente texto plano breve.

## **UI-4.1 Sombras suaves, escala Z-index y Surface Tinting `[@global]`**

Las sombras en modo claro deben ser sutiles (`shadow-sm` o `shadow-md` combinadas con opacidades bajas en el espectro del color del texto). En modo oscuro (`dark:`), la elevación no se debe representar con sombras negras, sino mediante la aclaración progresiva del fondo de la superficie (*Surface Tinting*).

La escala de capas de superposición debe ordenarse estrictamente bajo las siguientes clases:

* Base de contenido: `z-0`  
* Encabezados pegajosos (sticky header): `z-30`  
* Capas de navegación desplegable / Menús: `z-40`  
* Modales y paneles laterales (drawers): `z-50`  
* Notificaciones emergentes (toasts): `z-60`  
* **Correcto:**

```
<!-- Tarjeta con elevación adaptable -->
<div class="bg-white dark:bg-slate-800 shadow-sm dark:shadow-none border border-slate-200 dark:border-slate-700/60 rounded-lg p-6"></div>
```

## **UI-4.2 Escala de border-radius y bordes anidados `[@global]`**

Se establece el uso estándar de la escala de esquinas redondeadas: `rounded-md` (6px), `rounded-lg` (8px), o `rounded-xl` (12px). Cuando un contenedor padre posea esquinas redondeadas y albergue un elemento hijo contiguo separado por un padding (`p`), el radio de la esquina interna debe calcularse mediante la relación matemática: `Radio Interno = Radio Externo - Padding`.

* **Ejemplo:** Si el contenedor tiene `rounded-xl` (12px) y un padding interno de `p-2` (8px), el elemento interno debe llevar `rounded-sm` o `rounded` (4px).

## **UI-4.3 Jerarquía de botones y estados interactivos `[@global]`**

Cada sección o vista debe contener como máximo **un solo botón de acción primaria** (`bg-[var(--color-accent)]` o `bg-slate-900 text-white`). Las acciones secundarias deben usar variantes con borde (`border border-slate-300 bg-transparent`) y las acciones terciarias variantes fantasma (`hover:bg-slate-100 bg-transparent`).

Todo elemento interactivo (`<button>`, `<a>`, `<input>`) debe implementar explícitamente los siguientes estados en sus clases:

* Hover: `hover:bg-...`  
* Activo: `active:scale-[0.98]`  
* Deshabilitado: `disabled:opacity-50 disabled:pointer-events-none`  
* **Correcto:**

```
<button class="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none">
  Confirmar transacción
</button>
```

## **UI-4.5 Consistencia de iconografía `[@global]`**

Todos los iconos de un proyecto deben pertenecer a una misma familia tipográfica vectorial (ej. Lucide, Heroicons). Deben mantener un grosor de trazo idéntico (`stroke-width="1.75"` o `"2"`) en toda la aplicación. El tamaño de los iconos de interfaz estándar debe ser de `w-5 h-5` (20px), y para contenedores destacables o tarjetas de `w-6 h-6` (24px). Prohibido mezclar iconos rellenos (*solid*) con iconos de trazo (*outline*) dentro del mismo bloque de navegación o lista.

## **UI-4.6 Micro-interacciones, Animaciones Sutiles y Composición Visual `[@global]`**

Para mantener interfaces ágiles, accesibles y sin riesgo de bloqueo visual, aplica únicamente transiciones CSS ligeras en estados de interacción (:hover, :active, :focus-visible) y composición Hero adaptada al layout:

* **Interacciones Hover y Focus (Sin animaciones de scroll):** Aplica transiciones suaves en tarjetas interactivas mediante `motion-safe:transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md` y estados visibles de foco por teclado (`focus-visible:ring-2`). Queda prohibido implementar ocultamiento por scroll (`data-reveal` u `opacity: 0` inicial dependiente de JavaScript).  
* **Composición del Hero (Situacional según estructura):**  
  * **Titular y bajada compactos:** Limita el titular `<h1>` del Hero a **máximo 2 líneas** en escritorio (ajustando la escala tipográfica o acortando el copy a 5–7 palabras) y mantén la bajada en 1 a 2 líneas para evitar que el texto empuje los botones fuera de pantalla.  
  * **Contención vertical situacional:** Si el diseño del Hero es de **2 columnas** (texto e imagen lado a lado) o **solo texto**, ajústalo al alto inicial de ventana (`min-h-[calc(100svh-4.5rem)]` / `md:max-h-dvh`) para que se visualice completo sin scroll. Si el diseño es un **Vertical Stack Hero** con una imagen o maqueta panorámica ubicada *debajo* del título, bajada y botones, es normal que la imagen continúe hacia abajo: garantiza que al menos el **título, la bajada y los botones de acción** queden 100 % visibles dentro del primer pantallazo sin forzar `max-h-dvh` sobre la imagen.

---

## **UX-1.1 Ley de Proximidad y Región Común `[@global]`**

Los elementos con relación funcional directa deben agruparse a menor distancia relativa (`gap-2` o `gap-3` entre una etiqueta y su campo de texto), mientras que los bloques disímiles deben separarse mediante distancias sustancialmente mayores (`gap-6` o `gap-8`). Los grupos funcionales deben enmarcarse en contenedores visuales claros utilizando fondos sutiles o bordes delgados.

* **Correcto:**

```
<form class="space-y-6">
  <div class="flex flex-col gap-1.5">
    <label for="email" class="text-sm font-medium text-slate-700">Correo electrónico</label>
    <input type="email" id="email" class="border border-slate-300 rounded-md px-3 py-2" />
  </div>
</form>
```

## **UX-2.2 Efecto de Posición Serial y Efecto Von Restorff `[@landing @corporate @commerce]`**

La información crítica para la conversión o toma de decisiones debe ubicarse al inicio (sección Hero) o al final (sección CTA de cierre) de la estructura vertical de la página. Dentro de tablas comparativas de precios o planes de suscripción, el plan objetivo de conversión debe destacar de los demás rompiendo la simetría mediante el color de acento (`10%`), escala ligeramente superior (`scale-105`) o una insignia de distinción.

* **Correcto:**

```
<div class="grid md:grid-cols-3 items-center gap-6">
  <div class="border p-6 rounded-lg">Básico</div>
  <div class="border-2 border-blue-600 shadow-xl p-8 rounded-xl scale-105 relative bg-white">
    <span class="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full uppercase font-bold">Recomendado</span>
    Pro
  </div>
  <div class="border p-6 rounded-lg">Enterprise</div>
</div>
```

## **UX-2.4 Microcopy concreto y anti-relleno `[@landing @corporate @portfolio]`**

Queda estrictamente prohibida la inserción de textos genéricos de relleno generados automáticamente o redactados con clichés de marketing abstracto (ejemplos prohibidos: *"Llevamos tu negocio al siguiente nivel"*, *"Soluciones integrales de excelencia"*, *"Transformación digital 360"*).

El microcopy de titulares `<h1>` debe ser directo y caber en **máximo 2 líneas** (idealmente 5 a 8 palabras con la propuesta de valor explícita). Los subtítulos deben ser concisos (15 a 22 palabras, máximo 2 líneas) con datos medibles, ubicación geográfica, tiempos de entrega o capacidades reales.

* **Prohibido:** `<h1>Innovación y excelencia en software para ti</h1>`  
* **Correcto:** `<h1>Plataforma de gestión logística para distribución de carga en Santiago</h1>`

## **UX-3.1 Ley de Hick y Navaja de Occam `[@landing @corporate @commerce]`**

La barra de navegación principal (`<nav>`) debe contener como máximo 5 enlaces directos de primer nivel. Los formularios de contacto o registro de leads deben solicitar únicamente los campos estrictamente necesarios para establecer la comunicación inicial (ej. Nombre, Correo, Mensaje), eliminando campos optativos que incrementen la fricción cognitiva.

## **A11Y-1.1 Landmarks HTML5 y jerarquía de encabezados `[@global]`**

Toda la maquetación debe basarse en etiquetas semánticas de HTML5. Queda prohibida la construcción de layouts basados únicamente en contenedores genéricos `<div>`. La estructura debe contar con un único `<main>` por página, acompañado de sus correspondientes `<header>`, `<nav>`, `<section>` y `<footer>`.

Existe una restricción estricta respecto a la jerarquía de encabezados: debe existir un solo `<h1>` por página y la secuencia descendente no debe omitir niveles bajo ninguna circunstancia (`<h1>` debe ser seguido por `<h2>`, y `<h2>` por `<h3>`; prohibido saltar de `<h1>` a `<h3>`).

* **Correcto:**

```
<header><nav>...</nav></header>
<main>
  <section>
    <h1>Título principal de la página</h1>
    <h2>Subsección importante</h2>
  </section>
</main>
<footer>...</footer>
```

## **A11Y-1.2 Etiquetas ARIA en iconos y elementos no textuales `[@global]`**

Todo botón o enlace interactivo que contenga únicamente un elemento gráfico o icono vectorial (sin texto visible en el DOM) debe incorporar un atributo `aria-label` descriptivo redactado en el idioma del documento. Asimismo, todo vector gráfico o SVG puramente decorativo debe ocultarse a las tecnologías de asistencia mediante el atributo `aria-hidden="true"`.

* **Correcto:**

```
<button type="button" aria-label="Cerrar ventana modal" class="p-2 text-slate-500 hover:text-slate-900">
  <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>
</button>
```

## **A11Y-2.1 Contraste mínimo WCAG AA y no dependencia del color `[@global]`**

Se debe garantizar una relación de contraste cromático de al menos **4.5:1** para texto normal de cuerpo y **3:1** para texto de gran tamaño (superior a 24px o 18px en negrita) e elementos de interfaz gráfica (iconos, bordes de input).

Queda prohibido transmitir el estado de una operación, alerta o validación basándose únicamente en la diferencia de color. Cada indicador visual de color (rojo de error, verde de éxito, amarillo de advertencia) debe ser acompañado por un icono explícito o una etiqueta de texto explícita.

* **Correcto:**

```
<!-- Error con color + icono + texto -->
<div class="flex items-center gap-2 text-red-700 bg-red-50 p-3 rounded-md border border-red-200" role="alert">
  <svg aria-hidden="true" class="w-5 h-5 text-red-700" fill="currentColor" viewBox="0 0 20 20">...</svg>
  <span class="text-sm font-medium">Error: El campo correo es obligatorio.</span>
</div>
```

## **A11Y-3.1 Navegación por teclado y foco visible `[@global]`**

Toda la funcionalidad del sitio web debe ser totalmente operable mediante el uso exclusivo del teclado (`Tab`, `Shift+Tab`, `Enter`, `Space` y teclas de dirección). No deben existir trampas de foco en componentes desplegables o modales (el usuario debe poder entrar y salir mediante `Esc`).

Queda prohibido eliminar el indicador nativo de enfoque (`outline-none` o `focus:outline-none`) sin añadir de forma inmediata una alternativa visual visible de alto contraste mediante las clases de foco visible de Tailwind.

* **Correcto:**

```
<button class="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
  Acción enfocable
</button>
```

## **A11Y-3.2 Formularios accesibles y validación clara `[@global @landing @commerce @saas]`**

Todo elemento de entrada de datos (`<input>`, `<select>`, `<textarea>`) debe disponer de una etiqueta `<label>` visible y vinculada explícitamente mediante el atributo `for="..."` coincidiendo con el `id` del campo. Está prohibido reemplazar la etiqueta `<label>` con un texto dentro del atributo `placeholder`.

Cuando un campo presente un error de validación, debe asociarse el mensaje descriptivo del error mediante el atributo `aria-describedby="ID_DEL_ERROR"` y declarar `aria-invalid="true"` en el input correspondiente.

* **Correcto:**

```
<div class="flex flex-col gap-1">
  <label for="user-phone" class="text-sm font-medium text-slate-900">Número telefónico</label>
  <input 
    type="tel" 
    id="user-phone" 
    name="phone"
    aria-invalid="true"
    aria-describedby="phone-error"
    class="border border-red-500 rounded-md px-3 py-2 text-slate-900 focus-visible:ring-2 focus-visible:ring-red-500"
  />
  <p id="phone-error" class="text-xs text-red-600 mt-1">Ingrese un número telefónico válido de 9 dígitos.</p>
</div>
```

