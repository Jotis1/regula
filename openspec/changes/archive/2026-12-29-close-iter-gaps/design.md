# Diseño

**D1. El arreglo va en el token y no en `Select`.** Lo usan 13 archivos, y todos los campos tienen el mismo problema. El claro se queda: ya llega a 4,74.

**D2. `#a1a1a1` y no un gris intermedio.** Es un valor que ya está en la escala. Un gris nuevo solo para esto no compensa.

**D3. `menu` en lugar de cargar `Dropdown` más tarde.** Cargarlo al vuelo complica el servidor y hace saltar las migas. Con `menu`, solo paga el `Dropdown` quien lo pone. En 0.x se puede quitar sin avisar antes (`VER-005`); el changelog dice cómo cambiarlo.

**D4. `SkipLink` no lleva JavaScript.** Es un enlace a `#contenido` por defecto, con `href` para cambiarlo. Su texto sale del catálogo.

**D5. `Banner`, `Input` y `Select` no se tocan.** Pesan por React Aria, que sí usan. Bajar eso es otro trabajo y habría que medirlo antes.
