# Tasks

## 1. Las huellas

- [x] 1.1 El generador escribe `project/asset-shas.json` si no es un borrador; tests de que trae cada imagen del repo con su huella, de que generar otra vez con él no pide subir nada, y de que al cambiar una imagen pide solo esa (D2)
- [x] 1.2 Crear el primer fichero con `asset-shas.mjs`, añadirlo al artefacto con el permiso de Jotis, y comprobar que la página abre igual y que generar con él no pide subir nada (D3)
- [x] 1.3 Borrar `tools/asset-shas.mjs`

## 2. El aviso

- [x] 2.1 Trabajo `artifact-reminder` en `release.yml`; tests de que va después de publicar y de que solo puede escribir issues (D1)
- [x] 2.2 Probar sus órdenes con un `gh` de mentira: sin issue abierta la crea, y con una la pone al día

## 3. Cierre

- [x] 3.1 README de `scripts/artifact` con los pasos nuevos, y el de cerrar la issue
- [x] 3.2 Tests, tipos y normas

## Workflow follow-up

- Archivar el cambio en la misma PR, cuando Jotis lo dé por bueno.
- Con la próxima versión publicada, mirar que la issue se ha abierto.
