# Mover elementos en el árbol

## Why

En el `TreeView` avanzado, cada fila enseña un asa de arrastrar que no hace nada. Es un dibujo: al pulsarla, el clic lo recoge la fila y la marca. Parece un fallo, y lo es, porque un asa promete que algo se mueve.

Además, los archivos salen todos con el mismo icono pequeño, aunque la suite tiene iconos por tipo de archivo.

## What Changes

- Prop nueva `onMove` en `TreeView`. Con ella, el asa mueve la fila: a otra carpeta, o antes o después de otra fila. Con ratón, con el dedo y con el teclado.
- El asa solo sale con `onMove`. Sin ella, desaparece.
- Pulsar el asa nunca marca la fila.
- El ejemplo de la web usa los iconos por tipo de archivo (PDF, imagen, hoja de cálculo…), a 24 px para que se distingan, y la ficha dice cómo ponerlos.

## Capabilities

### Modified Capabilities

- `component-library`: el árbol deja mover sus elementos.

## Impact

- `packages/react`, con changeset menor. Nadie pierde una función: el asa no hacía nada.
- `TreeView` pesa más. Se mide y se dice en la PR.
- La ficha, su ejemplo y sus capturas, y por tanto el MCP.

## Fuera de este cambio

- Mover varios a la vez, y arrastrar archivos desde el escritorio. Para subir está `FileUpload`.
- Que el paquete elija el icono por la extensión. Traería los dibujos de todos los tipos a cada app, así que el icono lo sigue poniendo quien usa el árbol.
