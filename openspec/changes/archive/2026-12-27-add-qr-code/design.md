# Design

## Decisions

### D1. `uqr` para el cálculo

Hacer el cálculo a mano son cientos de líneas fáciles de estropear. `uqr` es pequeña y no trae dependencias; `qrcode-generator` ocupa unas siete veces más. De ella solo se usa el cálculo de la cuadrícula: el dibujo es nuestro. Se fija la versión exacta, como `@untitledui/icons`.

### D2. Siempre negro sobre blanco

También en oscuro, con su margen blanco de cuatro módulos dentro del componente. Muchos lectores fallan con el código invertido o sin margen, y ahí la estética no compensa.

### D3. Props

`value`, `label` (obligatorio: para qué es, «QR para activar la verificación»), `size` (160 px por defecto) e `icon`. Con `icon` se sube la corrección de errores al nivel más alto, y el hueco del centro no pasa del 20 % del ancho.

### D4. Un texto demasiado largo

Un QR tiene un máximo. Si no cabe, el componente enseña un aviso en su sitio y no rompe la página.

### D5. Nunca solo el QR

Quien está en el móvil no puede escanear su propia pantalla. La ficha pide poner al lado el enlace o la clave en texto, por ejemplo con `CopyValue`.
