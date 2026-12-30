# Diseño

## D1. El texto de las normas nuevas

Aprobado por Jotis el 2026-12-30 en lo que dicen. Van en `composition.yaml` porque `get_guide` da esa área entera con cada receta. Como las demás, no nombran componentes y llevan dos dibujos, uno de sí y otro de no.

| ID | Título | Enunciado | Nivel |
| --- | --- | --- | --- |
| `CPS-012` | Cuando una pantalla se use a diario, apriétala; cuando se visite una vez, dale aire | Se decide para la pantalla entera, no pieza a pieza, y los espacios salen de la escala (LAY-001). | should |
| `CPS-013` | Cuando alguien entre en un detalle y vuelva, que lo encuentre como lo dejó | Se conservan los filtros, la página y la posición, y siempre se ve en qué parte de la app se está. Lo marcado no se conserva: nadie debe actuar sobre algo que ya no ve. | should |
| `CPS-014` | Cuando alguien haya escrito algo, que no lo pierda sin decidirlo | Ni porque falle al guardar ni por cerrar sin querer. Si no hay cambios, no se pregunta. | must |
| `CPS-015` | Cuando algo se borre, que se pueda deshacer; si no se puede, pregunta antes | La pregunta nombra lo que se borra. | must |

El área es hoy toda `should`. Las dos últimas van en `must` porque lo que evitan es perder datos, y eso no depende del gusto. **Es una propuesta: el nivel no estaba hablado.**

## D2. Lo que se añade a las que ya existen

- **`STA-002`:** un botón de enviar no se deshabilita porque falte algo: se pulsa y dice qué falta. Si algo tiene que estar deshabilitado, el motivo se lee al lado.
- **`TYP-003`:** el nivel de un encabezado dice el orden de la página, no el tamaño. El `h1` puede ser discreto si lo que manda es un dato.
- **`ACC-002`:** lo que se arrastra se puede mover también sin arrastrar. Si desaparece lo que tenía el foco, el foco pasa a lo siguiente o al título.

## D3. Qué sale y qué se queda en cada receta

«Un orden de partida» sale de las diez. Esto es lo que se salva de cada lista:

| Receta | Se queda | Pasa a ser un enlace |
| --- | --- | --- |
| Portada de producto | Lo que frena: precio, privacidad, dónde funciona | |
| Negocio local | Cómo llegar y la accesibilidad, en lo que hay que pedir | |
| Carta | Las notas de alérgenos, impuestos y suplementos | |
| Precios | Para quién es cada plan y qué cambia respecto al anterior; las dudas de dinero; qué hacer con un solo precio | |
| Panel | Los grupos se distinguen de un vistazo | |
| Lista de gestión | Las acciones de varias filas, cuándo se vacía lo elegido y cómo filtrar | «Borrar», a `CPS-015` y `ACC-002` |
| Formulario | Lo opcional se dice; dónde va según su tamaño | Que falle al guardar, a `CPS-014`; el botón deshabilitado, a `STA-002` |
| Tablero | Qué lleva una tarjeta | El porqué de mover sin arrastrar y del foco, a `ACC-002`; el cómo y el código se quedan |
| Calendario | Qué pasa al pulsar un día | «Borrar», a `CPS-015`. Se queda que preguntar depende de si avisa a otras personas |
| Directo | El botón de terminar, lejos de los demás y con una pregunta antes | |

- La frase de entrada de las recetas deja de hablar de cambiar el orden.
- Las explicaciones de cómo hacerlo con Regula («Deshacer» en un aviso que dura 10 segundos, `beforeunload`, el foco con `ref`) se quedan: una norma no nombra componentes, y un agente no lo adivina.

## Riesgos

- **Sin el orden, un agente puede colocar peor las cosas.** Quedan «A qué viene quien entra», «Qué se ve primero» y las normas `CPS-001` y `CPS-002`. Se mira en la próxima app de prueba, sin repetirla hasta que salga perfecta.
- **El buscador podría dejar de encontrar una receta** al perder texto. Las búsquedas de la spec («deshacer borrar», «cambios sin guardar», «arrastrar») ya tienen test y tienen que seguir pasando.
