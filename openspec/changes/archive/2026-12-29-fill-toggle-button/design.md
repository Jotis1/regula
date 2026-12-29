# Diseño

**D1. `fill` con tres colores y no `color`.** El nombre dice lo que pasa. Los colores son tokens que ya existen: `fg-error-primary` para el corazón, `fg-warning-primary` para la estrella y `fg-brand-primary` para el marcador. Medidos sobre el fondo, el rojo da 4,8:1 en claro y 5,2:1 en oscuro, y el de marca, 6,5:1 y 4,3:1. El ámbar da 10,4:1 en oscuro y 2,9:1 en claro, una décima por debajo de lo que pide un icono. Se queda: es el token del sistema, más oscuro que el de las estrellas de `Rating`, y el estado también se nota en el relleno.

**D2. El estado se nota sin el color.** El icono pasa de contorno a relleno, y `aria-pressed` lo dice a un lector de pantalla. El nombre no cambia.

**D3. El relleno, solo CSS.** El relleno es `fill: currentColor` sobre el mismo icono, así que no hacen falta dos dibujos. Queda bien con formas cerradas, como corazón, estrella, marcador o campana. La ficha lo dice, porque una «B» de negrita rellena no significa nada.

**D4. El movimiento solo sale al pulsar.** Una lista con veinte corazones ya marcados no se mueve al cargar. Es una animación del icono, sin mover lo de alrededor, con los tiempos de siempre.

**D5. Sin caja.** Con `fill` y solo el icono, `hierarchy` pasa a `tertiary` si no se dice otra. El fondo gris de activo no sale: ya lo dice el icono.
