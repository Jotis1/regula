# Una portada que enseña lo que Regula hace

## Why

La portada de hoy enseña muchos componentes a la vez, y se mueven solos. No cuenta lo que hace distinto a Regula: las piezas para directos, sacar una marca entera de un color y el servidor MCP para que una IA siga las normas. Tampoco dice qué hay de nuevo: hay que ir al historial y a veces no hay nada.

La maqueta de la portada nueva ya está vista y aprobada. Este cambio la lleva a la web.

## What Changes

- **Primera pantalla:** el mismo titular, una frase que dice qué es Regula y dos botones, «Instalar» y «Buscar en Regula».
- **Aviso de versión:** encima del titular, un `BadgeGroup` con «Nuevo» y «Qué trae Regula 0.22.0», que lleva a esa versión en el historial. Sale los 10 días siguientes a la fecha de la versión, y solo con versiones que traen novedades.
- **Piezas para un directo de verdad:** una escena con chat, meta y alertas. Se lanza un evento y se ve qué pasa.
- **Un color, y toda la marca:** se elige un color y una pantalla de ejemplo cambia, en claro y en oscuro a la vez.
- **Tu IA lee las normas, no las adivina:** tres casos paso a paso, con las respuestas reales del servidor MCP, y el comando para conectarlo.
- **Por dónde seguir:** Normas, Componentes, Iconos e Historial.

**Lo que se va de la portada:**

- Las tarjetas alrededor del titular y el puntero de muestra.
- Las cinco reglas contadas en pasos.
- La comparación de claro y oscuro con la línea que se arrastra. Ese papel lo hace la sección del color.
- Los comandos de instalación, que siguen en su guía, a un clic de «Instalar».
- Las búsquedas frecuentes y la lista de las seis apps de la suite.

## Capabilities

### Modified Capabilities

- `docs-site`: la portada nueva sustituye a la actual, y cada versión del historial lleva su fecha.

## Impact

- `apps/docs`: la portada, sus piezas y sus pruebas. Se borran las piezas que dejan de usarse.
- El paso que prepara cada versión escribe su fecha en el historial de los paquetes.
- Ningún componente cambia. No hay changeset.

## Fuera de este cambio

- Enseñar la fecha en la página del historial. El dato quedará guardado por si se quiere después.
- Cerrar el aviso a mano, o recordar quién lo ha visto. Se va solo.
- Degradados.
