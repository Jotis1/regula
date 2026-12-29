---
"@jotis-me/react": patch
---

En oscuro, los menús y los paneles que se abren ya no tienen el mismo color que la página.

- `Select`, `MultiSelect`, `Autocomplete`, `FilterMenu`, `HeaderNav`, `DatePicker` y `TextEditor`: lo que se abre va en `bg-primary_alt`, como en `Dropdown`, y la opción bajo el ratón o el teclado, en `bg-active`. En claro no cambia nada.
- `HeaderNav`: la columna aparte y el pie de un panel van en `bg-secondary_alt`, para que se sigan viendo.
- `Banner`: las unidades de la cuenta atrás pasan de 11 a 12 px.
- `ColorPicker`: el botón de quitar un color del degradado, deshabilitado, va al 50 % de opacidad, como el resto.
