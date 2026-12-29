# Capas que caben en la pantalla

## Why

En el repaso del grupo Capas han salido fallos con contenido largo. El peor: un `Modal` más alto que la ventana se corta por arriba y por abajo, y no se llega ni a la X ni a los botones. Pasa también en el ordenador. En el móvil, además, los botones de `Modal` y `Slideout` se salen si sus textos son algo largos, y tocar un `HelpIcon` no enseña nada.

## What Changes

- `Modal`: nunca es más alto que la ventana. La cabecera y los botones se quedan fijos y se desplaza el contenido, como en `Slideout`.
- `Modal` y `Slideout`: si los botones no caben en una fila, van uno encima de otro, con el principal arriba. Vale también para lo que va a la izquierda del pie.
- `Modal`: un título largo no se mete debajo de la X.
- `HoverCard`: si es más alta que el hueco que tiene, se desplaza por dentro, como `Popover`.
- `Tooltip`: nunca es más ancho que la ventana.
- `HelpIcon`: al tocarlo se abre su ayuda. Se cierra al tocar otra vez o fuera.

## Capabilities

### Modified Capabilities

- `component-library`: `Modal`, `Slideout`, `HoverCard`, `Tooltip` y `HelpIcon`.

## Impact

- `@jotis-me/react`: changeset `minor`, por `HelpIcon`. No cambia ninguna prop.
- Lo que hoy cabe se ve igual.
- `apps/docs`: fichas y tests de navegador.

## Fuera de este cambio

- Que cualquier `Tooltip` se abra al tocar: su botón ya hace otra cosa, y abrirlo a la vez estorba.
- `Popover`, `CopyTooltip` y `Spotlight`: en el código no se ha visto nada que cambiar.
