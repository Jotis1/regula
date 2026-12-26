---
"@jotis-me/react": minor
---

**Cambio que rompe:** `MultiSelect`, `TagInput`, `Select type="tags"` y `Textarea` con etiquetas envían un campo por cada valor, como un `<select multiple>`, y no uno con todos separados por comas. Un valor con una coma ya no llega partido. En el servidor, cambia `formData.get("x").split(",")` por `formData.getAll("x")`. Sin valores, el campo no se envía.

El acabado de los componentes sigue siete normas nuevas:

- Los menús, las listas de opciones y la paleta de comandos tienen las esquinas algo más redondas, para que encajen con sus opciones.
- Las cifras de los datos (importes, porcentajes, contadores y horas) ocupan todas lo mismo. En los tipos de letra de Regula, el «1» gana una base.
- Los títulos reparten sus líneas y no dejan una palabra sola.
- Las fotos llevan un borde muy fino.
