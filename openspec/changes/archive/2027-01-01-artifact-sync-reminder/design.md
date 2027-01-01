# Design

## D1. El aviso es una issue

Un trabajo `artifact-reminder` en `release.yml`, con `needs: publish`, abre la issue con `gh`. Solo corre si la publicación acaba bien.

- **Por qué una issue**: se queda abierta hasta que alguien la cierra, y llega por correo. Un mensaje en el registro del workflow es otro sitio que nadie abre.
- **Una sola abierta**: la busca por el principio del título entre las issues abiertas por `github-actions`. Si la hay, cambia el título a la versión nueva y añade un comentario, que es lo que avisa. Repetir el workflow no abre otra.
- **Permisos**: `contents: read` e `issues: write`, en un trabajo aparte. El que publica en npm no gana ninguno. No instala ni construye nada, y el test de `release.test.ts` ya lo vigila.
- **Si falla**, la versión ya está publicada y no se deshace nada: el workflow sale en rojo y se puede repetir ese trabajo.
- **La cierra** quien sincroniza, como último paso del README.

Descartado: un recordatorio en la PR de versión. Llega antes de publicar, cuando aún no se puede sincronizar.

## D2. Las huellas van en el artefacto

El generador escribe `project/asset-shas.json`, `{ "<id de la imagen>": "<sha256 del SVG>" }`, con las imágenes que salen del repo. Es el formato que `--asset-shas` ya lee, así que esa parte del generador no cambia. En un borrador no se escribe, porque las imágenes no tienen id.

- **Por el id y no por el nombre**: si el índice cambia sin este fichero, la imagen no aparece en la lista y se pide subirla otra vez. Nunca se da por buena una que no lo es.
- **Por qué no el listado de imágenes**: trae la huella (`source_sha256`), pero son más de 300 kB que pasan enteros por la conversación.
- **Por qué no comparar con Git**: es lo de ahora. Dice que ha cambiado algo, no qué imagen.

El formato del artefacto admite ficheros propios en `project/`. Se comprueba al publicarlo que la página abre igual.

## D3. El primer fichero

El artefacto de hoy no lo tiene. Nada de lo que genera las imágenes ha cambiado desde la 1.0.0-beta.0, así que `asset-shas.mjs` todavía sirve: se usa una última vez para crear el fichero, se añade al artefacto y después se borra la herramienta. Añadirlo necesita el permiso de Jotis.
