# Lo aprendido en Regula pasa a las normas

## Why

Parte de lo aprendido al hacer Regula solo está en la memoria del agente que trabajó en este repo. Esa memoria no viaja: en otro proyecto de la suite no existe, y se repetirían los mismos fallos (saltos al final de una animación, tests que pulsan antes de tiempo, un fallo tapado por la caché). Las normas sí llegan a cualquier proyecto, por la web y por el MCP.

Se ha comparado cada memoria con las normas que ya hay. Casi todo estaba. Faltan seis cosas, y además tres normas no dicen lo mismo sobre el movimiento reducido.

## What Changes

Dos normas nuevas, de nivel «debería»:

- **`STA-006`: Una animación llega a su sitio sin saltos.** Se mueve lo que cambia, con 260 ms y frenada al final como referencia. Una acción nueva a medias sigue desde donde está. Lo que se va se quita al acabar su transición y no con un temporizador. En lo que se pliega, el relleno va dentro. Lo que sigue al puntero no se anima.
- **`TST-007`: Una animación se mide fotograma a fotograma.** Con ratón, con toque e interrumpida a medias.

Cuatro normas que se amplían:

- **`AGT-009`**: el resultado se lee del código de salida, no de un resumen recortado. Si lo que falla es la herramienta de medir y no el producto, se arregla dos veces como mucho; después se propone cerrar, con lo que falta por escrito.
- **`AGT-013`**: el componente de Regula se usa con su aspecto de serie, sin un disparador propio si el suyo sirve.
- **`TST-004`**: un test no actúa sobre la página hasta que responde.
- **`INT-004`**: Turbo declara también los archivos que una tarea lee de fuera de su paquete.

Una contradicción que se resuelve:

- **`STA-003`** pide un cambio inmediato con movimiento reducido. `ACC-006` y `CMP-012` permiten un fundido corto. Pasa a permitirlo también `STA-003`: un fundido no desplaza nada.

## Capabilities

### Modified Capabilities

- `engineering-standards`: las dos normas nuevas, las cuatro ampliaciones y el movimiento reducido.

## Impact

- `apps/docs/src/content/standards/`: `states.yaml`, `testing.yaml`, `agents.yaml` y `ci.yaml`. De ahí salen la web, `/standards.json` y el MCP.
- Ningún componente cambia salvo que el repaso encuentre uno que incumple `STA-006`; si pasa, se corrige aquí con su changeset de parche.
- `apps/docs/e2e/`: los tests que pulsan antes de que la página responda, como el del buscador que falló en el CI de la PR 149.
- Sin cambios en el contrato del MCP ni dependencias nuevas.

## Fuera de este cambio

- Lo que solo vale para este repo o este ordenador (Vercel, Windows, publicar versiones, decisiones de Regula) sigue en la memoria.
- Cómo hablarle a una persona: es una preferencia personal y las normas son públicas.
