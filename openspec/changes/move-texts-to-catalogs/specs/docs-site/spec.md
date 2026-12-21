## ADDED Requirements

### Requirement: Textos de interfaz de la web en su catálogo
Los textos de interfaz de la web (navegación, cabeceras, botones, etiquetas accesibles, avisos y mensajes de búsqueda) SHALL vivir en el catálogo `es` de la web y leerse desde él en las plantillas, las páginas y los componentes. Las frases con datos SHALL ser mensajes completos con su plural. El contenido de `content/` y los datos de demostración de los ejemplos SHALL quedar fuera del catálogo.

#### Scenario: Un recuento
- **WHEN** la página de iconos dice cuántos enseña de cuántos
- **THEN** el texto sale de un mensaje del catálogo con los dos números dentro y su plural, no de trozos concatenados

#### Scenario: Ejemplo de un componente
- **WHEN** un ejemplo visual pinta «Pago registrado»
- **THEN** ese texto sigue en el ejemplo: es contenido de demostración, no interfaz de la web
