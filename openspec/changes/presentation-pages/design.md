# Design

Se han mirado las recetas `product-home` y `local-business`, las quince normas de composición, y las fichas de `Card`, `SectionHeader`, `ProgressSteps`, `Container`, `FeaturedIcon` y `LinkCard`. Todo se hace con ellos. Lo único que no encaja es `SectionHeader`, cuyo título llega a `text-lg`.

## D1. `CPS-016` pregunta lo contrario que `CPS-007`

`CPS-007` tapa cada elemento y pregunta si se pierde algo. `CPS-016` mira la página entera y pregunta qué se ve si no se lee.

- **Título**: «Cuando una página presente algo, que cada parte lo enseñe y no solo lo cuente».
- **Nivel**: `should`, como `CPS-007`. Así ninguna gana a la otra por nivel.
- **Cómo se comprueba**: mirar la página entera, en pequeño, sin leer. Si tres partes seguidas son solo texto o se ven iguales, falta algo que enseñar.
- **No pide adorno**: una cifra, una muestra, una foto, un icono que ayuda a encontrar o una caja que separa. Un dibujo que no dice nada sigue sobrando.
- No vale para una pantalla de trabajo ni para un texto largo.

## D2. Consejo no es prohibición

`get_guide` ya da con cada receta el enunciado de las normas de composición, y marca las que son `should`. Falta decir qué significa. Se añade una frase delante: las que no llevan marca se cumplen siempre; las `should` son el punto de partida, y apartarse de una con un motivo es correcto. La misma frase va en la página de normas.

### Qué se cumple siempre

Una norma es `must` solo si saltársela deja a alguien fuera (accesibilidad), abre un agujero, pierde datos o hace irreconocible una app de la suite. Si lo peor que puede pasar es que quede mal, es `should`, y su enunciado lleva tres cosas: qué recomendamos, por qué, y qué cuidar si haces otra cosa. Una norma puede mezclar las dos, si se distinguen: en `STA-003`, no estorbar es obligatorio y no adornar es un consejo.

| Norma | Recomendamos | Si haces otra cosa |
| --- | --- | --- |
| `BKG-001` | Patrones detrás de cabeceras, vacíos y bienvenidas | Con su desvanecido, y que lo de encima se siga leyendo |
| `BKG-002` | Uno o dos trazos a mano, fuera de las pantallas de trabajo | Lejos de los datos y de lo que se pulsa |
| `BRA-003` | El tono de la app, solo en su icono | En una web con marca propia, todo el color con `brandCss` |
| `CMP-002` | Tablas sin adornos | Lo añadido va en una sola columna, y las cifras siguen alineadas |
| `CMP-012` | En un directo, se mueve solo lo que cambia | Un bucle va lento, sin destellos, lejos de lo que se lee y se puede quitar |
| `CNT-003` | Una broma por pantalla | Ninguna en pagos, borrados y fallos: eso se cumple siempre |
| `CNT-007` | Iconos en vez de emojis | Que no sea lo único que dice algo, ni haga de icono de un botón |
| `COL-002` | Dos o tres manchas de marca | Que la acción principal siga siendo lo primero que se ve |
| `ICN-002` | 24 px como mucho, y `FeaturedIcon` para más presencia | Más grande, con el trazo más fino, para que no parezca otro juego |
| `PRT-004` | Papel blanco, sin tarjetas | Un fondo muy claro, que se lea también en blanco y negro |
| `STA-003` | Animar al usar algo o al cambiar sus datos | Lo de D5 |
| `TYP-001` | Geist, Bricolage y Mono, cada una en su papel | Lo de D4, y una familia por papel |
| `TYP-002` | Titulares en semibold | En bold, solo el titular, y el resto de pesos baja |
| `TYP-004` | Párrafos de 720 px | Más ancho, con la letra más grande: unos 75 caracteres por línea |

## D3. La receta de web personal

Mismos apartados que las demás y una pantalla de ejemplo hecha con componentes. El caso es inventado y de otro oficio, no jotis.me. Dice cómo se presenta una experiencia o una formación, y nombra `ProgressSteps` en vertical para contar algo por fechas.

«Con qué darle cuerpo» da tres formas, en las dos recetas:

- **Una lista de ideas**: cada una con su muestra. Sin muestra, una lista con un icono por idea, que ayuda a encontrar.
- **Una experiencia**: una tarjeta por sitio, con fechas y lo que se hizo.
- **Una cifra**: con lo que la explica al lado.

## D4. Marca propia

`COL-009` y la excepción de `TYP-001` pasan de «una app hecha para un cliente» a «una app o una web con marca propia: la de un cliente, o una que no es una app de la suite». El cómo no cambia: `brandCss` y `@theme inline`. Las apps de la suite siguen en índigo.

## D5. La entrada

`STA-003` recomienda no animar por adorno, porque distrae y hace esperar. Si se hace, sus cuidados son estos: en una página que se visita una vez, una sola, al cargar, de 500 ms como mucho. El titular y la acción principal se ven desde el primer momento, porque esconderlos para que entren retrasa la lectura. Con movimiento reducido no hay entrada.

## D6. Los tamaños

- **`TYP-003`**: titular de una portada, entre `display-lg` y `display-xl`, un paso menos en el móvil. Es lo que pide el hueco que encontró el agente, y se comprueba con las portadas que ya existen.
- **`SectionHeader` `lg`**: título en Bricolage, `display-sm`, y descripción en `text-lg`. Sin raya por defecto sería otra excepción, así que `divider` no cambia: la receta lo apaga.

## D7. Manchas de marca

Una mancha es cada trozo que se ve aparte. Seis `FeaturedIcon` en `brand` son seis. Cuando un icono se repite, va en `gray` o `modern`, y eso lo dicen la norma y su ficha.
