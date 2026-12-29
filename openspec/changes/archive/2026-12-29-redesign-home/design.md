# Diseño

**D1. La primera pantalla no se toca, y debajo la maqueta es la referencia.** Textos y medidas de las secciones nuevas salen de ella. Se monta con componentes del paquete, y lo que la maqueta resolvió a mano se comprueba antes contra el catálogo.

**D2. El aviso sale de la última versión con novedades, no de la última publicada.** Si dos días después de la 0.22.0 sale la 0.22.1 con un arreglo, el aviso de la 0.22.0 sigue hasta cumplir sus 10 días. Una versión previa, como una beta, también cuenta si trae novedades.

**D3. El texto es siempre el mismo: «Qué trae Regula» y la versión.** La primera frase del historial no vale: puede ser larga y no caber en una línea en un móvil. Una frase escrita a mano en cada versión sería un paso más que olvidar.

**D4. La fecha se escribe en el historial al preparar la versión.** `CHANGELOG.md` no la lleva. Se han mirado otras tres fuentes:

- Las etiquetas de git: Vercel descarga solo los últimos commits, así que pueden faltar.
- npm: la web se compila al fusionar la versión, media hora antes de que esté publicada.
- La fecha del commit: con una descarga parcial de git puede salir una fecha falsa.

La fecha es la del día en que se prepara la versión. Si tarda en fusionarse, el aviso dura algo menos. Una versión sin fecha, como todas las de antes, no tiene aviso.

**D5. Los 10 días se cuentan en el navegador.** La web es estática y no se vuelve a compilar al pasar el plazo. El aviso viene escondido en la página, y un script corto lo enseña antes de pintar, para que el titular no salte. Sin JavaScript no sale. El 10 es una constante.

**D6. Las respuestas del MCP se calculan al compilar.** Salen de las mismas funciones que usa el servidor, así que no se quedan viejas. El caso de la versión compara la última con la anterior que trajo novedades. Si la última rompe algo, la conclusión del ejemplo lo dice.

**D7. El color solo cambia la muestra.** `brandCss` da la escala, y se aplica dentro de la pantalla de ejemplo. El resto de la portada conserva la marca de Regula.

**D8. El chat se mueve solo, con pausa.** Solo mientras está a la vista, con un botón para pararlo. Con movimiento reducido empieza parado. Las alertas salen solo cuando alguien pulsa. En un móvil la escena se pinta sin chat, para que el resto se pueda leer.

**D9. Cada sección es su propia isla y se activa al llegar a ella.** La primera pantalla no espera a nada. El límite de peso de la portada, 290 kB de JS, no sube. Para que quepa, el panel de «Otro color» y el cálculo de la marca se cargan al usarlos, y el campo de fecha, al llegar a su sección.

**D10. Lo inventado se dice.** Los nombres del chat y las cifras de los gastos son de muestra, y una línea al pie de la portada lo cuenta.

**D11. La conversación avanza sola una vez y se para.** Cada parte dura 5 segundos. No da vueltas sin fin: `Spotlight` anuncia su comentario, y a quien usa un lector de pantalla no le puede hablar sin parar. Hay un botón para pausarla, espera si el foco está dentro y con movimiento reducido empieza parada.

**D12. Nada se mueve al avanzar.** El comentario de `Spotlight` flota y puede tapar lo de al lado, que ya tendrá su turno. En un móvil la conversación se desplaza dentro de su caja, nunca la página.

**D13. Las rayas que se llenan van en el paquete.** `PaginationDots` ya tenía las rayas. Avisa con `onFilled` y no pasa sola de página, porque quien la usa decide si sigue o se para al final.

**D14. En pantallas estrechas no hay tarjetas de muestra.** Puestas en columna, nítidas y sin puntero, parecían controles para pulsar y alargaban la página. Las secciones de abajo ya enseñan componentes que sí responden.
