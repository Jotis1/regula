# Un CI que no falla sin motivo

## Why

En 80 ejecuciones de dos días, 8 de 55 con resultado salieron rojas por un test que falla una vez y pasa al repetirse. Ninguna escondía un fallo de Regula. Cada versión pasa el CI entero cuatro veces, dos de ellas sobre un código idéntico al que la PR ya había probado. Y las seis partes de los tests de navegador se reparten por número de tests, así que Firefox y WebKit caen casi enteros en una: tarda 14 minutos y otra, 4.

## What Changes

- **Un test inestable avisa y no bloquea.** Se reintenta una vez, como hasta ahora. Si pasa, la ejecución sigue en verde y queda anotado con su nombre. Si falla las dos veces, bloquea igual que antes. Los tests nuevos o cambiados se siguen repitiendo diez veces sin reintentos.
- **Los tests se reparten por navegador.** Firefox, WebKit y Chromium en seis partes.
- **La rama principal no repite lo que ya pasó en la PR.** Si el commit de fusión tiene los mismos archivos que la PR y su check «CI» está en verde, los jobs pesados se saltan. Si algo no cuadra o no se puede saber, corre todo.
- **Los límites de peso recuperan su margen del 10 %.**

## Capabilities

### Modified Capabilities

- `engineering-standards`: `TST-004`, `INT-002` e `INT-007`.
- `standards-compliance`: lo que Regula hace para cumplirlas.

## Impact

- `ci.yml`, `scripts/ci-changes.ts`, `scripts/check-dev.ts`, `apps/docs/playwright.config.ts` y `weight-budget.json`. Nada de los paquetes.
- Se pierde el rojo de un fallo real que solo pase a veces: queda el aviso.
- Una PR que solo toca la web pasa en Firefox y WebKit sus propios tests. Los demás ya no corren al fusionarla, sino en la PR de versión, antes de publicar.

## Out of scope

- Borrar tests, máquinas de pago, pasar los navegadores a Linux y arreglar uno a uno los tests inestables.
