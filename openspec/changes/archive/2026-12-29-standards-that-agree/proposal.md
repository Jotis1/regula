# Normas que no se pisan ni se contradicen

## Why

Se han leído las 225 normas enteras. El conjunto está bien, pero once grupos se contradicen con otra norma o con lo que ya hace el sistema, diez repiten lo que dice otra y varios títulos no dicen qué hacer. Un agente que lee dos normas opuestas elige una al azar. Con el índice ligero del MCP, además, un título como «A03 Cadena de suministro» sería lo único que vería.

## What Changes

**Las que chocan se corrigen**
- `COL-005`: el borde de marca vale para el foco, para lo elegido y para donde se suelta algo.
- `STA-005`: dice cómo es el foco de un campo.
- `ACC-005` y `COL-007`: dejan de decir que todos los tokens cumplen el contraste, y la lista de excepciones queda completa.
- `ACC-008` sube a «debe», como ya exigen otras tres.
- `LAY-004`: las tarjetas llevan 18 px de radio, como hoy, y se dice cuándo manda `LAY-006`.
- `LNG-003` exceptúa el JSDoc de lo público, y `LOC-006` remite a `TYP-008`.
- Los ejemplos de `LOC-005`, `SEO-002`, `SEO-003` y `SEO-007` usan direcciones en inglés, como pide `LNG-004`.
- `LNG-004` sigue pidiendo las direcciones en inglés en la suite, y exceptúa la app de otra persona: ahí decide ella el idioma.
- `TYP-001`, `TYP-005`, `GIT-003` y `GIT-005`: una frase cada una.

**Las que se repiten se juntan**
- Se retiran `CMP-011`, `CMP-014`, `COL-008`, `DOC-003`, `ICN-003`, `ICN-006`, `LAY-005`, `SEC-003`, `STA-004` y `VER-013`. Lo que decían pasa a otra norma o a la referencia de su área.
- `STA-003` se parte: la muestra que se usa sola pasa a `STA-007`, y tiene que poder pararse.

**Los títulos dicen qué hacer**
- Las diez de seguridad por categoría de OWASP, con la categoría al final, y nueve más.

**Regula cumple lo que pide**
- `/directo/` pasa a `/live/`, con redirección.
- Ocho listas y paneles usan `bg-primary_alt`: en oscuro tenían el color de la página.
- `Banner`, `ColorPicker` y una cifra hecha a mano en la web.

**Más comprobaciones generales**
- Direcciones en inglés, imports entre features, cifras sin idioma, `Math.random` en identificadores, otras librerías de iconos, emojis y puntos de secreto escritos a mano. Las de colores y tamaños, que ya existen para la web, pasan también al paquete.

**Una norma retirada dice cuál la sustituye**
- En el MCP y en la web.

## Capabilities

### Modified Capabilities

- `engineering-standards`: las normas de arriba y la lista de retiradas.
- `mcp-server`: `get_standard` con un identificador retirado.

## Impact

- `apps/docs`, `scripts/` y tres familias de componentes, con su changeset. Cambia el fondo de los menús en oscuro.
- Quedan 216 normas, más las diez de composición.

## Fuera de este cambio

- Mover normas de área: cambiaría su identificador, y otras apps ya los citan.
- Publicar las comprobaciones como paquete para las demás apps. Es buena idea y necesita su propia propuesta.
- Pasar los comentarios a inglés: unas 1.425 líneas. Se cambian al tocar cada archivo.
