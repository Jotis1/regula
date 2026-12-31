## Qué se ha mirado en Regula

- Normas: `LOC-001` (idioma de la página), `LOC-002` (formatos), `LOC-003` y `LOC-004` (textos en catálogos y frases enteras), `LOC-005` (una ruta por idioma y `hreflang`), `LOC-006` (textos más largos), `LNG-002` y `LNG-004`.
- Componentes: el cambio de idioma es un `Button` con `href`, que ya existe. No hay ninguna pieza nueva.
- Recetas: ninguna, porque no se compone ninguna página nueva.

## D1. Una sola página para los dos idiomas

El español se queda en la raíz y el inglés va en `/en/`, como piden `LOC-005` y `LNG-004`. Cada archivo de `src/pages` pasa a servir las dos direcciones, así que no hay dos copias de una página que mantener. Las guías y las recetas, que hoy son páginas sueltas, pasan a ser contenido con una sola página que las pinta.

`/visual/`, `/showcase/` y las redirecciones antiguas no se traducen: son internas o ya no se enlazan.

## D2. Dónde vive cada texto

- Contenido (fichas, normas, guías, recetas): una carpeta `en` con los mismos nombres de archivo. Los datos que no se traducen, como el ID, el nivel o el nombre de una norma, salen siempre del español.
- Textos de la interfaz: un catálogo por idioma en `src/lib/i18n`. Si al inglés le falta uno, no compila.
- Ejemplos: cada archivo de ejemplos recibe sus textos del idioma de la página, y solo se descarga ese idioma.
- Descripciones de las props: ya están. En inglés sale el JSDoc tal cual.

Con esto se quitan las excepciones de `LOC-003` y `LOC-004`.

## D3. Que el inglés no se quede viejo

Un archivo guarda la huella del texto en español con el que se tradujo cada pieza: una por ficha, por guía, por receta y por norma. Si el español cambia, la huella no coincide y el test dice qué pieza hay que revisar. Es la misma idea que ya se usa con las props.

## D4. El inglés, también en el paquete

Un `Modal` de la web en inglés no puede tener un botón «Cerrar». El catálogo `en` va en `@jotis-me/react`, porque le sirve a cualquier app en inglés, y se usa con `RegulaMessages`. Una app en español no lo descarga. Su `locale` es `en-GB`: fechas con el día delante y horas de 24, como el resto de la suite.

En los componentes que Astro pinta sin JavaScript no llega `RegulaMessages`: ahí los textos van con `labels`.

Los componentes de directo escribían siempre las cifras en español. Reciben `locale`, y la web les pasa el de la página. Descartado usar el del equipo de cada uno: el servidor pintaría una cifra y el navegador otra, y una página en inglés tendría cifras en español.

## D5. Cambiar de idioma

En la cabecera va un enlace con el nombre del otro idioma, escrito en ese idioma: «English» o «Español». En el móvil va en el menú. Lleva a la misma página y conserva la sección cuando el ancla es igual en los dos, como en las normas (`#sta-003`).

Descartado un desplegable, porque con dos idiomas esconde la única opción que hay.

El idioma del navegador solo cuenta al entrar por la portada (Jotis, 2026-12-30). Es una redirección temporal en `vercel.json`, que mira tres cosas: el primer idioma de `Accept-Language`, que no haya una cookie con el idioma elegido y que la visita venga de fuera (`Sec-Fetch-Site`). Así no parpadea nada, los buscadores siguen viendo `/` en español y el logo o el enlace «Español» no rebotan. La cookie solo se guarda al elegir idioma o cerrar el aviso.

Descartado hacerlo en todas las páginas: un enlace compartido se vería distinto según quién lo abre. En las demás sale un aviso. Descartado también hacerlo con JavaScript en la portada: se vería primero en español, y Google, que ejecuta la página con el navegador en inglés, dejaría de ver la española.

## D6. MCP y JSON

