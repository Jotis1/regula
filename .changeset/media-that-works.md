---
"@jotis-me/react": minor
---

El vídeo se ve entero, el código se colorea según su lenguaje y el carrusel sigue al dedo.

- `VideoPlayer`: ya no recorta un vídeo que no es 16:9. Subtítulos con `tracks`. Los controles se esconden mientras se reproduce, funciona la pantalla completa en iPhone, avisa si el vídeo no carga y enseña su duración aunque cargue antes que la página.
- `CodeSnippet`: `language` decide los colores, también en cada pestaña: TypeScript, JavaScript, Bash, JSON, CSS, HTML, Python, Rust, Go, SQL y YAML. Uno que no conoce sale sin colorear. `title` pone el nombre del archivo encima, y las pestañas que no caben se desplazan.
- `MessageInput`: `value`, `defaultValue` y `onChange` para escribir en él desde la app, y `attachments` para enviar con archivos o solo con ellos. Crece con el texto. En una pantalla táctil, Enter salta de línea.
- `Carousel`: la diapositiva sigue al dedo o al ratón, y arrastrar un enlace no lo abre. Con una sola no hay flechas ni puntos. En tira, los puntos llegan al último y no salen si cabe todo.
- `CompareSlider`: `ratio`, la proporción de la caja a cualquier ancho.
- `Terminal`: más espacio entre el icono del agente y el texto.
- La instalación en Astro es más corta: `bunx astro add react tailwind`.
