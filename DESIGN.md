# RankeaFacil - Design System & Brand Guidelines

## Objetivo
Crear una marca dirigida a personas (PYMES) que tienen el poder adquisitivo para contratar servicios de diseño de páginas y posicionamiento web (SEO y AEO para LLMs), pero que no están profundamente involucradas con la creación de IA por sí mismas. El diseño debe reflejar maestría en diseño web, actuando por sí solo como un embudo (funnel) que guíe al usuario desde el asombro visual hasta la generación del lead y contratación de los servicios.

## Contexto Histórico
Las nuevas generaciones de emprendedores comenzarán a crear sus negocios desde cero con la asistencia de herramientas de IA. Sin embargo, los negocios ya existentes y funcionales (con poder adquisitivo) buscarán competir activamente por la relevancia en internet, no solo en motores de búsqueda tradicionales, sino en la optimización para Modelos de Lenguaje Grandes (LLMs). Nuestros servicios ofrecen crear esta relevancia y desarrollar software a medida en tiempos récord, por lo que nuestra propia página debe ser la mejor prueba de estas capacidades.

## Caso de Uso
Landing pages premium, Portfolios creativos, Agencias digitales, interfaces de captura de leads inmersivas y conversivas.

---

### Formato: Democratized Fancy Animations

#### 1. Definición de Estilo
- **Nombre:** Democratized Fancy Animations
- **Tipo:** Apple-Style Light Mode, Glassmorphism, 3D Rendered Elements, Story-Driven Motion
- **Keywords:** Light gray, frosted glass, 3D spheres, premium high-end presentation, Bento Box typography, Apple aesthetic, clean minimal, 8k render background.
- **Era:** 2025-2026 Apple Vanguard
- **Light/Dark:** ✓ Full Light Mode / ✗ None (Atmósfera ultra limpia e inmersiva)

#### 2. Paleta de Colores
- `#F5F5F7` (Fondo principal - Apple Light Gray)
- `#FFFFFF` (Fondo secundario / Superficies puras)
- `rgba(255, 255, 255, 0.65)` (Superficies de tarjetas / Cristal translúcido)
- `#1d1d1f` (Texto principal / Botones primarios oscuros)
- `#86868b` (Texto secundario)
- `#235347` (Acento Verde - Para iconos y destellos sutiles)

#### 3. Efectos Visuales
Elementos renderizados en 3D y Glassmorphism:
- Fondo con esferas y geometrías 3D renderizadas con iluminación de estudio flotando sutilmente (efecto parallax/scroll).
- Tarjetas de "cristal esmerilado" (Glassmorphism) intenso (`blur(24px)`) sobre el fondo 3D.
- Sombras muy suaves de elevación (`rgba(0,0,0,0.05)`) en lugar de luces duras.
- Tipografía negra intensa (`#1d1d1f`) con fuertes contrastes de tamaño (Bento Box style).
- Transiciones de sección suaves y limpias controladas por el Scroll.

#### 4. AI Prompt Keywords
`Clean minimal Apple aesthetic abstract background, light gray and white, soft smooth 3D floating spheres, subtle frosted glass texture, premium high-end presentation, highly detailed, studio lighting, ultra smooth, UI/UX design, dribbble high quality, 8k resolution.`

#### 5. CSS Technical
- Uso de `backdrop-filter: blur(24px) saturate(180%)` para las tarjetas Glassmorphism blancas.
- Uso de `clamp()` para tipografía fluida y espacios responsivos.
- `mask-image` y `linear-gradient` para difuminar bordes en secciones con scroll.
- Animaciones apoyadas por `Animation Timeline` (Scroll-driven animations en CSS puro donde sea posible) y WebGL/Three.js para interacciones complejas de fondo.

#### 6. Design System Variables
```css
:root {
  /* Colors */
  --color-bg-base: #051F20;
  --color-bg-elevated: #0B2B26;
  --color-surface-glass: rgba(22, 56, 50, 0.4);
  --color-border-glass: rgba(218, 241, 222, 0.15);
  --color-accent: #8EB69B;
  --color-text-main: #DAF1DE;
  --color-text-muted: rgba(218, 241, 222, 0.6);

  /* Geometry & Glassmorphism */
  --radius-pill: 9999px;
  --radius-card: 24px;
  --glass-blur: blur(20px);
  --shadow-glass: 0 8px 32px 0 rgba(5, 31, 32, 0.37);
  
  /* Typography */
  --font-sans: 'Plus Jakarta Sans', 'Outfit', sans-serif;
}
```

