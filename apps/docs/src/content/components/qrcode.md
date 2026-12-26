---

name: QRCode
description: "Código QR de un texto o un enlace, en SVG y con un icono opcional en el centro."
interactive: true
---

**Props.** `value` (el texto o el enlace), `label` (para qué es: su nombre accesible), `size` (160 px por defecto, con su margen), `icon`, `labels` ({`tooLong`}) y `className`.

**Cuándo.** Para pasar algo de una pantalla al móvil: activar la verificación en dos pasos, abrir un enlace del directo.

**Nunca solo.** Quien ya está en el móvil no puede escanear su propia pantalla. Pon al lado el enlace, o la clave con `CopyValue`.

**Siempre negro sobre blanco.** También en oscuro, y con su margen blanco: muchos lectores no encuentran un código invertido o sin margen. No lo cambies con `className`.

**Con icono.** El código se hace más denso para que se siga leyendo con el centro tapado. El icono ocupa un 20 % del ancho como mucho.

**Límites.** Cuanto más largo el texto, más fino el dibujo: por encima de unos 150 caracteres, sube `size`. Si el texto no cabe en un código (unos 2.300 caracteres), sale un aviso en su sitio.

**Privacidad.** El código se genera en la propia página: el texto no se envía a ningún sitio.
