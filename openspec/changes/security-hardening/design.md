# Design

## Context

Ver `proposal.md`. Lo que condiciona el diseño:

- `release.yml` corre tras cada push a `main` con el CI en verde. Sin changesets pendientes llega al job que publica aunque no haya nada nuevo, y `scripts/release.ts` se salta lo que ya está en npm.
- Las etiquetas de Git se crean después de publicar los tres paquetes, que llevan siempre la misma versión.
- El servidor del MCP no guarda nada entre peticiones.

## Goals / Non-Goals

**Goals:** cerrar los tres hallazgos y la CSP con el menor código posible y con lo que ya dan GitHub, Vercel y Astro.

**Non-Goals:** protegerse de quien ya administra el repo. Puede cambiar el entorno y sus reglas.

## Decisions

### D1. Prohibir los archivos en vez de leerlos

`check:lockfile` falla con solo encontrar un `.npmrc` o un `bunfig.toml` en la raíz o en un workspace. Alternativa: comparar el origen exacto de cada dirección. Arregla los dos casos encontrados, pero hay que imitar cómo leen npm y Bun esos formatos: escapes, variables, proxies. Prohibirlos quita código y no deja huecos de lectura. Si algún día hace falta un `bunfig.toml`, se cambia la comprobación en esa PR, a la vista.

### D2. Un entorno `npm` en GitHub

El job `publish` lleva `environment: npm`. El entorno admite solo la rama `main` y tiene a Jotis como revisor, con permiso para aprobar lo suyo, porque es la única persona del repo. npmjs.com exige ese entorno en el editor de confianza de cada paquete: sin eso, una rama con otro `release.yml` sin `environment` seguiría pudiendo publicar.

### D3. Pedir aprobación solo si hay algo que publicar

El job `version` mira si existe la etiqueta `@jotis-me/react@<versión>`. `pack` y `publish` corren solo si no existe. Como las etiquetas van al final, una publicación a medias se puede repetir. Alternativa: preguntar a npm. Necesita red y no sabe si faltan etiquetas.

### D4. Tres mensajes por petición

Lo que multiplica la respuesta es juntar mensajes: diez veces `list_changes` son 1,15 MB. El protocolo quitó los lotes en su versión 2025-06-18; tres dejan sitio a los clientes antiguos que juntan el saludo y la primera pregunta. Alternativas: partir `list_changes` en páginas, que complica a los agentes y solo ahorra la mitad; o admitir un mensaje, que rompe a esos clientes. Un test llama tres veces a la herramienta que más devuelve, con los datos reales, y falla por encima de 500 kB.

### D5. La CSP, donde ya está

Las tres directivas van en `security.csp.directives` de Astro: `object-src 'none'`, `base-uri 'none'` y `form-action 'self'`. Así las prueba el e2e que recorre todas las páginas. En `vercel.json` también valdrían, pero ningún test local ve esas cabeceras.

## Seguridad

- **Quién puede llamar a `/mcp`:** cualquiera, sin identificarse, como hasta ahora. No hay datos privados.
- **Abuso:** el tope por petición sirve de poco sin límite de peticiones. La regla de Vercel (100 por minuto e IP) nunca se ha podido comprobar, y comprobarla entra en este cambio.
- **Publicar:** hacen falta la rama `main`, el entorno y la aprobación. Un token robado con permiso para aprobar en nombre de Jotis se salta la aprobación, pero no la rama.

## Risks / Trade-offs

- [Una publicación sin aprobar deja en espera las siguientes ejecuciones de `Release`, también la que actualiza la PR de versión] → GitHub avisa por correo, y se puede rechazar para seguir.
- [Exigir el entorno en npmjs.com antes de que lo lleve el flujo rompe la publicación] → El orden de abajo.
- [Algún ejemplo de la web envía un formulario fuera o usa `<base>`] → No ha salido ninguno al buscar, y el e2e recorre todas las páginas.
- [Un `.env` en el repo podría cambiar el registro de Bun] → No está comprobado. Se mira en la tarea 1.2.

## Migration Plan

1. Crear el entorno `npm` en GitHub, con permiso de Jotis. Si no existe al fusionar, GitHub lo crea sin reglas.
2. Fusionar el cambio.
3. Pedir el entorno `npm` en los tres paquetes de npmjs.com. Lo hace Jotis, porque necesita su cuenta.
4. Comprobarlo en la siguiente publicación.

Para volver atrás: quitar el entorno en npmjs.com y después en `release.yml`.
