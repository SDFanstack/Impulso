# IMPULSO · Web oficial

Página institucional del Movimiento IMPULSO para la Innovación y el Desarrollo Comunitario
(movimiento político ficticio liderado por SDFanstack, para las elecciones comunitarias del servidor de Cristian_Sax).

Stack: React 19 · TypeScript · Vite · Tailwind CSS 4 · iconos Lucide (vía `react-icons/lu`).

## Ejecutar en local

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:5173
npm run build      # comprobación de tipos + build de producción en /dist
npm run preview    # sirve el build de producción
```

Requiere Node 18 o superior.

## Estructura

```
src/
  App.tsx                 composición de la página
  index.css               Tailwind + paleta corporativa (@theme) + animaciones
  data/content.ts         TODO el contenido (textos, proyectos, artículos...)
  hooks/useActiveSection  indicador de sección activa
  components/
    Navbar, Hero, About, Government, Presidency, Program,
    Commitments, Rules, Roadmap, Manifesto, Footer, BackToTop
    ui/ Reveal, Section, SectionHeading, Logo
```

Para cambiar un texto, un proyecto o un artículo de la normativa, edita `src/data/content.ts`.

## Paleta

| Color            | Hex       | Uso en Tailwind |
| ---------------- | --------- | --------------- |
| Azul marino      | `#142B49` | `navy`          |
| Azul secundario  | `#24496C` | `steel`         |
| Cian             | `#52D6D0` | `cyan`          |
| Gris claro       | `#E9EFF5` | `mist`          |
| Azul marino oscuro (sombra de `navy` para degradados) | `#0D1F36` | `navy-deep` |

## Notas

- Sin formularios, cuentas ni bases de datos: es una web totalmente estática.
- Las fuentes (Space Grotesk e Inter) se cargan desde Google Fonts; sin conexión se usa la fuente del sistema.
- Respeta `prefers-reduced-motion`.
