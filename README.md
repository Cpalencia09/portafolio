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
- **Proyecto 4:** la cuarta tarjeta es un marcador de posición. Para publicarla, reemplazar el `.project-shot-empty` por un `<img>` o un `<iframe>` y actualizar título, descripción, etiquetas y enlace.
- **Movimiento:** se respeta `prefers-reduced-motion`; con esa preferencia activa se desactivan el canvas, el anillo del cursor y las animaciones.

Sin dependencias ni proceso de build: HTML, CSS y JavaScript planos, servidos directamente por GitHub Pages.
