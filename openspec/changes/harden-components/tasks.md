# Tasks

Cada test se ve fallar antes del arreglo.

## 1. Componentes

- [ ] 1.1 `CodeSnippet`: expresión lineal. Verificar con 200 KB de `/* ` y de `\'` en menos de 200 ms, y que los ejemplos de hoy se colorean igual
- [ ] 1.2 `seriesColor` y `backgroundColor` en los tres sitios. Verificar en el HTML de servidor de las cinco gráficas que `red;position:fixed` y `url(...)` no salen, y que `var(--…)` y los hexadecimales sí
- [ ] 1.3 `ticks` con valores casi cero de los dos signos. Verificar que `BarChart` y `LineChart` se pintan
- [ ] 1.4 `VideoPlayer` con el póster en `<img>`. Verificar con un póster con paréntesis y punto y coma, y con sus capturas
- [ ] 1.5 `SubscribeCard` con `method="post"` y su ficha corregida. Verificar en el HTML sin hidratar
- [ ] 1.6 `StreamEvents` con un tipo desconocido. Verificar que pinta la fila
- [ ] 1.7 Changeset `patch` de `@jotis-me/react`

## 2. Web, MCP y artefacto

- [ ] 2.1 Ejemplo de `CodeSnippet` con `@jotis-me/react` y sus capturas. Verificar que no queda `install jotis` en la web
- [ ] 2.2 `/mcp`: dominios propios y 10 mensajes por petición. Verificar con tests de un `Host` ajeno, una vista previa y 11 mensajes
- [ ] 2.3 Artefacto: enlaces `javascript:`. Verificar con su e2e de React 18

## 3. Cierre

- [ ] 3.1 Build, tests, tipos, lint, tamaños, `check:dev`, `check:ci`, `check:audit` y `openspec validate --strict`, todo en verde
- [ ] 3.2 Pasar los e2e de los componentes tocados en los tres navegadores

## Workflow follow-up

- Comprobar en el panel de Vercel que la regla de 100 peticiones por minuto de `/mcp` está activa.
