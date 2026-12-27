# Diseño

## Cuándo un punto es decimal

El campo se lee al salir o al pulsar Enter. En ese momento, si lleva un solo punto, ninguna coma y detrás no van exactamente tres cifras, el punto pasa a coma. `1.500` es ambiguo y se queda como está: es la forma de escribir mil quinientos en español. Al salir, el campo enseña siempre el número que ha entendido, así que la persona puede comprobarlo.

Solo se aplica cuando el idioma de la app usa el punto para los miles.

## Los decimales sin `step`

`step` vale 1 por defecto y React Aria redondea a él. Si `formatOptions` es de divisa o pide decimales, y no hay `step`, el campo no redondea al paso, solo a los decimales del formato.
