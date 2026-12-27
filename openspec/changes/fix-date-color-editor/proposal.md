# Lo que falla en fechas, colores y editor

## Why

El repaso de `DatePicker`, `ColorPicker`, `ColorPickerDropdown` y `TextEditor` en el navegador ha encontrado 18 fallos y una mejora de teclado. Uno es de seguridad: el editor admite enlaces que ejecutan código. Otros pierden datos o dejan el componente inservible en un móvil.

## What Changes

**`DatePicker`**

- El panel cabe en una pantalla de 320 px, también con atajos o con horas.
- Vaciar el formulario devuelve la fecha inicial y quita el error.
- Con `range` valen `label`, `labelAside`, `hint`, `error`, `required` y `disabled`. Hoy se ignoran sin avisar.
- Un rango elegido se puede quitar, con un botón «Quitar» en el panel.
- Una fecha del panel fuera de `min` o `max` dice por qué no se puede aplicar, también si viene de un atajo.

**`ColorPicker` y `ColorPickerDropdown`**

- Los colores cortos (`#fff`) valen. Hoy se convierten en el índigo de la marca.
- La app se entera de la forma del degradado (lineal o radial) y del relleno de la imagen, y puede poner la forma inicial.
- Cambiar de pestaña no pierde la imagen, sus ajustes ni la forma del degradado.
- Solo se admiten imágenes, y la que hay se puede quitar.
- «Restablecer» vuelve al color inicial, además de avisar.
- En oscuro, `swatch` se lee sobre un color claro.
- Enter en un campo del color no envía el formulario.
- El disparador `select` y el panel no se salen de una columna o una pantalla estrechas.

**`TextEditor`**

- Solo admite enlaces e imágenes con direcciones seguras, y añade `https://` cuando falta.
- Al pegar se queda con el formato que el editor ofrece y deja fuera la letra, el tamaño y los colores de origen.
- Desactivado, también se desactivan los selectores de letra y tamaño.
- Al borrar todo, vuelve el texto de ayuda.
- Pulsar la etiqueta lleva al texto.
- Al pasarse de `maxLength` dice cuántos caracteres sobran. Sigue sin cortar el texto.
- La barra es una sola parada de tabulación, y dentro se va con las flechas. Hoy son ocho paradas o más.

## Capabilities

### Modified Capabilities

- `component-library`: los cuatro componentes.

## Impact

- `@jotis-me/react`: changeset `minor`, porque hay props y textos nuevos. Quien use `DatePicker` con `range` y ya pasara `label`, `error` o `disabled` verá que ahora hacen algo.
- `apps/docs`: fichas, ejemplos y tests en los tres navegadores. Cambian las capturas de los componentes que cambian de aspecto.

## Fuera de este cambio

- Poner la fecha o el color desde la app (`control-date-and-color`).
- El panel para poner enlaces (`editor-link-panel`).
- Limpiar `defaultValue`: sigue siendo cosa de la app, como dice su ficha.
- Un color de texto elegido a mano que no se lee en el otro tema.
