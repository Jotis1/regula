# El artefacto no se queda atrás sin que nadie lo sepa

## Why

El artefacto «Jotis.me» se quedó ocho versiones atrás, de la 0.24.0 a la 1.0.0-beta.0. Su spec ya pide sincronizarlo después de cada versión, pero solo lo recuerda el README de `scripts/artifact`, que nadie abre al publicar. Y al ponerlo al día, la herramienta que dice qué imágenes hay que subir se paró: le basta con que cambie un comentario en el código que las genera. Hubo que comparar 620 imágenes con un script hecho a mano.

## What Changes

- **Aviso al publicar**: cuando una versión sale en npm, el workflow abre una issue, «Sincronizar el artefacto con la X». Si la anterior sigue abierta, la pone al día en vez de abrir otra.
- **Las huellas de las imágenes viajan con el artefacto**: el generador escribe un fichero más, con el sha256 de cada imagen publicada. La siguiente sincronización lo lee y solo pide subir las que han cambiado de verdad.
- Se borra `tools/asset-shas.mjs`, que ya no hace falta.
- El README de `scripts/artifact` queda con los pasos nuevos.

## Capabilities

### Modified Capabilities

- `design-system-artifact`: aviso en cada versión publicada, y huellas de las imágenes dentro del artefacto.

## Impact

- `.github/workflows/release.yml`: un trabajo nuevo, al final, que solo puede escribir issues.
- `scripts/artifact`: generador, test y README.
- El artefacto publicado gana un fichero. Nadie lo ve en su página.
- Los paquetes no cambian: no hace falta publicar otra versión.

## Out of scope

- **Sincronizar solo, desde el CI.** El artefacto solo se escribe con las herramientas de Claude, y que lo vean invitados pide que alguien lo decida.
- **Borrar del artefacto las imágenes que ya no se usan.**
- **Apuntar solo el id de cada imagen subida** (`blobs.json`). Lo da la herramienta de Claude al subirla, fuera del repo.
