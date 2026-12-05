---
name: nortedevs-brand
description: Colores y estilos base de la marca NorteDevs (rojo, negro, gris y blanco, modo oscuro y claro). Úsalo cuando se escriban o cambien estilos, componentes de UI o cualquier cosa visual del sitio de NorteDevs, para elegir colores, tipografía, botones y tarjetas de forma consistente. No define la estructura ni el contenido de la página.
---

# NorteDevs · Colores y estilos base

Esta skill solo dice **cómo usar los colores y los estilos básicos**. No dicta la estructura de la página, las secciones ni los textos: eso lo decide la persona en cada tarea. Si algo no está aquí, mantén el mismo espíritu: negro, rojo intenso, grises y blanco, sobrio y con carácter.

## Reglas de uso del color

- Usa SOLO las variables de abajo. Nunca escribas un color a mano dentro de un componente.
- El rojo es el único color de acento. Úsalo para el botón principal, enlaces destacados, números o detalles. Si todo es rojo, nada destaca.
- Soporta modo oscuro y claro en todo componente. El oscuro es el modo por defecto.
- Texto rojo sobre fondo claro u oscuro: usa `--red-text`, no `--red` (tiene mejor contraste). Texto blanco sobre `--red` está bien.
- Sin degradados, sin neón, sin sombras fuertes.
- Contraste mínimo 4.5:1 para texto normal y foco visible en lo interactivo.

## Variables

Los valores son aproximados. Si hay colores oficiales, se cambian solo aquí.

```css
:root {
  /* Claro */
  --bg: #F6F6F6;
  --surface: #FFFFFF;
  --text: #4A4A4A;
  --heading: #0A0A0A;
  --muted: #6B6B6B;
  --border: #E0E0E0;
  --red: #D9091A;
  --red-text: #C40817;
  --red-soft: #FDE3E5;
  --red-soft-text: #A30612;
  --nav-bg: #000000;
  --nav-text: #FFFFFF;
  --band-bg: #0A0A0A;
  --band-text: #FFFFFF;
  --band-muted: #B8B8B8;
}

:root[data-theme="dark"] {
  --bg: #0A0A0A;
  --surface: #161616;
  --text: #B8B8B8;
  --heading: #FFFFFF;
  --muted: #8A8A8A;
  --border: #2A2A2A;
  --red: #D9091A;
  --red-text: #FF4650;
  --red-soft: rgba(217, 9, 26, 0.2);
  --red-soft-text: #FF6B73;
  --nav-bg: #000000;
  --nav-text: #FFFFFF;
  --band-bg: #D9091A;
  --band-text: #FFFFFF;
  --band-muted: #FFE3E5;
}
```

Para respetar la preferencia del sistema, repite los valores oscuros dentro de `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`.

### Tailwind (si el proyecto lo usa)

Mapear las variables en lugar de usar los colores por defecto de Tailwind:

```js
colors: {
  bg: "var(--bg)", surface: "var(--surface)", body: "var(--text)",
  heading: "var(--heading)", muted: "var(--muted)", line: "var(--border)",
  red: "var(--red)", "red-text": "var(--red-text)",
  "red-soft": "var(--red-soft)", "red-soft-text": "var(--red-soft-text)",
  nav: "var(--nav-bg)", band: "var(--band-bg)",
},
fontFamily: {
  display: ['"Oswald"', '"Arial Narrow"', "Impact", "sans-serif"],
  sans: ["Inter", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
},
```

## Tipografía

- Títulos y logo: Oswald 600/700, MAYÚSCULAS, interlineado 1.05 a 1.1.
- Cuerpo: Inter o la fuente del sistema, 16 px mínimo, interlineado 1.6.
- Mayúsculas solo en títulos y botones. Los párrafos van en minúsculas normales.
- Detalle de marca opcional: una barra roja corta (48 × 3 px) bajo los títulos de sección.

## Estilos base de componentes

- **Botón primario:** fondo `--red`, texto blanco, Oswald en mayúsculas, bordes completamente redondeados (píldora), padding `12px 24px`. En hover, oscurecer un poco.
- **Botón secundario:** transparente, borde `--border`, texto `--heading`.
- **Tarjeta:** fondo `--surface`, borde de 1 px `--border`, radio de 10 px, padding de 20 px, sin sombra fuerte.
- **Etiqueta:** fondo `--red-soft`, texto `--red-soft-text`, redondeada, texto pequeño en negrita.
- **Navegación:** fondo `--nav-bg` y texto `--nav-text`, siempre negro en ambos modos.
- **Franja de llamado a la acción:** fondo `--band-bg`, texto `--band-text` y `--band-muted`. En oscuro es roja con botón blanco de texto rojo; en claro es negra con botón rojo.
- **Foco:** `outline: 2px solid var(--red-text); outline-offset: 2px`.
- **Movimiento:** solo transiciones de 150 ms en hover y foco, y respetar `prefers-reduced-motion`.