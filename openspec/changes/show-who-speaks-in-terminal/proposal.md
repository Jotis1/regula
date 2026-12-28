# Quién habla en la terminal

## Why

En una sesión con un agente, lo que pide la persona va en negro y lo que contesta el agente va en gris, casi como la salida de un programa. Con un punto delante, la respuesta parece un elemento de una lista. Además, la ficha explica las piezas con texto y sin un ejemplo entero, y quien la lee no sabe por dónde empezar.

## What Changes

- Lo que se pide (`> `) va dentro de una banda gris suave.
- Lo que dice el agente (`● `) va en el color normal del texto. El gris queda para la salida de los programas.
- Prop `agentIcon`: un icono en lugar del punto. Sin ella, sale el punto de siempre.
- Un lector de pantalla dice quién habla en esas dos líneas.
- Cada línea dice con una palabra qué es: `{ command }`, `{ success }`, `{ error }`, `{ warning }`, `{ info }`, `{ question, answer }`, `{ ask }`, `{ agent }`, `{ tool }` y `{ result }`. `{ content }` pinta algo propio. Los signos del principio siguen valiendo, para pegar una sesión copiada.
- En la portada, el icono es el logo de Claude.
- La ficha lleva dos ejemplos enteros, con las líneas en una constante con su tipo: una instalación y una sesión con un agente.

## Capabilities

### Modified Capabilities

- `component-library`: `Terminal`.
- `docs-site`: la sesión de la portada y la ficha de `Terminal`.

## Impact

- `@jotis-me/react`: changeset `minor`. Una terminal con líneas `> ` o `● ` cambia de aspecto sin tocar nada. Las demás se ven igual.
- `apps/docs`: portada, ficha, fragmento, capturas y tests.

## Fuera de este cambio

- Un icono distinto por línea, o varios agentes en la misma terminal.
- Explicar los tipos en todas las fichas: va en `explain-prop-types`.
