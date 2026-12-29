# Diseño

**D1. Entrada aparte y no en la principal.** No es un componente que se ve, y así una app que use otra cosa no la carga. Es lo mismo que se hizo con `app-icon`.

**D2. El script va dentro de la página.** Si fuera un archivo aparte, la app tendría que copiarlo a su carpeta pública. El texto del script es fijo. Lo único que cambia es la clave, que se escapa para que no pueda cerrar la etiqueta (`SEC-015`).

**D3. La clave se pasa a los dos.** `ThemeScript` la deja en `<html>` y `useTheme` la lee de ahí: así no se pueden contradecir.

**D4. Hasta hidratar, `useTheme` dice `system`.** El servidor no sabe la elección. Es lo que ya hace Iter.

**D5. La web decide con una prueba.** Astro calcula los permisos de sus scripts en el build. Si con el del paquete no puede, la web conserva el suyo y queda anotado aquí.
