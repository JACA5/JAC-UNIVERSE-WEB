# Jorge Casas Universe
## jorgeacasas.com — Página web personal

Sistema solar interactivo con navegación inmersiva. Dark/gold aesthetic, responsive, accesible WCAG 2.1 AA.

### Características

- **Sistema solar navegable** — 11 planetas, 4 órbitas, cada uno representa una sección (Acerca, Expertise, Blog, Arsenal IA, Lab IA, Cursos, Servicios, Membresía, Streaming, Directorio, Contacto)
- **Directorio curado** — 107 herramientas de IA categorizadas (LLMs, Agentes, Video, Imagen, Audio, Educación, etc.)
- **Perfil y proyectos** — Trayectoria profesional y casos de 2026 basados en el CV
- **Generative art** — Flow field con partículas vivas, semilla determinística "JORGE"
- **Sistema de temas** — Dark, Light, Alto Contraste con toggle
- **Accesibilidad** — WCAG 2.1 AA, skip nav, focus visible, aria labels, navegación por teclado
- **Micro-interacciones** — Burst de partículas en clics, scroll reveal, orbit pulse, cursor glow

### Mejoras Implementadas (v3 · Junio 2026)

✅ Accesibilidad WCAG 2.1 AA completa  
✅ Micro-interacciones refinadas  
✅ Sistema de temas (3 variantes)  
✅ Generative art "Stellar Drift"  
✅ UX Copy audit y reescritura  
✅ 107 herramientas desde Trello integradas  

### Stack

- HTML5 / CSS3 / Vanilla JavaScript
- Google Fonts (Cormorant Garamond, Space Mono, Syne)
- Canvas API (starfield + flow field generativo)
- IntersectionObserver (scroll animations)
- LocalStorage (persistencia de temas)
- Compilación estática con Node.js y sin paquetes npm

### Cómo usar

Ejecuta `node scripts/build.mjs` desde la raíz del proyecto. La compilación genera `dist/` con la portada, los artículos, las rutas públicas y su sitemap. Sírvela desde la raíz de un host estático con rutas limpias (por ejemplo, `/servicios` debe servir `servicios.html`).

### Deploy automático

Este repo está conectado a Vercel. Cada push a `main` redeploya automáticamente.

URL en vivo: https://jac-universe-web.vercel.app/

### Archivos

- `index.html` — Plantilla de la portada y navegación orbital
- `scripts/build.mjs` — Compila la versión estática y las rutas públicas con sus propios metadatos
- `DESIGN_SYSTEM.md` — Documentación de colores, tipografía, componentes, roadmap
- `README.md` — Este archivo

### Autor

Jorge Andrés Casas Acero  
Consultor en transformación digital, profesor, diseñador instruccional, especialista en IA  
Bogotá, Colombia

- Email: jorgecasasacero@gmail.com
- LinkedIn: linkedin.com/in/jorgeandrescasas
- Twitter/X: @jcasasacero

### Licencia

Todos los derechos reservados © 2026 Jorge Andrés Casas Acero
