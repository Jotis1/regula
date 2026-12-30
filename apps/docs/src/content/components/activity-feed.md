---

name: ActivityFeed
description: "Lista cronológica de lo que ha pasado: quién hizo qué y cuándo."
interactive: false
---

**Visual.** Avatar 40px, autor `text-sm-semibold` en `text-secondary`, hora `text-xs` en `text-tertiary`, texto en `text-tertiary`. Sin leer: punto `fg-success-secondary`.

**Uso.** Historial de cambios de un elemento (con `divider="connector"`) o centro de notificaciones (con separadores).

**Detalles.** Funciona sin JavaScript. Sin `avatar` se ven las iniciales del nombre y el apellido. Es una lista ordenada (`<ol>`). El punto de "sin leer" lleva ese texto para lectores de pantalla.

**Mensajes (`type="messages"`).** Autor en `text-sm-medium` con la hora al lado, el usuario (`handle`, «@trillian») debajo y el texto en una burbuja con borde `border-secondary` y la esquina superior izquierda recta.

**Elementos de apoyo (`supporting`).** Bajo el texto, uno de tres:
- `{ type: "tags", tags }`: etiquetas `Tag`;
- `{ type: "file", name, size, icon }`: archivo con su nombre y tamaño. El icono llega como nodo, como `<FileIcon type="pdf" />` de `@untitledui/file-icons`; sin él, uno genérico en un recuadro, como en `FileAttachment`;
- `{ type: "text", text }`: un texto en un recuadro, como una respuesta.

**Apoyo en mensajes.** En `messages`, un elemento con `supporting` lo enseña en lugar de la burbuja.
