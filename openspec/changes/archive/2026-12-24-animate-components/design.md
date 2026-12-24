# Design

## Context

- Maqueta aprobada el 2026-12-24: <https://claude.ai/artifact/Fy7CgsdXjGe73GC2AY44Y1>. Tras probarla se corrigieron tres saltos al final de una transición; sus causas están en las decisiones D4, D5 y D7.
- `Button`, `Checkbox`, `Radio`, `ProgressBar`, `ProgressCircle` y `MetricCard` no son componentes de cliente. Tienen que seguir así.
- `Modal` y `Slideout` devuelven `null` con `open={false}`, y `Layer` pasa siempre `isOpen`: por eso no hay salida.
- `react-aria-components` 1.23 trae `SelectionIndicator` y `SharedElement`, que parten de la posición que se ve en ese momento, y `data-entering` y `data-exiting` en `ModalOverlay` y `Popover`.
- Leído en su código: `useModalOverlay` libera el desplazamiento y el resto de la página cuando `isOpen` pasa a `false`, no al desmontar. La vuelta del foco sí puede esperar al desmontaje; la tarea 4.1 lo comprueba.
- `ToastProvider` quita el aviso de la lista en el acto, y separa los avisos con `gap-3`.

## Goals / Non-Goals

**Goals:**

- El movimiento de la maqueta en los componentes reales, en todos sus tamaños y variantes.
- Que ninguna animación retrase una acción, pierda un clic o salte al terminar.
- Mismas duraciones y curva en todos.

**Non-Goals:**

- Una prop para cambiar o quitar la animación. Se respeta el ajuste del sistema.
- Animar los resultados de `CommandMenu` mientras se escribe: la lista cambia con cada tecla y tiene que ser inmediata.
- La familia Stream, que tiene su propio movimiento, y las gráficas, que ya lo tienen.
- Las vistas previas `contained` de `Modal` y `Slideout`, y los menús abiertos de inicio: siguen siendo inmediatos.

## Decisions

### D1. Una sola receta

Un archivo interno con las clases comunes y sin tokens públicos nuevos: 100 ms al pulsar, 200 ms al elegir, 260 ms al entrar o cambiar un dato y 160 ms al salir, con `cubic-bezier(.2,.7,.2,1)`, la curva que ya usa `Slideout`. Los paneles flotantes entran y salen en 160 ms. Todo lleva su variante sin movimiento. La hoja inferior de `Slideout` pasa de 250 a 260 ms.

Se descartó publicarlos como tokens: nadie los ha pedido, y `STA-003` prohíbe animar fuera de los componentes.

### D2. Hundirse sin perder clics

`Button` escala al 97 % con `:active`, solo CSS. En la maqueta, al encoger, Firefox perdía los clics hechos en el borde y Chromium alguno. Mientras está pulsado, un pseudoelemento amplía la zona. Se mide en porcentaje y no en píxeles, porque lo que encoge crece con el ancho.

Los botones con aspecto de enlace, los desactivados y los que están cargando no se hunden. En un botón a todo el ancho de un móvil, el 3 % son unos 5 px por lado: se revisa en la vista previa y, si se nota demasiado, baja al 98 % para todos.

### D3. Hueco para el indicador de carga

El hueco existe siempre que la app pasa `loading`, aunque valga `false`, y mide cero hasta que hace falta. Así se anima al abrir y al cerrar sin JavaScript. Sin `loading`, el HTML del botón es el de ahora. Con `iconLeading`, el indicador ocupa el sitio del icono, como ahora.

### D4. `Toggle` como un solo movimiento

Ancho, margen y posición del tirador comparten duración y curva. El estirado usa `data-pressed` de React Aria y no `:active`: en un móvil, `:active` dura más que el toque, y el tirador encogía después de llegar.

### D5. La marca se dibuja y se funde

Al marcar, el check se dibuja con `stroke-dashoffset`. Al desmarcar se funde entero, a la vez que el fondo: si se borra trazo a trazo, la punta redonda deja un punto que desaparece de golpe. El punto de los radios crece y se funde. `RadioGroup` y `MultiSelect` ocultan ahora la marca con `display: none`; pasan a opacidad, sin mover la línea base.

### D6. Un indicador propio

`Tabs` y `ButtonGroup` comparten una pieza interna que, al elegir, desliza la marca desde donde se veía con `element.animate`. Es interrumpible y no escucha cambios de tamaño: al terminar, está colocada dentro de su opción. Se descartaron `SelectionIndicator` y `SharedElement` de React Aria: llaman a `getAnimations`, que no existe en jsdom, y romperían los tests de las apps.

En las `Tabs` con enlaces, todos llevan su marca y el CSS enseña la del que tiene `aria-current`. Así la marca sigue también a un script que mueve ese atributo en una página estática, como el índice de las normas.

