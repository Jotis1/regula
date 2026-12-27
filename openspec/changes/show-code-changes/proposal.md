# Líneas añadidas y quitadas en CodeSnippet

## Why

`CodeSnippet` puede destacar líneas, pero no decir cuáles entran y cuáles se van. Para explicar un cambio hay que poner dos bloques y compararlos a ojo. `Terminal` ya lo pinta, pero es una consola, no un bloque de código.

## What Changes

- **`CodeSnippet` gana `diff`**, en el bloque o en cada pestaña. Con él, una línea que empieza por `+` se pinta en verde, y una que empieza por `-`, en rojo. Es el mismo formato que usan git y `Terminal`.
- **No depende del color:** el signo se ve siempre, y un lector de pantalla dice «añadida» o «quitada».
- **Copiar da el código final:** sin signos y sin las líneas quitadas, listo para pegar.
- **Los números de línea** son los del código final. Las líneas quitadas van sin número.

## Capabilities

### Modified Capabilities

- `component-library`: `CodeSnippet` con `diff`.

## Impact

- `@jotis-me/react`: changeset menor. Sin `diff`, todo se ve y se copia como siempre.
- `apps/docs`: ficha, ejemplo y capturas de `CodeSnippet`.

## Fuera de este cambio

- Calcular las diferencias entre dos textos: las líneas llegan ya marcadas.
- Dos columnas, antes y después.
- Marcar trozos dentro de una línea.
