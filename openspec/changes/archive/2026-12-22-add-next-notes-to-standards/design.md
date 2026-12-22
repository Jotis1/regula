# Design

## Context

Las cuatro notas son texto y ejemplos en `seo.yaml` y `agents.yaml`. Lo único con lógica es la comprobación de los `AGENTS.md` fuera de la raíz en `check:dev`.

## Decisions

### D1. Las notas de Next van en el enunciado y en los ejemplos

No se usa `exceptions`, porque nada de esto es una excepción: es cómo se cumple la norma en Next. El enunciado gana una frase por nota, y los ejemplos usan `lang: ts`:
- **`SEO-002`:**
  - bueno: `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://pecunia.jotis.me")` en el layout y `alternates: { canonical: "/precios" }` en la página;
  - malo: `metadataBase: new URL(env.SITE_URL)` con un `env` validado que exige la variable.
- **`SEO-003`:** el bueno es un `app/sitemap.ts` que recorre `PUBLIC_ROUTES`, la misma lista que usan los metadatos.
- **`SEO-007`:**
  - bueno: `openGraph: { ...sharedOpenGraph, title, url }`;
  - malo: `openGraph: { title, url }`, que pierde `images`.

### D2. Qué es un bloque de Next

Una sección entre `<!-- BEGIN:nextjs-<nombre> -->` y `<!-- END:nextjs-<nombre> -->`, con el mismo nombre en las dos marcas. Es lo que escriben `next dev` y `create-next-app` (`nextjs-agent-rules`, `nextjs-agent-upgrade` y `nextjs-agent-feedback`). Se acepta cualquier nombre que empiece por `nextjs-`, porque Next puede añadir bloques sin que la norma tenga que cambiar.

### D3. La comprobación

`check:dev` recorre los ficheros versionados (`git ls-files`, que ya deja fuera `node_modules`) que se llamen `AGENTS.md` y no estén en la raíz. Para cada uno:
- quita los bloques de Next. Si queda algo que no sea espacio en blanco, falla con `AGT-001`;
- si su carpeta no tiene `CLAUDE.md`, o el suyo no contiene solo `@AGENTS.md`, falla con `AGT-002`.

La lógica va en una función pura (`nestedAgentProblems(files)`), que el test llama con textos inventados, como las demás de `check-dev.ts`. El `AGENTS.md` de la raíz se sigue comprobando como hasta ahora, y su bloque de Next no molesta, porque esa comprobación solo pide comandos y el enlace a la guía.

## Risks / Trade-offs

- **Un fichero sin versionar no se mira:** si `next dev` crea un `AGENTS.md` y nadie lo sube, `check:dev` no lo ve. Es lo que se quiere: la norma habla de lo que entra en el repo.
