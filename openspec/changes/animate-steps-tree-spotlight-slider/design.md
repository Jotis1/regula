# Diseño

**D1. Duraciones.** Todo acaba en 300 ms como mucho (`STA-003`), con la curva de `internal/motion.ts`.

| Componente | Movimiento | Tiempo |
| --- | --- | --- |
| `Spotlight` | Marco, y la nota desde los 180 ms | 220 ms y 300 ms en total |
| `TreeView` | Alto de los hijos y giro de la flecha | 260 ms y 200 ms |
| `ProgressSteps` | Línea y marca, paso a paso | 200 ms para todas las líneas y 300 ms en total |
| `Slider` | Mando y relleno a la vez | 150 ms |
| `PaginationDots` | Marca que viaja, o rayas que se llenan y se vacían | 200 ms; las rayas, 260 ms en total |

**D2. El `Slider` cambia de valor al instante.** Solo se mueve el dibujo: `onChange` y lo que oye un lector de pantalla no esperan. Al arrastrar no hay transición, porque el mando se quedaría detrás del dedo.

**D3. En `TreeView`, cerrar es la parte difícil.** React Aria quita las filas del DOM en cuanto se cierra la carpeta. Se prueba primero a plegarlas antes de avisar a React Aria. El foco, las flechas del teclado y arrastrar filas tienen que seguir igual. Si no sale limpio, se para y se le pregunta a Jotis: no se deja a medias.

**D4. Nada se mueve al cargar.** Un `Spotlight` que ya nace activo, unas carpetas abiertas de inicio o un paso intermedio se pintan en su sitio.

**D5. `ProgressSteps` tiene cinco tipos y no todos llevan línea.** Los que no la llevan solo animan la marca.
