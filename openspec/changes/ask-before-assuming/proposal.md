# Ante una duda, el agente pregunta

## Why

Ninguna norma dice qué hace un agente cuando duda. `AGT-014` le pide esperar a que se apruebe la propuesta, pero no que pregunte lo que no sabe. Un agente que supone lo hace con la misma seguridad con la que acierta, y quien revisa no se entera de que hubo una duda.

## What Changes

- Norma nueva `AGT-015`: el agente comprueba lo que puede mirar por su cuenta y, si la duda cambia el resultado, pregunta. Los detalles pequeños los decide y los cuenta al terminar, en una lista aparte.

## Capabilities

### Modified Capabilities

- `engineering-standards`: el área de agentes gana `AGT-015`.

## Impact

- `apps/docs`: la norma en `agents.yaml`. Llega sola a la web, a `/standards.json` y al MCP.
- Va en la misma PR que `redesign-home`.
