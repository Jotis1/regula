# Changesets

Cada cambio que afecta a los paquetes publicados (`@jotis-me/tokens`, `@jotis-me/assets`, `@jotis-me/react`) lleva un changeset: un fichero Markdown que dice qué paquetes cambian, de qué tipo (`patch`, `minor`, `major`) y qué ha cambiado, en español y en inglés, para quien usa los paquetes.

Todos con la misma forma ([`VER-003`](https://regula.jotis.me/standards/versioning/#ver-003)):

1. Una frase que resume el cambio.
2. Si toca varias cosas, una lista con un punto por componente, que empieza por su nombre: `- \`Select\`: ...`.
3. Si rompe, el texto empieza por `**Cambio que rompe:**` y dice qué hay que cambiar.
4. Debajo, tras una línea `**English**`, lo mismo en inglés. Si rompe, empieza por `**Breaking change:**`.

```sh
bunx changeset          # crea uno, preguntando paquetes, tipo y texto
bun run version-packages  # aplica los pendientes: versiones y CHANGELOG.md
```

Los tres paquetes van en modo `fixed`: siempre comparten versión, así "la web documenta la versión X" vale para todos. Los paquetes privados (la web y los ejemplos) no se versionan.

La publicación no se hace a mano: al fusionar el PR de versión que abre CI, cada paquete se empaqueta con `bun pm pack` y se publica el `.tgz` con `npm publish --provenance` (ver design §11).
