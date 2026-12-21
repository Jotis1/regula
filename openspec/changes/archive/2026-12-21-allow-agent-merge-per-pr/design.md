# Design

## Context

`AGT-007` vive en `apps/docs/src/content/standards/agents.yaml` y se verifica en revisión. El cambio es solo de texto y ejemplos. El ID no cambia, porque los enlaces y el MCP lo citan.

## Decisions

### D1. El permiso es por PR y nombra la PR

Un «sí, fusiona» vale para la PR de la que se habla, y nada más. Así la persona decide cada fusión, aunque no la haga ella, y el agente no puede encadenar fusiones con un permiso viejo. Se descarta un permiso por sesión o por lote: es más cómodo, pero quita a la persona justo la decisión que `GIT-004` le deja.

### D2. Condiciones de la fusión

- **Todas las comprobaciones obligatorias en verde.** Si alguna falla, el agente no fusiona y lo dice.
- **El método del repo:** en Regula, merge commit (`gh pr merge <n> --merge`).
- **Sin saltarse la protección de la rama:** ni `--admin` ni desactivar reglas.

Esperar al CI en segundo plano y fusionar al terminar está permitido, porque la condición se comprueba al fusionar.

### D3. Rastro en la PR

Antes de fusionar, el agente comenta en la PR quién le dio el permiso y cuándo (decisión del usuario). En GitHub una fusión del agente se ve igual que una de la persona, porque usa su cuenta, y el comentario es lo único que las distingue al leer el historial. No hay comprobación automática del comentario: decide la revisión, como en el resto de `AGT-007`.

## Risks / Trade-offs

- **Un permiso ambiguo** («fusiónalas») se resuelve preguntando qué PR. La norma lo dice en su enunciado.
