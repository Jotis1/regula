## D1. El inglés vive en el JSDoc y el español, en la web

El editor solo puede enseñar un idioma, el del JSDoc, y `LNG-001` ya dice que el código va en inglés. El MCP y `components.json` dan ese mismo texto, así que su contrato no cambia. El español va en `apps/docs`, porque solo lo usa la web: no pesa en el paquete.

Descartado: los dos idiomas en el mismo comentario, porque el editor los enseñaría juntos; y un campo `descriptionEs` en `components.json`, que casi dobla su peso para algo que nadie ha pedido.

No hay selector de idioma en la tabla. Cuando la web esté en inglés, enseñará el JSDoc tal cual.

## D2. La clave es el texto en inglés

`apps/docs/src/data/props-es.json` va de cada texto en inglés a su versión en español. Si alguien cambia el inglés, la clave deja de existir y el test falla: una traducción no se queda vieja sin que se note. Y un texto que se repite se traduce una vez.

Una prop declarada en varias formas de un componente junta varios comentarios: se busca cada uno por separado.

## D3. Cómo se escribe

Los subagentes escriben los textos por lotes y un script los pone en el JSDoc, para que no se pisen. El español que ya había se conserva, salvo que contradiga el código. Un repaso automático comprueba que los dos idiomas nombran el mismo código entre comillas invertidas y llevan las mismas líneas de lista.

## Riesgos

- Una traducción puede decir otra cosa que el original. Además del repaso automático, otro subagente lee una muestra de cada lote contra el código.
