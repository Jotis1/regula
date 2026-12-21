# Proposal

## Why

Al construir una app de gestión real con `@jotis-me/react` 0.11.1 y el MCP salieron dieciséis hallazgos (issue #81). Este cambio recoge los que son arreglos pequeños de lo que ya existe, más lo que encontró la auditoría del 2026-12-21. Medido ese día:
- el servidor MCP no manda `instructions` al conectarse. El agente no tiene motivo para buscar antes de crear, y en la app creaba componentes que Regula ya ofrece (el usuario tenía que recordárselo cada vez). La búsqueda en sí funciona: «dialog» da `Modal`, «code input» da `VerificationCodeInput` y «file upload» da `FileUpload`;
- la descripción de `list_standards` y su texto en `/start/mcp/` nombran 10 de las 17 áreas, escritas a mano en dos sitios. Faltan `testing`, `security`, `accessibility`, `performance`, `seo`, `localization` y `agents`;
- `CodeSnippet` siempre colorea: unos códigos de recuperación salen con colores al azar;
- `CardHeader` pinta su propio fondo `bg-primary`, con esquinas rectas, y tapa el radio y el borde de la tarjeta que lo contiene;
- `Alert` y `Notification` solo con título dejan el título arriba, desalineado con el icono de 40px;
- `VerificationCodeInput` de 6 dígitos mide unos 470px en `sm`: no cabe en una tarjeta ni en un móvil de 360px;
- `TextEditor` pinta `defaultValue` como HTML sin avisar de que tiene que ser de confianza. Una app que cargue en el editor un texto escrito por un visitante abre un XSS en el navegador de quien lo edita.

## What Changes

- **MCP:**
  - el servidor manda `instructions` al conectarse: antes de crear un componente, una pantalla o un estilo, buscar en Regula (`search`, `list_components`, `get_component`) y usar lo que haya; las normas y los fundamentos están en sus herramientas;
  - la descripción de `list_standards` y su texto de `/start/mcp/` se construyen desde `STANDARD_AREAS`, así que nombran las 17 áreas y no se vuelven a quedar atrás;
  - el contrato pasa a `1.2.0`: `instructions` es un campo nuevo de la respuesta a `initialize`.
- **Norma nueva `AGT-013`** (DEBE, revisión): antes de crear un componente propio, el agente busca en Regula. Si hay uno que sirve, lo usa; si crea uno propio, la PR dice qué buscó y por qué no servía. Decisión del usuario: instrucciones del MCP y norma, las dos.
- **Componentes de `@jotis-me/react`:**
  - `CodeSnippet` gana `plain`: el código sale sin colorear, con lo demás igual (números, líneas destacadas, copiar);
  - `CardHeader` deja de pintar su propio fondo: usa el de la tarjeta, y ya no tapa su borde ni su radio;
  - `Alert` y `Notification` centran el título con el icono cuando no hay descripción, acciones ni barra de progreso;
  - `VerificationCodeInput` es fluido: las casillas miden lo de su tamaño mientras caben y se encogen, con su cifra, cuando no. Un código de 6 dígitos cabe en 280px. Sin prop nueva;
  - `TextEditor` documenta que `defaultValue` se pinta como HTML y que solo admite HTML de confianza o ya limpio.
- **Un changeset minor** para los paquetes (por `plain`). Un commit por arreglo y una sola PR (decisión del usuario).

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `mcp-server`: las instrucciones del servidor, las áreas en la descripción de `list_standards` y el contrato `1.2.0`.
- `engineering-standards`: `AGT-013` en el área de agentes.
- `component-library`: `CodeSnippet` sin colorear, el fondo de `CardHeader`, el título solo de `Alert` y `Notification`, el código de verificación fluido y el aviso de `defaultValue` en `TextEditor`.

## Impact

- **MCP:** `apps/docs/src/features/mcp/server.ts`, `tools.ts`, `guide.ts` y `contract.ts` (`API_VERSION` y `API_HISTORY`), con sus tests (`mcp.test.ts`, `mcp-tools.test.ts`, `mcp-guide.test.ts`, `mcp-contract.test.ts`). Los cinco JSON pasan a `"apiVersion": "1.2.0"`.
- **Normas:** `apps/docs/src/content/standards/agents.yaml` (`AGT-013`) y los tests que cuentan las normas del área de agentes. La guía pasa de 139 normas a 140.
- **Paquete React:** `CodeSnippet.tsx`, `CardHeader.tsx`, `Alert.tsx` (lo comparten `Alert` y `Notification`), `VerificationCodeInput.tsx` y `TextEditor.tsx`, con sus tests y la ficha de cada uno en la web. Las capturas aprobadas de los que cambian de aspecto se rehacen.
- **Publicación:** un changeset minor (grupo `fixed`: Regula 0.12.0).
- **Fuera de alcance** (quedan en la #81 para cambios propios):
  - componentes nuevos: `Card`, `Container`, contenedor de toasts con `useToast` (hoy solo existe `Notification`), `CopyValue`, `triggerLabel` en `Dropdown` y el modo compacto de `Table`;
  - las notas de Next en `SEO-002`, `SEO-003` y `SEO-007`, la excepción de `AGT-007` con permiso para fusionar y el `AGENTS.md` que genera Next ≥ 16.3;
  - el generador de tema para el color de marca del cliente y la guía de documentos impresos y PDF;
  - limpiar el HTML dentro de `TextEditor`: la responsabilidad sigue en la app, y aquí solo se documenta.
