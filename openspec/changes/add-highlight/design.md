# Diseño

## D1. Es un `<mark>`

Es el elemento de HTML para texto destacado. Los tiradores son decorado: van ocultos a los lectores de pantalla y no se copian con el texto.

## D2. El fondo es un degradado que crece

El navegador reparte el fondo de un texto en varias líneas como si fuera una sola tira, así que al crecer pasa de una línea a la siguiente sin medir nada. Entre la barra y la letra hay un poco de aire, que está también sin marcar, para que el texto no se desplace. En una sola línea, el tirador del final viaja con el borde. En varias, aparece cuando llega al final.

## D3. `active`, encendido por defecto

En `Spotlight` está apagado porque señala algo un momento. Aquí lo normal es que el texto esté siempre destacado, y `active` sirve para marcarlo cuando toque.

## D4. No es `Spotlight`

`Spotlight` rodea una zona con un marco y una nota, para explicarla. `Highlight` va dentro de una frase y no explica nada.

## D5. Color

Fondo `utility-brand-200` y tiradores `fg-brand-primary`, los dos con su versión oscura. Ambos salen de la escala de marca, así que siguen a la de cada app. El círculo de cada tirador es blanco con borde de marca, como los cuadrados de `Spotlight`. El texto pasa a `text-primary`, para que se lea también donde el resto va en gris.
