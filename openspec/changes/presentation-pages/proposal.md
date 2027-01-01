# Normas que recomiendan, y páginas que no se quedan cortas

## Why

Un agente hizo jotis.me siguiendo las normas al pie de la letra y le salió una página sosa. Lo reconoce en su informe: leyó los consejos como prohibiciones, y ante la duda quitó, porque quitar nunca incumple nada y decorar sí puede. Una parte es suya y otra nuestra: `CPS-007` pide quitar lo que sobra, la receta de portada dice qué suele sobrar, y nada dice cuándo una página se ha quedado corta ni con qué darle cuerpo.

Y hay normas que prohíben algo solo porque suele quedar mal. Es lo fácil, pero deja sin salida a quien tiene un buen motivo. Jotis pidió el 2027-01-01 que recomienden, expliquen el motivo y digan qué cuidar si se va por otro camino.

## What Changes

- **Norma nueva, `CPS-016`**: cuando una página presente algo, que cada parte enseñe y no solo cuente. Varias secciones seguidas de solo texto son señal de que falta algo.
- **Catorce normas dejan de prohibir**: dicen qué recomendamos, por qué, y qué cuidar si se hace otra cosa. Son `BKG-001`, `BKG-002`, `BRA-003`, `CMP-002`, `CMP-012`, `CNT-003`, `CNT-007`, `ICN-002`, `PRT-004`, `STA-003`, `TYP-001`, `TYP-002`, `TYP-004` y `COL-002`. `BKG-003` va en `first-real-site-fixes`.
- **Cómo se escribe una norma**: se cumple siempre solo lo que deja a alguien fuera, abre un agujero, pierde datos o confunde la marca de la suite. Lo demás es una recomendación.
- **Consejo no es prohibición**: con cada receta, el MCP dice qué normas se cumplen siempre y cuáles son consejos de los que uno se puede apartar con un motivo.
- **Receta nueva, web personal**: trabajo, proyectos, formación y cómo contactar.
- **La receta de portada** gana un apartado, «Con qué darle cuerpo».
- **Color y letra propios**: `COL-009` y `TYP-001` dejan de ser solo para clientes. Valen también para una web con marca propia que no es una app de la suite.
- **Animar por adorno** pasa de «nunca» a una recomendación con sus cuidados: una sola entrada, corta, que no retrase la lectura, y ninguna con movimiento reducido.
- **`COL-002`** dice qué es una mancha de marca: seis iconos iguales en una lista son seis.
- **`TYP-003`** dice el tamaño del titular de una portada.
- **`SectionHeader` gana el tamaño `lg`**, con letra de titular, para las secciones de una portada.

## Capabilities

### Modified Capabilities

- `engineering-standards`: cómo se escribe una norma, `CPS-016`, `COL-009`, `TYP-003` y las catorce de arriba.
- `docs-site`: receta de web personal y apartado nuevo en la de portada.
- `mcp-server`: lo que va con cada receta.
- `component-library`: tamaño `lg` de `SectionHeader`.

## Impact

- Normas, recetas y fichas, en los dos idiomas, y el MCP.
- `@jotis-me/react`: solo el tamaño nuevo de `SectionHeader`. No cambia nada de lo que hay. Si llega a tiempo, sale en la beta.1.

## Out of scope

- **Componentes nuevos** para una ficha de trabajo, una línea de tiempo o una banda de lado a lado: se hacen con `Card`, `ProgressSteps` y `Container`, y la receta dice cómo.
- **Un componente de entrada animada.** Son dos clases, y la norma trae el ejemplo.
- **Las normas de código, seguridad y proceso.** Casi todas las comprueba el CI. Si alguna también cierra de más, se ve aparte.
- **Cambiar jotis.me.**
- **Medir solo si una página es sosa.** No se puede: lo mira una persona.
