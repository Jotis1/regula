---

name: CopyValue
description: "Un valor con su botón de copiar al lado: un IBAN, un concepto, una clave."
interactive: true
astroNote: "El botón necesita JavaScript: úsalo en una isla con `client:visible`. Para el aviso «Copiado», monta también un `CopyTooltip` en la página."
---

**Props.** `value` (el texto que se copia), `children` (lo que se ve, si no es `value`), `labels` ({`copy`}, «Copiar») y `className`.

**Cuándo.** Para un dato que el usuario va a pegar en otro sitio: el IBAN y el concepto de una transferencia, una clave de API, un código de invitación. Para copiar un bloque de código, `CodeSnippet`.

**Cómo se usa.** `<CopyValue value="ES91 2100 0418 4502 0005 1332" />`. Si lo que se ve no es lo que se copia, pásalo como hijo: `<CopyValue value="ES9121000418450200051332">ES91 2100 0418 4502 0005 1332</CopyValue>`. Con un `CopyTooltip` montado en la página sale además su burbuja «Copiado», o su aviso si el navegador no deja copiar.

**Visual.** El valor en `text-sm` `text-primary`, en línea, y a 8px un `ButtonUtility` terciario `xs` con `copy-01`. Al copiar, el icono pasa a `check` durante 1,5 s. Un valor largo se parte en cualquier punto antes que salirse de su caja.

**Accesibilidad.** El botón se llama «Copiar» y enseña ese nombre en su tooltip. El valor es texto normal: se puede seleccionar y copiar a mano. Al copiar, el lector anuncia «Copiado» o que no se ha podido; con un `CopyTooltip` en la página lo dice solo él.