#### 7. Checklist de Implementación
- [ ] 1. Configurar layout base `min-h-[100dvh]` y variables CSS.
- [ ] 2. Implementar motor ligero de WebGL (Ej. OGL o un script base de Three.js) para los blobs/fluidos traseros en colores esmeralda.
- [ ] 3. Construir la estructura tipográfica fluida usando `clamp()`.
- [ ] 4. Crear los componentes base de Glassmorphism (Tarjetas, Paneles, Inputs).
- [ ] 5. Integrar "Story-scrolling" (Scroll-driven animations) que revelen los servicios a medida que se baja.
- [ ] 6. Desarrollar el formulario interactivo de contacto integrado en el flujo final sin fricciones.
- [ ] 7. Optimizar el rendimiento (lazy loading, compresión de shaders, auditar en Lighthouse).

#### 8. Visual Theme & Atmosphere
Atmósfera **suave, flotante, orgánica y altamente premium**. Una combinación del misticismo de los tonos verde profundo con el futurismo tecnológico del cristal esmerilado (Glassmorphism) y las texturas 3D. El usuario debe sentir que está interactuando con un entorno espacial u oceánico de alta fidelidad, transmitiendo maestría técnica inmediata.

#### 9. Color Palette & Roles
- **Backgrounds:** `#051F20` y `#0B2B26` (Dan el escenario oscuro y contrastante).
- **Surfaces/Cards:** `#163832` (Con opacidad para crear el efecto cristal).
- **Borders/Dividers:** `#235347` (Estructuran sutilmente el contenido).
- **CTAs/Buttons:** `#8EB69B` (El color principal de acción y atención).
- **Headings & Body:** `#DAF1DE` (Alta legibilidad sobre los fondos oscuros).

#### 10. Typography Rules
- **Familia:** Tipografía geométrica y ultra moderna (`Plus Jakarta Sans` u `Outfit`).
- **Rol:** Dar un toque vanguardista, tecnológico pero amigable. 
- **Jerarquía:** Headers grandes y audaces con tracking (letter-spacing) ajustado. Textos de párrafo limpios y altamente legibles.
- **Tratamiento:** Evitar textos muy densos; usar micro-copys atractivos apoyados por íconos.

#### 11. Component Stylings
- **Geometría:** Esquinas muy redondeadas (border-radius alto).
- **Tarjetas:** Paneles de cristal esmerilado (backdrop-blur) con bordes delgados (1px) semi-transparentes y brillantes para simular el borde del vidrio.
- **Botones:** Estilo "Pill" (pastilla, `border-radius: 9999px`), con hover states que incorporen micro-interacciones (ej. expansión sutil del brillo interno o traslación geométrica).
- **Íconos:** Sistema monocromático o duotono basado en líneas limpias (Ej. Lucide).

#### 12. Layout Principles
- **Story-scrolling:** Diseño muy vertical (One-Page feel).
- **Flujo:** La narrativa se desenvuelve asimétricamente. El layout guía la mirada haciendo "zig-zag" visual, rompiendo la cuadrícula rígida tradicional corporativa.
- **Espaciado:** Uso abundante de espacio en blanco (espacio negativo) para dar respiración y protagonismo a las animaciones y tipografía.

#### 13. Motion & Interaction
- **Scroll-driven animations:** A medida que el usuario baja, los elementos no solo aparecen (fade-in), sino que se transforman, escalan sutilmente o reaccionan al scroll.
- **Mouse-reactive:** Los fondos (blobs/luces) siguen sutilmente el cursor del usuario, invitándolo a interactuar.
- **El Final del Embudo:** Culmina en un formulario interactivo fluido (casi conversacional o tipo "App") donde dejar el lead y cotizar sea intuitivo y carente de fricción.

#### 14. Anti-Patterns (Banned)
- No emojis in UI — usar solo el sistema de íconos (Lucide, Heroicons).
- No pure black (`#000000`) — usar las variantes charcoal/dark green establecidas.
- No oversaturated accent colors (saturation cap: 80%).
- No 3-column equal-width feature layouts — usar zig-zag o grid asimétrico.
- No `h-screen` — usar `min-h-[100dvh]`.
- No AI copywriting clichés: "Elevate", "Seamless", "Unleash", "Next-Gen".
- No broken external image links — usar picsum.photos o SVG inline.
- No generic lorem ipsum en demostraciones.
