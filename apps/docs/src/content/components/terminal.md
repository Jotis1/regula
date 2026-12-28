---
name: Terminal
description: "Ventana de consola para enseñar una sesión: comandos, salida, tareas y cambios en archivos."
interactive: true
astroNote: "Sin directiva se ve la sesión entera; escribirse sola, copiar y desplegar necesitan `client:visible`."
---

**Props.** `lines` (un texto, o una lista de líneas, piezas y partes), `title`, `cwd` y `branch` (la carpeta y la rama, delante de cada comando), `maxLines` (salida que se ve antes de plegarse), `typing`, `paused`, `step`, `agentIcon` (quién es el agente: su logo en lugar del punto), `toolbar` y `footer` (algo tuyo bajo la barra o al final) y `labels`.

**Cuándo.** Para enseñar lo que pasa en una consola: una instalación, una sesión con un agente, un fallo. Para código que se copia entero, `CodeSnippet`. No es para teclear.

**Cómo se escribe.** Una lista de líneas, y cada una dice con una palabra qué es. Un texto con saltos de línea ocupa varias.

**Una consola.** Lo que puede salir en ella:
- `{ command }`: un comando, con la carpeta y la rama delante;
- `{ output }`: lo que contesta un programa; con `highlight`, en el color de marca;
- `{ success }`, `{ error }`, `{ warning }` e `{ info }`: algo que va bien, un error, un aviso y un dato;
- `{ question, answer }`: algo que pregunta el programa y lo que se le contesta;
- `{ task, state, time }`: una tarea en marcha (`running`), hecha (`done`) o fallida (`failed`);
- `{ diff, file }`: un cambio en un archivo, con `+` y `-` delante de cada línea.

**Un agente.** Lo que os decís y lo que hace:
- `{ ask }`: lo que le pides, en una banda;
- `{ agent }`: lo que te dice;
- `{ tool }` y `{ result }`: la herramienta que usa y lo que le contesta.

**Algo que no está.** `{ content }` pinta lo que le pases: una tabla, un enlace o tu propio componente.

**Pegar una consola.** `lines` también admite un texto tal cual. El principio de cada línea dice qué es: `$ ` un comando, `✓ `, `✗ ` y `! ` lo que va bien, un error y un aviso, `> ` lo que pides, `● ` lo que dice el agente y `└ ` lo que le contestan. Lo demás es salida.

**No es Markdown.** Las almohadillas y los asteriscos de una consola se ven tal cual, y el HTML también.

**Copiar.** El botón de la barra copia solo los comandos, uno por línea, sin el `$` ni la salida. Sin comandos no sale.

**Que se escriba sola.** Con `typing`, los comandos se teclean y la salida va llegando, una vez y cuando se ve. La altura no cambia. Si dura más de cinco segundos, pon un botón que cambie `paused`.

**Por partes.** Agrupa las líneas en `{ note, lines }` y di en `step` por cuál va. Las siguientes no se ven, pero ocupan su sitio, y la actual lleva un `Spotlight` con su nota. Quien lleva la cuenta es tu app, por ejemplo con `PaginationDots`.

**Accesibilidad.** Un lector de pantalla tiene el texto entero desde el principio y no se le anuncia letra a letra. Lee «Error», «Hecho» o «Añadida» donde los demás ven un color, y «Tú» o «Agente» delante de quien habla. Con movimiento reducido sale todo de golpe.
