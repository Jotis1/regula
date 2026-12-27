# Diseño

## Contexto

`STA-003` ya dice cuándo puede moverse algo, que no estorbe, que dure 300 ms como mucho y que se pueda interrumpir. No dice cómo hacerlo para que no salte al final, que es donde han estado los fallos. Regula ya cumple casi todo: sus movimientos están en `packages/react/src/internal/motion.ts` y se miden con `apps/docs/e2e/frames.ts`.

## Decisiones

**D1. Una norma aparte y no una `STA-003` más larga.** `STA-003` contesta a «¿se puede mover?» y `STA-006`, a «¿cómo?». Juntas no se leerían.

**D2. Nivel «debería».** 260 ms es una referencia, no un límite: el límite de 300 ms sigue en `STA-003`. Pulsar (100 ms), elegir (200) y salir (160) son más cortos y están bien. Lo de un directo sigue en `CMP-012`.

**D3. `STA-006` no nombra a React Aria.** Vale también para una app que anima algo suyo con CSS. Los detalles de React Aria se quedan en los comentarios del código.

**D4. `TST-007` pide medir, no una herramienta.** La grabadora de Regula es interna y no se publica. La norma enseña cómo se lee la posición en cada fotograma, y cada proyecto lo hace a su manera. Publicarla sería otro cambio, si una app la pide.

**D5. Las ampliaciones van en su norma y no en normas nuevas.** Cada una completa una idea que ya está. Menos normas que leer.

**D6. No se borra nada de la memoria del agente.** Duplicar no molesta y borrar lo decide su dueño.

## Riesgos

- Un texto demasiado largo no se lee: cada ampliación es de una o dos frases.
- El límite de dos arreglos en `AGT-009` podría servir de excusa para no comprobar. Por eso solo vale para la herramienta de medir, nunca para un fallo del producto, y obliga a decir qué queda sin comprobar.
