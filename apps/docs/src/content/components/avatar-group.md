---

name: AvatarGroup
description: "Avatares solapados 8px para mostrar quién participa; el último puede ser \"+N\"."
interactive: false
---

**Props.** `items` (props de `Avatar`), `size` y `max` (cuántos se ven; los que faltan se cuentan en un «+N», que los lectores anuncian como «9 más»; desde 100, «+99»). Sin `max` se ven todos. Cada avatar lleva `ring` automáticamente. Con `onAdd`, al final va un botón redondo de borde discontinuo con el icono de más, a 8px del grupo y del tamaño de los avatares; `addLabel` (por defecto «Añadir persona») es su nombre accesible y el texto de su tooltip.