Las herramientas que devuelven textos aceptan `lang`, con `es` o `en`. Sin él responden en español, como ahora, y ningún agente nota el cambio. Los JSON en inglés están en `/en/components.json` y compañía. Las búsquedas miran en el idioma pedido.

## D7. El historial

Cada changeset lleva el texto en español y debajo, tras una línea `**English**`, el mismo en inglés. Así los dos se escriben y se revisan en la misma PR, y el `CHANGELOG.md` de npm también se puede leer en inglés. La web y el MCP enseñan solo el idioma que toca. «Changesets» falla si falta uno.

A la 0.30.0 se le añade el inglés a mano. De las anteriores, unas 13.000 palabras, la página en inglés dice que están en español y enlaza a ellas.

Descartado tener el inglés en un archivo aparte: la PR de la versión la abre un bot, y habría que acordarse de escribirlo después.

## D8. Cómo se traduce

- Inglés británico, tuteo directo, frases cortas. Se traduce lo que dice, no palabra por palabra.
- Las normas que solo valen para textos en español (`CNT-001`, por ejemplo) se explican en inglés y conservan sus ejemplos en español, con su significado al lado.
- Un glosario fija los términos, para que «ficha» no salga de tres formas.
- Agentes por lotes, un repaso automático (mismo código entre comillas invertidas, mismos enlaces, mismas listas) y otro agente que lee una muestra de cada lote contra el español.

## D9. En tres PR

1. La base, con una muestra: portada, `Button`, un área de normas y una receta. No se enlaza desde ningún sitio y los buscadores no la ven.
2. El contenido.
3. Los ejemplos, el MCP y el historial. Aquí aparece el enlace de la cabecera y la web en inglés deja de estar oculta.

## Muestras del tono

**Ficha de `Button`, «Cuándo».**

> Una sola `primary` por vista o por modal: es la acción que esperas que el usuario haga. El resto, `secondary`; acciones de bajo peso (cancelar en barras, "ver más"), `tertiary`; dentro de un texto o en alertas, `link-color` / `link-gray`.

> Only one `primary` per view or modal: it is the action you expect the user to take. Use `secondary` for the rest, `tertiary` for minor actions (cancel in a toolbar, "see more"), and `link-color` / `link-gray` inside text or alerts.

**Ficha de `Button`, «Destructivas».**

> No todo lo negativo es un botón rojo. Si borrar es una opción más, usa `secondary` normal. Solo cuando la acción destructiva _es_ la principal (el botón de confirmar en un modal de borrado), `destructive` con `primary`.

> Not every negative action needs a red button. If deleting is just one more option, use a plain `secondary`. Use `destructive` with `primary` only when the destructive action _is_ the main one, such as the confirm button in a delete modal.

**Norma `LNG-003`.**

> **Los comentarios solo explican el porqué.** Un comentario solo se escribe cuando el código no se explica por sí mismo. Dice por qué se hace así, no qué hace la línea de debajo. Si un nombre mejor evita el comentario, se cambia el nombre.

> **Comments only explain why.** Write a comment only when the code does not explain itself. It says why the code is done that way, not what the line below does. If a better name makes the comment unnecessary, change the name.

## Riesgos

- **Mantener dos idiomas cuesta.** Cada texto que cambie se toca dos veces. El test avisa, pero no lo escribe.
- **Tiempo de construcción y del CI.** Las páginas publicadas se duplican. Se mide en la primera PR; si la construcción pasa de dos minutos, se decide antes de seguir.
- **Peso de las páginas.** Una página no puede llevar los textos de los dos idiomas, salvo los nombres de la navegación. Los límites de peso valen igual para `/en/`.
- **El código de los ejemplos.** Al sacar los textos de los ejemplos, el código que se copia tiene que seguir leyéndose como hoy. Se prueba con `Button` y una composición en la primera PR.
- **Nadie nativo lo revisa.** Lo leen agentes y Jotis. La web acepta correcciones por GitHub.
- **La redirección solo se puede probar en Vercel.** La vista previa local no lee `vercel.json`: se prueba en la vista previa de la tercera PR, antes de fusionarla.
