---
"@jotis-me/react": minor
---

Las etiquetas y los avatares aguantan textos largos, fotos que no cargan y el dedo, y en Firefox nada destella al entrar.

- `Avatar` y `AvatarProfilePhoto`: si la foto no carga, se ven las iniciales o el icono de usuario.
- `AvatarGroup`: `max` enseña los primeros y un «+N» con los que faltan.
- `Avatar`: se ven dos iniciales como mucho, «99+» cabe en su insignia, y con `count={0}` ya no sale un «0».
- `Badge` y `Tag`: la X se puede tocar en 24 px, y al quitar uno con el teclado el foco pasa al de al lado.
- `Badge`, `Tag` y `BadgeGroup`: un texto que no cabe se corta con puntos suspensivos.
- `AvatarLabel`, `CheckItem`, `Highlight` y `RatingBadge`: un texto que no cabe pasa de línea.
- `Rating`: un valor que no es un número cuenta como 0.
- `Spotlight`, `ToastProvider` y `ChatBox`: en Firefox ya no se ven enteros un instante antes de entrar.
