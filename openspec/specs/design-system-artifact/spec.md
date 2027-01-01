# design-system-artifact Specification

## Purpose
Mantiene el artefacto "Jotis.me" de Claude como copia generada del sistema de diseño del repo, para que Claude diseñe pantallas de la suite con los mismos tokens, componentes y reglas que usan las apps.

## Requirements

### Requirement: El repo es la fuente de verdad
Los tokens, iconos, iconos de app, adornos, componentes, fichas y la guía SHALL definirse solo en el repo. El artefacto "Jotis.me" SHALL ser una salida generada. La importación original SHALL quedar en el historial de Git, con una etiqueta que la señala, y no en la rama principal.

#### Scenario: Sin lecturas de reference
- **WHEN** se buscan en el código fuente, los scripts y los tests de `packages/`, `apps/` y `scripts/` rutas que lleguen a la carpeta `reference/` de la raíz
- **THEN** no aparece ninguna, porque la carpeta ya no está, y los comentarios de procedencia se resuelven con la etiqueta

#### Scenario: Consultar la guía original
- **WHEN** alguien necesita un archivo de la importación original
- **THEN** lo encuentra en el commit de la etiqueta `reference-original`

#### Scenario: Cambio en el artefacto a mano
- **WHEN** alguien abre el artefacto "Jotis.me" en Claude
- **THEN** la página está en solo lectura e indica que se cambia en el código

### Requirement: Generación completa del artefacto
Un comando del repo SHALL generar, sin red, la carpeta `project/` del artefacto con estas piezas:
- el índice, `tokens.json`, la guía (`README.md` y secciones) y las fuentes;
- cada componente del catálogo con su ficha y su vista previa;
- el bundle, la hoja y los tipos;
- los grupos de assets de iconos de app, adornos, patrones, logos de terceros, pagos y cursores.

#### Scenario: Un componente por ficha
- **WHEN** se genera el artefacto
- **THEN** cada componente que exporta `@jotis-me/react` tiene `components/<Nombre>/README.md` y `components/<Nombre>/preview.html`, y no hay ninguno más

#### Scenario: Tokens iguales al paquete
- **WHEN** se compara `tokens.json` generado con el de `@jotis-me/tokens`
- **THEN** tienen los mismos tokens con los mismos valores en claro y en oscuro

#### Scenario: Límites del tipo
- **WHEN** se genera el artefacto
- **THEN** ningún fichero pasa de 15 MiB, el bundle no pasa de 6 MB ni contiene `</script` ni `<!--`, y el total queda por debajo de 1.008 ficheros

#### Scenario: Logos de terceros
- **WHEN** se genera el artefacto
- **THEN** su índice tiene un grupo de assets con cada logo de `@jotis-me/assets/logos` en SVG, separado del grupo «Logos» que se conserva del publicado

#### Scenario: Sets nuevos de assets
- **WHEN** se genera el artefacto
- **THEN** su índice tiene un grupo de assets para pagos y otro para cursores, con cada SVG del paquete, y no tiene grupos de iconos de línea, banderas ni archivos

### Requirement: Iconos de Untitled UI fuera de los assets
Los iconos de línea, los de archivo y las banderas no SHALL ir como assets: la guía del artefacto SHALL decir que se toman de los paquetes de Untitled UI.

#### Scenario: Iconos en las vistas previas
- **WHEN** una vista previa del artefacto monta un ejemplo que usa iconos de `@untitledui/icons`
- **THEN** los iconos se ven, sin red, porque van dentro del bundle

### Requirement: Componentes reales en el artefacto
El bundle del artefacto SHALL ser `@jotis-me/react` compilado como un único script clásico que lee React de `window.React` y expone los componentes en `window.Jotis` con los mismos nombres y props que el paquete. Un enlace con `javascript:` no SHALL ejecutarse, igual que en las apps.

#### Scenario: Mismo componente que en las apps
- **WHEN** una vista previa del artefacto pinta `Jotis.Button` con `hierarchy="secondary"` y `size="lg"`
- **THEN** se ve igual que el mismo botón en la web, en claro y en oscuro

#### Scenario: Vista previa con utilidades propias
- **WHEN** una vista previa del artefacto monta un ejemplo de `Jotis.previews` que usa utilidades que no aparecen en el paquete (por ejemplo, la rejilla del ejemplo de AppIcon)
- **THEN** esas utilidades están en la hoja y la vista previa coincide con la captura aprobada del componente

#### Scenario: React del artefacto
- **WHEN** se carga el bundle en una página con React 18 UMD
- **THEN** cada componente del catálogo se monta sin errores en consola

