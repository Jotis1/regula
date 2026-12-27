# Etiquetas y personas que caben

## Why

En el repaso del grupo Etiquetas e identidad han salido fallos con datos reales. Una foto que no carga deja el icono de imagen rota del navegador, aunque la app haya pasado las iniciales. La X de una etiqueta mide 16 px, poco para un dedo, y al quitarla con el teclado se pierde el foco. Con textos largos, siete componentes se salen de un móvil de 320 px.

## What Changes

- `Avatar` y `AvatarProfilePhoto`: si la foto no carga, salen las iniciales o el icono de persona.
- `Badge` y `Tag`: la X se puede tocar en 24 px. Se ve igual.
- `Badge` y `Tag`: al quitar una etiqueta con el teclado, el foco pasa a la de al lado.
- `Badge`, `Tag` y el badge de `BadgeGroup`: un texto que no cabe se corta con puntos suspensivos, con la X a la vista.
- `AvatarLabel`, `CheckItem` y `Highlight`: una palabra más larga que la caja se parte.
- `RatingBadge`: un texto largo pasa de línea entre los laureles.
- `AvatarGroup`: `max` enseña los primeros y un «+N» con los que faltan.
- `Avatar`: como mucho dos iniciales. «+N» se escribe entero.
- `Avatar`: el contador «99+» cabe en su insignia, y con 0 no hay insignia.
- `Rating`: un valor que no es un número cuenta como 0.

También entra un fallo que la persona dueña del repo vio en su móvil con Firefox y pidió meter aquí: `Spotlight` se ve entero un instante antes de dibujarse. `ToastProvider` y `ChatBox` abren su hueco con la misma técnica y tienen el mismo fallo.

- `Spotlight`, `ToastProvider` y `ChatBox`: en Firefox entran sin un destello previo.

## Capabilities

### Modified Capabilities

- `component-library`: `Avatar`, `AvatarProfilePhoto`, `AvatarLabel`, `AvatarGroup`, `Badge`, `BadgeGroup`, `Tag`, `CheckItem`, `Highlight`, `Rating`, `RatingBadge`, `Spotlight`, `ToastProvider` y `ChatBox`.

## Impact

- `@jotis-me/react`: changeset `minor`, por `max`. No se quita ninguna prop.
- Cambia lo que se ve en dos casos: `badge="count"` con 0 deja de pintar un «0», y las iniciales de más de dos letras se cortan.
- `apps/docs`: fichas, el ejemplo de `AvatarGroup` y tests de navegador.

## Fuera de este cambio

- `FeaturedIcon`, `IconTile`, `AppIcon`, `CheckIcon`, `Kbd` y `TokenSwatch`: no se ha visto nada que cambiar.
- Una lista con las personas que hay detrás de «+N»: la pone la app si la necesita.
- Un tooltip con el texto cortado de una etiqueta.
