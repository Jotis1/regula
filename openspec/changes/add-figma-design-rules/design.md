# Design

## Context

El `.fig` es `Jotis-me.fig`, exportado el 2026-12-22. La primera extracción se dejó los textos cambiados dentro de instancias, entre ellos una guía entera de iconos. Se repitió leyendo el lienzo descomprimido: 6.507 textos distintos. Se han revisado los que faltaban, además de los ya extraídos.

## Goals / Non-Goals

**Goals:** que no haga falta volver al Figma para saber cómo se diseña. Que cada recomendación tenga un destino escrito.

**Non-Goals:** copiar textos del Figma, cuya licencia no deja redistribuirlos. Rehacer lo que ya cubrió `complete-figma-coverage` (tipos, medidas y variantes de los componentes).

## Decisions

- **D1. Es norma lo que vale para varias pantallas o componentes.** Lo propio de uno sigue en su ficha, que el MCP devuelve con `get_component`.
- **D2. Si el Figma y Regula se contradicen, gana Regula.** Decidido por el usuario el 2026-12-22.
- **D3. Los 16 px los pone el componente, no quien lo usa.** Se añade `pointer-coarse:text-md` donde hoy hay `text-sm`. Alternativa descartada: pedir `md` o `lg` en móvil, que obliga a elegir el tamaño según la pantalla y no arregla los campos sin `size`. La altura no cambia.
- **D4. `ACC-009` obliga a quien haga un campo propio.** Con los de Regula ya se cumple.
- **D5. Un icono de línea suelto no pasa de 24 px.** El Figma admite hasta 32, pero `ICN-002` ya fija 24 como el mayor.

## Las normas

| Norma | Nivel | Qué dice |
| --- | --- | --- |
| `CMP-004` El rojo, solo si borrar es la acción principal | DEBE | El botón que confirma un borrado lleva `destructive`. Si borrar es una opción más de la vista, es un `secondary` normal; en un menú, va al final con `danger` |
| `CMP-005` Un vacío dice por qué y qué hacer ahora | DEBE | Una búsqueda sin resultados repite lo buscado y ofrece limpiarla. Una lista sin estrenar explica qué habrá y ofrece crear lo primero. Un fallo de carga no se presenta como un vacío: lo dice y ofrece reintentar |
| `CMP-006` La carga se elige por lo que se sabe de ella | DEBE | Si se conoce la forma, `Skeleton`. Si la espera es corta y sin forma, `Spinner`. Si es larga y se puede medir, `ProgressBar` |
| `CMP-007` Cada aviso, en su sitio | DEBE | El resultado de una acción, `Notification`, abajo a la derecha. Lo que hay que leer antes de seguir, `Alert` en la página. Lo que afecta a toda la app, `Banner` |
| `CMP-008` Cada elección, con su control | DEBERÍA | Una opción de varias, `RadioGroup` o `Select`. Varias, `Checkbox` o `MultiSelect`. Encender o apagar con efecto inmediato, `Toggle`; si hay que guardar, `Checkbox` |
| `CMP-009` Un modal, solo si merece interrumpir | DEBERÍA | `Modal` para una decisión o una tarea corta. Para contenido largo sin perder la página, `Slideout`. Para lo demás, una página o el propio sitio |
| `ICN-004` Un icono acompaña al texto | DEBERÍA | Va solo si se reconoce sin pensar (buscar, borrar, editar, cerrar) o si falta sitio, y entonces lleva su nombre en un tooltip. Una navegación no se queda solo en iconos si hay sitio para el texto |
| `ICN-005` Cada acción, con su icono de siempre | DEBE | Se usa el dibujo que la gente ya conoce (papelera, lupa, engranaje), y el mismo para la misma acción en toda la suite |
| `ICN-006` Un icono de línea no pasa de 24 px | DEBE | Para darle más presencia va dentro de `FeaturedIcon`, sin agrandar el trazo |
| `ACC-009` En pantallas táctiles se escribe a 16 px o más | DEBE | Vale para `input`, `textarea`, `select` y texto editable. Con menos, iOS hace zoom al enfocar |

## Repaso del archivo

### Ya estaba en Regula

| Recomendación | Dónde |
| --- | --- |
| Tokens por función, sin valores sueltos; primitivos solo como base; gris de base y marca para lo interactivo | `COL-001`, `COL-002` |
| Qué color de texto, borde, fondo e icono va en cada sitio | `COL-003` a `COL-006` y el uso de cada token |
| Contraste de 4,5:1 en los dos temas | `ACC-005` |
| Estilos de texto y de titular, interletrado de los titulares | `TYP-001`, `TYP-003` |
| Párrafos de 720 px como máximo | `TYP-004` |
| Escala de espacios, radios y anchos; alineación con un contenedor común | `LAY-001` a `LAY-004` |
| Sombras, relieve sutil, desenfoque y anillo de foco | `STA-001`, `STA-004`, `STA-005` |
| Una sola librería de iconos, con el mismo trazo | `ICN-001`, `ICN-003` |
| Fondos sutiles y adornos a mano | `BKG-001`, `BKG-002` |
| Una acción principal; un botón con forma de botón | `CMP-001`, `LAY-004` y la ficha de `Button` |
| Tablas mínimas, primera columna principal | `CMP-002` |
| Un banner a la vez | `CMP-003` |
| Acciones de la tabla a la vista | ficha de `Table` |
| Códigos partidos en grupos, subida arrastrando o con clic, compensación óptica del icono en el botón | lo hace el componente |
| Cuándo usar pasos, pestañas, grupos de botones, menús, migas, medidores y navegación superior o lateral | ficha de cada componente |

### Gana Regula

| Figma | Regula |
| --- | --- |
| Todo múltiplo de 4 | La escala tiene 2 y 6 |
| Interlineado de texto de 1,5 a 2 y de titular de 1 a 1,25 | `text-sm` está en 1,43; `display-xs` y `display-sm` pasan de 1,25 |
| Una familia, dos como mucho | Tres, contando la del código (`TYP-001`) |
| Un radio puede encender y apagar | Para eso está `Toggle` (`CMP-008`) |
| Capturas dentro de las maquetas | Componentes reales (`BKG-003`) |
| Degradados para destacar | Neutro primero (`COL-002`) |
| Avisos arriba, abajo o en las esquinas | Abajo a la derecha (`CMP-007`) |

### Fuera

| Tema | Motivo |
| --- | --- |
| Cabeceras de marketing, precios, testimonios, métricas, boletín, blog, contacto, equipo, empleo y pie | La suite no tiene páginas de marketing. Los componentes existen y sus fichas dicen cómo usarlos |
| Entrar, registrarse y recuperar la contraseña sin distracciones | Decidido por el usuario: cuando haya una pantalla así |
| Tamaño óptico de una fila de logos | Solo sirve en marketing |
| Elegir tipografía, paleta o librería de iconos | Ya están elegidas |
| Variables, estilos, capas, Auto Layout, memoria y publicación | Son de la herramienta, que se deja de usar |
| Gris sólido o transparente en oscuro, tokens por componente | Decisiones del paquete de tokens, ya tomadas |

## Risks / Trade-offs

- [El texto a 16 px no cabe en un campo estrecho, como el de saltar de página] → se mira cada campo en táctil a 360 px antes de darlo por hecho.
- [Un `className` propio puede volver a bajar el tamaño] → `ACC-009` lo prohíbe y se ve en revisión.
- [Lo que el Figma enseña solo con un dibujo no sale al buscar textos] → las medidas y variantes ya las repasó `complete-figma-coverage`. Los comentarios de Figma no viajan en un `.fig` y no se han visto.
