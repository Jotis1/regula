---

name: Spotlight
description: "Señala una zona con un marco de selección y una nota breve, por ejemplo tras un cambio."
interactive: true
astroNote: "Envuelve un contenido y se pinta en el servidor: no necesita JavaScript. Para activarlo y desactivarlo con el estado de la página, úsalo en una isla con `client:load`."
---

**Props.** `active` (activa el marco y la nota), `note` (nodo opcional: lo que quieres decir de la zona), `notePlacement` (`bottom` por defecto - `top` - `left` - `right`: el lado del contenido en el que sale) y `children` (la zona que se señala).

**Cuándo.** Para llamar la atención sobre una zona concreta tras un cambio: un botón que acaba de pasar a gris, un campo nuevo, el resultado de una acción. Una zona a la vez; la nota, una frase corta.

**Evita.** Recorridos de varios pasos y fondos oscurecidos: `Spotlight` no los trae. Tampoco metas en la nota algo imprescindible ni controles: es texto que se anuncia una vez.

**Visual.** Sin `active` pinta solo `children`. Con `active`, un marco recto de 1px en `border-brand` a 8px del contenido, con un cuadradito blanco de 8px en cada esquina, como la selección de Figma, y la nota en una burbuja `bg-primary_alt` con `shadow-lg`, a 8px del marco, de texto `text-xs` semibold. 

**Movimiento.** Al activarlo, el marco se dibuja desde la esquina de arriba a la izquierda y la nota sale justo después: 300 ms en total. Al quitarlo, los dos se funden. Si ya está activo al cargar, no se anima, y con movimiento reducido todo es inmediato.

**Accesibilidad.** La nota es texto normal, enlazado al contenido con `aria-describedby`, y lleva `aria-live="polite"`: cuando `active` pasa a verdadero, un lector la anuncia. El marco es decorativo y no se puede arrastrar. El foco y el teclado siguen en el contenido, que no cambia de sitio ni se vuelve a montar al activarlo.

**Detalles.** El contenedor es un bloque que mide lo que mide su contenido (`w-fit`). La nota no ocupa sitio en la página: sale por fuera del contenido, así que deja aire alrededor para que no se corte contra el borde de un contenedor con `overflow: hidden`.
