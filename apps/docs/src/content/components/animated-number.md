---

name: AnimatedNumber
description: "Una cifra que pasa por los valores intermedios cuando cambia, en lugar de sustituirse de golpe."
interactive: true
astroNote: "Usa `format` como objeto y ponle `client:load` o `client:visible`: sin directiva se ve la cifra, pero no se mueve al cambiar."
---

**Props.** `value` (el número) y `format`: opciones de `Intl.NumberFormat`, como `{ style: "currency", currency: "EUR" }`, o una función que recibe el número y devuelve el texto. Sin `format`, el número lleva los separadores del idioma del catálogo.

**Cuándo.** Para una cifra que cambia a la vista: al elegir otro periodo, al filtrar o al llegar un dato nuevo. Va en el `value` de `MetricCard` o dentro de cualquier texto, y toma su tamaño y su color.

**Evita.** Animar una cifra que cambia varias veces por segundo, o contar desde cero al cargar para llamar la atención: el movimiento responde a un cambio ([STA-003](/standards/states/#sta-003)).

**Movimiento.** 260 ms, frenando al final. Un valor nuevo a mitad parte del que se ve. No se mueve al cargar ni con `prefers-reduced-motion`.

**Página de servidor.** Una función no puede viajar al navegador: desde una página de servidor de Next.js o en una isla de Astro, `format` tiene que ser un objeto. Una función recibe también los valores intermedios, con todos sus decimales: redondea dentro de ella.

**Accesibilidad.** Mientras se mueve, un lector de pantalla solo encuentra el valor final. No lo anuncia por sí solo: si el cambio hay que contarlo, ponlo en una región `role="status"`.
