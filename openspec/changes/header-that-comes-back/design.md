# Diseño

## Cuándo vuelve y cuándo se va

Vuelve al subir unos 8 px seguidos y se va al bajar lo mismo, para que un temblor del dedo no la mueva. Arriba del todo está siempre.

Se queda a la vista mientras el foco está dentro o tiene un menú abierto. Con el teclado, llegar a ella con Tab la trae.

Un salto a un apartado desde un enlace la esconde, aunque el salto sea hacia arriba, para que no tape el título al que se llega.

## Cómo se mueve

Entra y sale en 200 ms, sin mover el contenido de la página. Con movimiento reducido, al momento. El rebote de Safari al llegar arriba o abajo no cuenta como un cambio de dirección.

## Lo que ya se queda pegado arriba

La cabecera dice cuánto ocupa en una variable de CSS, que vale cero cuando está escondida. Lo que se pega arriba la suma a su sitio. Así una app con su propio menú lateral puede hacer lo mismo.

## Sin hidratar

En el ordenador, la cabecera de la web es HTML del servidor, sin React. La lógica va en una función sin React que usan `HeaderNav` y la web. Sin JavaScript, la cabecera se queda en su sitio, como hoy.
