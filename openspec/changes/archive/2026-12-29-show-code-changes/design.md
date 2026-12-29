# Diseño

- **`diff` es un sí o no** y el código lleva los signos, así se pega tal cual la salida de git. `readDiff`, que ya usa `Terminal`, separa el signo del texto.
- **Un signo sin `diff` es código normal:** una lista de Markdown con `-` no cambia de aspecto.
- **Colores:** los de `Terminal`, `bg-success-primary` y `bg-error-primary`, con el fondo de borde a borde, como las líneas destacadas.
- **El color de la sintaxis** se calcula sin los signos, para que no lo estropeen.
- **Con `diff`, `highlight` no se aplica:** dos fondos en la misma línea no se entienden.
