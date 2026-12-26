# Design

## Decisions

### D1. Cómo se abre

La app decide desde dónde: `open`, `onClose`, `images` (`{ src, alt, caption? }`) e `index`, `defaultIndex` y `onIndexChange`. Así sirve igual para una miniatura, una tabla o un mensaje. `alt` es obligatorio.

### D2. Capa

Usa la misma capa que `Modal`: el foco no sale, Escape cierra y el foco vuelve a donde estaba. El fondo es oscuro en los dos temas, para que la foto mande.

### D3. Zoom y paso

- Un clic o doble toque alterna entre «cabe entera» y su tamaño real; ampliada, se arrastra. Con el teclado, un botón amplía y las flechas mueven. En táctil también se pellizca.
- Flechas del teclado y botones para pasar de imagen, y deslizar el dedo cuando no está ampliada. Hay un contador, «2 de 5».
- Con una sola imagen no hay flechas ni contador.

### D4. Carga

La siguiente y la anterior se piden por adelantado. Mientras una carga se ve un `Spinner`, y si falla, un texto con su `alt`. Con movimiento reducido, el cambio y el zoom son inmediatos.
