# Contexto Vivo del Proyecto: Wiru-Web
> Generado y consolidado por el agente bajo la metodología oficial de 5 pasos de `sapi`.

## 1. Información del Negocio
- **Nombre Comercial:** Wiru Restaurante Parrilla (Wiru parrillas)
- **Rubro:** Gastronomía / Restaurante de Carnes a la Leña, Parrillas y Anticuchos
- **Ubicación Oficial Verificada:** Jr. Miguel Grau 954, Casma, Región Áncash, Perú (zona céntrica)
- **Teléfono / WhatsApp de Contacto:** +51 827 122 312
- **Horario de Atención Verificado:** Lunes a Domingo de 6:30 PM a 11:30 PM (atención nocturna)
- **Canales Oficiales:** 
  - Facebook: [Wiru Restaurante Parrilla (@WiruRestauranteParilla)](https://www.facebook.com/WiruRestauranteParilla)
  - Google Maps Embebido e Interactivo: `https://maps.google.com/maps?q=Jr.+Miguel+Grau+954,+Casma,+Ancash,+Peru&output=embed`
- **Estado de Verificación Web:** Datos duros de dirección, horario, rubro y teléfono verificados en fuentes públicas locales de Casma.

## 2. Sistema de Diseño (Regla 60-30-10)
- **Estilo Visual:** Minimalista Limpio
- **Paleta Cromática Armonizada en `src/styles/tokens.css`:**
  - **Dominante (60%):** `#262626` (`--color-bg-main`) &mdash; Fondo principal carbón cálido.
  - **Secundario (30%):** `#E2E8CE` (`--color-primary`) &mdash; Tipografía estructural, superficies de tarjetas (`#2E2E2E` / `--color-bg-surface`) y bordes neutros (`#3F3F3F` / `--color-border`).
  - **Acento (10%):** `#FF7F11` (`--color-accent`) &mdash; Llamados a la acción (CTAs), distintivos y focos activos.
- **Tipografías:**
  - Titulares / Display: **Merriweather** (`@fontsource/merriweather`) &mdash; `--font-heading`
  - Cuerpo / Interfaz: **Roboto** (`@fontsource/roboto`) &mdash; `--font-body`

## 3. Arquitectura y Árbol de Componentes (Atomic Light)
- **Nivel 1 &mdash; Primitivas UI (`src/components/ui/`):**
  - `Button.astro`: Botón accesible con soporte de variantes `primary`, `secondary`, `outline`, estados activos y de foco.
  - `Container.astro`: Contenedor responsivo centralizado (`max-w-7xl`).
  - `SectionHeading.astro`: Encabezados modulares con soporte de alineación izquierda o centrada y subtítulos tipográficos.
  - `StarRating.astro`: Valoración accesible con iconos vectoriales ocultos a tecnologías de asistencia mediante `aria-hidden="true"`.
  - `Badge.astro`: Etiqueta sutil de categoría en mayúsculas sin forma de píldora saturada.
- **Nivel 2 &mdash; Tarjetas de Dominio (`src/components/cards/`):**
  - `CatalogCard.astro`: Tarjeta de plato con superficie 1:1, imagen centrada al 75%, información apilada, recorte `line-clamp` y enlace directo a WhatsApp.
  - `TestimonialCard.astro`: Tarjeta de testimonio con insignia de valoración, cita en cursiva y acreditación en mayúsculas espaciadas.
- **Nivel 3 &mdash; Secciones Modulares (`src/components/sections/`):**
  - `HeroSection.astro`: Composición inmersiva a pantalla completa con fondo de brasa, titular conciso de 2 líneas, sin antetítulo superior, CTA y estado ambiental de brasas.
  - `CatalogSection.astro`: Catálogo de 6 especialidades con carrusel horizontal `scroll-snap` en móvil y grilla equilibrada de 3 columnas en escritorio.
  - `AboutSection.astro`: Bloque asimétrico 50/50 con propuesta de valor, pilares de leña/tradición y fotografía enmarcada.
  - `TestimonialsSection.astro`: Retícula de testimonios en 3 columnas en escritorio y carrusel deslizable en móvil.
  - `ContactSection.astro`: Bloque simétrico de canales directos, mapa Google Maps responsivo en `<iframe>` nativo y módulo de reservas por WhatsApp con etiquetas `<label>` accesibles.
- **Nivel 4 &mdash; Maquetación Global (`src/components/layout/`):**
  - `Header.astro`: Barra fija flotante (sticky) con imagotipo, menú directo (&le; 5 enlaces por Ley de Hick), CTA de reserva y cajón accesible en móvil.
  - `Footer.astro`: Pie de página multinivel con imagotipo a gran escala, grilla de 4 columnas, canales sociales y divisor con aviso de copyright.
  - `BaseLayout.astro`: Envoltura HTML5 semántica, Open Graph y datos estructurados Schema.org (`Restaurant` / `LocalBusiness`).
- **Nivel 5 &mdash; Páginas (`src/pages/`):**
  - `index.astro`: Orquestador puro sin marcado monolítico.

## 4. Pendientes de Información (Marcadores Estándar)
El usuario puede actualizar estos datos en `src/data/restaurant.ts` y `src/data/menu.ts`:
1. `[COMPLETAR_EMAIL]`: Correo electrónico oficial del restaurante (actualmente en `restaurantInfo.email`).
2. `[COMPLETAR_PRECIO]`: Precios actualizados de la carta para los 6 platos en `src/data/menu.ts` (Bife de Chorizo, Parrillada Mixta, Anticuchos Casmeños, Alitas a la Brasa, Costillas Glaseadas y Cócteles).

## 5. Recursos Visuales Reales (`src/assets/images/`)
Se integraron fotografías reales y realistas optimizadas mediante el compilador nativo de Astro (`astro:assets` con Sharp):
- `hero-grill.jpg`: Imagen ambiental a sangrado total de cortes asándose al fuego vivo, utilizada en `HeroSection.astro`.
- `about-grill.jpg`: Fotografía de preparación artesanal con leña y sal parrillera, utilizada en `AboutSection.astro`.
- `dish-bife-chorizo.jpg`: Bife de chorizo a término sobre brasas, utilizado en `CatalogSection.astro`.
- `dish-parrilla-mixta.jpg`: Parrillada completa con cortes mixtos y guarniciones, utilizada en `CatalogSection.astro`.
- `dish-anticuchos.jpg`: Brochetas de anticuchos peruanos a las brasas vivas, utilizada en `CatalogSection.astro`.
- `dish-alitas.jpg`: Alitas de pollo glaseadas con salsa barbacoa parrillera, utilizada en `CatalogSection.astro`.
- `dish-costillas.jpg`: Costillar de cerdo ahumado a la leña, utilizada en `CatalogSection.astro`.
- `dish-coctel.jpg`: Cóctel artesanal refrescante parrillero, utilizada en `CatalogSection.astro`.
