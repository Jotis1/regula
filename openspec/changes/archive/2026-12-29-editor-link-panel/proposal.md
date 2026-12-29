# Un panel para los enlaces del editor

## Why

Al poner un enlace o una imagen, `TextEditor` abre la ventana del navegador (`window.prompt`). No tiene el aspecto de Regula, no puede decir qué está mal en una dirección y no deja cambiar ni quitar un enlace que ya existe. Una imagen se queda sin texto alternativo.

## What Changes

- **Enlace**: el botón abre un panel junto a él, con la dirección y, si no hay nada seleccionado, el texto.
- **Enlace que ya existe**: con el cursor dentro, el botón sale marcado y el panel trae su dirección, con «Quitar enlace».
- **Imagen**: el panel pide la dirección y su descripción.
- **Dirección que no vale**: el panel lo dice y no se cierra.
- **Teclado**: Ctrl+K (Cmd+K en Mac) abre el del enlace, Enter aplica y Escape cierra y devuelve el cursor a su sitio.

## Capabilities

### Modified Capabilities

- `component-library`: `TextEditor`.

## Impact

- `@jotis-me/react`: changeset `minor`. Los textos `linkPrompt` e `imagePrompt` pasan a ser las etiquetas de los campos. Un test que simulaba `window.prompt` hay que cambiarlo.
- `apps/docs`: ficha y tests en los tres navegadores.
- Va después de `fix-date-color-editor`, de donde toma qué direcciones valen.

## Fuera de este cambio

- Subir una imagen desde el ordenador: necesita que la app diga dónde se guarda.
- Una vista previa del enlace al pasar el ratón.