#### Scenario: Tema oscuro del artefacto
- **WHEN** una vista previa pone `data-theme="dark"` en la raíz
- **THEN** los componentes toman los valores oscuros de los tokens, igual que con `.dark-mode` en las apps

#### Scenario: Enlace que ejecuta código
- **WHEN** un diseño pasa a `Jotis.Button` un `href` que empieza por `javascript:`
- **THEN** al pulsarlo no se ejecuta nada

### Requirement: Procedencia y publicación
El artefacto SHALL registrar de qué repo y commit sale y SHALL republicarse desde el repo después de cada versión publicada de los paquetes, sin borrar los assets ya subidos que sigan en uso. Cada versión publicada SHALL dejar un aviso que siga a la vista hasta que el artefacto esté al día.

#### Scenario: Commit de origen
- **WHEN** se abre el índice del artefacto publicado
- **THEN** `lastChange` indica `GitHub - Jotis1/regula@<sha>` y `tokens.json` lleva `meta.source` `github` con el mismo commit

#### Scenario: Versión nueva
- **WHEN** se publica una versión nueva de `@jotis-me/react`
- **THEN** el artefacto se regenera desde ese commit y su `lastChange` apunta a él

#### Scenario: Artefacto atrasado
- **WHEN** se empieza una sincronización y el `lastChange` publicado no apunta al commit de la última versión de los paquetes
- **THEN** el procedimiento avisa de qué versiones se quedaron sin sincronizar antes de publicar

#### Scenario: Aviso de versión nueva
- **WHEN** una versión nueva de los paquetes termina de publicarse en npm
- **THEN** queda abierta una issue que pide sincronizar el artefacto con esa versión y enlaza el procedimiento

#### Scenario: Dos versiones sin sincronizar
- **WHEN** se publica otra versión y la issue de la anterior sigue abierta
- **THEN** esa misma issue pasa a pedir la versión nueva, con un comentario, y no se abre otra

### Requirement: Normas de diseño en la guía
La guía del artefacto SHALL incluir todas las normas de las áreas de Componentes e Iconografía, y de Accesibilidad las que afectan a un diseño: `ACC-004`, `ACC-005`, `ACC-008` y `ACC-009`.

#### Scenario: Norma nueva de componentes
- **WHEN** se genera el artefacto después de añadir `CMP-009`
- **THEN** la guía la trae con su nivel, su enunciado y lo que dicen sus ejemplos

#### Scenario: Tamaño al escribir
- **WHEN** Claude lee la guía del artefacto
- **THEN** encuentra `ACC-009`

### Requirement: Iconos por nombre en el artefacto
El bundle del artefacto SHALL exponer los iconos de línea de Untitled UI por su nombre, para que un diseño los use sin dibujarlos. La guía del artefacto SHALL decir cómo se usan. El bundle SHALL seguir dentro de los límites del tipo.

#### Scenario: Icono en un diseño
- **WHEN** un lienzo de Claude Design pasa `Jotis.icons.SearchLg` como `icon` de un `Jotis.Input`
- **THEN** el campo pinta la lupa, sin red y sin SVG escrito a mano

#### Scenario: Límite del bundle
- **WHEN** se genera el artefacto con los iconos dentro
- **THEN** el bundle no pasa de 6 MB

### Requirement: Escala de texto completa en la hoja
La hoja del artefacto SHALL definir como variables todos los tamaños de la escala de texto, de `text-xs` a `display-2xl`, con su interlineado, y las tres familias (texto, titulares y código), aunque ningún componente las use.

#### Scenario: Titular de portada
- **WHEN** un lienzo usa `var(--text-display-2xl)` y `var(--font-display)` en un titular
- **THEN** el titular mide 72 px y va en Bricolage Grotesque

#### Scenario: Variables iguales al paquete
- **WHEN** se compara la hoja generada con el tema de `@jotis-me/tokens`
- **THEN** cada variable de tamaño, interlineado y familia del tema está en la hoja con el mismo valor

### Requirement: Huellas de las imágenes publicadas
El artefacto SHALL llevar el sha256 de cada imagen que sale del repo, por el id de la imagen publicada, para que una sincronización sepa cuáles han cambiado sin listar las imágenes. Una imagen sin huella SHALL tratarse como cambiada.

#### Scenario: Cambia un comentario
- **WHEN** cambia el código que genera las imágenes y las imágenes salen iguales
- **THEN** la sincronización no pide subir ninguna

#### Scenario: Cambia una imagen
- **WHEN** una sola imagen sale distinta de la publicada
- **THEN** la sincronización pide subir esa y ninguna más
