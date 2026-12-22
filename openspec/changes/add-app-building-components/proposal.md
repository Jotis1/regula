# Proposal

## Why

Al construir una app Next.js con Regula (issue #81), cuatro piezas se montaron a mano porque el sistema no las daba, y cada app las repetirá:
- **Cola de toasts:** existe `Notification`, pero cada app escribe su `ToastProvider`, su cola y su región fija.
- **Valor copiable:** existen `useCopy` y `CopyTooltip`, pero un IBAN o un concepto con su botón de copiar se monta a mano.
- **Contenedor de página:** el padding de 16 y 32 px solo está en los fundamentos. La app usó 24 hasta que lo detectó una revisión.
- **Nombre del disparador de `Dropdown`:** `aria-label` nombra el menú, no el botón. Para que cada fila de una tabla diga «Acciones de X», hubo que pasar un `trigger` propio.

Un quinto punto, la tabla con muchas columnas, ya tiene solución en el paquete: la celda de texto admite `{ title, subtitle }`. Lo que falta es que la ficha lo cuente.

## What Changes

- **`ToastProvider` y `useToast` (nuevos):**
  - el proveedor pinta una región fija con las `Notification` apiladas;
  - `useToast()` devuelve `show(props)`, que añade un aviso y devuelve su id, y `dismiss(id)`;
  - cada aviso se cierra solo como hasta ahora, o con su botón;
  - como mucho hay 5 a la vez: al llegar el sexto, sale el más antiguo.
- **`CopyValue` (nuevo):** muestra un valor y, al lado, un botón solo icono que lo copia con `useCopy`. El icono pasa a un check durante un momento y, si hay un `CopyTooltip` montado, sale su «Copiado». Los textos se pueden cambiar con `labels`.
- **`Container` (nuevo):** ocupa todo el ancho hasta `container-max-width-desktop` (1280), centrado, con `container-padding-mobile` (16) y, desde `lg` (1024 px), `container-padding-desktop` (32). Con `as` se elige la etiqueta.
- **`Dropdown`:** prop nueva `triggerLabel`, el nombre accesible del disparador por defecto. Es compatible con lo que ya existe.
- **Ficha de `Table`:** sección «Muchas columnas», con el patrón de texto secundario bajo el principal.
- **Fuera de alcance:**
  - un `Card` contenedor: el borde cortado de `CardHeader` ya se resolvió en la #82;
  - la posición configurable de los toasts: siempre van abajo a la derecha, como dice `Notification`.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `component-library`: tres componentes nuevos (`ToastProvider`, `CopyValue` y `Container`), la prop `triggerLabel` de `Dropdown` y el patrón de muchas columnas de `Table`.

## Impact

- **`@jotis-me/react`:**
  - componentes nuevos, exportados con sus tipos;
  - `useToast` exportado;
  - textos por defecto en `internal/strings.ts`;
  - changeset minor.
- **Web:** fichas nuevas (`toast-provider`, `copy-value` y `container`), sus ejemplos visuales y capturas aprobadas, la entrada en el catálogo y la sección de `Table`. El MCP los sirve solo, porque sale del catálogo, y el contrato no cambia.
- **Rupturas:** ninguna. Todo son añadidos.
