---
name: Terminal
description: "Ventana de consola para enseñar una sesión: comandos, salida, tareas y cambios en archivos."
interactive: true
astroNote: "Sin directiva se ve la sesión entera; escribirse sola, copiar y desplegar necesitan `client:visible`."
---

**Props.** `lines` (un texto, o una lista de líneas, piezas y partes), `title`, `cwd` y `branch` (la carpeta y la rama, delante de cada comando), `maxLines` (salida que se ve antes de plegarse), `typing`, `paused`, `step`, `toolbar` y `footer` (algo tuyo bajo la barra o al final) y `labels`.

**Cuándo.** Para enseñar lo que pasa en una consola: una instalación, una sesión con un agente, un fallo. Para código que se copia entero, `CodeSnippet`. No es para teclear.

**Cómo se escribe.** Con texto plano, como se copia de una consola. Lo que va al principio de la línea dice qué es, y lo demás es salida:
- `$ `: un comando, con la carpeta y la rama delante;
- `> `: lo que alguien le pide a un agente;
- `✓ `, `✗ ` y `! `: algo que va bien, un error y un aviso;
- `● ` y `└ `: lo que dice un agente y lo que le contesta una herramienta.

**No es Markdown.** Las almohadillas y los asteriscos de una consola se ven tal cual, y el HTML también.

**Piezas.** `{ task, state, time }` es una tarea: `running`, `done` o `failed`. `{ diff, file }` es un cambio, con `+` y `-` delante de cada línea. `{ output, highlight }` es una salida que no se interpreta (`"$ 5"`), y con `highlight` va en el color de marca.

**Copiar.** El botón de la barra copia solo los comandos, uno por línea, sin el `$` ni la salida. Sin comandos no sale.

**Que se escriba sola.** Con `typing`, los comandos se teclean y la salida va llegando, una vez y cuando se ve. La altura no cambia. Si dura más de cinco segundos, pon un botón que cambie `paused`.

**Por partes.** Agrupa las líneas en `{ note, lines }` y di en `step` por cuál va. Las siguientes no se ven, pero ocupan su sitio, y la actual lleva un `Spotlight` con su nota. Quien lleva la cuenta es tu app, por ejemplo con `PaginationDots`.

**Accesibilidad.** Un lector de pantalla tiene el texto entero desde el principio y no se le anuncia letra a letra. Lee «Error», «Hecho» o «Añadida» donde los demás ven un color. Con movimiento reducido sale todo de golpe.
