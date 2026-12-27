---
"@jotis-me/react": minor
---

Los campos de formulario tienen lo que les faltaba.

- `RadioGroup`: admite `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, como los demás campos.
- `Slider`: admite `disabled`, `name` y `valueText`. Los lectores de pantalla dicen el texto de `formatValue` en vez del número: si un test comprobaba `aria-valuetext`, cámbialo.
- `Input`, `Textarea`, `Checkbox`, `Radio`, `Select`, `MultiSelect`, `Autocomplete`, `NumberInput`, `TagInput` y `VerificationCodeInput`: admiten `ref`, que llega al elemento que recibe el foco.
- `Select`, `Autocomplete` y `NumberInput`: un `error` ya no impide volver a enviar el formulario. Si son obligatorios y están vacíos, dicen debajo por qué no se envía.
