# Design

## Context

Ya hay normas de espacio, radio, tipografía, color e iconos, casi todas con nivel DEBE. Las nuevas las completan sin contradecirlas. Lo que se ha visto en el código:

- `Table` alinea a la derecha las columnas que lo piden, pero no usa cifras tabulares. Sí las usan siete archivos, como `ProgressBar` y las gráficas.
- Ningún componente reparte las líneas de un titular (`text-balance`). La portada de la web sí.
- Ninguna de las fotos que pintan los componentes lleva borde propio.
- `MultiSelect` y `TagInput` envían `join(",")` en un campo oculto.
- Las pestañas `button-border` tienen 8 de radio, 4 de padding y 6 dentro.

## Decisions

**1. DEBERÍA y no DEBE.** Son de criterio y tienen excepciones. Si una choca con una norma DEBE, gana la DEBE.

**2. `LAY-006`: solo hasta 8 px de padding, y con radios de la escala.** Con más separación, las dos esquinas no se leen juntas: una tarjeta con 24 de padding y un botón de 8 daría 32. El resultado se ajusta al radio más cercano de la escala y, si empata, al menor. Las pestañas dan 10, entre 8 y 12, y se quedan en 8. `LAY-004` sigue diciendo el radio de cada pieza.

**3. `TYP-006` con CSS nativo.** `text-wrap: balance` en titulares y `pretty` en textos cortos de apoyo. Donde el navegador no lo entiende, el texto se parte como hasta ahora. No va en textos largos ni en código.

**4. `COL-010` con los tokens que hay.** Un `outline` de 1 px hacia dentro, con `alpha-black-10`, que en oscuro ya es blanco. No ocupa sitio ni mueve nada. No lo llevan los logos, los iconos, los vídeos ni las capturas dentro de una maqueta.

**5. `ICN-007` se arregla en el icono o en el padding del control, dentro del componente.** Nunca con un margen suelto en la app.

**6. Un campo por valor.** Es lo que hace un `<select multiple>` y lo que lee `FormData.getAll`. Se descartó escapar las comas, que obliga a cada servidor a deshacerlo, y JSON, que nadie espera en un formulario. Sin nada elegido no se envía el campo, igual que el nativo. La coma sigue separando etiquetas al escribir y al pegar en `TagInput`.

**7. La prueba de las casillas.** `jumps` supone que ninguna animación dura menos de 160 ms, y la marca aparece en 60. La duración pasa a ser un parámetro, y solo esa prueba da 60. El límite de las demás no cambia.

**8. Ramas.** Se borra una rama solo si todo su trabajo está en `main`. En local, 52 fusionadas y `docs/security-proposals`, cuyos dos commits están en `main` con otro número. En GitHub no quedaba ninguna: las 26 que se veían eran referencias locales atrasadas. Se apunta el commit de cada una en la PR, por si hubiera que recuperarla. `diag/sockets` y `feat/regula-skill` tenían commits que no están en `main`: se borran porque lo decidió el dueño del repo.

## Risks / Trade-offs

- [Una app lee los valores con `split(",")` y pasa a recibir solo el primero] → versión menor, aviso en el changeset y ejemplo en la ficha de cada componente.
- [Cambian capturas aprobadas] → se enseñan el antes y el después, y se aprueban antes de fusionar.
- [`text-balance` estrecha un titular corto] → solo en titulares; se revisa en móvil y en escritorio.
