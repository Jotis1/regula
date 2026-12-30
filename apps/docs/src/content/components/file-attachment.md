---

name: FileAttachment
description: "Un archivo: su icono, su nombre y un dato, como el peso. Con `href`, es un enlace."
interactive: true
---

**Cuándo.** Para enseñar un archivo que ya está: el adjunto de un correo, el recibo de un pago, los papeles de un evento. Para subirlo, con su progreso y sus errores, usa `FileUpload`.

**El dato.** `detail` es texto libre: «720 KB» o «PDF, 3 páginas». Pon uno solo, el que ayude a decidir si se abre.

**El icono.** Sin `icon`, un documento en un recuadro. Para enseñar el tipo, pasa `<FileIcon type="pdf" />` de `@untitledui/file-icons`: el paquete no los importa.

**Un nombre largo.** Se corta con puntos suspensivos. Si la extensión importa, dila en `detail` o con el icono, porque es lo primero que se pierde.

**Con enlace.** Con `href`, toda la fila es un enlace. Lo abre el navegador, no el enrutador de la app: un archivo no es una página.

**Dónde ya está.** Lo usan por dentro `Message`, `ActivityFeed`, `InlineCTA`, `Table` y `FileUpload`: ahí solo pasas los datos del archivo.

**Accesibilidad.** El icono es un adorno. El nombre del enlace es lo que se lee: el del archivo y su dato.
