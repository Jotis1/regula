---
"@jotis-me/react": minor
---

Arreglos encontrados al usar Regula en una app Next.js real:

- `CodeSnippet` gana la prop `plain`, que pinta el código sin colorear la sintaxis. Sirve para lo que no es código, como unas claves de recuperación. Los números de línea, las líneas destacadas, las pestañas y el botón de copiar funcionan igual.
- `CardHeader` deja de pintar su propio fondo: ahora es el de la tarjeta que lo contiene. Antes tapaba el borde de la tarjeta (arriba y por los lados, si el borde era una sombra interior) y sus esquinas redondeadas, y había que poner `overflow-hidden`. Si lo tenías sobre un contenedor sin fondo, pon `bg-primary` en el contenedor.
- `Alert` y `Notification` sin descripción, acciones ni barra de progreso centran el título con el icono. Con cualquiera de ellos, nada cambia.
- `VerificationCodeInput` es fluido: si la fila no cabe, las casillas se encogen, cuadradas, y la cifra con ellas. Un código de 6 dígitos cabe en 280px. Con sitio, miden lo mismo que antes.
- La documentación de `defaultValue` en `TextEditor` avisa de que se pinta como HTML tal cual, y de que hay que limpiarlo si lo escribió un usuario.
