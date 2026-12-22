# Design

## Context

Las tres piezas nuevas se apoyan en lo que ya existe: `Notification` (cierre automático con pausa), `useCopy` y `CopyTooltip` (copia y burbuja), y los tokens `container-*`. Ninguna trae lógica nueva difícil. El riesgo está en la cola de avisos.

## Decisions

### D1. Cola de avisos: estado en el proveedor, sin librería

`ToastProvider` guarda una lista `{ id, props }[]` en `useState`. `show` añade un aviso al final y, si pasan de 5, quita el primero (`MAX_TOASTS`). Devuelve un id de `useId` más un contador.

Cada aviso se pinta como `<Notification {...props} onClose={() => { props.onClose?.(); dismiss(id) }} />`. Así se conservan el cierre a los 6 s, la pausa al pasar el ratón y `autoClose`, y no se reescribe nada.

La región es un `<section aria-label={labels.region}>`, con «Avisos» por defecto. Va en `fixed bottom-4 right-4 z-50 flex flex-col gap-3`, y en móvil ocupa el ancho menos 16 px. Los avisos ya anuncian su contenido.

El contexto se separa en dos: uno con `show` y `dismiss`, que no cambia, y la lista, que no sale del proveedor. Así `useToast` no repinta a quien lo usa cuando llega un aviso.

No se añade dependencia (Sonner y otras): es un `useState` y un `map`.

### D2. `CopyValue`

Un `<span>` en línea con el valor (`children ?? value`), seguido de `ButtonUtility` con `Copy01`. El valor lleva `break-all` para que un IBAN no se salga.

Al pulsar el botón se llama a `copy(value, event.currentTarget)`. Si sale bien, el icono pasa a `Check` durante 1500 ms, lo mismo que dura `CopyTooltip`. Si falla, no se hace nada más: `useCopy` ya avisa del fallo por `CopyTooltip`.

Los textos van en `labels: { copy }`, como `CopyTooltip`, para que los catálogos de `LOC-003` los cojan igual.

### D3. `Container`

`cx("mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding-mobile) lg:px-(--container-padding-desktop)", className)`. `as` admite `div`, `main`, `section`, `header`, `footer` y `article`. El resto de props van al elemento.

`lg` (1024 px) es el corte de la web: `Base.astro` pasa de `px-4` a `lg:px-8`, y `MarketingNav` cambia a escritorio en 1024. Es una media query y no una de contenedor, porque `Container` es la caja de la página.

### D4. `triggerLabel`

Se pasa como `aria-label` del disparador por defecto, en todas sus formas: botón, enlace y las `account-*`. Con `trigger` propio no se usa, porque ese elemento ya trae su nombre.

React Aria nombra el menú con `aria-labelledby` hacia el disparador, y eso pesa más que su `aria-label`. Por eso el menú abierto también se anuncia como «Acciones de Ana García», que es lo que se quiere en una tabla: dice de qué fila es. Quien no pase la prop no nota nada.

### D5. Tabla con muchas columnas: solo la ficha

La celda `text` ya acepta `{ title, subtitle }`. La ficha gana la sección «Muchas columnas»: juntar dos datos (nombre y correo, importe y fecha) en una columna, con el ejemplo de código. No hace falta código nuevo.

### D6. Fichas, catálogo y capturas

Cada componente nuevo entra como entraron `CopyTooltip` y los demás:
- su `.md` en `content/components`;
- su sitio en el grupo que le toque de `catalog.ts`: `ToastProvider` con los avisos, `CopyValue` con las acciones y `Container` con la estructura de página;
- su ejemplo visual y su miniatura;
- sus capturas clara y oscura.

El ejemplo visual de `ToastProvider` añade avisos al montarse, y la región se pinta dentro del marco del ejemplo con `className`, sin `fixed`.

## Risks / Trade-offs

- **Dos proveedores anidados:** cada uno tiene su región, y `useToast` usa el más cercano. La ficha dice que va uno, en la raíz.
- **SSR:** la región está vacía en el servidor y solo se llena con `show`, que se llama en el cliente. No hay diferencias de hidratación.
