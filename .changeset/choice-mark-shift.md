---
"@jotis-me/react": patch
---

`Checkbox` y `Radio` ya no mueven la página al marcarlos: la marca ocupa siempre su sitio y solo cambia su opacidad. Tampoco se mueve ya `Table` al seleccionar filas, y su cabecera con casilla mide 1 px menos. Quien los envolvía en `flex flex-col items-start` para evitarlo puede quitarlo.