### D7. Abrir y cerrar

- **`Modal` y `Slideout`:** `Layer` recibe `open` y React Aria retiene la capa hasta que acaba la salida. El fondo y el panel comparten duración, porque React Aria mira la animación del fondo y no la de sus hijos. Durante la salida, la capa no recibe el puntero.
- **Contenido al salir:** se conserva el último contenido que se vio abierto. Si no, `open={!!gasto} title={gasto?.nombre}` se vería vacío mientras se va.
- **El foco al cerrar:** medido, React Aria lo devuelve al desmontar la capa, cuando acaba la salida. El desplazamiento y los clics vuelven al empezar. Las capas y los paneles devuelven el foco ellos mismos en cuanto empieza la salida. En Safari, un botón pulsado con el ratón no tiene el foco: ahí se suelta. `contained` no se anima.
- **Paneles flotantes:** se desplazan 4 px desde su botón mientras aparecen, sin cambiar de tamaño. La propuesta los hacía crecer del 96 al 100 %. Al aplicarla, una lista larga con la opción elegida lejos se cerraba sola: React Aria mide las opciones para dejarla a la vista, con el panel encogido la cuenta no cuadraba y desplazaba la página, que cierra la lista.
- **`Accordion`:** el alto va con `grid-template-rows` de `0fr` a `1fr`. El margen va dentro de lo que se pliega: fuera, quedaría un resto que desaparece de golpe. Cerrado lleva `inert`, que lo saca del foco y del lector desde que empieza a cerrarse, y `aria-hidden`, para los tests en jsdom, que no entiende `inert`.
- **`Disclosure` y submenús nativos de `SidebarNav`:** siguen siendo `<details>` sin JavaScript. Se pliegan como `Accordion`, con `@starting-style` al abrir y `::details-content` con `content-visibility` en `allow-discrete` al cerrar. Probado el 2026-12-24 en Chromium 161, Firefox 162 y WebKit 27. Un navegador sin `::details-content` los cierra de golpe, como ahora. Los submenús con botón, y los de `MarketingNav` en móvil, usan lo mismo que `Accordion`.
- **`CommandMenu`:** entra y sale en 160 ms con el fondo. El foco está en el buscador desde el primer momento, así que se puede escribir sin esperar.
- **`Tooltip`:** se funde en 100 ms, sin desplazarse, después de la espera de 300 ms que ya tiene. Al pasar de un disparador a otro con uno ya abierto, el cambio es inmediato.
- **`ToastProvider`:** el aviso pasa a «saliendo», se pliega con su separación dentro y se quita cuando acaban sus animaciones, no con un temporizador. Los que están saliendo no cuentan para el máximo de cinco. Una `Notification` suelta no anima su salida, porque la monta y la desmonta la app.

### D8. Datos

La barra y el arco usan una transición de CSS, así que siguen siendo de servidor. El número usa `useTween`, el mismo de las gráficas, en una pieza de cliente pequeña.

`AnimatedNumber` recibe `value` y el mismo `format` que las gráficas (función u opciones de `Intl.NumberFormat`). Se usa como valor: `<MetricCard value={<AnimatedNumber value={1284.5} format={...} />} />`. Se descartó animar cualquier `value` de `MetricCard`: es un nodo libre, y sacar el número de un texto ya formateado falla con idiomas y unidades.

Mientras se mueve, lo que se ve queda oculto para los lectores y el valor final va aparte. Al parar, solo hay un texto.

### D9. Cómo se comprueba

Un e2e registra la posición, el tamaño y la opacidad de cada elemento en cada fotograma. Falla si el último tramo se mueve más de lo que corresponde a su curva o si algo cambia después de terminar. Recorre todos los tamaños y variantes, con ratón y con toque, en Chromium, Firefox y WebKit. Las capturas aprobadas se toman sin movimiento, para que no dependan del momento.

## Risks / Trade-offs

- **Tests de las apps que esperan un cierre inmediato** → Está en el changeset, con cómo esperar.
- **Foco que vuelve tarde** al cerrar un `Modal` → La tarea 4.1 lo mide primero. Si espera a la salida, se devuelve al empezar a cerrar.
- **Peso:** `ButtonGroup`, `ProgressBar` y `ProgressCircle` son los que más pueden crecer → Se mide cada uno, y un límite solo sube con su motivo en la PR.
- **Listas largas:** plegar con `grid-template-rows` recalcula la página en cada fotograma → Se mide un `Accordion` con contenido largo; no debe bajar de 50 fotogramas por segundo.
- **Móvil real y lector de pantalla:** los tests no los sustituyen → Quedan en la revisión de la vista previa, antes de fusionar.

## Migration Plan

Una versión `minor`. No hay que cambiar código. Para ver la salida de un `Modal` montado con `{open && ...}`, se pasa a `open={open}`.
