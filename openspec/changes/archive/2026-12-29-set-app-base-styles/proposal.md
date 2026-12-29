# Lo que toda app pone al instalar Regula

## Why

La guía de instalación acaba en las dos líneas de CSS. Lo demás que necesita una app está repartido en otras secciones y normas, o en ningún sitio: el suavizado de letra (`antialiased`) solo se ve copiando un ejemplo. Una app que no lo ponga tiene la letra más gruesa en Mac que la web de Regula, y nadie se entera.

La idea es del dueño del repo: que lo que se pueda vaya en el paquete, y lo que tenga que poner la app esté en una sola norma y en la guía.

## What Changes

- **El paquete pone lo que no depende de la app.** A la letra, el color, el fondo y el texto seleccionado, que ya vienen con los estilos, se suman el suavizado de letra y el color de marca en los controles nativos del navegador.
- **Norma nueva, `STK-008`:** una app que usa Regula empieza con la misma base. Dice qué pone la app y qué no hace falta repetir.
- **Guía de instalación:** un apartado, «Lo que pone tu app», con un layout completo para copiar en Next.js y otro en Astro.
- Los dos ejemplos y la web quitan las clases del `<body>` que ya da el paquete.

## Capabilities

### Modified Capabilities

- `design-tokens`: los estilos de base.
- `engineering-standards`: la norma `STK-008`.
- `docs-site`: la guía de instalación.

## Impact

- `@jotis-me/tokens`: changeset `patch`. En Mac, una app sin `antialiased` verá la letra algo más fina.
- Iter ya cumple con el suavizado. Quitar sus clases repetidas es cosa de su repo.

## Fuera de este cambio

- Comprobar la norma con un script en cada app: se mira en la revisión.
- Un comando que cree la app ya montada.
