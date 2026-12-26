# Proposal

## Why

Un formulario suele avisar del error cuando ya está hecho. Es mejor que no llegue a pasar: si alguien escribe «ana@gmai», lo útil es ofrecerle «ana@gmail.com», no decirle después que el correo no vale. Regula no tiene ningún campo que sugiera mientras se escribe y deje poner también lo que no está en la lista.

## What Changes

- `Autocomplete`: campo de texto que sugiere mientras se escribe y admite cualquier valor.
- `Autocomplete type="email"`: completa el dominio del correo y, si parece mal escrito, pregunta «¿Querías decir ana@gmail.com?».
- Norma nueva `CMP-016`, con nivel DEBERÍA: **un campo ayuda antes de que haya un error**.
- La ficha de `Input` remite a `Autocomplete` para los correos.

Fuera de este cambio: comprobar que un correo existe, y corregir otros tipos de dato, como teléfonos o direcciones.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: `Autocomplete`.
- `engineering-standards`: `CMP-016`.

## Impact

`@jotis-me/react` y la guía. No rompe nada ni añade dependencias: el parecido entre dominios se calcula en pocas líneas propias. No se envía nada a ningún servicio.
