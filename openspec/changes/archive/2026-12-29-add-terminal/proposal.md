# Terminal

## Why

Enseñar lo que pasa en una consola es habitual en una documentación, una portada o una demo, y Regula no tiene con qué. `CodeSnippet` enseña código, no una sesión: no separa el comando de su salida ni sabe de tareas o de cambios en un archivo. En la portada, además, la conversación con el agente se cuenta con burbujas de chat, y un agente de código vive en una consola.

## What Changes

La referencia es la maqueta «Terminal y movimiento».

- **`Terminal`, componente nuevo:** una ventana de consola para enseñar, no para teclear. Sigue el tema claro y oscuro.
- **Se escribe con texto plano:** una línea que empieza por `$` es un comando, y `✓`, `✗` y `!` dan el color de bien, error y aviso. Lo demás es salida.
- **Lo que no es texto va como pieza en la misma lista:** cambios de código con su archivo y tareas con su estado.
- **Carpeta y rama** delante de cada comando.
- **Copiar solo los comandos,** sin el `$` ni la salida.
- **Salida larga plegada,** con un botón para verla entera.
- **Se puede escribir sola,** una vez y con pausa, y por partes con su `Spotlight`.
- **Portada:** la sección del MCP pasa a ser una `Terminal`. Mantiene los tres casos, el `Spotlight` y las rayas que avanzan.

## Capabilities

### Modified Capabilities

- `component-library`: `Terminal`.
- `docs-site`: la sección del MCP de la portada.

## Impact

- `@jotis-me/react`: componente nuevo, con changeset menor.
- `apps/docs`: ficha, ejemplo, atajos y la sección de la portada. El resultado de cada caso se ve como código, y se va el interruptor «Ver la respuesta tal cual».
- Va en la misma PR que `redesign-home`.

## Fuera de este cambio

- Teclear de verdad.
- Preguntas con opciones, barra de progreso, tablas y colores de una salida real (códigos ANSI).
- Que un bloque `console` de Markdown se pinte con este componente.
