# Diseño

**D1. Una lista de líneas, no un Markdown.** En una consola salen `#`, `*` y `_` a menudo, y Markdown los convertiría en títulos y negritas. El `$` delante del comando ya es costumbre en las documentaciones, así que se puede pegar una sesión real.

```tsx
<Terminal
  title="iter"
  cwd="~/iter"
  branch="main"
  lines={[
    "$ bun run build",
    { task: "Compilando", state: "done", time: "4,2 s" },
    { file: "Form.tsx", diff: "- <Button>Guardar</Button>\n+ <Button hierarchy=\"secondary\">Guardar</Button>" },
    "✓ Listo",
  ]}
/>
```

`lines` admite también un solo texto con saltos de línea.

**D2. Lo que se lee al principio de una línea.**

| Empieza por | Es |
| --- | --- |
| `$ ` | Un comando, con la carpeta y la rama delante |
| `> ` | Lo que alguien le pide a un agente |
| `✓ `, `✗ `, `! ` | Bien, error, aviso |
| Cualquier otra cosa | Salida |

Si una salida empieza de verdad por una de esas marcas, se pasa como `{ output: "$ 5" }`.

**D3. Todo es texto.** Nada de lo que llega se interpreta como HTML.

**D4. El color no va solo.** Las líneas añadidas y quitadas llevan `+` y `-`, y un texto para lectores de pantalla. Las tareas dicen su estado.

**D5. Por partes.** `{ note, lines }` agrupa líneas, y `step` dice por qué parte va: las siguientes no se ven, pero ocupan su sitio, y la actual lleva un `Spotlight` con su nota. Así nada se mueve.

**D6. Escribirse sola es opcional y para presentar.** Con `typing`, los comandos se escriben y la salida va llegando, una vez y al verse. `paused` lo detiene. Dura más de 300 ms, y por eso cumple lo que `STA-003` pide a una muestra: no recibe el foco ni se anuncia mientras escribe, y con movimiento reducido sale todo de golpe. Un lector de pantalla tiene el texto entero desde el principio.

**D7. Tareas en marcha.** Su icono gira, que es lo que `STA-003` permite a una carga.

**D8. Peso.** La portada va en 290,6 kB con un límite de 290. Al irse las burbujas de chat y el campo de fecha tiene que bajar de ahí, sin subir el límite.
