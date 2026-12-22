## ADDED Requirements

### Requirement: Catálogo de textos del paquete
Los textos que trae `@jotis-me/react` SHALL vivir en el catálogo `es`, exportado junto a su tipo `Messages`, y en ningún otro sitio del código de los componentes. Los mensajes con datos SHALL ser funciones que devuelven la frase completa, y sus plurales SHALL resolverse con `Intl.PluralRules` del idioma del catálogo.

#### Scenario: Sin textos en el JSX
- **WHEN** se buscan textos para el usuario escritos en el JSX de los componentes
- **THEN** no hay ninguno: todos salen del catálogo, de `labels` o de las props de quien los usa

#### Scenario: Plural del catálogo
- **WHEN** `es.pollVotes(1)` y `es.pollVotes(3)`
- **THEN** devuelven «1 voto» y «3 votos», resueltos con `Intl.PluralRules("es")`

### Requirement: Proveedor de textos
La librería SHALL exportar `RegulaMessages`, que recibe un catálogo entero o una parte (`MessagesOverride`) y lo aplica a los componentes de cliente que tiene debajo, sobre el catálogo `es`. Sin proveedor, los componentes SHALL hablar en español. Las fechas y los números que escriben los componentes de cliente SHALL seguir el `locale` del catálogo.

#### Scenario: Otro idioma para toda la app
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={{ close: "Close" }}>` y pinta un `Modal`
- **THEN** el botón de cerrar del modal se llama «Close»

#### Scenario: Fechas en el idioma del catálogo
- **WHEN** se pinta un `CalendarView` dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el mes se escribe en inglés

### Requirement: Textos de cada componente sustituibles
Todo texto propio de un componente SHALL poder cambiarse en él, con su prop suelta o con `labels`, y lo que llegue por ahí SHALL mandar sobre el proveedor y sobre el catálogo `es`. En un Server Component, que no ve el proveedor, esa SHALL ser la forma de cambiar sus textos.

#### Scenario: Un caso suelto
- **WHEN** dentro de un `RegulaMessages` en inglés se pinta `<Pagination labels={{ previous: "Atrás" }} />`
- **THEN** el botón de la página anterior dice «Atrás» y el resto, lo del proveedor

#### Scenario: Server Component
- **WHEN** un Server Component de Next pinta `<Spinner labels={{ loading: "Loading…" }} />`
- **THEN** su texto accesible es «Loading…»
