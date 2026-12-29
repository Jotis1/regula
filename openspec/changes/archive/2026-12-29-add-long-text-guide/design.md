# Diseño

**D1. `@utility prose` de Tailwind y no una hoja aparte.** Tailwind solo la genera si se usa, y la app no tiene que importar nada más. Una hoja `typography.css` obligaría a acordarse de ella.

**D2. Poca especificidad, con `:where()`.** Una clase puesta en un elemento del texto (`<h2 className="mt-0">`) tiene que ganar a `prose`. Se comprueba en el CSS generado y en el navegador.

**D3. Los valores son los que ya tiene la web.** Lo que se añade sale de los mismos tokens. La web no debe cambiar de aspecto: se compara con capturas antes y después.

**D4. La página va en Empezar.** Las normas dicen qué cumplir, y una guía enseña cómo hacerlo, como la del MCP. La página enlaza a las normas de tipografía y no las repite.

**D5. Los tamaños salen de los tokens.** La tabla de la escala se genera, para que no se quede atrás.

**D6. El código y las tablas de `prose` son sencillos.** Para copiar código o para tablas con orden y selección están `CodeSnippet` y `Table`; la guía lo dice.

**D7. Los avisos de GitHub, solo con CSS.** Los convertidores de Markdown más usados escriben las mismas clases (`markdown-alert` y `markdown-alert-<tipo>`), así que basta con darles estilo. El paquete no trae el convertidor: es del Markdown de cada app. El tipo lo dice el título, no solo el color.

## Riesgos

- Que `prose` cambie un componente que esté dentro. La guía lo explica con `not-prose` y un test comprueba que un `Button` dentro de `not-prose` no cambia.
