# Ejemplos con nombres propios

## Why

Los ejemplos de la web usan unas veinte personas distintas, muchas heredadas de la guía original. También nombran apps que aún no existen: Vinculum, Pecunia y Emptor salen en migas, avisos y chats, y el pie de la web enlaza a ellas. En cambio, Iter ya funciona y no aparece en ningún sitio.

## What Changes

- **Arthur Dent es la persona de ejemplo**, en vez de Ana Díaz, Olivia Rhye y las demás. Si hacen falta varias, salen otros personajes de la *Guía del autoestopista galáctico*: Ford Prefect, Trillian, Zaphod Beeblebrox, Marvin y Slartibartfast.
- **La app de ejemplo es Regula**, donde hoy se nombra a otra app de la suite.
- **El pie enlaza solo a lo que funciona:** Ornatus, Scaena e Iter.
- **Iter tiene su icono:** letras `It` y tono `rose`.
- **La tarjeta de iconos de la portada** enseña iconos de línea, los que usa cualquier app, en vez de los de la suite.

## Capabilities

### Modified Capabilities

- `docs-site`: los nombres de los ejemplos y los enlaces del pie.
- `brand-assets`: Iter entra en el registro de apps.

## Impact

- `apps/docs`: ejemplos, fichas, normas con nombres, capturas aprobadas y miniaturas.
- `@jotis-me/react` y `@jotis-me/assets`: el icono de Iter, con changeset menor.
- El registro público de `AppIcon` gana una app y no pierde ninguna: nada se rompe.

## Fuera de este cambio

- Quitar los iconos de Vinculum, Pecunia y Emptor. Se quedan en el paquete y su color sigue reservado.
- Los nombres de los tests internos que nadie ve en la web, y los que prueban tildes.
- El historial de versiones ya publicadas y los cambios de OpenSpec archivados.
