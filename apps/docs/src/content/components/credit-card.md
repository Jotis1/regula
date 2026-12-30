---

name: CreditCard
description: "Maqueta de tarjeta de pago (316×190, o menos ancha si no cabe) para pantallas de métodos de pago, onboarding o capturas de marketing."
interactive: false
---

**Dígitos.** Siempre muestra solo los cuatro últimos. En las variantes con banda vertical lleva menos puntos delante, para dejar sitio a la red de pago.

**Visual.** `brand-dark`: degradado #312C85 → #432DD7, texto blanco. `gray-light`: #F4F4F5 con texto #3F3F46. `transparent`: cristal con desenfoque, para poner sobre un degradado o una imagen. Número medium 16, titular y caducidad semibold 12. El borde degradado blanco (1 → 0,2) da el canto.

**Reglas.** Los colores son fijos: la tarjeta es un objeto, no cambia con el tema. No dibujes logotipos de redes de pago; usa `network` con texto si hace falta. Tiene `role="img"` y una etiqueta que resume los datos.

**Detalles.** Funciona sin JavaScript. Se imprime con sus colores, aunque el navegador quite los fondos. La etiqueta por defecto es "Tarjeta Regula terminada en 4821, titular Arthur Dent, caduca 06/29"; si `company` no es texto, no entra en ella.

**Ampliación sobre la guía.** `aria-label` sustituye esa etiqueta, como el resto de textos por defecto.
