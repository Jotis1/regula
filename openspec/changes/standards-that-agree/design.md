# Diseño

## Identificadores retirados

La spec ya prohíbe reutilizarlos. Falta decir adónde ha ido cada uno. Una lista corta por área, `retired`, con el identificador, el que lo sustituye y la versión. `get_standard` la usa para contestar con la norma nueva, y la web lleva el ancla antigua a la nueva. Así un enlace de otra app no se rompe.

## `SEC-018` se acorta y se queda

Repite `SEC-005` y `SEC-015`, pero la spec exige una norma por cada categoría de OWASP.

## Contraste

La norma dirá la verdad: hay parejas por debajo de AA, con su lista. Oscurecer los tokens cambia el aspecto de toda la suite y es otra decisión. Mientras tanto, no se puede decir que Regula cumple AA entera.

## Fondo de los menús en oscuro

`Dropdown` y `ColorPicker` ya usan `bg-primary_alt`. Los otros ocho pasan a lo mismo. En claro no cambia nada. Se miran las capturas en oscuro antes de aprobarlas.

## Orden con los otros cambios

Va después de `add-composition-standards`, que toca `COL-004`. `TST-001` e `INT-007` se cambian en `tests-that-look-everywhere`.

## Riesgos

- `ICN-006` tiene una comprobación y seis citas: se cambian a la vez.
- Otras apps citan identificadores retirados: por eso va primero la lista.
