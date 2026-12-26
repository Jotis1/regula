# Tasks

## 1. Historial

- [x] 1.1 Repasar las 26 versiones y marcar en los CHANGELOG lo que rompe, sin cambiar el resto del texto. Verificación: el diff solo añade marcas, y la lista de entradas marcadas va en la PR
- [x] 1.2 Comparar bien las prerreleases y calcular `breaking` en `lib/changelog.ts` (D2). Verificación: tests con `beta.1`, `beta.2` y la final, y con una entrada marcada y otra que solo dice «rompe»

## 2. JSON y herramienta

- [x] 2.1 Publicar `/changes.json` con su `apiVersion`. Verificación: un test lo compara con las versiones de `/changelog/`
- [x] 2.2 Añadir `list_changes`, cargar su JSON y subir el contrato a la `0.7.0`, con su historial (D1, D3). Verificación: los escenarios de la spec, con un cliente MCP real, y un `from` de 200 caracteres
- [x] 2.3 Añadir la frase a las instrucciones y el texto a `/start/mcp/` (D4). Verificación: `mcp-guide.test.ts` y la página en claro, oscuro y 360 px

## 3. Comprobación conjunta

- [x] 3.1 Preguntar al MCP local como si fuera una app en la 0.16.2 y otra en la 0.7.0, y comparar con `/changelog/`. Verificación: no falta ninguna versión
- [x] 3.2 Pasar lint, tipos, tests, normas, construcción y los e2e de `mcp` y `changelog`. Verificación: todo en verde

## Workflow follow-up

- Archivar el cambio en la misma PR.
- Tras desplegar, comprobar a mano la herramienta en la URL pública.
