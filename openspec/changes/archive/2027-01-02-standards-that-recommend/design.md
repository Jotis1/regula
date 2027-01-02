# Design

Se han mirado las diez recetas, las quince normas de composición y las fichas de `SectionHeader`, `Table`, `CalendarView`, `ChatBox`, `Modal` y `Card`. No hay pantallas nuevas.

## D1. `CPS-016` pregunta lo contrario que `CPS-007`

`CPS-007` tapa cada elemento y pregunta si se pierde algo. `CPS-016` mira la página entera y pregunta qué se ve si no se lee.

- **Título**: «Cuando una página presente algo, que cada parte lo enseñe y no solo lo cuente».
- **Nivel**: `should`, como `CPS-007`. Así ninguna gana a la otra por nivel.
- **Cómo se comprueba**: mirar la página entera, en pequeño, sin leer. Si tres partes seguidas son solo texto o se ven iguales, falta algo que enseñar.
- **No pide adorno**: una cifra, una muestra, una foto, un icono que ayuda a encontrar o una caja que separa. Un dibujo que no dice nada sigue sobrando.
- No vale para una pantalla de trabajo ni para un texto largo.

## D2. Consejo no es prohibición

La web y el MCP enseñan «Obligatoria» o «Recomendación» con cada norma. `list_standards` empieza diciendo qué significa: de una recomendación uno se puede apartar con un motivo, y su texto dice qué cuidar. `must` y `should` siguen igual por dentro, para no romper a quien lee `/standards.json`.

### Qué se cumple siempre

Una norma es `must` solo si saltársela deja a alguien fuera (accesibilidad), abre un agujero, pierde datos o hace irreconocible una app de la suite. Si lo peor que puede pasar es que quede mal, es `should`, y su enunciado lleva tres cosas: qué recomendamos, por qué, y qué cuidar si haces otra cosa. Una norma puede mezclar las dos, si se distinguen: en `STA-003`, no estorbar es obligatorio y no adornar es un consejo.

| Norma | Recomendamos | Si haces otra cosa |
| --- | --- | --- |
| `BKG-001` | Patrones detrás de cabeceras, vacíos y bienvenidas | Con su desvanecido, y que lo de encima se siga leyendo |
| `BKG-002` | Uno o dos trazos a mano, fuera de las pantallas de trabajo | Lejos de los datos y de lo que se pulsa |
| `CMP-013` | Un solo acento en un directo, y los logos de las plataformas en blanco | Los colores del canal, en todas sus piezas y legibles sobre el vídeo. «En directo» no va en rojo: eso se cumple siempre |
| `BRA-003` | El tono de la app, solo en su icono | En una web con marca propia, todo el color con `brandCss` |
| `CMP-002` | Tablas sin adornos | Lo añadido va en una sola columna, y las cifras siguen alineadas |
| `CMP-012` | En un directo, se mueve solo lo que cambia | Un bucle va lento, sin destellos, lejos de lo que se lee y se puede quitar |
| `CNT-003` | Una broma por pantalla | Ninguna en pagos, borrados y fallos: eso se cumple siempre |
| `CNT-007` | Iconos en vez de emojis | Que no sea lo único que dice algo, ni haga de icono de un botón |
| `COL-002` | Dos o tres manchas de marca | Que la acción principal siga siendo lo primero que se ve |
| `CPS-007` | Quitar lo repetido y lo que no aporta | Dar carácter también es aportar, si no compite con lo que manda |
| `LAY-003` | Lo que se lee o se usa, dentro de `Container` | Una foto, un fondo o una escena llegan al borde, y su texto sigue alineado con el resto |
| `ICN-002` | 24 px como mucho, y `FeaturedIcon` para más presencia | Más grande, con el trazo más fino, para que no parezca otro juego |
| `PRT-004` | Papel blanco, sin tarjetas | Un fondo muy claro, que se lea también en blanco y negro |
| `STA-003` | Animar al usar algo o al cambiar sus datos | Lo de D5 |
| `TYP-001` | Geist, Bricolage y Mono, cada una en su papel | Lo de D4, y una familia por papel |
| `TYP-002` | Titulares en semibold | En bold, solo el titular, y el resto de pesos baja |
| `TYP-003` | La escala, siempre en la interfaz | Lo de D6, solo en el titular de una portada |
| `TYP-004` | Párrafos de 720 px | Más ancho, con la letra más grande: unos 75 caracteres por línea |

`check:dev` sigue comprobando en este repo lo que ya comprueba, como los iconos de más de 24 px o los emojis. La web de Regula sigue sus propias recomendaciones, y quien se aparte lo dice con `regula-ignore` y su motivo.

## D3. Fuera las recetas

Una receta mezcla dos cosas, y cada una va a un sitio:

| Qué trae | A dónde va |
| --- | --- |
| A qué viene quien entra, qué se ve primero, qué sobra, con qué se hace | Se quita. Lo general ya está en `CPS-001` a `CPS-015` |
| Salir de un formulario sin guardar | Ficha de `Modal` |
| Ordenar y paginar, elegir filas, qué queda en el móvil | Ficha de `Table` |
| Abrir, crear y borrar un evento | Ficha de `CalendarView` |
| Mover una tarjeta con ratón, dedo y teclado | Ficha de `Card` |
| Moderar un chat rápido | Ficha de `ChatBox` |
| Overlay de OBS, su layout y qué hacer si se corta la conexión | Se quita: vendrá con Scaena (Jotis, 2027-01-01) |

- Antes de borrar cada receta se compara con las normas y las fichas: lo que sea general y no esté en ninguna se enseña a Jotis, no se pierde en silencio.
- `/recipes/...` redirige a las normas de composición, y las que tienen código, a su ficha.
- Las instrucciones del MCP mandan leer las normas de composición antes de componer. El aviso de `.claude/hooks`, `AGT-013` y la regla de OpenSpec dejan de nombrar las recetas.

Descartado: dejarlas como ejemplos. Un agente copia lo que tiene delante, diga lo que diga el aviso de arriba.

## D4. Marca propia

`COL-009` y la excepción de `TYP-001` pasan de «una app hecha para un cliente» a «una app o una web con marca propia: la de un cliente, o una que no es una app de la suite». El cómo no cambia: `brandCss` y `@theme inline`. Las apps de la suite siguen en índigo.

## D5. La entrada

`STA-003` recomienda no animar por adorno, porque distrae y hace esperar. Si se hace, sus cuidados son estos: en una página que se visita una vez, una sola, al cargar, de 500 ms como mucho. El titular y la acción principal se ven desde el primer momento, porque esconderlos para que entren retrasa la lectura. Con movimiento reducido no hay entrada.

## D6. Los tamaños

- **`TYP-003`**: titular de una portada, entre `display-lg` y `display-xl`, un paso menos en el móvil. Es lo que pide el hueco que encontró el agente, y se comprueba con las portadas que ya existen. Puede salirse de la escala, más grande y con las líneas más juntas, si no se pisan las letras, cabe a 320 px y crece con el zoom. El resto de la página sigue en la escala. Lo pidió también el agente de la prueba a ciegas: 90 px de línea para una letra de 72 queda suelto.
- **`SectionHeader` `lg`**: título en Bricolage, `display-sm`, y descripción en `text-lg`. `divider` no cambia: su ficha enseña a apagarlo.

## D7. Manchas de marca

Una mancha es cada trozo que se ve aparte. Seis `FeaturedIcon` en `brand` son seis. Cuando un icono se repite, recomendamos `gray` o `modern`, y eso lo dicen la norma y su ficha.
