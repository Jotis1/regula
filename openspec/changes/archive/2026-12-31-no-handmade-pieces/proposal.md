# Que nadie haga a mano una pieza que Regula ya tiene

## Why

El 2026-12-30 el historial de la web salió con un plegable hecho a mano con `<details>`: sin animación y con un borde raro. Regula tiene `Disclosure`. Lo vio Jotis, no una comprobación.

El aviso `regula-first` no lo habría evitado, ni ampliado a las ediciones: se apaga en cuanto se consulta Regula una vez en la sesión, y ya se había consultado horas antes para otra cosa. El registro de la sesión lo confirma.

## What Changes

- **`check:dev`** falla si la web o los ejemplos escriben a mano un plegable, un diálogo, una tabla, un campo o una barra de progreso. El mensaje nombra el componente de Regula que toca.
- Una excepción se escribe junto al código con su motivo, como ya se hace con `TYP-003`: `regula-ignore AGT-013: motivo`.
- **`AGT-013`** cuenta que esa parte la mira una comprobación, en español y en inglés.

## Capabilities

### Modified Capabilities

- `engineering-standards`.

## Impact

- Solo este repo. No se publica nada ni cambia ningún componente.
- Hoy no hay que arreglar nada: con la #225 en `main`, no queda ninguna de esas etiquetas en la web ni en los ejemplos.

## Out of scope

- **`<button>`.** Hay usos buenos: el buscador de la cabecera es un botón con aspecto de campo. Daría falsas alarmas.
- **Una pieza hecha con cajas sueltas,** sin ninguna de esas etiquetas. Se sigue viendo en la revisión.
- **Las demás apps de la suite.** `check:dev` es de este repo. Si funciona aquí, se puede hablar de darlo para copiar.
- **Ampliar el aviso `regula-first`.** Se queda como está.
- **Comprobar que se ha consultado Regula.** Jotis lo descartó el 2026-12-30 porque daría falsas alarmas. Esto es otra cosa: mira el resultado, no los pasos.
