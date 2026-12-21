# Tasks

Un commit por tarea numerada (decisión del usuario). Los tests de componentes van en `packages/react/test/`.

## 1. MCP

- [x] 1.1 Instrucciones del servidor (D1). Comprobar con `apps/docs/test/mcp.test.ts`: `initialize` con un cliente MCP real trae `instructions`, que nombra `search` y `list_components`
- [x] 1.2 Contrato `1.2.0` (D2): `API_VERSION`, entrada en `API_HISTORY` y el historial de `/start/mcp/`. Comprobar con `mcp-contract.test.ts` y con `initialize`, que recibe `1.2.0`
- [x] 1.3 Las áreas de `list_standards` y de `guide.ts` desde `STANDARD_AREAS` (D3). Comprobar con `mcp-tools.test.ts` y `mcp-guide.test.ts`: los dos textos nombran las 17 áreas en orden, y un test con un área inventada en la lista la ve en los dos

## 2. Norma

- [x] 2.1 `AGT-013` en `agents.yaml` (D4). Comprobar con los tests de normas y del MCP: el área `agents` trae trece normas, la guía 140, y `get_standard` con `agt-013` la devuelve

## 3. Componentes

- [x] 3.1 `CodeSnippet` con `plain` (D5). Comprobar con un test: con `plain` no hay ningún `span` de token, el texto y lo que se copia son los mismos, y las líneas destacadas se siguen pintando
- [x] 3.2 `CardHeader` sin fondo propio (D6), y la ficha dice que el fondo lo pone la tarjeta. Los dos ejemplos de la web (`layout.tsx` y `showcases.tsx`) ponen el fondo en el contenedor y quitan `overflow: hidden`. Comprobar con un test (la raíz no lleva clase de fondo) y con la captura aprobada rehecha, donde el borde se ve entero
- [x] 3.3 `Alert` y `Notification` solo con título (D7). Comprobar con un test (la columna de texto se centra solo sin descripción, acciones ni barra) y con un e2e que mide en el navegador que el centro del título y el del icono están a la misma altura
- [x] 3.4 `VerificationCodeInput` fluido (D8). Comprobar con un e2e en el navegador: a 280px, el código de 6 dígitos `md` cabe sin desbordar (`scrollWidth <= clientWidth`), las casillas son cuadradas y la cifra cabe en su casilla; a 800px, cada casilla mide 80px. Los tests de foco, pegado y nombres siguen pasando
- [x] 3.5 `TextEditor`: aviso de `defaultValue` en el JSDoc y en la ficha (D9). Comprobar con `components-json.test.ts` (o el que lea las props): la descripción de `defaultValue` dice que es HTML de confianza

## 4. Cierre

- [x] 4.1 Changeset minor de `@jotis-me/react` (por `plain` y los arreglos), en español
- [x] 4.2 Rehacer las capturas aprobadas de `CardHeader`, `Alert`, `Notification` y `VerificationCodeInput`, y revisarlas una a una
- [x] 4.3 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev`, `bun run check:ci`, `bun run check:audit` y `bunx turbo run build typecheck test`, con el código de salida de cada uno guardado
- [x] 4.4 Comprobar en la vista previa de Vercel de la PR que `/start/mcp/` nombra las 17 áreas y tiene la entrada `1.2.0`, y que `/mcp` responde a `initialize` con `1.2.0` e `instructions`
- [x] 4.5 Abrir la PR (que cierra los puntos de la #81 que resuelve, sin cerrar la issue) con el CI en verde, y dejar la fusión al usuario (`AGT-007`) (PR #82, CI en verde el 2026-12-21)

## Workflow follow-up

- Tras desplegar, comprobar en producción que un cliente MCP recibe `instructions` y que `get_standard` con `AGT-013` responde.
- Marcar en la #81 los puntos resueltos.
- Archivar con `/opsx:archive` en una PR aparte, solo de `openspec/`.
