## Context

Las guías de Empezar son ficheros MDX en `apps/docs/src/content/start/` y `.../en/start/`. La web, `/guides.json` y `get_guide` salen de ellos, así que una guía nueva llega a los tres sin tocar el servidor.

Lo consultado en Regula: las guías `install`, `typography` y `mcp`, y las normas `COL-009`, `BRA-001` a `BRA-005`, `VER-001`, `VER-004`, `VER-005` y `STK-008`. Las páginas usan las piezas de las otras guías (`Code`, `Terms`). No hace falta construir ninguna.

## Goals / Non-Goals

**Goals:** que una persona o un agente actualice Regula sin sorpresas, y que ponga su marca sin tocar los componentes.

**Non-Goals:** cambiar `brandCss`, los componentes o las normas.

## Decisions

### D1. Actualizar de versión, en el orden en que se hace

1. **Mirar qué versión tienes**: la instalada, no el rango de `package.json`.
2. **Leer qué cambia desde ella**: el historial, o `list_changes` si trabajas con un agente. Lo primero, las entradas que empiezan por «Cambio que rompe».
3. **Subir los paquetes de `@jotis-me` a la vez**: salen siempre con el mismo número. Con `bun add`, porque `bun update` se queda en la menor que tienes.
4. **Comprobar**: los tipos avisan de lo que se ha quitado o renombrado. Lo que cambia de aspecto solo se ve mirando.
5. **Probar la beta**: con `@beta` y la versión exacta. Quien instala sin más sigue recibiendo la estable. Y cómo volver atrás.
6. **Qué se promete en cada etapa**: antes de la beta, una menor puede quitar algo sin aviso previo; desde la beta, se avisa antes con `@deprecated`.

No lleva una lista de lo que rompe en cada versión: está en el historial, y copiarla obligaría a mantener dos.

### D2. Tu marca, de lo que más se nota a lo que menos

1. **El color**, con `brandCss`: un fichero si es siempre el mismo, o en el servidor si cada cliente tiene el suyo. Lo que ya está escrito, sin copias.
2. **El nombre y el logo**: en `brand` de `HeaderNav`, `SidebarNav` y `Footer`. `AppIcon` es de las apps de jotis.me, no de la tuya.
3. **El favicon**: tus ficheros, en su sitio de Next.js y de Astro.
4. **La letra**: enlace a la guía de tipografía, que ya lo explica.
5. **Hasta dónde llega el contraste**: `brandCss` asegura el texto blanco sobre los botones. Lo demás sale en proporción, y conviene mirarlo con colores muy claros.

Para probar un color hay ya una muestra en la portada: la guía la enlaza en vez de repetirla.

### D3. La sección se muda, no se copia

`COL-009` y la referencia de color enlazan la guía. Mantener las dos versiones haría que un día dijeran cosas distintas.

## Risks / Trade-offs

- [La guía de la beta habla de algo que aún no existe] → Se publica con la propia beta delante: los comandos se prueban al sacarla, y es una tarea de esa salida.
- [«Con el contraste resuelto», como dice hoy el texto, promete de más] → He medido ocho colores: sobre el fondo de la página, el texto de marca pasa siempre de 4,5:1. Sobre el fondo suave de marca, el tono más claro se queda entre 4,1 y 4,4 con amarillos, naranjas, verdes y rojos. La guía lo dice así.
