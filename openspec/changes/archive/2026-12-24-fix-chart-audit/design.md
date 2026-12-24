# Design

## Context

La motivación está en proposal.md. Cada fallo se ha reproducido con un test.

## Goals / Non-Goals

**Goals:** el arreglo más corto en cada causa, con un test que falle hoy.

**Non-Goals:** cambiar la API ni borrar la selección cuando cambian los datos.

## Decisions

**1. La selección se filtra al leerla, no se borra.** Si vuelven los datos de antes, vuelve la selección. Avisar con `onSelect` sin que nadie haya tocado nada sería una sorpresa para la app.

**2. Las series ocultas se guardan por nombre.** Un gancho interno, `useHiddenSeries`, sirve a las tres gráficas, que tenían la misma lógica dos veces. Sin nombre, o con uno repetido, queda la posición, que es lo de hoy.

**3. Un `max` de cero no es una escala.** Se trata como si no estuviera.

## Risks / Trade-offs

- [Una app cambia el nombre de una serie, por ejemplo al cambiar de idioma] → La serie vuelve a verse. Es preferible a ocultar otra.
