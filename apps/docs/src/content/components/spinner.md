---

name: Spinner
description: "Indicador de carga circular para esperas de más de un segundo sin forma conocida."
interactive: false
---

**Visual.** Arco y puntos en `fg-brand-primary`, texto `text-sm-medium` en `text-secondary`. Lleva `role="status"`. Los tres giran, tres veces más despacio con movimiento reducido.

**Spinner o Skeleton.** Si sabes qué forma tendrá el contenido (una tabla, una tarjeta), usa `Skeleton`. El spinner es para acciones (importar, guardar) o pantallas enteras. Dentro de un botón, la prop `loading` de `Button`.

**Norma.** Para una espera corta y sin forma ([CMP-006](/standards/components/#cmp-006)).
