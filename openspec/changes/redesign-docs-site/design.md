# Design

## Context

Ver `proposal.md` para el porqué. Lo que condiciona el cómo:

- La portada (`apps/docs/src/pages/index.astro`) es Astro con islas de React. El JavaScript de `/` tiene un límite guardado en el repo y comprobado en CI.
- La maqueta aprobada está en el lienzo «Regula: opciones de portada» (opción A, en claro, oscuro y móvil). Su lógica es un bucle de pasos con temporizadores y estado; vale como referencia, no como código.
- Las normas viven en YAML (`apps/docs/src/content/standards/`). De ahí salen la web, `/standards.json`, el MCP y la guía del artefacto. Los IDs pueden cambiar porque Regula está en 0.x («IDs estables»).
- Stream es hoy una sección: `SECTIONS` en `lib/catalog.ts`, `docNav` en `nav.ts` y `section: "stream"` en cuatro grupos del catálogo.

## Goals / Non-Goals

**Goals:**

- Que la portada sea la de la maqueta, con más tarjetas, sin pasarse del límite de JavaScript más de lo imprescindible.
- Que Stream sea un tipo de componente más en la web, en las normas y en el MCP.
- Que la web pase un repaso de las normas de diseño, y que lo comprobable quede comprobado.
- Que un lienzo de Claude Design no tenga que dibujar iconos ni escribir tamaños a mano.

**Non-Goals:**

- Quitar secciones de la portada: la historia de las reglas y la comparación de temas se quedan.
- Rediseñar las páginas de componente, de normas o de iconos más allá de lo que pidan las normas.
- Un componente nuevo en `@jotis-me/react` para la portada: es de la web.
- Traducir comentarios y JSDoc.
- Cambiar las URLs: `/components/stream-alert/` sigue igual.

## Decisions

**D1. Las tarjetas se pintan en el servidor y una sola isla las mueve.** El HTML de las tarjetas sale en el build, quieto, y así se ve sin JavaScript y no hay salto al hidratar. Una isla de React (`HomeStage`) las hidrata con `client:idle` y lleva el bucle. Alternativa descartada: una isla por tarjeta, que multiplica el arranque y complica el puntero.

**D2. El bucle es una lista de pasos declarada.** Cada paso dice a qué tarjeta va el puntero, dónde cae dentro de ella y qué cambia en el estado. El puntero se coloca midiendo el elemento con `getBoundingClientRect`, no con coordenadas fijas como en la maqueta, para que aguante cualquier ancho. Se mueve con `transform` y una transición de CSS.

**D3. Dos disposiciones, un solo código.** Desde `xl` las tarjetas van en posiciones absolutas alrededor del titular; por debajo, en una columna bajo el buscador con cuatro tarjetas. La isla del escritorio se carga con `client:media` y la del móvil con la suya, para que cada una descargue solo sus componentes. El desenfoque y el enfoque al pasar el ratón son CSS (`filter`, `:hover`), sin JavaScript.

**D4. Qué tarjetas.** Las siete de la maqueta (`Toggle`, `Input`, `Slider`, `Checkbox`, `Tabs`, `ProgressBar`, `Button`) y al menos estas: `StreamAlert` y `StreamGoal` (del directo, en oscuro en los dos temas, como pide su norma), `AppIcon` con las apps de la suite, `Kbd` y `Badge` con estados de un gasto. Se evitan `Carousel`, `CalendarView`, `ColorPicker` y `StreamScene`, que el requisito de JavaScript excluye de la portada. Si alguna pieza pesa demasiado, se cambia por otra antes que subir el límite.

**D5. Movimiento reducido y accesibilidad.** Con `prefers-reduced-motion: reduce` el bucle no arranca y no hay transiciones. El contenedor de las tarjetas lleva `aria-hidden` e `inert`, así ni el teclado ni un lector entran en él. El campo de búsqueda de la portada sigue siendo el `Input` de solo lectura que abre la búsqueda global.

**D6. Stream pasa a ser grupos de Componentes.** Se quita la sección `stream` de `SECTIONS` y de `docNav`, y sus cuatro grupos pasan a `section: "components"` conservando su id y su orden, al final. Las etiquetas de esos grupos llevan «Directo» delante si chocan con otras («Alertas»). Los componentes siguen en oscuro en sus capturas.

**D7. Las normas `STM` pasan a `CMP-010` a `CMP-014`.** Se mueven tal cual al final de `components.yaml`, se borra `stream.yaml` y sus dibujos pasan al fichero de dibujos de componentes. Las citas (`STA-003`, la guía del artefacto, fichas, tests) se actualizan con una búsqueda de `STM-`. El cambio se anota en el historial del contrato del MCP. Alternativa descartada: dejar alias de los IDs viejos; en 0.x no compensa.

**D8. La comprobación de diseño es una búsqueda.** Se añade a `check:dev` una regla que busca en `apps/docs/src` tamaños de texto entre corchetes y colores en hexadecimal dentro de clases, y en `packages/react/src` iconos de línea con `size` mayor de 24. Sin analizador: expresiones regulares sobre los ficheros, con una lista corta de excepciones con motivo. `shortcut:` no ve tamaños que lleguen por una variable; basta mientras nadie los pase así.

**D9. Iconos y variables en el artefacto.** La entrada del bundle importa el conjunto entero de `@untitledui/icons` y lo expone en `window.Jotis.icons`. Medido: el bundle pasa de 1,75 a unos 2,43 MB, lejos del límite de 6 MB. Alternativa descartada: solo los 120 que ya usa el sistema, que pide más código y no deja usar un icono nuevo. Para las variables, la hoja del artefacto importa los estilos con `theme(static)`, que declara todas las variables del tema (de 389 a 687, unos 17 KB más). Alternativa descartada: hacerlo en el tema del paquete, que cargaría esos 17 KB a todas las apps.

**D10. Los hallazgos de la auditoría entran solo confirmados.** Cada uno lleva su caso y su test. Lo dudoso se anota en la PR y no se toca.

## Risks / Trade-offs

- [El JavaScript de `/` crece con doce componentes] → medir tras D1 a D4; subir el límite es un cambio explícito del fichero, con la cifra en la PR.
- [El bucle gasta batería o molesta] → se para cuando la pestaña no está visible y cuando la portada sale de la vista, y no arranca con movimiento reducido.
- [Capturas aprobadas de la portada con movimiento, inestables] → los e2e de captura corren con movimiento reducido, que deja la portada quieta.
- [Quien cite `STM-00x` deja de encontrarla] → está en el historial del contrato y en el changelog; hoy solo Regula las cita.
- [El cambio es grande para una PR] → commits atómicos por grupo de tareas, y cada grupo deja sus tests en verde.
- [Mover normas cambia las cifras por área en textos y tests] → las cifras salen del build; los tests que las fijan se actualizan en la misma tarea.

## Migration Plan

Una PR a `main`. Al fusionar: la web se despliega sola; npm publica por la PR de versión (hay changeset de `@jotis-me/react`); el artefacto «Jotis.me» se regenera y se actualiza a mano con permiso. Vuelta atrás: revertir la PR; las normas vuelven a sus IDs.
