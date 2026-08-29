# Portafolio — Carlos Palencia

Sitio personal de Carlos Palencia, Desarrollador Full Stack (Caracas, Venezuela).

**En vivo:** https://cpalencia09.github.io/portafolio/

## Contenido

- `index.html` — estructura de la página (hero, servicios, proyectos, stack, contacto).
- `styles.css` — estilos y tokens de diseño en `:root`.
- `script.js` — canvas de partículas, anillo del cursor, animaciones de entrada, idioma ES/EN y formulario hacia WhatsApp.

## Notas

- **Color de acento:** cambiar `--accent` en `:root` (`styles.css`) repinta todo el sitio.
- **Idioma:** el texto en español vive en el HTML; la traducción al inglés está en el atributo `data-en` de cada elemento (y `data-en-placeholder` en los campos del formulario).
- **Proyectos:** las ocho tarjetas muestran el sitio real dentro de un `<iframe>` a escala 0.5 con `loading="lazy"`. Para añadir una, copiar un `<article class="project">` completo y cambiar la URL del iframe, el título, la descripción, las etiquetas y el enlace. El color del borde al pasar el cursor sale de la clase: `project-accent` (verde), `project-cyan` (azul) o ninguna (blanco).
- **Requisito de los iframes:** el sitio embebido no puede enviar `X-Frame-Options` ni `frame-ancestors`. GitHub Pages y Cloudflare Pages no los envían; otros hostings sí.
- **Movimiento:** se respeta `prefers-reduced-motion`; con esa preferencia activa se desactivan el canvas, el anillo del cursor y las animaciones.

Sin dependencias ni proceso de build: HTML, CSS y JavaScript planos, servidos directamente por GitHub Pages.
