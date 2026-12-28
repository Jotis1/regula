---
name: RegulaLinks
description: "Hace que todos los enlaces de Regula usen el del framework de tu app, para cambiar de página sin recargarla."
interactive: true
astroNote: "En Astro no hace falta: no tiene componente de enlace y Regula ya pinta `<a>`."
---

**Cuándo.** Cuando tu app tiene un router con su propio enlace, como React Router o TanStack Router. En Next.js usa `RegulaNext`, de `@jotis-me/react/next`, que es esto mismo ya preparado. En Astro no hace falta.

**Cómo se usa.** Una vez, en la raíz de la app. `link` recibe tu componente de enlace, con las props de un `<a>`: si el de tu router llama `to` a la dirección, pásale `href` ahí.

**Los menús.** Las opciones de `Dropdown`, `ContextMenu` y `CommandMenu` no son enlaces normales: navegan con `navigate`, la función de tu router. Sin ella, recargan la página.

**Lo que sigue siendo `<a>`.** `SkipLink`, que salta dentro de la misma página; las descargas; los enlaces que alguien escribe en un `Message`, y un enlace desactivado.

**Otra pestaña.** Los enlaces que se pasan como datos admiten `target="_blank"`. Un lector de pantalla oye que se abren en otra pestaña: no lo escribas en el texto.
