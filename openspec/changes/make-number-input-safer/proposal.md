# NumberInput no cambia la cifra sin querer

## Why

`NumberInput` puede guardar un número distinto del que la persona ha escrito, y no avisa. `12.50` se convierte en 1250, 1234,5 € se redondea a 1235 €, y la rueda del ratón cambia el valor al bajar por la página con el foco puesto.

## What Changes

- **El punto** cuenta como decimal cuando no puede ser de miles: `12.50` es 12,5. `1.500` sigue siendo mil quinientos.
- **Los decimales del formato** se conservan sin configurar `step`: un precio en euros admite céntimos. Los botones siguen sumando de uno en uno.
- **La rueda del ratón** deja de cambiar el valor.

## Capabilities

### Modified Capabilities

- `component-library`: `NumberInput`.

## Impact

- `@jotis-me/react`: changeset `minor`, porque cambia lo que se guarda en esos casos. Quien ya pone `step` no nota el segundo punto.
- `apps/docs`: ficha y tests en los tres navegadores.
- Va después de `fix-fields-in-use`.

## Fuera de este cambio

- Pegar un número con el formato de otro país (`1,234.56`) o con texto detrás (`12 €`).
- Escribir un número negativo cuando `min` es 0: el signo se sigue ignorando.
