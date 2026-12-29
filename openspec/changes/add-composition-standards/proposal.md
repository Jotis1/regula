# Normas de composición y recetas por tipo de página

## Why

Las normas de diseño de Regula dicen cómo es cada pieza, pero casi ninguna dice qué tiene que destacar en una pantalla. Un agente puede cumplirlas todas y dejar un precio con el mismo peso que el nombre del plato. Con el mismo sistema, además, todas las portadas tienden a salir iguales.

Se hizo una prueba a ciegas: tres agentes, las mismas dos páginas. Uno con lo de hoy, otro con un borrador de estas guías en el MCP y otro con el mismo borrador como skill. El dueño eligió en las dos páginas la del segundo, sin saber cuál era. Es una sola muestra por opción: una pista, no una prueba.

## What Changes

- Área nueva de normas, «Composición» (`CPS`), con diez normas en forma de receta: cuando pasa esto, entonces esto otro, y por qué. Cada una con su dibujo de sí y de no, y con cómo se comprueba mirando la pantalla.
- Cinco recetas, una por tipo de página: portada de producto, negocio local, carta o catálogo, precios y panel. Son un punto de partida, no normas.
- `get_guide` sirve las recetas. Con la receta van las normas de composición, para que baste una llamada.
- `list_standards` sin área pesa mucho menos: hoy son unos 17.000 tokens.
- `COL-004` aclara que ser un valor no basta para pesar como el que más.

## Las diez normas

1. **Cuando empieces una pantalla, decide a qué viene quien entra y qué tiene que ver primero.** Si no, todo pesa lo mismo.
2. **Cuando haya varias partes, que se lean en un solo recorrido.** Si el ojo tiene que elegir camino, pierde el hilo.
3. **Cuando un bloque tenga varios datos, reparte papeles: uno manda, otros apoyan y el resto acompaña.** Mismo papel, mismo aspecto.
4. **Cuando pongas un fondo fuerte, mira cuántos niveles necesita lo de dentro.** Cuanto más fuerte es, menos niveles quedan.
5. **Cuando presentes algo, enséñalo en uso, con un caso creíble y el mismo en toda la página.** Ver se entiende antes que leer.
6. **Cuando elijas la forma de un contenido, que la decida lo que se va a hacer con él.** Comparar, elegir y leer piden formas distintas.
7. **Cuando algo se repita o no ayude a entender, decidir o actuar, quítalo.** Lo que sobra compite con lo que importa.
8. **Cuando el contenido no llene su sitio, cambia el sitio; cuando no quepa, elige qué se queda.** Ni huecos ni apretones.
9. **Cuando una página valga igual para otro cambiándole el nombre, enseña algo que solo pueda ser suyo.** Lo que la distingue es lo que enseña, no el adorno.
10. **Cuando algo cambie, que lo demás no se mueva de sitio.** Quien mira pierde por dónde iba.

## Capabilities

### Modified Capabilities

- `engineering-standards`: el área «Composición» y el matiz de `COL-004`.
- `mcp-server`: recetas en `get_guide` y el índice ligero de `list_standards`.
- `docs-site`: las recetas en la web.

## Impact

- `apps/docs`: un archivo de normas, veinte dibujos, cinco páginas y el MCP.
- Los paquetes de npm no cambian.
- Contrato del MCP: 0.11.0. `list_standards` sin `area` deja de dar la dirección de cada norma: se saca de la del área y del identificador.

## Fuera de este cambio

- Una skill. La prueba no dio motivo para mantener lo mismo en dos sitios.
- Un componente de portada: con uno, todas las portadas serían ese.
- Ampliar el ajuste a ojo de `ICN-007`. Es trabajo de quien hace el componente.
- Arreglar la web de Regula para cumplir las diez: se repasa después, en su propio cambio.
