## MODIFIED Requirements

### Requirement: Indicador de carga que se abre hueco
Al pasar `loading` de `false` a `true` en un `Button` sin icono delante, el indicador SHALL aparecer abriéndose hueco, y al volver a `false` el hueco SHALL cerrarse. Un `Button` sin la prop `loading` SHALL conservar su HTML.

#### Scenario: Guardar
- **WHEN** `loading` pasa a `true` en un botón «Guardar cambios»
- **THEN** el ancho del botón crece de forma continua hasta el definitivo y el botón ignora las pulsaciones desde el primer momento

## ADDED Requirements

### Requirement: Button conserva el foco mientras carga
Un `Button` con `loading` SHALL conservar el foco, marcarse con `aria-busy` y `aria-disabled`, y no SHALL llamar a `onClick` ni enviar su formulario. SHALL poder pintarse en un Server Component.

#### Scenario: Guardar con el teclado
- **WHEN** se pulsa «Guardar» con Intro y `loading` pasa a `true` y después a `false`
- **THEN** el foco sigue en «Guardar» todo el tiempo

#### Scenario: Enviar dos veces
- **WHEN** se pulsa Intro en un campo de un formulario cuyo botón de enviar está cargando
- **THEN** el formulario no se envía

### Requirement: Nombre y desactivado en los botones
`Button` con texto SHALL usar `label` como nombre accesible, si lo recibe. Un `Button` con `href` y un `CloseButton` desactivados SHALL verse atenuados y no SHALL cambiar al pasar el ratón. `Button` con `destructive` SHALL usar el color de error en todas sus jerarquías.

#### Scenario: Nombre más largo que el texto
- **WHEN** se pinta `<Button label="Borrar el gasto Alquiler">Borrar</Button>`
- **THEN** se ve «Borrar» y su nombre accesible es «Borrar el gasto Alquiler»

#### Scenario: Enlace desactivado
- **WHEN** se pasa el ratón por un `Button` con `href` y `disabled`
- **THEN** su fondo y su texto no cambian

### Requirement: ButtonGroup en una caja estrecha
Un `ButtonGroup` que no cabe SHALL desplazarse dentro de su caja, sin ensanchar la página ni partir sus textos. El borde y el anillo de foco SHALL verse enteros.

#### Scenario: Cinco opciones en 260 px
- **WHEN** se pinta un `ButtonGroup` de cinco opciones en una caja de 260 px y se llega a la última con el tabulador
- **THEN** el grupo mide 260 px, cada texto va en una línea y la última opción se ve entera

### Requirement: Opciones desactivadas en ButtonGroup
`ButtonGroup` SHALL admitir `disabled` en una opción y en el grupo entero. Una opción desactivada SHALL verse atenuada y no SHALL poder elegirse.

#### Scenario: Una opción
- **WHEN** se pulsa una opción con `disabled`
- **THEN** `onChange` no se llama y la elegida sigue siendo la misma

### Requirement: SocialButton cargando y al pasar el ratón
`SocialButton` SHALL admitir `loading`, con el indicador en el sitio del logo. En el tema `brand`, todos SHALL cambiar de fondo al pasar el ratón.

#### Scenario: Entrar con Google
- **WHEN** se pinta un `SocialButton` de Google con `loading`
- **THEN** el indicador ocupa el sitio del logo y el botón no cambia de ancho

### Requirement: CopyValue dice que ha copiado
`CopyValue` SHALL anunciar a los lectores de pantalla que ha copiado o que no ha podido. Con un `CopyTooltip` en la página, SHALL anunciarse una sola vez.

#### Scenario: Sin CopyTooltip
- **WHEN** se pulsa «Copiar» en una página sin `CopyTooltip`
- **THEN** se anuncia «Copiado»

#### Scenario: Con CopyTooltip
- **WHEN** se pulsa «Copiar» en una página con `CopyTooltip`
- **THEN** solo un aviso dice «Copiado»
