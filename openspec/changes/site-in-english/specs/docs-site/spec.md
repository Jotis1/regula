## ADDED Requirements

### Requirement: La web en español y en inglés
Cada página pública de la web SHALL existir en español, en su dirección de siempre, y en inglés, en la misma dirección con `/en` delante. Los títulos, los textos, las etiquetas accesibles y los ejemplos de una página SHALL ir en su idioma. Las páginas internas (`/visual/` y `/showcase/`) quedan fuera.

#### Scenario: Página de un componente en inglés
- **WHEN** se abre `/en/components/button/`
- **THEN** la ficha, las props, el ejemplo interactivo y la navegación están en inglés, y `<html>` lleva `lang="en"`

#### Scenario: Direcciones de antes
- **WHEN** se abre `/components/button/`
- **THEN** la página sale en español, como antes de este cambio

#### Scenario: Página que no existe
- **WHEN** se abre una dirección de `/en/` que no existe
- **THEN** la página de error ofrece volver a la portada en inglés

### Requirement: Cambio de idioma
La cabecera SHALL tener un enlace a la misma página en el otro idioma, con el nombre de ese idioma escrito en él. En pantallas estrechas SHALL estar en el menú. La web SHALL NOT cambiar de idioma por la configuración del navegador ni por una visita anterior.

#### Scenario: De español a inglés
- **WHEN** alguien pulsa «English» en `/standards/states/`
- **THEN** llega a `/en/standards/states/`

#### Scenario: Navegador en inglés
- **WHEN** alguien con el navegador en inglés abre `/components/`
- **THEN** ve la página en español, con el enlace «English» en la cabecera

### Requirement: Versiones de una página enlazadas
Cada página indexable SHALL enlazar con `hreflang` su versión en cada idioma y la de `x-default`, que es la española. El sitemap SHALL traer las de los dos idiomas. El `canonical` y Open Graph de una página SHALL ser los de su idioma.

#### Scenario: Buscador en inglés
- **WHEN** un buscador lee `/en/components/button/`
- **THEN** su `canonical` es ella misma y encuentra el enlace a la versión en español

### Requirement: Búsqueda en el idioma de la página
La búsqueda SHALL dar páginas, componentes, normas y texto del idioma de la página desde la que se busca.

#### Scenario: Buscar en inglés
- **WHEN** en `/en/` se busca «dropdown menu»
- **THEN** los resultados están en inglés y llevan a direcciones de `/en/`

### Requirement: Traducciones al día
Un test SHALL fallar si a un texto en español le falta el inglés, si el español ha cambiado desde que se tradujo o si sobra una traducción. El error SHALL decir qué texto es.

#### Scenario: Ficha cambiada solo en español
- **WHEN** alguien cambia la ficha de `Button` y no revisa la inglesa
- **THEN** el test falla y nombra la ficha de `Button`

### Requirement: Historial en dos idiomas
Desde la 0.30.0, cada versión del historial SHALL leerse en el idioma de la página. En `/en/changelog/`, las versiones anteriores SHALL decir que están en español y enlazar a su texto. Una entrada SHALL NOT enseñar los dos idiomas a la vez.

#### Scenario: Versión nueva en inglés
- **WHEN** se abre `/en/changelog/` tras publicar una versión
- **THEN** sus entradas están en inglés y no se ve el texto en español

#### Scenario: Versión antigua en inglés
- **WHEN** se mira la 0.12.0 en `/en/changelog/`
- **THEN** pone que sus cambios están en español y enlaza a ellos

## MODIFIED Requirements

### Requirement: Descripciones de las props en español
En las páginas en español, las tablas de props y de tipos de la web SHALL enseñar sus descripciones en español; en las páginas en inglés, en inglés. Un test SHALL fallar si a una descripción le falta su versión en español o si una traducción ya no corresponde a ninguna.

#### Scenario: Ficha de un componente
- **WHEN** se abre la ficha de `Tabs`
- **THEN** la descripción de `variant` y la línea de cada valor se leen en español

#### Scenario: Cambia el inglés
- **WHEN** alguien cambia el JSDoc de una prop y no su versión en español
- **THEN** los tests fallan y nombran la prop

#### Scenario: Prop en la web en inglés
- **WHEN** se abre `/en/components/button/`
- **THEN** la descripción de cada prop es la del paquete, en inglés
