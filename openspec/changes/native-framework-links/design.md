# Diseño

## Cómo llega el enlace a cada componente

Un componente interno pinta todos los enlaces de Regula. Mira si la app ha elegido el suyo y, si no, pinta `<a>`. Es de cliente, porque un componente de servidor no puede leer lo que se elige más arriba. Los que lo usan, como `Footer`, siguen siendo de servidor.

`RegulaNext` va en su propia entrada para que una app de Astro nunca cargue nada de Next.js. Trae `next/link` desde dentro porque Next.js no deja pasarlo desde un componente de servidor a uno de cliente. Así la app no tiene que crear un archivo solo para eso.

Los menús usan React Aria, que navega con una función. `RegulaNext` le da la de Next.js.

Queda en `<a>` lo que no navega por la app: `SkipLink`, una descarga, los enlaces de un mensaje y un enlace desactivado, que no tiene dirección.

## Carga por adelantado

La decide Next.js, que la hace en producción con los enlaces que se ven. Con un menú muy largo puede sobrar, y para eso está `prefetch` en `RegulaNext`.

## Otra pestaña

Solo `target`. El navegador ya protege la página de origen con `_blank`. El aviso para un lector de pantalla sale del catálogo de textos.

## Comprobar que funciona

Lo que importa se prueba en `examples/next`: pulsar un enlace de `Footer`, de `HeaderNav`, de `SidebarNav` y de un menú cambia de página sin recargarla. Un test busca además un `<a>` escrito a mano en el código de los componentes, para que uno nuevo no se lo salte.
